// Transpiled by AQMS Roslyn AST Transpiler from Tools/ForDevelopers/ScriptMainCleaner.cs

var ScriptMainCleaner = globalThis.ScriptMainCleaner = class ScriptMainCleaner {
  constructor() {
    this.Bot = Bot;
    this.Extensions = [".txt", ".csproj", ".md", ".file", ".json"];
    this.Directories = [".git", ".shacache", "bin", "docs", "Generated", "obj", "plugins", "Skills", "WIP"];
    this.Files = [".gitignore", ".gitattributes", "Class1.cs", "z_CompiledScript.cs", "Tools\\Butler.cs", "Tools\\ChooseBestGear", "Evil\\NSoD\\0NecroticSwordOfDoom.cs", "Evil\\NSoD\\VoidAuras\\0SmartVoidAuras.cs"];
    this.NoSetOptionsAllowed = ["Tools\\BankAllItems.cs", "Other\\WheelOfDoomSpam.cs", "Tools\\ForDevelopers\\GenerateQuestFiles.cs", "Tools\\GenerateQueuedScript.cs", "Tools\\ForDevelopers\\MergeFileGenerator.cs", "Tools\\ForDevelopers\\ScriptMainCleaner.cs", "Tools\\ForDevelopers\\UpdateTags.cs"];
  }
  ScriptMain(Bot) {
    this.Cleaner();
  }
  Cleaner() {
    const __self = this;
    let GotNull = [];
    let NoSetOptions = [];
    let TooManyInScriptMain = [];
    let fileCount = 0;
    let dirCount = 0;
    let lineCount = 0;
    readFiles(ClientFileSources.SkuaScriptsDIR);
    Bot.Log("---------------");
    Bot.Log(("Directory Count:\t" + dirCount));
    Bot.Log(("File Count:\t" + fileCount));
    Bot.Log(("Line Count:\t" + lineCount));
    if ((GotNull.length > 0)) {
      Bot.Log("---------------");
      Bot.Log(`Scriptreader got NULL [${GotNull.length}]`);
      (GotNull || []).forEach((x => Bot.Log(("    " + x))));
    }
    if ((NoSetOptions.length > 0)) {
      Bot.Log("---------------");
      Bot.Log(`No Core.SetOptions [${NoSetOptions.length}]`);
      (NoSetOptions || []).forEach((x => Bot.Log(("    " + x))));
    }
    if ((TooManyInScriptMain.length > 0)) {
      Bot.Log("---------------");
      Bot.Log(`Too many items in ScriptMain [${TooManyInScriptMain.length}]`);
      (TooManyInScriptMain || []).forEach((x => Bot.Log(("    " + x))));
    }
    function readFiles(path) {
      let files = Directory.GetFiles(path);
      let dirs = Directory.GetDirectories(path);
      Bot.Log(`[${DateTime.Now}] (${(removeDir(path) ?? "Scripts")})  ${(((dirs.length > 0) ? `${dirs.length} Director${(((dirs.length === 1) ? "y" : "ies"))} & ` : ""))}${files.length} File${(((files.length === 1) ? "" : "s"))}`);
      for (const file of __iter(files)) {
        if ((__self.Extensions || []).some((e => String(file || "").toLowerCase().endsWith(String(e || "").toLowerCase())))) {
          continue;
        }
        let _file = removeDir(file);
        if ((__self.Files || []).some((f => (String(f || "").toLowerCase() === String(_file || "").toLowerCase())))) {
          continue;
        }
        let __file = File.ReadAllLines(file);
        (lineCount = (lineCount + __file.length));
        let inner = Array.from((Array.from(__file.SkipWhile((l => !String(l || "").toLowerCase().startsWith(String("    public void ScriptMain" || "").toLowerCase()))).TakeWhile((l => !String(l || "").toLowerCase().startsWith(String("    }" || "").toLowerCase()))) || []) || []).slice(2) || []);
        (__file = null);
        if ((inner == null)) {
          (GotNull.push(_file));
          fileCount++;
          continue;
        }
        if (((!(inner || []).some((l => String(l || "").toLowerCase().startsWith(String("        Core.SetOptions(" || "").toLowerCase()))) && !(String(_file || "").toLowerCase() || []).includes("core")) && !(__self.NoSetOptionsAllowed || []).some((o => (o === _file))))) {
          (NoSetOptions.push(_file));
          fileCount++;
          continue;
        }
        (inner = Array.from((inner || []).filter((l => (((((!(l || []).includes("Core.SetOptions(") && !(!(l) || String(l).trim().length === 0)) && !(!(l) || String(l).trim().length === 0)) && !(l || []).includes("Core.BankingBlackList")) && !String(String(l || "").trim() || "").toLowerCase().startsWith(String("//" || "").toLowerCase())) && !String(String(l || "").trim() || "").toLowerCase().startsWith(String("\u0022" || "").toLowerCase())))) || []));
        if ((inner.length > 1)) {
          (TooManyInScriptMain.push(_file));
          Bot.Log("---------------");
          Bot.Log(_file);
          (inner || []).forEach((x => Bot.Log(x)));
          fileCount++;
          continue;
        }
        fileCount++;
      }
      for (const dir of __iter(dirs)) {
        if ((__self.Directories || []).some((d => (Path.Combine(ClientFileSources.SkuaScriptsDIR, d) === dir)))) {
          continue;
        }
        dirCount++;
        readFiles(dir);
      }
    }
    function removeDir(path) {
      let toReturn = String(path || "").replaceAll(ClientFileSources.SkuaScriptsDIR, "");
      return ((toReturn.length > 0) ? (toReturn || []).slice(1) : null);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ScriptMainCleaner();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
