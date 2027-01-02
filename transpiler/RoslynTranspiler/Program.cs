// © 2026 Wstratos & Nguyen Gia Bao. Built on auqw/skua (MIT).

using System.Diagnostics;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;
using Microsoft.CodeAnalysis.CSharp.Syntax;

if (args.Length < 2)
{
    Console.WriteLine("Usage: dotnet run -- <input_cs_or_dir> <output_bundle_dir>");
    return 1;
}

string inputArg = Path.GetFullPath(args[0]);
string outputDir = Path.GetFullPath(args[1]);
bool writeReport = args.Any(a => a.Equals("--report", StringComparison.OrdinalIgnoreCase));
Directory.CreateDirectory(outputDir);

bool isSingleFile = File.Exists(inputArg);
string baseDir = isSingleFile ? Path.GetDirectoryName(inputArg)! : inputArg;

List<string> csFiles = isSingleFile
    ? [inputArg]
    : Directory.EnumerateFiles(inputArg, "*.cs", SearchOption.AllDirectories)
        .Where(f =>
        {
            string rel = Path.GetRelativePath(baseDir, f).Replace('\\', '/');
            if (rel.StartsWith("Cached-Scripts/", StringComparison.OrdinalIgnoreCase)) return false;
            if (rel.StartsWith("Templates/", StringComparison.OrdinalIgnoreCase)) return false;
            if (rel.Equals("CoreBots.cs", StringComparison.OrdinalIgnoreCase)) return false;

            if (rel.Any(c => c > 127)) return false;
            return true;
        })
        .OrderBy(x => x, StringComparer.OrdinalIgnoreCase)
        .ToList();

var transpiledItems = new List<(string RelCs, string RelJs, string FullJsPath, string Name, string Category, bool HasScriptMain, string Hash, List<string> Warnings)>();
var reportEntries = new List<object>();
int skipped = 0;

foreach (string file in csFiles)
{
    string relCs = Path.GetRelativePath(baseDir, file).Replace('\\', '/');
    string relJs = Path.ChangeExtension(relCs, ".js");
    string name = Path.GetFileNameWithoutExtension(file);
    string category = relCs.Contains('/') ? relCs[..relCs.IndexOf('/')] : "Core";
    string source = File.ReadAllText(file);

    var result = RoslynJsTranspiler.Transpile(source, relCs);
    if (!result.Success)
    {
        skipped++;
        reportEntries.Add(new { file = relCs, status = "skipped", reasons = result.Warnings });
        continue;
    }

    string jsPath = Path.Combine(outputDir, relJs);
    Directory.CreateDirectory(Path.GetDirectoryName(jsPath)!);
    byte[] utf8Bytes = Encoding.UTF8.GetBytes(result.JsCode);
    File.WriteAllBytes(jsPath, utf8Bytes);
    string hash = Convert.ToHexStringLower(SHA256.HashData(utf8Bytes))[..16];
    transpiledItems.Add((relCs, relJs, jsPath, name, category, result.HasScriptMain, hash, result.Warnings));
}

Dictionary<string, string> syntaxErrors = BatchValidateJsSyntax(transpiledItems.Select(x => x.FullJsPath).ToList());

var manifestScripts = new List<object>();
var manifestHelpers = new List<object>();
int passed = 0;
int syntaxFailed = 0;

foreach (var item in transpiledItems)
{
    if (syntaxErrors.TryGetValue(item.FullJsPath, out string? err))
    {
        if (File.Exists(item.FullJsPath)) File.Delete(item.FullJsPath);
        syntaxFailed++;
        skipped++;
        reportEntries.Add(new { file = item.RelCs, status = "syntax_error", error = err });
        continue;
    }

    passed++;
    if (item.HasScriptMain)
    {
        manifestScripts.Add(new
        {
            id = item.RelJs,
            name = item.Name,
            category = item.Category,
            description = $"{item.Category}/{item.Name}",
            file = item.RelJs,
            hash = item.Hash
        });
    }
    else
    {
        manifestHelpers.Add(new
        {
            file = item.RelJs,
            hash = item.Hash
        });
    }
    reportEntries.Add(new { file = item.RelCs, status = "ok", runnable = item.HasScriptMain, warnings = item.Warnings });
}

var manifest = new
{
    version = DateTime.UtcNow.ToString("yyyy.MM.dd"),
    totalFiles = passed,
    runnableCount = manifestScripts.Count,
    scripts = manifestScripts,
    helpers = manifestHelpers
};
File.WriteAllText(
    Path.Combine(outputDir, "manifest.json"),
    JsonSerializer.Serialize(manifest, new JsonSerializerOptions { WriteIndented = true }));

if (writeReport)
{
    var report = new
    {
        total = csFiles.Count,
        passed,
        runnable = manifestScripts.Count,
        helpers = passed - manifestScripts.Count,
        skipped,
        syntaxFailed,
        entries = reportEntries
    };
    File.WriteAllText(
        Path.Combine(outputDir, "transpile_report.json"),
        JsonSerializer.Serialize(report, new JsonSerializerOptions { WriteIndented = true }));
}

Console.WriteLine($"[AQMS.Transpiler] Passed: {passed}/{csFiles.Count} (Runnable: {manifestScripts.Count}, Helpers: {manifestHelpers.Count}), Skipped: {skipped} (SyntaxErr: {syntaxFailed}) -> {outputDir}/manifest.json");
return passed > 0 || csFiles.Count == 0 ? 0 : 2;

static Dictionary<string, string> BatchValidateJsSyntax(List<string> jsPaths)
{
    var errors = new Dictionary<string, string>();
    if (jsPaths.Count == 0)
        return errors;

    const string jsc = "/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc";
    bool useJsc = File.Exists(jsc);
    string listFile = Path.Combine(Path.GetTempPath(), $"aqms_js_list_{Environment.ProcessId}.json");
    string checkerScript = Path.Combine(Path.GetTempPath(), $"aqms_js_check_{Environment.ProcessId}.js");
    try
    {
        File.WriteAllText(listFile, JsonSerializer.Serialize(jsPaths));
        if (useJsc)
        {
            File.WriteAllText(checkerScript, """
                const files = JSON.parse(read(arguments[0]));
                const errs = {};
                for (let i = 0; i < files.length; i++) {
                    const p = files[i];
                    try {
                        new Function(read(p));
                    } catch (e) {
                        errs[p] = String(e);
                    }
                }
                print(JSON.stringify(errs));
                """);

            var psi = new ProcessStartInfo(jsc)
            {
                RedirectStandardOutput = true,
                RedirectStandardError = true,
                UseShellExecute = false
            };
            psi.ArgumentList.Add(checkerScript);
            psi.ArgumentList.Add("--");
            psi.ArgumentList.Add(listFile);

            using var proc = Process.Start(psi);
            if (proc is null) return errors;
            string stdout = proc.StandardOutput.ReadToEnd();
            proc.WaitForExit(30000);
            if (!string.IsNullOrWhiteSpace(stdout))
            {
                var parsed = JsonSerializer.Deserialize<Dictionary<string, string>>(stdout.Trim());
                if (parsed is not null) return parsed;
            }
        }
        else
        {
            File.WriteAllText(checkerScript, """
                const fs = require("fs");
                const files = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
                const errs = {};
                for (let i = 0; i < files.length; i++) {
                    const p = files[i];
                    try {
                        new Function(fs.readFileSync(p, "utf8"));
                    } catch (e) {
                        errs[p] = String(e);
                    }
                }
                process.stdout.write(JSON.stringify(errs));
                """);

            var psi = new ProcessStartInfo("node")
            {
                RedirectStandardOutput = true,
                RedirectStandardError = true,
                UseShellExecute = false
            };
            psi.ArgumentList.Add(checkerScript);
            psi.ArgumentList.Add(listFile);

            using var proc = Process.Start(psi);
            if (proc is null) return errors;
            string stdout = proc.StandardOutput.ReadToEnd();
            proc.WaitForExit(30000);
            if (!string.IsNullOrWhiteSpace(stdout))
            {
                var parsed = JsonSerializer.Deserialize<Dictionary<string, string>>(stdout.Trim());
                if (parsed is not null) return parsed;
            }
        }
    }
    catch
    {
    }
    finally
    {
        try { File.Delete(listFile); } catch { }
        try { File.Delete(checkerScript); } catch { }
    }
    return errors;
}

sealed record TranspileResult(bool Success, string JsCode, bool HasScriptMain, List<string> Warnings);

static class RoslynJsTranspiler
{
    private static readonly string[] UnsupportedTokens =
    [
        "DllImport", "AssemblyLoadContext", "System.Diagnostics.Process"
    ];

    private static readonly HashSet<string> GlobalSingletonTypes = new(StringComparer.OrdinalIgnoreCase)
    {
        "IScriptInterface", "CoreBots"
    };

    private static readonly HashSet<string> JsReserved = new(StringComparer.Ordinal)
    {
        "function", "var", "let", "const", "delete", "export", "import", "debugger", "with", "yield", "arguments", "eval"
    };

    private static string SafeId(string name) => JsReserved.Contains(name) ? $"_{name}" : name;

    public static TranspileResult Transpile(string csSource, string relFileName)
    {
        var warnings = new List<string>();
        foreach (string tok in UnsupportedTokens)
        {
            if (csSource.Contains(tok, StringComparison.Ordinal))
                warnings.Add($"Unsupported native construct: {tok}");
        }
        if (warnings.Count > 0)
            return new TranspileResult(false, string.Empty, false, warnings);

        SyntaxTree tree = CSharpSyntaxTree.ParseText(csSource);
        CompilationUnitSyntax root = tree.GetCompilationUnitRoot();

        var sb = new StringBuilder();
        sb.AppendLine($"// Transpiled by AQMS Roslyn AST Transpiler from {relFileName}");

        var includes = new List<string>();
        foreach (SyntaxTrivia trivia in root.DescendantTrivia())
        {
            if (trivia.IsKind(SyntaxKind.SingleLineCommentTrivia))
            {
                string t = trivia.ToString().Trim();
                if (t.StartsWith("//cs_include ", StringComparison.OrdinalIgnoreCase))
                {
                    string inc = t["//cs_include ".Length..].Trim().Replace('\\', '/');
                    if (inc.StartsWith("Scripts/", StringComparison.OrdinalIgnoreCase))
                        inc = inc["Scripts/".Length..];
                    if (!inc.Equals("CoreBots.cs", StringComparison.OrdinalIgnoreCase) && inc.EndsWith(".cs", StringComparison.OrdinalIgnoreCase))
                    {
                        string incJs = Path.ChangeExtension(inc, ".js");
                        if (!includes.Contains(incJs))
                        {
                            includes.Add(incJs);
                            sb.AppendLine($"if (typeof Include === \"function\") Include({JsonSerializer.Serialize(incJs)});");
                        }
                    }
                }
            }
        }
        sb.AppendLine();

        foreach (EnumDeclarationSyntax en in root.DescendantNodes().OfType<EnumDeclarationSyntax>())
        {
            EmitEnum(en, sb);
        }

        var classes = root.DescendantNodes().OfType<ClassDeclarationSyntax>().ToList();
        if (classes.Count == 0)
            return new TranspileResult(false, string.Empty, false, ["No class declaration found"]);

        ClassDeclarationSyntax mainClass = classes.FirstOrDefault(c =>
            c.Members.OfType<MethodDeclarationSyntax>().Any(m => m.Identifier.Text == "ScriptMain"))
            ?? classes[0];

        bool hasScriptMain = mainClass.Members.OfType<MethodDeclarationSyntax>().Any(m => m.Identifier.Text == "ScriptMain");

        foreach (ClassDeclarationSyntax cls in classes)
        {
            EmitClass(cls, sb);
        }

        if (hasScriptMain)
        {
            string mainName = SafeId(mainClass.Identifier.Text);
            sb.AppendLine($"if (typeof __AQMS_INCLUDED__ === \"undefined\" || !__AQMS_INCLUDED__) {{");
            sb.AppendLine($"  const __inst = new {mainName}();");
            sb.AppendLine($"  if (typeof __inst.ScriptMain === \"function\") __inst.ScriptMain(Bot);");
            sb.AppendLine("}");
        }

        return new TranspileResult(true, sb.ToString(), hasScriptMain, warnings);
    }

    private static void EmitEnum(EnumDeclarationSyntax en, StringBuilder sb)
    {
        string name = SafeId(en.Identifier.Text);
        sb.Append($"var {name} = globalThis.{name} = {{ ");
        int nextVal = 0;
        var parts = new List<string>();
        foreach (EnumMemberDeclarationSyntax m in en.Members)
        {
            string mName = SafeId(m.Identifier.Text);
            if (m.EqualsValue is not null)
            {
                string expr = EmitExpr(m.EqualsValue.Value, null);
                parts.Add($"{mName}: {expr}");
                if (int.TryParse(expr, out int v)) nextVal = v + 1;
            }
            else
            {
                parts.Add($"{mName}: {nextVal++}");
            }
        }
        sb.Append(string.Join(", ", parts));
        sb.AppendLine(" };");
    }

    private static void EmitClass(ClassDeclarationSyntax cls, StringBuilder sb)
    {
        string clsName = SafeId(cls.Identifier.Text);

        var memberNames = new HashSet<string>(StringComparer.Ordinal);
        var methodNames = new HashSet<string>(StringComparer.Ordinal);
        foreach (FieldDeclarationSyntax f in cls.Members.OfType<FieldDeclarationSyntax>())
            foreach (VariableDeclaratorSyntax v in f.Declaration.Variables)
                memberNames.Add(v.Identifier.Text);
        foreach (EventFieldDeclarationSyntax ev in cls.Members.OfType<EventFieldDeclarationSyntax>())
            foreach (VariableDeclaratorSyntax v in ev.Declaration.Variables)
                memberNames.Add(v.Identifier.Text);
        foreach (PropertyDeclarationSyntax p in cls.Members.OfType<PropertyDeclarationSyntax>())
            memberNames.Add(p.Identifier.Text);
        foreach (MethodDeclarationSyntax m in cls.Members.OfType<MethodDeclarationSyntax>())
        {
            memberNames.Add(m.Identifier.Text);
            methodNames.Add(m.Identifier.Text);
        }

        sb.AppendLine($"var {clsName} = globalThis.{clsName} = class {clsName} {{");
        sb.AppendLine("  constructor() {");

        var propNames = new HashSet<string>(cls.Members.OfType<PropertyDeclarationSyntax>().Select(p => p.Identifier.Text), StringComparer.Ordinal);
        foreach (FieldDeclarationSyntax field in cls.Members.OfType<FieldDeclarationSyntax>())
        {
            string typeName = field.Declaration.Type.ToString();
            foreach (VariableDeclaratorSyntax v in field.Declaration.Variables)
            {
                string rawName = v.Identifier.Text;
                if (rawName.StartsWith('_') && propNames.Contains(rawName[1..]))
                    continue;
                string vName = SafeId(rawName);
                if (typeName == "IScriptInterface")
                {
                    sb.AppendLine($"    this.{vName} = Bot;");
                }
                else if (typeName == "CoreBots")
                {
                    sb.AppendLine($"    this.{vName} = Core;");
                }
                else if (v.Initializer is not null)
                {

                    if (v.Initializer.Value is ObjectCreationExpressionSyntax or ImplicitObjectCreationExpressionSyntax
                        && IsLikelyHelperClass(typeName))
                    {
                        continue;
                    }
                    sb.AppendLine($"    this.{vName} = {EmitTypedInit(typeName, v.Initializer.Value, memberNames, new HashSet<string>(StringComparer.Ordinal))};");
                }
                else if (!IsLikelyHelperClass(typeName))
                {
                    sb.AppendLine($"    this.{vName} = {DefaultValueForType(typeName)};");
                }
            }
        }

        foreach (PropertyDeclarationSyntax prop in cls.Members.OfType<PropertyDeclarationSyntax>())
        {
            string pName = SafeId(prop.Identifier.Text);
            string typeName = prop.Type.ToString();
            if (typeName == "IScriptInterface")
                sb.AppendLine($"    this.{pName} = Bot;");
            else if (typeName == "CoreBots")
                sb.AppendLine($"    this.{pName} = Core;");
            else if (prop.Initializer is not null && !IsLikelyHelperClass(typeName))
                sb.AppendLine($"    this.{pName} = {EmitExpr(prop.Initializer.Value, memberNames)};");
        }

        foreach (EventFieldDeclarationSyntax ev in cls.Members.OfType<EventFieldDeclarationSyntax>())
            foreach (VariableDeclaratorSyntax v in ev.Declaration.Variables)
                sb.AppendLine($"    this.{SafeId(v.Identifier.Text)} = null;");

        sb.AppendLine("  }");

        foreach (FieldDeclarationSyntax field in cls.Members.OfType<FieldDeclarationSyntax>())
        {
            string typeName = field.Declaration.Type.ToString();
            if (!IsLikelyHelperClass(typeName)) continue;
            string cleanType = CleanTypeName(typeName);
            foreach (VariableDeclaratorSyntax v in field.Declaration.Variables)
            {
                string rawName = v.Identifier.Text;
                if (rawName.StartsWith('_') && propNames.Contains(rawName[1..])) continue;
                string vName = SafeId(rawName);
                sb.AppendLine($"  get {vName}() {{ return __singleton({JsonSerializer.Serialize(cleanType)}); }}");
                sb.AppendLine($"  set {vName}(_v) {{}}");
            }
        }

        foreach (PropertyDeclarationSyntax prop in cls.Members.OfType<PropertyDeclarationSyntax>())
        {
            string typeName = prop.Type.ToString();
            if (typeName is "IScriptInterface" or "CoreBots") continue;
            if (prop.Initializer is not null && !IsLikelyHelperClass(typeName)) continue;

            string pName = SafeId(prop.Identifier.Text);
            string cleanType = CleanTypeName(typeName);
            if (IsLikelyHelperClass(typeName))
            {
                sb.AppendLine($"  get {pName}() {{ return __singleton({JsonSerializer.Serialize(cleanType)}); }}");
                sb.AppendLine($"  set {pName}(_v) {{}}");
            }
            else if (prop.ExpressionBody is not null)
            {
                sb.AppendLine($"  get {pName}() {{ return {EmitExpr(prop.ExpressionBody.Expression, memberNames)}; }}");
                sb.AppendLine($"  set {pName}(_v) {{}}");
            }
            else
            {
                var getter = prop.AccessorList?.Accessors.FirstOrDefault(a => a.IsKind(SyntaxKind.GetAccessorDeclaration));
                if (getter?.ExpressionBody is not null)
                {
                    sb.AppendLine($"  get {pName}() {{ return {EmitExpr(getter.ExpressionBody.Expression, memberNames)}; }}");
                    sb.AppendLine($"  set {pName}(_v) {{}}");
                }
                else
                {
                    sb.AppendLine($"  get {pName}() {{ return this.__p_{pName} ?? {DefaultValueForType(typeName)}; }}");
                    sb.AppendLine($"  set {pName}(v) {{ this.__p_{pName} = v; }}");
                }
            }
        }

        var methodsByName = cls.Members
            .OfType<MethodDeclarationSyntax>()
            .GroupBy(m => m.Identifier.Text);

        foreach (var grp in methodsByName)
        {
            var overloads = grp.ToList();
            string mName = SafeId(grp.Key);
            if (overloads.Count == 1)
            {
                EmitSingleMethod(overloads[0], mName, memberNames, methodNames, sb);
            }
            else
            {
                for (int oi = 0; oi < overloads.Count; oi++)
                {
                    EmitSingleMethod(overloads[oi], $"__ov_{mName}_{oi}", memberNames, methodNames, sb);
                }
                sb.AppendLine($"  {mName}(...__a) {{");
                sb.AppendLine("    const __n = __a.length;");

                var indexed = overloads
                    .Select((m, oi) =>
                    {
                        var ps = m.ParameterList.Parameters;
                        int minArgs = ps.Count(p => p.Default is null && !p.Modifiers.Any(SyntaxKind.ParamsKeyword));
                        int maxArgs = ps.Any(p => p.Modifiers.Any(SyntaxKind.ParamsKeyword)) ? 99 : ps.Count;
                        string firstType = ps.Count > 0 ? ps[0].Type?.ToString() ?? "" : "";
                        return (oi, minArgs, maxArgs, firstType);
                    })
                    .OrderBy(x => x.maxArgs)
                    .ThenByDescending(x => x.minArgs)
                    .ToList();
                var withChecks = indexed.Select(ov =>
                {
                    string typeCheck = "";
                    string ft = ov.firstType.TrimEnd('?');
                    if (ft.EndsWith("[]") || ft.StartsWith("List<") || ft.StartsWith("IEnumerable<") || ft.StartsWith("HashSet<") || ft.StartsWith("ICollection<"))
                        typeCheck = " && Array.isArray(__a[0])";
                    else if (ft is "int" or "Int32" or "long" or "double" or "float")
                        typeCheck = " && typeof __a[0] === \"number\"";
                    else if (ft is "string" or "String")
                        typeCheck = " && typeof __a[0] === \"string\"";
                    else if (ft is "bool" or "Boolean")
                        typeCheck = " && typeof __a[0] === \"boolean\"";
                    return (ov, typeCheck);
                }).ToList();
                foreach (var (ov, typeCheck) in withChecks.Where(x => x.typeCheck.Length > 0))
                {
                    sb.AppendLine($"    if (__n >= {ov.minArgs} && __n <= {ov.maxArgs}{typeCheck}) return this.__ov_{mName}_{ov.oi}(...__a);");
                }
                foreach (var ov in indexed)
                {
                    sb.AppendLine($"    if (__n >= {ov.minArgs} && __n <= {ov.maxArgs}) return this.__ov_{mName}_{ov.oi}(...__a);");
                }
                int fallbackIdx = overloads.Select((m, oi) => (m, oi)).OrderByDescending(x => x.m.ParameterList.Parameters.Count).First().oi;
                sb.AppendLine($"    return this.__ov_{mName}_{fallbackIdx}(...__a);");
                sb.AppendLine("  }");
            }
        }

        sb.AppendLine("};");

        foreach (EnumDeclarationSyntax nestedEnum in cls.Members.OfType<EnumDeclarationSyntax>())
        {
            string eName = SafeId(nestedEnum.Identifier.Text);
            sb.AppendLine($"{clsName}.{eName} = {eName};");
            sb.AppendLine($"{clsName}.prototype.{eName} = {eName};");
        }

        foreach (var grp in methodsByName)
        {
            if (grp.Any(m => m.Modifiers.Any(SyntaxKind.StaticKeyword)))
            {
                string mName = SafeId(grp.Key);
                sb.AppendLine($"{clsName}.{mName} = (...__a) => __singleton({JsonSerializer.Serialize(clsName)}).{mName}(...__a);");
            }
        }
        sb.AppendLine();
    }

    private static void EmitSingleMethod(MethodDeclarationSyntax method, string mName, HashSet<string> memberNames, HashSet<string> methodNames, StringBuilder sb)
    {
        var localScope = new HashSet<string>(StringComparer.Ordinal);
        var paramList = new List<string>();
        foreach (ParameterSyntax p in method.ParameterList.Parameters)
        {
            string pn = SafeId(p.Identifier.Text);
            localScope.Add(p.Identifier.Text);
            paramList.Add(p.Default is not null
                ? $"{pn} = {EmitExpr(p.Default.Value, memberNames, localScope)}"
                : pn);
        }

        var localFnParams = new Dictionary<string, List<(string Name, string DefaultExpr)>>(StringComparer.Ordinal);
        foreach (var lf in method.DescendantNodes().OfType<LocalFunctionStatementSyntax>())
        {
            var plist = new List<(string, string)>();
            foreach (var p in lf.ParameterList.Parameters)
            {
                string def = p.Default is not null ? EmitExpr(p.Default.Value, memberNames, localScope) : "undefined";
                plist.Add((p.Identifier.Text, def));
            }
            localFnParams[lf.Identifier.Text] = plist;
        }

        bool hasLocalFns = localFnParams.Count > 0;
        sb.AppendLine($"  {mName}({string.Join(", ", paramList)}) {{");
        if (hasLocalFns)
        {
            sb.AppendLine("    const __self = this;");
        }

        var inlineDeclNames = new HashSet<string>(StringComparer.Ordinal);
        foreach (var d in method.DescendantNodes().OfType<DeclarationExpressionSyntax>())
        {
            if (d.Designation is SingleVariableDesignationSyntax sv)
            {
                string n = sv.Identifier.Text;
                if (n != "_" && !localScope.Contains(n) && inlineDeclNames.Add(n))
                {
                    localScope.Add(n);
                    sb.AppendLine($"    let {SafeId(n)} = null;");
                }
            }
        }
        foreach (var dp in method.DescendantNodes().OfType<DeclarationPatternSyntax>())
        {
            if (dp.Designation is SingleVariableDesignationSyntax sv)
            {
                string n = sv.Identifier.Text;
                if (n != "_" && !localScope.Contains(n) && inlineDeclNames.Add(n))
                {
                    localScope.Add(n);
                    sb.AppendLine($"    let {SafeId(n)} = null;");
                }
            }
        }
        if (method.Body is not null)
        {
            foreach (StatementSyntax stmt in method.Body.Statements)
                EmitStatement(stmt, sb, 2, memberNames, localScope, "this", methodNames, localFnParams);
        }
        else if (method.ExpressionBody is not null)
        {
            sb.AppendLine($"    return {EmitExpr(method.ExpressionBody.Expression, memberNames, localScope, "this", methodNames, localFnParams)};");
        }
        sb.AppendLine("  }");
    }

    private static string EmitTypedInit(string declaredType, ExpressionSyntax initExpr, HashSet<string>? members, HashSet<string> locals, string thisRef = "this", HashSet<string>? methodNames = null, Dictionary<string, List<(string Name, string DefaultExpr)>>? localFnParams = null)
    {
        if (initExpr is ImplicitObjectCreationExpressionSyntax imp)
        {
            return EmitObjectCreation(declaredType, imp.ArgumentList, imp.Initializer, members, locals, thisRef, methodNames, localFnParams);
        }
        return EmitExpr(initExpr, members, locals, thisRef, methodNames, localFnParams);
    }

    private static void EmitStatement(StatementSyntax stmt, StringBuilder sb, int indent, HashSet<string>? members, HashSet<string> locals, string thisRef = "this", HashSet<string>? methodNames = null, Dictionary<string, List<(string Name, string DefaultExpr)>>? localFnParams = null)
    {
        string pad = new(' ', indent * 2);
        switch (stmt)
        {
            case BlockSyntax block:
                sb.AppendLine($"{pad}{{");
                var blockLocals = new HashSet<string>(locals, StringComparer.Ordinal);
                foreach (StatementSyntax s in block.Statements)
                    EmitStatement(s, sb, indent + 1, members, blockLocals, thisRef, methodNames, localFnParams);
                sb.AppendLine($"{pad}}}");
                break;

            case LocalDeclarationStatementSyntax local:
                {
                    string declType = local.Declaration.Type.ToString();
                    foreach (VariableDeclaratorSyntax v in local.Declaration.Variables)
                    {
                        locals.Add(v.Identifier.Text);
                        string vn = SafeId(v.Identifier.Text);
                        string init = v.Initializer is not null
                            ? EmitTypedInit(declType, v.Initializer.Value, members, locals, thisRef, methodNames, localFnParams)
                            : DefaultValueForType(declType);
                        sb.AppendLine($"{pad}let {vn} = {init};");
                    }
                    break;
                }

            case LocalFunctionStatementSyntax lf:
                {
                    locals.Add(lf.Identifier.Text);
                    string fn = SafeId(lf.Identifier.Text);
                    var lfLocals = new HashSet<string>(locals, StringComparer.Ordinal);
                    var ps = lf.ParameterList.Parameters.Select(p =>
                    {
                        lfLocals.Add(p.Identifier.Text);
                        return p.Default is not null
                            ? $"{SafeId(p.Identifier.Text)} = {EmitExpr(p.Default.Value, members, lfLocals, "__self", methodNames, localFnParams)}"
                            : SafeId(p.Identifier.Text);
                    });

                    sb.AppendLine($"{pad}function {fn}({string.Join(", ", ps)}) {{");
                    if (lf.Body is not null)
                    {
                        foreach (StatementSyntax s in lf.Body.Statements)
                            EmitStatement(s, sb, indent + 1, members, lfLocals, "__self", methodNames, localFnParams);
                    }
                    else if (lf.ExpressionBody is not null)
                    {
                        sb.AppendLine($"{pad}  return {EmitExpr(lf.ExpressionBody.Expression, members, lfLocals, "__self", methodNames, localFnParams)};");
                    }
                    sb.AppendLine($"{pad}}}");
                }
                break;

            case ExpressionStatementSyntax exprStmt:
                string emitted = EmitExpr(exprStmt.Expression, members, locals, thisRef, methodNames, localFnParams);
                if (!string.IsNullOrWhiteSpace(emitted))
                    sb.AppendLine($"{pad}{emitted};");
                break;

            case IfStatementSyntax ifStmt:
                sb.AppendLine($"{pad}if ({EmitExpr(ifStmt.Condition, members, locals, thisRef, methodNames, localFnParams)}) {{");
                EmitBodyOrSingle(ifStmt.Statement, sb, indent + 1, members, locals, thisRef, methodNames, localFnParams);
                sb.Append($"{pad}}}");
                if (ifStmt.Else is not null)
                {
                    sb.AppendLine(" else {");
                    EmitBodyOrSingle(ifStmt.Else.Statement, sb, indent + 1, members, locals, thisRef, methodNames, localFnParams);
                    sb.AppendLine($"{pad}}}");
                }
                else
                {
                    sb.AppendLine();
                }
                break;

            case WhileStatementSyntax whileStmt:
                sb.AppendLine($"{pad}while ({EmitExpr(whileStmt.Condition, members, locals, thisRef, methodNames, localFnParams)}) {{");
                EmitBodyOrSingle(whileStmt.Statement, sb, indent + 1, members, locals, thisRef, methodNames, localFnParams);
                sb.AppendLine($"{pad}}}");
                break;

            case DoStatementSyntax doStmt:
                sb.AppendLine($"{pad}do {{");
                EmitBodyOrSingle(doStmt.Statement, sb, indent + 1, members, locals, thisRef, methodNames, localFnParams);
                sb.AppendLine($"{pad}}} while ({EmitExpr(doStmt.Condition, members, locals, thisRef, methodNames, localFnParams)});");
                break;

            case ForStatementSyntax forStmt:
                {
                    var forLocals = new HashSet<string>(locals, StringComparer.Ordinal);
                    string initPart;
                    if (forStmt.Declaration is not null)
                    {
                        var decls = new List<string>();
                        foreach (VariableDeclaratorSyntax v in forStmt.Declaration.Variables)
                        {
                            forLocals.Add(v.Identifier.Text);
                            decls.Add($"{SafeId(v.Identifier.Text)} = {(v.Initializer is not null ? EmitExpr(v.Initializer.Value, members, forLocals, thisRef, methodNames, localFnParams) : "0")}");
                        }
                        initPart = "let " + string.Join(", ", decls);
                    }
                    else
                    {
                        initPart = string.Join(", ", forStmt.Initializers.Select(i => EmitExpr(i, members, forLocals, thisRef, methodNames, localFnParams)));
                    }
                    string condPart = forStmt.Condition is not null ? EmitExpr(forStmt.Condition, members, forLocals, thisRef, methodNames, localFnParams) : "";
                    string incPart = string.Join(", ", forStmt.Incrementors.Select(i => EmitExpr(i, members, forLocals, thisRef, methodNames, localFnParams)));
                    sb.AppendLine($"{pad}for ({initPart}; {condPart}; {incPart}) {{");
                    EmitBodyOrSingle(forStmt.Statement, sb, indent + 1, members, forLocals, thisRef, methodNames, localFnParams);
                    sb.AppendLine($"{pad}}}");
                }
                break;

            case ForEachStatementSyntax feStmt:
                {
                    var feLocals = new HashSet<string>(locals, StringComparer.Ordinal);
                    feLocals.Add(feStmt.Identifier.Text);
                    sb.AppendLine($"{pad}for (const {SafeId(feStmt.Identifier.Text)} of __iter({EmitExpr(feStmt.Expression, members, locals, thisRef, methodNames, localFnParams)})) {{");
                    EmitBodyOrSingle(feStmt.Statement, sb, indent + 1, members, feLocals, thisRef, methodNames, localFnParams);
                    sb.AppendLine($"{pad}}}");
                }
                break;

            case ForEachVariableStatementSyntax fevStmt:
                {
                    var feLocals = new HashSet<string>(locals, StringComparer.Ordinal);
                    string vStr = EmitDesignation(fevStmt.Variable, feLocals);
                    sb.AppendLine($"{pad}for (const {vStr} of __iter({EmitExpr(fevStmt.Expression, members, locals, thisRef, methodNames, localFnParams)})) {{");
                    EmitBodyOrSingle(fevStmt.Statement, sb, indent + 1, members, feLocals, thisRef, methodNames, localFnParams);
                    sb.AppendLine($"{pad}}}");
                }
                break;

            case SwitchStatementSyntax swStmt:
                sb.AppendLine($"{pad}switch ({EmitExpr(swStmt.Expression, members, locals, thisRef, methodNames, localFnParams)}) {{");
                foreach (SwitchSectionSyntax sec in swStmt.Sections)
                {
                    foreach (SwitchLabelSyntax lbl in sec.Labels)
                    {
                        if (lbl is CaseSwitchLabelSyntax c)
                            sb.AppendLine($"{pad}  case {EmitExpr(c.Value, members, locals, thisRef, methodNames, localFnParams)}:");
                        else if (lbl is CasePatternSwitchLabelSyntax cp && cp.Pattern is ConstantPatternSyntax cpat)
                            sb.AppendLine($"{pad}  case {EmitExpr(cpat.Expression, members, locals, thisRef, methodNames, localFnParams)}:");
                        else
                            sb.AppendLine($"{pad}  default:");
                    }
                    var secLocals = new HashSet<string>(locals, StringComparer.Ordinal);
                    foreach (StatementSyntax s in sec.Statements)
                        EmitStatement(s, sb, indent + 2, members, secLocals, thisRef, methodNames, localFnParams);
                }
                sb.AppendLine($"{pad}}}");
                break;

            case TryStatementSyntax tryStmt:
                sb.AppendLine($"{pad}try {{");
                EmitBodyOrSingle(tryStmt.Block, sb, indent + 1, members, locals, thisRef, methodNames, localFnParams);
                sb.Append($"{pad}}}");
                if (tryStmt.Catches.Count > 0)
                {
                    CatchClauseSyntax first = tryStmt.Catches[0];
                    string errName = first.Declaration?.Identifier.Text;
                    if (string.IsNullOrWhiteSpace(errName)) errName = "_err";
                    var cLocals = new HashSet<string>(locals, StringComparer.Ordinal) { errName };
                    sb.AppendLine($" catch ({SafeId(errName)}) {{");
                    EmitBodyOrSingle(first.Block, sb, indent + 1, members, cLocals, thisRef, methodNames, localFnParams);
                    sb.Append($"{pad}}}");
                }
                if (tryStmt.Finally is not null)
                {
                    sb.AppendLine(" finally {");
                    EmitBodyOrSingle(tryStmt.Finally.Block, sb, indent + 1, members, locals, thisRef, methodNames, localFnParams);
                    sb.Append($"{pad}}}");
                }
                sb.AppendLine();
                break;

            case UsingStatementSyntax usingStmt:
                {
                    var uLocals = new HashSet<string>(locals, StringComparer.Ordinal);
                    if (usingStmt.Declaration is not null)
                    {
                        foreach (VariableDeclaratorSyntax v in usingStmt.Declaration.Variables)
                        {
                            uLocals.Add(v.Identifier.Text);
                            sb.AppendLine($"{pad}let {SafeId(v.Identifier.Text)} = {(v.Initializer is not null ? EmitExpr(v.Initializer.Value, members, uLocals, thisRef, methodNames, localFnParams) : "null")};");
                        }
                    }
                    EmitBodyOrSingle(usingStmt.Statement, sb, indent, members, uLocals, thisRef, methodNames, localFnParams);
                }
                break;

            case LockStatementSyntax lockStmt:
                EmitBodyOrSingle(lockStmt.Statement, sb, indent, members, locals, thisRef, methodNames, localFnParams);
                break;

            case ReturnStatementSyntax retStmt:
                sb.AppendLine(retStmt.Expression is not null
                    ? $"{pad}return {EmitExpr(retStmt.Expression, members, locals, thisRef, methodNames, localFnParams)};"
                    : $"{pad}return;");
                break;

            case ThrowStatementSyntax throwStmt:
                sb.AppendLine(throwStmt.Expression is not null
                    ? $"{pad}throw {EmitExpr(throwStmt.Expression, members, locals, thisRef, methodNames, localFnParams)};"
                    : $"{pad}throw new Error(\"rethrow\");");
                break;

            case BreakStatementSyntax:
                sb.AppendLine($"{pad}break;");
                break;

            case ContinueStatementSyntax:
                sb.AppendLine($"{pad}continue;");
                break;

            case LabeledStatementSyntax lblStmt:
                EmitStatement(lblStmt.Statement, sb, indent, members, locals, thisRef, methodNames, localFnParams);
                break;

            case EmptyStatementSyntax:
                break;

            default:
                sb.AppendLine($"{pad}/* [skipped: {stmt.Kind()}] */");
                break;
        }
    }

    private static string EmitDesignation(ExpressionSyntax expr, HashSet<string> locals)
    {
        if (expr is DeclarationExpressionSyntax decl)
        {
            if (decl.Designation is SingleVariableDesignationSyntax sv)
            {
                locals.Add(sv.Identifier.Text);
                return SafeId(sv.Identifier.Text);
            }
            if (decl.Designation is ParenthesizedVariableDesignationSyntax pv)
            {
                var names = pv.Variables.Select(v =>
                {
                    string n = v is SingleVariableDesignationSyntax s ? s.Identifier.Text : "_";
                    locals.Add(n);
                    return SafeId(n);
                });
                return "[" + string.Join(", ", names) + "]";
            }
        }
        return "_item";
    }

    private static void EmitBodyOrSingle(StatementSyntax stmt, StringBuilder sb, int indent, HashSet<string>? members, HashSet<string> locals, string thisRef = "this", HashSet<string>? methodNames = null, Dictionary<string, List<(string Name, string DefaultExpr)>>? localFnParams = null)
    {
        var innerLocals = new HashSet<string>(locals, StringComparer.Ordinal);
        if (stmt is BlockSyntax b)
        {
            foreach (StatementSyntax inner in b.Statements)
                EmitStatement(inner, sb, indent, members, innerLocals, thisRef, methodNames, localFnParams);
        }
        else
        {
            EmitStatement(stmt, sb, indent, members, innerLocals, thisRef, methodNames, localFnParams);
        }
    }

    private static string EmitExprWithCondRoot(ExpressionSyntax expr, string rootVar, HashSet<string>? members, HashSet<string> locals, string thisRef, HashSet<string>? methodNames, Dictionary<string, List<(string Name, string DefaultExpr)>>? localFnParams)
    {
        return EmitExpr(expr, members, locals, thisRef, methodNames, localFnParams, rootVar);
    }

    private static string EmitExpr(ExpressionSyntax expr, HashSet<string>? members, HashSet<string>? locals = null, string thisRef = "this", HashSet<string>? methodNames = null, Dictionary<string, List<(string Name, string DefaultExpr)>>? localFnParams = null, string? condRoot = null)
    {
        locals ??= [];
        switch (expr)
        {
            case PredefinedTypeSyntax pt:
                return pt.Keyword.Text;

            case GenericNameSyntax gn:
                {
                    string raw = gn.Identifier.Text;
                    if (!locals.Contains(raw) && members is not null && members.Contains(raw))
                        return $"{thisRef}.{SafeId(raw)}";
                    return SafeId(raw);
                }

            case LiteralExpressionSyntax lit:
                return EmitLiteral(lit);

            case IdentifierNameSyntax id:
                {
                    string raw = id.Identifier.Text;
                    if (raw == "Bot") return "Bot";
                    if (raw == "Core") return "Core";
                    if (!locals.Contains(raw) && members is not null && members.Contains(raw))
                        return $"{thisRef}.{SafeId(raw)}";
                    return SafeId(raw);
                }

            case ThisExpressionSyntax:
                return thisRef;

            case BaseExpressionSyntax:
                return thisRef;

            case ParenthesizedExpressionSyntax paren:
                return $"({EmitExpr(paren.Expression, members, locals, thisRef, methodNames, localFnParams)})";

            case PrefixUnaryExpressionSyntax pre:
                if (pre.OperatorToken.Text == "^")
                    return $"({EmitExpr(pre.Operand, members, locals, thisRef, methodNames, localFnParams)})";
                return $"{pre.OperatorToken.Text}{EmitExpr(pre.Operand, members, locals, thisRef, methodNames, localFnParams)}";

            case PostfixUnaryExpressionSyntax post:
                if (post.OperatorToken.Text == "!")
                    return EmitExpr(post.Operand, members, locals, thisRef, methodNames, localFnParams);
                return $"{EmitExpr(post.Operand, members, locals, thisRef, methodNames, localFnParams)}{post.OperatorToken.Text}";

            case BinaryExpressionSyntax bin:
                {
                    if (bin.IsKind(SyntaxKind.AsExpression))
                        return EmitExpr(bin.Left, members, locals, thisRef, methodNames, localFnParams);
                    if (bin.IsKind(SyntaxKind.IsExpression))
                        return $"({EmitExpr(bin.Left, members, locals, thisRef, methodNames, localFnParams)} != null)";
                    string leftExpr = EmitExpr(bin.Left, members, locals, thisRef, methodNames, localFnParams);
                    string rightExpr = EmitExpr(bin.Right, members, locals, thisRef, methodNames, localFnParams);
                    bool cmpNull = leftExpr == "null" || rightExpr == "null";
                    string op = bin.OperatorToken.Text switch
                    {
                        "==" => cmpNull ? "==" : "===",
                        "!=" => cmpNull ? "!=" : "!==",
                        _ => bin.OperatorToken.Text
                    };
                    return $"({leftExpr} {op} {rightExpr})";
                }

            case ConditionalExpressionSyntax cond:
                return $"({EmitExpr(cond.Condition, members, locals, thisRef, methodNames, localFnParams)} ? {EmitExpr(cond.WhenTrue, members, locals, thisRef, methodNames, localFnParams)} : {EmitExpr(cond.WhenFalse, members, locals, thisRef, methodNames, localFnParams)})";

            case AssignmentExpressionSyntax assign:
                {
                    string right = EmitExpr(assign.Right, members, locals, thisRef, methodNames, localFnParams);
                    if (assign.Left is IdentifierNameSyntax lhsId && lhsId.Identifier.Text == "_")
                        return $"void ({right})";
                    if (assign.Left is DeclarationExpressionSyntax)
                        return $"void ({right})";
                    if (assign.Left is TupleExpressionSyntax lhsTup)
                    {
                        var targets = lhsTup.Arguments.Select(a =>
                            a.Expression is IdentifierNameSyntax tid && tid.Identifier.Text != "_"
                                ? EmitExpr(tid, members, locals, thisRef, methodNames, localFnParams)
                                : "").ToList();
                        if (targets.All(t => !string.IsNullOrEmpty(t) && !t.EndsWith(")") && t != "null"))
                            return $"([{string.Join(", ", targets)}] = {right})";
                        return $"void ({right})";
                    }
                    string left = EmitExpr(assign.Left, members, locals, thisRef, methodNames, localFnParams);
                    if (left == "Bot.Options.DisableFX") return $"Bot.Options.DisableFX({right})";
                    if (left == "Bot.Options.LagKiller") return $"Bot.Options.LagKiller({right})";
                    if (left == "Bot.Options.HidePlayers") return $"Bot.Options.HidePlayers({right})";
                    if (left == "Bot.Options.InfiniteAttackRange") return right == "true" ? "Bot.Options.InfiniteRange()" : "void 0";
                    if (left == "Bot.Options.SkipCutscenes") return right == "true" ? "Bot.Options.SkipCutscenes()" : "void 0";
                    if (left == "null" || left.EndsWith(")") || left.StartsWith("(") || left.StartsWith("["))
                        return $"void ({right})";
                    if (assign.OperatorToken.Text == "??=") return $"({left} = {left} ?? {right})";
                    if (assign.OperatorToken.Text == "+=" && left.Contains(".")) return $"({left} += {right})";
                    return $"({left} {assign.OperatorToken.Text} {right})";
                }

            case CastExpressionSyntax cast:
                return EmitExpr(cast.Expression, members, locals, thisRef, methodNames, localFnParams);

            case DefaultExpressionSyntax:
                return "null";

            case TypeOfExpressionSyntax typeOf:
                return JsonSerializer.Serialize(typeOf.Type.ToString());

            case IsPatternExpressionSyntax isPat:
                {
                    string left = EmitExpr(isPat.Expression, members, locals, thisRef, methodNames, localFnParams);
                    return EmitPatternCheck(left, isPat.Pattern, members, locals, thisRef, methodNames, localFnParams);
                }

            case ConditionalAccessExpressionSyntax condAcc:
                {
                    string left = EmitExpr(condAcc.Expression, members, locals, thisRef, methodNames, localFnParams, condRoot);

                    if (condAcc.WhenNotNull is MemberBindingExpressionSyntax leafMb)
                        return $"({left}?.{SafeId(leafMb.Name.Identifier.Text)})";
                    if (condAcc.WhenNotNull is ElementBindingExpressionSyntax leafEb)
                    {
                        var ebArgs = leafEb.ArgumentList.Arguments.Select(a => EmitExpr(a.Expression, members, locals, thisRef, methodNames, localFnParams));
                        return $"({left}?.[{string.Join(", ", ebArgs)}])";
                    }

                    string body = EmitExprWithCondRoot(condAcc.WhenNotNull, "__c", members, locals, thisRef, methodNames, localFnParams);
                    return $"((__c => __c == null ? null : {body})({left}))";
                }

            case MemberBindingExpressionSyntax mb:
                return condRoot is not null
                    ? $"{condRoot}.{SafeId(mb.Name.Identifier.Text)}"
                    : SafeId(mb.Name.Identifier.Text);

            case ElementBindingExpressionSyntax eb:
                {
                    var ebArgs = eb.ArgumentList.Arguments.Select(a => EmitExpr(a.Expression, members, locals, thisRef, methodNames, localFnParams));
                    return condRoot is not null
                        ? $"{condRoot}[{string.Join(", ", ebArgs)}]"
                        : $"[{string.Join(", ", ebArgs)}]";
                }

            case MemberAccessExpressionSyntax mem:
                {
                    string left = EmitExpr(mem.Expression, members, locals, thisRef, methodNames, localFnParams, condRoot);
                    string name = mem.Name.Identifier.Text;
                    string full = $"{left}.{name}";
                    return full switch
                    {
                        "Bot.ShouldExit" => "Bot.ShouldStop()",
                        "Bot.Player.LoggedIn" or "Bot.Player.Loaded" or "Bot.Player.Playing" => "Bot.Player.IsLoggedIn()",
                        "Bot.Player.Username" => "Bot.Player.Username()",
                        "Bot.Player.Alive" => "Bot.Player.Alive()",
                        "Bot.Player.InCombat" => "Bot.Player.InCombat()",
                        "Bot.Player.Health" => "Bot.Player.HP()",
                        "Bot.Player.MaxHealth" => "Bot.Player.MaxHP()",
                        "Bot.Player.Mana" => "Bot.Player.MP()",
                        "Bot.Player.MaxMana" => "Bot.Player.MaxMP()",
                        "Bot.Player.Cell" => "Bot.Player.Cell()",
                        "Bot.Player.Pad" => "Bot.Player.Pad()",
                        "Bot.Player.Level" => "Bot.Player.Level()",
                        "Bot.Player.Gold" => "Bot.Player.Gold()",
                        "Bot.Player.IsMember" => "Bot.Player.IsMember()",
                        "Bot.Map.Name" => "Bot.Map.Name()",
                        "Bot.Map.Loaded" => "true",
                        "string.Empty" or "String.Empty" => "\"\"",
                        "Environment.NewLine" => "\"\\n\"",
                        "int.MaxValue" or "Int32.MaxValue" => "2147483647",
                        "int.MinValue" or "Int32.MinValue" => "-2147483648",
                        _ when name == "HasValue" => $"({left} != null)",
                        _ when name is "Length" or "Count" => $"{left}.length",
                        _ => $"{left}.{SafeId(name)}"
                    };
                }

            case InvocationExpressionSyntax inv:
                return EmitInvocation(inv, members, locals, thisRef, methodNames, localFnParams, condRoot);

            case InterpolatedStringExpressionSyntax interp:
                {
                    var isb = new StringBuilder("`");
                    foreach (InterpolatedStringContentSyntax content in interp.Contents)
                    {
                        if (content is InterpolatedStringTextSyntax txt)
                        {
                            string s = txt.TextToken.ValueText
                                .Replace("\\", "\\\\")
                                .Replace("`", "\\`")
                                .Replace("${", "\\${")
                                .Replace("\r", "")
                                .Replace("\n", "\\n");
                            isb.Append(s);
                        }
                        else if (content is InterpolationSyntax hole)
                        {
                            isb.Append("${").Append(EmitExpr(hole.Expression, members, locals, thisRef, methodNames, localFnParams)).Append('}');
                        }
                    }
                    isb.Append('`');
                    return isb.ToString();
                }

            case SimpleLambdaExpressionSyntax sl:
                {
                    string pn = SafeId(sl.Parameter.Identifier.Text);
                    var lamLocals = new HashSet<string>(locals, StringComparer.Ordinal) { sl.Parameter.Identifier.Text };
                    return EmitLambdaBody(pn, sl.Body, members, lamLocals, thisRef, methodNames, localFnParams);
                }

            case ParenthesizedLambdaExpressionSyntax pl:
                {
                    var lamLocals = new HashSet<string>(locals, StringComparer.Ordinal);
                    var ps = pl.ParameterList.Parameters.Select(p =>
                    {
                        lamLocals.Add(p.Identifier.Text);
                        return SafeId(p.Identifier.Text);
                    });
                    return EmitLambdaBody($"({string.Join(", ", ps)})", pl.Body, members, lamLocals, thisRef, methodNames, localFnParams);
                }

            case SwitchExpressionSyntax swExpr:
                {
                    string target = EmitExpr(swExpr.GoverningExpression, members, locals, thisRef, methodNames, localFnParams);
                    string res = "null";
                    for (int i = swExpr.Arms.Count - 1; i >= 0; i--)
                    {
                        SwitchExpressionArmSyntax arm = swExpr.Arms[i];
                        string val = EmitExpr(arm.Expression, members, locals, thisRef, methodNames, localFnParams);
                        if (arm.Pattern is DiscardPatternSyntax)
                        {
                            res = val;
                        }
                        else
                        {
                            string cond = EmitPatternCheck(target, arm.Pattern, members, locals, thisRef, methodNames, localFnParams);
                            res = $"({cond} ? {val} : {res})";
                        }
                    }
                    return res;
                }

            case TupleExpressionSyntax tup:
                return "[" + string.Join(", ", tup.Arguments.Select(a => EmitExpr(a.Expression, members, locals, thisRef, methodNames, localFnParams))) + "]";

            case ArrayCreationExpressionSyntax arr:
                return arr.Initializer is not null
                    ? "[" + string.Join(", ", arr.Initializer.Expressions.Select(e => EmitExpr(e, members, locals, thisRef, methodNames, localFnParams))) + "]"
                    : "[]";

            case ImplicitArrayCreationExpressionSyntax impArr:
                return "[" + string.Join(", ", impArr.Initializer.Expressions.Select(e => EmitExpr(e, members, locals, thisRef, methodNames, localFnParams))) + "]";

            case CollectionExpressionSyntax col:
                return "[" + string.Join(", ", col.Elements.OfType<ExpressionElementSyntax>().Select(e => EmitExpr(e.Expression, members, locals, thisRef, methodNames, localFnParams))) + "]";

            case InitializerExpressionSyntax initExpr:
                return EmitInitializer(initExpr, members, locals, thisRef, methodNames, localFnParams);

            case ElementAccessExpressionSyntax elem:
                {
                    string recv = EmitExpr(elem.Expression, members, locals, thisRef, methodNames, localFnParams, condRoot);
                    if (elem.ArgumentList.Arguments.Count == 1
                        && elem.ArgumentList.Arguments[0].Expression is RangeExpressionSyntax rangeExpr)
                    {
                        string startStr = "0";
                        if (rangeExpr.LeftOperand is PrefixUnaryExpressionSyntax lp && lp.OperatorToken.Text == "^")
                            startStr = $"-({EmitExpr(lp.Operand, members, locals, thisRef, methodNames, localFnParams)})";
                        else if (rangeExpr.LeftOperand is not null)
                            startStr = EmitExpr(rangeExpr.LeftOperand, members, locals, thisRef, methodNames, localFnParams);

                        if (rangeExpr.RightOperand is null)
                            return $"({recv} || []).slice({startStr})";

                        string endStr = rangeExpr.RightOperand is PrefixUnaryExpressionSyntax rp && rp.OperatorToken.Text == "^"
                            ? $"-({EmitExpr(rp.Operand, members, locals, thisRef, methodNames, localFnParams)})"
                            : EmitExpr(rangeExpr.RightOperand, members, locals, thisRef, methodNames, localFnParams);
                        return $"({recv} || []).slice({startStr}, {endStr})";
                    }
                    var idxArgs = elem.ArgumentList.Arguments.Select(a =>
                    {
                        if (a.Expression is PrefixUnaryExpressionSyntax p && p.OperatorToken.Text == "^")
                            return $"({recv}.length - ({EmitExpr(p.Operand, members, locals, thisRef, methodNames, localFnParams)}))";
                        return EmitExpr(a.Expression, members, locals, thisRef, methodNames, localFnParams);
                    });
                    return $"{recv}[{string.Join(", ", idxArgs)}]";
                }

            case ObjectCreationExpressionSyntax objCreate:
                return EmitObjectCreation(objCreate.Type.ToString(), objCreate.ArgumentList, objCreate.Initializer, members, locals, thisRef, methodNames, localFnParams);

            case ImplicitObjectCreationExpressionSyntax impObj:
                return EmitObjectCreation("", impObj.ArgumentList, impObj.Initializer, members, locals, thisRef, methodNames, localFnParams);

            case AnonymousObjectCreationExpressionSyntax anon:
                {
                    var fields = anon.Initializers.Select((init, idx) =>
                    {
                        string k = init.NameEquals?.Name.Identifier.Text ?? $"p{idx}";
                        return $"{SafeId(k)}: {EmitExpr(init.Expression, members, locals, thisRef, methodNames, localFnParams)}";
                    });
                    return $"({{ {string.Join(", ", fields)} }})";
                }

            case RangeExpressionSyntax:
                return "0";

            case DeclarationExpressionSyntax:
                return "null";

            case ThrowExpressionSyntax th:
                return $"(() => {{ throw {EmitExpr(th.Expression, members, locals, thisRef, methodNames, localFnParams)}; }})()";

            case AwaitExpressionSyntax aw:
                return EmitExpr(aw.Expression, members, locals, thisRef, methodNames, localFnParams);

            case CheckedExpressionSyntax ch:
                return EmitExpr(ch.Expression, members, locals, thisRef, methodNames, localFnParams);

            case RefExpressionSyntax rf:
                return EmitExpr(rf.Expression, members, locals, thisRef, methodNames, localFnParams);

            default:
                return "null";
        }
    }

    private static string EmitArgExpr(ExpressionSyntax expr, HashSet<string>? members, HashSet<string> locals, string thisRef, HashSet<string>? methodNames, Dictionary<string, List<(string Name, string DefaultExpr)>>? localFnParams)
    {

        if (expr is IdentifierNameSyntax id && !locals.Contains(id.Identifier.Text) && methodNames is not null && methodNames.Contains(id.Identifier.Text))
        {
            string m = SafeId(id.Identifier.Text);
            return $"{thisRef}.{m}.bind({thisRef})";
        }
        return EmitExpr(expr, members, locals, thisRef, methodNames, localFnParams);
    }

    private static string EmitLiteral(LiteralExpressionSyntax lit)
    {
        if (lit.IsKind(SyntaxKind.StringLiteralExpression))
            return JsonSerializer.Serialize(lit.Token.ValueText);
        if (lit.IsKind(SyntaxKind.CharacterLiteralExpression))
            return JsonSerializer.Serialize(lit.Token.ValueText);
        if (lit.IsKind(SyntaxKind.NumericLiteralExpression))
        {
            object? val = lit.Token.Value;
            if (val is IFormattable fmt)
                return fmt.ToString(null, System.Globalization.CultureInfo.InvariantCulture);
            return lit.Token.ValueText.TrimEnd('f', 'F', 'd', 'D', 'm', 'M', 'l', 'L', 'u', 'U');
        }
        if (lit.IsKind(SyntaxKind.NullLiteralExpression) || lit.IsKind(SyntaxKind.DefaultLiteralExpression))
            return "null";
        if (lit.IsKind(SyntaxKind.TrueLiteralExpression)) return "true";
        if (lit.IsKind(SyntaxKind.FalseLiteralExpression)) return "false";
        return "null";
    }

    private static string EmitPatternCheck(string left, PatternSyntax pat, HashSet<string>? members, HashSet<string> locals, string thisRef = "this", HashSet<string>? methodNames = null, Dictionary<string, List<(string Name, string DefaultExpr)>>? localFnParams = null)
    {
        return pat switch
        {
            ConstantPatternSyntax c =>
                EmitExpr(c.Expression, members, locals, thisRef, methodNames, localFnParams) is var val && val == "null"
                    ? $"({left} == null)"
                    : $"({left} === {val})",
            DeclarationPatternSyntax dp when dp.Designation is SingleVariableDesignationSyntax sv && sv.Identifier.Text != "_" =>
                $"(({SafeId(sv.Identifier.Text)} = {left}) != null)",
            UnaryPatternSyntax u when u.OperatorToken.IsKind(SyntaxKind.NotKeyword) => $"(!{EmitPatternCheck(left, u.Pattern, members, locals, thisRef, methodNames, localFnParams)})",
            BinaryPatternSyntax b => $"({EmitPatternCheck(left, b.Left, members, locals, thisRef, methodNames, localFnParams)} {(b.IsKind(SyntaxKind.AndPattern) ? "&&" : "||")} {EmitPatternCheck(left, b.Right, members, locals, thisRef, methodNames, localFnParams)})",
            RelationalPatternSyntax r => $"({left} {r.OperatorToken.Text} {EmitExpr(r.Expression, members, locals, thisRef, methodNames, localFnParams)})",
            DiscardPatternSyntax => "true",
            _ => $"({left} != null)"
        };
    }

    private static string EmitLambdaBody(string paramPart, CSharpSyntaxNode body, HashSet<string>? members, HashSet<string> locals, string thisRef = "this", HashSet<string>? methodNames = null, Dictionary<string, List<(string Name, string DefaultExpr)>>? localFnParams = null)
    {
        if (body is ExpressionSyntax ex)
            return $"({paramPart} => {EmitExpr(ex, members, locals, thisRef, methodNames, localFnParams)})";
        if (body is BlockSyntax blk)
        {
            var bsb = new StringBuilder();
            bsb.Append($"({paramPart} => {{ ");
            foreach (StatementSyntax s in blk.Statements)
                EmitStatement(s, bsb, 0, members, locals, thisRef, methodNames, localFnParams);
            bsb.Append(" })");
            return bsb.ToString().Replace("\n", " ");
        }
        return $"({paramPart} => null)";
    }

    private static string EmitInitializer(InitializerExpressionSyntax init, HashSet<string>? members, HashSet<string> locals, string thisRef = "this", HashSet<string>? methodNames = null, Dictionary<string, List<(string Name, string DefaultExpr)>>? localFnParams = null)
    {
        if (init.Expressions.All(e => e is AssignmentExpressionSyntax))
        {
            var props = init.Expressions.OfType<AssignmentExpressionSyntax>().Select(a =>
                $"{EmitExpr(a.Left, null, locals, thisRef, methodNames, localFnParams)}: {EmitExpr(a.Right, members, locals, thisRef, methodNames, localFnParams)}");
            return $"({{ {string.Join(", ", props)} }})";
        }
        return "[" + string.Join(", ", init.Expressions.Select(e => EmitExpr(e, members, locals, thisRef, methodNames, localFnParams))) + "]";
    }

    private static string CleanTypeName(string typeName)
    {
        string t = typeName.Trim().TrimEnd('?');
        int lt = t.IndexOf('<');
        if (lt > 0) t = t[..lt];
        int dot = t.LastIndexOf('.');
        if (dot >= 0) t = t[(dot + 1)..];
        return t;
    }

    private static bool IsLikelyHelperClass(string typeName)
    {
        string t = CleanTypeName(typeName);
        if (string.IsNullOrEmpty(t)) return false;
        if (t is "string" or "String" or "int" or "Int32" or "long" or "double" or "float" or "bool" or "Boolean"
            or "void" or "object" or "dynamic" or "var" or "IScriptInterface" or "CoreBots"
            or "List" or "Dictionary" or "HashSet" or "Array" or "IOption" or "Option" or "DateTime" or "TimeSpan"
            or "ItemBase" or "InventoryItem" or "Monster" or "Quest" or "ShopItem")
            return false;
        if (t.EndsWith("[]", StringComparison.Ordinal)) return false;
        return char.IsUpper(t[0]);
    }

    private static string DefaultValueForType(string typeName)
    {
        string t = typeName.Trim();
        if (t.EndsWith("[]", StringComparison.Ordinal) || t.StartsWith("List<", StringComparison.Ordinal) || t.StartsWith("HashSet<", StringComparison.Ordinal))
            return "[]";
        if (t.StartsWith("Dictionary<", StringComparison.Ordinal))
            return "({})";
        if (t is "int" or "long" or "double" or "float" or "decimal") return "0";
        if (t is "bool") return "false";
        if (t is "string" or "String") return "\"\"";
        return "null";
    }

    private static string EmitObjectCreation(string typeName, ArgumentListSyntax? argList, InitializerExpressionSyntax? init, HashSet<string>? members, HashSet<string> locals, string thisRef = "this", HashSet<string>? methodNames = null, Dictionary<string, List<(string Name, string DefaultExpr)>>? localFnParams = null)
    {
        if (typeName is "Random" or "System.Random")
        {
            return "new Random()";
        }
        if (typeName.StartsWith("List<", StringComparison.Ordinal) || typeName.StartsWith("HashSet<", StringComparison.Ordinal))
        {
            return init is not null
                ? "[" + string.Join(", ", init.Expressions.Select(e => EmitExpr(e, members, locals, thisRef, methodNames, localFnParams))) + "]"
                : "[]";
        }
        if (typeName.StartsWith("Dictionary<", StringComparison.Ordinal))
        {
            return "({})";
        }
        if (init is not null && init.Expressions.All(e => e is AssignmentExpressionSyntax))
        {
            return EmitInitializer(init, members, locals, thisRef, methodNames, localFnParams);
        }
        if (init is not null)
        {
            return "[" + string.Join(", ", init.Expressions.Select(e => EmitExpr(e, members, locals, thisRef, methodNames, localFnParams))) + "]";
        }
        if (string.IsNullOrEmpty(typeName))
        {
            return "[]";
        }
        string cleanType = CleanTypeName(typeName);
        if (IsLikelyHelperClass(typeName))
        {
            return $"__singleton({JsonSerializer.Serialize(cleanType)})";
        }
        return "({})";
    }

    private static string EmitInvocation(InvocationExpressionSyntax inv, HashSet<string>? members, HashSet<string> locals, string thisRef = "this", HashSet<string>? methodNames = null, Dictionary<string, List<(string Name, string DefaultExpr)>>? localFnParams = null, string? condRoot = null)
    {
        if (inv.Expression is IdentifierNameSyntax id && id.Identifier.Text == "nameof" && inv.ArgumentList.Arguments.Count == 1)
            return JsonSerializer.Serialize(inv.ArgumentList.Arguments[0].Expression.ToString());

        List<string> args;
        if (inv.Expression is IdentifierNameSyntax lfId
            && localFnParams is not null
            && localFnParams.TryGetValue(lfId.Identifier.Text, out var paramSpecs)
            && inv.ArgumentList.Arguments.Any(a => a.NameColon is not null))
        {
            var aligned = paramSpecs.Select(p => p.DefaultExpr).ToList();
            int posIdx = 0;
            foreach (var a in inv.ArgumentList.Arguments)
            {
                string val = EmitArgExpr(a.Expression, members, locals, thisRef, methodNames, localFnParams);
                if (a.NameColon is not null)
                {
                    int found = paramSpecs.FindIndex(p => p.Name == a.NameColon.Name.Identifier.Text);
                    if (found >= 0) aligned[found] = val;
                }
                else if (posIdx < aligned.Count)
                {
                    aligned[posIdx++] = val;
                }
            }
            args = aligned;
        }
        else
        {
            args = inv.ArgumentList.Arguments.Select(a => EmitArgExpr(a.Expression, members, locals, thisRef, methodNames, localFnParams)).ToList();
        }
        string argsJoined = string.Join(", ", args);

        if (inv.Expression is MemberAccessExpressionSyntax countMem && countMem.Name.Identifier.Text == "Count")
        {
            string recv = EmitExpr(countMem.Expression, members, locals, thisRef, methodNames, localFnParams, condRoot);
            return args.Count == 0 ? $"({recv} || []).length" : $"({recv} || []).filter({argsJoined}).length";
        }
        if (inv.Expression is MemberBindingExpressionSyntax countBind && countBind.Name.Identifier.Text == "Count" && condRoot is not null)
        {
            return args.Count == 0 ? $"({condRoot} || []).length" : $"({condRoot} || []).filter({argsJoined}).length";
        }

        string target = EmitExpr(inv.Expression, members, locals, thisRef, methodNames, localFnParams, condRoot);

        if (target is "string.IsNullOrEmpty" or "string.IsNullOrWhiteSpace" or "String.IsNullOrEmpty" or "String.IsNullOrWhiteSpace")
            return $"(!({argsJoined}) || String({argsJoined}).trim().length === 0)";
        if (target is "string.Join" or "String.Join" && args.Count >= 2)
            return $"({args[1]} || []).join({args[0]})";
        if (target is "string.Equals" or "String.Equals" && args.Count >= 2)
            return $"(String({args[0]} || \"\").toLowerCase() === String({args[1]} || \"\").toLowerCase())";
        if (target is "int.Parse" or "Int32.Parse" or "Convert.ToInt32")
            return $"parseInt({argsJoined}, 10)";
        if (target.EndsWith(".ToLower", StringComparison.Ordinal) || target.EndsWith(".ToLowerInvariant", StringComparison.Ordinal))
            return $"String({target[..target.LastIndexOf('.')] } || \"\").toLowerCase()";
        if (target.EndsWith(".ToUpper", StringComparison.Ordinal) || target.EndsWith(".ToUpperInvariant", StringComparison.Ordinal))
            return $"String({target[..target.LastIndexOf('.')] } || \"\").toUpperCase()";
        if (target.EndsWith(".Trim", StringComparison.Ordinal))
            return $"String({target[..^5]} || \"\").trim()";
        if (target.EndsWith(".ToString", StringComparison.Ordinal))
            return $"String({target[..^9]})";
        if (target.EndsWith(".Split", StringComparison.Ordinal) && args.Count >= 1)
            return $"String({target[..^6]} || \"\").split({args[0]})";
        if (target.EndsWith(".Replace", StringComparison.Ordinal) && args.Count >= 2)
            return $"String({target[..^8]} || \"\").replaceAll({args[0]}, {args[1]})";
        if (target.EndsWith(".StartsWith", StringComparison.Ordinal) && args.Count >= 1)
            return $"String({target[..^11]} || \"\").toLowerCase().startsWith(String({args[0]} || \"\").toLowerCase())";
        if (target.EndsWith(".EndsWith", StringComparison.Ordinal) && args.Count >= 1)
            return $"String({target[..^9]} || \"\").toLowerCase().endsWith(String({args[0]} || \"\").toLowerCase())";
        if (target.EndsWith(".Contains", StringComparison.Ordinal)
            && !target.StartsWith("Bot.Inventory", StringComparison.Ordinal)
            && !target.StartsWith("Bot.Bank", StringComparison.Ordinal)
            && !target.StartsWith("Bot.House", StringComparison.Ordinal)
            && !target.StartsWith("Bot.TempInv", StringComparison.Ordinal)
            && args.Count >= 1)
            return $"({target[..^9]} || []).includes({args[0]})";
        if (target.EndsWith(".Add", StringComparison.Ordinal) && !target.StartsWith("Bot.", StringComparison.Ordinal))
            return $"({target[..^4]}.push({argsJoined}))";
        if (target.EndsWith(".AddRange", StringComparison.Ordinal))
            return $"({target[..^9]}.push(...({argsJoined} || [])))";
        if (target.EndsWith(".Where", StringComparison.Ordinal))
            return $"({target[..^6]} || []).filter({argsJoined})";
        if (target.EndsWith(".Select", StringComparison.Ordinal))
            return $"({target[..^7]} || []).map({argsJoined})";
        if (target.EndsWith(".Any", StringComparison.Ordinal))
            return args.Count == 0 ? $"(({target[..^4]} || []).length > 0)" : $"({target[..^4]} || []).some({argsJoined})";
        if (target.EndsWith(".All", StringComparison.Ordinal))
            return $"({target[..^4]} || []).every({argsJoined})";
        if (target.EndsWith(".FirstOrDefault", StringComparison.Ordinal) || target.EndsWith(".First", StringComparison.Ordinal))
        {
            string recv = target[..target.LastIndexOf('.')];
            return args.Count == 0 ? $"(({recv} || [])[0] ?? null)" : $"(({recv} || []).find({argsJoined}) ?? null)";
        }
        if (target.EndsWith(".ToList", StringComparison.Ordinal) || target.EndsWith(".ToArray", StringComparison.Ordinal))
            return $"Array.from({target[..target.LastIndexOf('.')] } || [])";
        if (target.EndsWith(".ForEach", StringComparison.Ordinal))
            return $"({target[..^8]} || []).forEach({argsJoined})";
        if (target == "Bot.Kill.Monster")
            return $"Bot.Combat.Kill({argsJoined})";
        if (target == "Bot.Hunt.Monster")
            return $"Bot.Combat.Hunt({argsJoined})";

        return $"{target}({argsJoined})";
    }
}
