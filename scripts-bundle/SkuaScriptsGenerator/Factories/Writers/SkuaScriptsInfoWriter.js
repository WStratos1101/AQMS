// Transpiled by AQMS Roslyn AST Transpiler from SkuaScriptsGenerator/Factories/Writers/SkuaScriptsInfoWriter.cs

var SkuaScriptsInfoWriter = globalThis.SkuaScriptsInfoWriter = class SkuaScriptsInfoWriter {
  constructor() {
  }
  Write() {
    for (const script of __iter(Directory.EnumerateFiles("./", "*.cs", SearchOption.AllDirectories))) {
      if ((script || []).includes("SkuaScriptsGenerator")) {
        continue;
      }
      Console.WriteLine(script);
      if (String(((File.ReadLines(script) || [])[0] ?? null) || "").toLowerCase().startsWith(String("/*" || "").toLowerCase())) {
        continue;
      }
      if (!String(((File.ReadLines(script) || [])[0] ?? null) || "").toLowerCase().startsWith(String("/*" || "").toLowerCase())) {
        File.WriteAllText(script, ("/*\nname: null\ndescription: null\ntags: null\n*/\n" + File.ReadAllText(script)));
      }
    }
  }
};

