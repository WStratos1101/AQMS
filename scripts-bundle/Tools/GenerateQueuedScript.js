// Transpiled by AQMS Roslyn AST Transpiler from Tools/GenerateQueuedScript.cs

var GenQueueScript = globalThis.GenQueueScript = class GenQueueScript {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(Bot) {
    this.GenerateQueuedScript();
  }
  GenerateQueuedScript() {
    let ClassName = null;
    if ((String(Bot.Version) === "1.8.2")) {
      Core.Logger("You\u0027re currently on VibeSkua, please use the Build in script queer \u0060Scripts buttonm \u003E Scheduler\u0060, as its much better.", true);
    }
    let fileDialog = Ioc.Default.GetRequiredService();
    let scripts = [];
    let scriptNames = [];
    let csIncludes = [];
    let sharedHelpers = [];
    let scriptCalls = [];
    while (!Bot.ShouldStop()) {
      let path = fileDialog.OpenFile(ClientFileSources.SkuaScriptsDIR, "Skua Script (*.cs)|*.cs");
      if ((path == null)) {
        break;
      }
      let includePath = String(Path.GetRelativePath(ClientFileSources.SkuaScriptsDIR, path) || "").replaceAll("\\", "/");
      if (!String(includePath || "").toLowerCase().startsWith(String("Scripts/" || "").toLowerCase())) {
        (includePath = ("Scripts/" + includePath));
      }
      if ((includePath || []).includes("Core")) {
        Bot.ShowMessageBox(`[${includePath}] is a Core file and cannot be queued.`, "Invalid Script");
        continue;
      }
      let file = File.ReadAllLines(path);
      if ((file || []).some((l => (l || []).includes("public List\u003CIOption\u003E")))) {
        Bot.ShowMessageBox(`[${includePath}] contains Script Options and cannot be queued.`, "Unsupported Script");
        continue;
      }
      (scripts.push(file));
      (scriptNames.push(includePath));
      (csIncludes.push(("//cs_include " + includePath)));
      if ((Bot.ShowMessageBox("Add another script?", "Script added", true) !== true)) {
        break;
      }
    }
    for (const script of __iter(scripts)) {
      for (const line of __iter(script.SkipWhile((l => !String(l || "").toLowerCase().startsWith(String("//cs_include" || "").toLowerCase()))).TakeWhile((l => String(l || "").toLowerCase().startsWith(String("//cs_include" || "").toLowerCase()))))) {
        (csIncludes.push(line));
      }
      let className = String(String(((script || []).find((l => (l || []).includes("public class"))) ?? null) || "").split("public class ").Last() || "").trim();
      let usesBotParam = (script || []).some((l => ((l || []).includes("public void ScriptMain(") && (l || []).includes("IScriptInterface"))));
      (scriptCalls.push([className, usesBotParam]));
      this.ExtractHelpersFromScript(script, sharedHelpers);
    }
    let botName = this.GetBotName();
    let output = ["using Skua.Core.Interfaces;", "using System.Threading.Tasks;", "", `public class Generated_${botName}`, "{", "    private IScriptInterface Bot =\u003E IScriptInterface.Instance;", "    public CoreBots Core =\u003E CoreBots.Instance;"];
    for (const helper of __iter(sharedHelpers.Values)) {
      (output.push(""));
      (output.push(...(helper || [])));
    }
    for (const _item of __iter(scriptCalls)) {
      (output.push(`    private ${ClassName} ${ClassName} = new();`));
    }
    (output.push(""));
    (output.push("    public void ScriptMain(IScriptInterface Bot)"));
    (output.push("    {"));
    (output.push("        Core.SetOptions();"));
    (output.push(""));
    for (const call of __iter(scriptCalls)) {
      if (call.UsesBotParam) {
        (output.push(`        if (!Bot.ShouldExit) ${call.ClassName}.ScriptMain(Bot);`));
      } else {
        (output.push(`        if (!Bot.ShouldExit) ${call.ClassName}.ScriptMain();`));
      }
    }
    (output.push(""));
    (output.push("        Core.SetOptions(false);"));
    (output.push("    }"));
    (output.push("}"));
    let outDir = Path.Combine(ClientFileSources.SkuaScriptsDIR, "Generated");
    if (!Directory.Exists(outDir)) {
      Directory.CreateDirectory(outDir);
    }
    Core.WriteFile(Path.Combine(outDir, `${botName}.cs`), output);
    Bot.ShowMessageBox(`Generated:\n- Scripts/Generated/${botName}.cs\n\nOrder:\n- ${(scriptNames || []).join("\n- ")}`, "Queue Generated");
  }
  ExtractHelpersFromScript(script, sharedHelpers) {
    for (let i = 0; (i < script.length); i++) {
      let line = String(script[i] || "").trim();
      if (String(line || "").toLowerCase().startsWith(String("public void ScriptMain" || "").toLowerCase())) {
        break;
      }
      if ((!String(line || "").toLowerCase().startsWith(String("private static" || "").toLowerCase()) || !String(line || "").toLowerCase().endsWith(String("{" || "").toLowerCase()))) {
        continue;
      }
      if ((line || []).includes(" _")) {
        continue;
      }
      let helper = [("    " + line)];
      let braceDepth = 0;
      let entered = false;
      for (let j = (i + 1); (j < script.length); j++) {
        let l = String(script[j] || "").trim();
        if ((l || []).includes("{")) {
          braceDepth++;
          (entered = true);
        }
        (helper.push(("    " + l)));
        if ((l || []).includes("}")) {
          braceDepth--;
          if ((entered && (braceDepth <= 0))) {
            if (((j + 1) < script.length)) {
              let next = String(script[(j + 1)] || "").trim();
              if ((String(next || "").toLowerCase().startsWith(String("private static" || "").toLowerCase()) && (next || []).includes(" _"))) {
                (helper.push(("    " + next)));
              }
            }
            (i = j);
            break;
          }
        }
      }
      let helperType = String(String(String(line || "").split("static")[1] || "").trim() || "").split(" ")[0];
      if (!sharedHelpers.ContainsKey(helperType)) {
        (sharedHelpers[helperType] = helper);
      }
    }
  }
  GetBotName() {
    let diag = __singleton("InputDialogViewModel");
    if ((Ioc.Default.GetRequiredService().ShowDialog(diag) !== true)) {
      throw __singleton("OperationCanceledException");
    }
    return this.RemoveInvalidChar(diag.DialogTextInput);
  }
  RemoveInvalidChar(input) {
    let result = "";
    for (const c of __iter(input)) {
      if (char.IsLetterOrDigit(c)) {
        (result += c);
      }
    }
    return result;
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GenQueueScript();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
