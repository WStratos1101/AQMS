// Transpiled by AQMS Roslyn AST Transpiler from Tools/NooneAskeforThese/PickAScript4Me.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");

var PickRandomScript = globalThis.PickRandomScript = class PickRandomScript {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(Bot) {
    this.PickScript();
  }
  PickScript() {
    try {
      let appDataPath = Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData);
      let sourceDirectory = Path.Combine(appDataPath, "Skua", "Scripts");
      let excludedFolders = ["obj", "plugins", "Templates", "Ultras", "Tools", "WIP", "Core", "docs", "Army", ".config", ".github", "bin"];
      let options = ({ RecurseSubdirectories: true, IgnoreInaccessible: true, AttributesToSkip: (FileAttributes.Hidden | FileAttributes.System) });
      let files = Array.from((Directory.EnumerateFiles(sourceDirectory, "*.cs", options) || []).filter((f => { let directory = Path.GetDirectoryName(f); for (const part of __iter(String(directory || "").split(Path.DirectorySeparatorChar))) {   if ((excludedFolders || []).includes(part)) {     return false;   } } let filename = Path.GetFileName(f); return (!String(filename || "").toLowerCase().startsWith(String("Generate" || "").toLowerCase()) && !String(filename || "").toLowerCase().startsWith(String("Core" || "").toLowerCase()));  })) || []);
      Core.Logger("");
      Core.Logger("\uD83C\uDFB0 \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 \uD83C\uDFB0");
      Core.Logger("\uD83C\uDFB2 ACTIVATING SCRIPT RANDOMIZER PROTOCOL \uD83C\uDFB2");
      Core.Logger("\uD83C\uDCCF \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 \uD83C\uDCCF");
      Core.Logger("");
      Core.Logger(`🔍 Discovered ${files.length} viable scripts in the vault...`);
      Core.Logger("");
      if ((files.length === 0)) {
        Core.Logger("\u26A0\uFE0F  No valid scripts found after filtering.");
        return;
      }
      let random = new Random();
      Core.Logger("\uD83C\uDFA1 SPINNING THE GREAT WHEEL OF FORTUNE \uD83C\uDFA1");
      System.Threading.Thread.Sleep(400);
      for (let i = 0; (i < 8); i++) {
        let tempFile = files[random.Next(files.length)];
        Core.Logger(`🎰 ${Path.GetFileName(tempFile)}`);
        System.Threading.Thread.Sleep(120);
      }
      Core.Logger("");
      Core.Logger("\uD83D\uDCAB CLICK! \uD83D\uDCAB");
      Core.Logger("");
      let selectedFile = files[random.Next(files.length)];
      Core.Logger("\uD83C\uDF8A \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 \uD83C\uDF8A");
      Core.Logger(`🏆 JACKPOT! Selected script: ${Path.GetFileName(selectedFile)} 🏆`);
      Core.Logger("\uD83C\uDF89 \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 \uD83C\uDF89");
    } catch (ex) {
      Core.Logger(`❌ Error: ${ex}`);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new PickRandomScript();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
