// Transpiled by AQMS Roslyn AST Transpiler from Tools/ForDevelopers/UpdateTags.cs

var UpdateTags = globalThis.UpdateTags = class UpdateTags {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
    this.Extensions = [".yaml", ".txt", ".csproj", ".md", ".file", ".json", ".sln", ".gitignore", "gitattributes"];
    this.Files = ["Class1.cs", "z_CompiledScript.cs", "Army/CoreArmy.cs"];
    this.Directories = [".git", ".github", ".shacache", ".vscode", "bin", "docs", "Generated", "obj", "plugins", "Skills", "SkuaScriptsGenerator", "Templates", "WIP", "Army/UltraBosses", "Army/Generated", "Prototypes", "SkuaScriptsGenerator", "Plugins", "WIP", "Tools/ForDevelopers", "Tools/NooneAskeforThese"];
  }
  ScriptMain(Bot) {
    this.Update();
  }
  Update() {
    const __self = this;
    let _prop = null;
    let userExit = false;
    switch (Bot.ShowMessageBox("Do you wish to select a folder to work in, or just start adding Tags and Descriptions where needed? (Auto Mode)", "Select mode", "Auto Mode", "Select Folder", "Cancel").Text) {
      case "Select Folder":
        let customFolder = Ioc.Default.GetRequiredService().OpenFolder(ClientFileSources.SkuaScriptsDIR);
        if ((customFolder == null)) {
          Bot.Log(`[${DateTime.Now}] (UpdateTags)  No folder was selected, stopping the script.`);
          return;
        }
        _UpdateTags(customFolder);
        break;
      case "Auto Mode":
        _UpdateTags(ClientFileSources.SkuaScriptsDIR);
        break;
      default:
        Bot.Log(`[${DateTime.Now}] (UpdateTags)  No mode was selected, stopping the script.`);
        return;
    }
    function _UpdateTags(path) {
      let files = Directory.GetFiles(path);
      let dirs = Directory.GetDirectories(path);
      let _path = (removeDir(path) ?? "Scripts");
      Bot.Log(`[${DateTime.Now}] (${_path})  ${(((dirs.length > 0) ? `${dirs.length} Director${(((dirs.length === 1) ? "y" : "ies"))} & ` : ""))}${files.length} File${(((files.length === 1) ? "" : "s"))}`);
      for (const file of __iter(files)) {
        if (((__self.Extensions || []).some((e => String(file || "").toLowerCase().endsWith(String(e || "").toLowerCase()))) || String(String(String(file || "").replaceAll("\\", "/") || "").split("/").Last() || "").toLowerCase().startsWith(String("Core" || "").toLowerCase()))) {
          continue;
        }
        let _file = String(removeDir(file) || "").replaceAll("\\", "/");
        if ((__self.Files || []).some((f => (String(String(f || "").toLowerCase() || "").replaceAll("\\", "/") === String(_file || "").toLowerCase())))) {
          continue;
        }
        let fileData = Array.from(File.ReadAllLines(file) || []);
        let newData = ["/*"];
        let scriptData = [];
        let hasLogged = false;
        let isCore = String(_file || "").toLowerCase().startsWith(String("Core" || "").toLowerCase());
        handleProp("name");
        handleProp("description");
        handleProp("tags");
        (newData.push("*/"));
        let toWrite = Array.from(fileData.SkipWhile((l => (!String(l || "").toLowerCase().startsWith(String("//cs_include" || "").toLowerCase()) && !String(l || "").toLowerCase().startsWith(String("using" || "").toLowerCase())))) || []);
        toWrite.InsertRange(0, newData);
        Core.WriteFile(file, toWrite);
        function logOnce() {
          if (hasLogged) {
            return;
          }
          Bot.Log(`[${DateTime.Now}] (${_path})  ${String(_file || "").split("/").Last()}`);
          (hasLogged = true);
          (Array.from((fileData || []).filter((l => (((((String(String(l || "").trim() || "").toLowerCase().startsWith(String("public" || "").toLowerCase()) || String(String(l || "").trim() || "").toLowerCase().startsWith(String("private" || "").toLowerCase()))) && ((String(String(l || "").trim() || "").toLowerCase().endsWith(String(")" || "").toLowerCase()) || (l || []).includes("class")))) && !(l || []).includes("ScriptMain")) && !(l || []).includes("new")))) || []) || []).forEach((l => (scriptData.push(({})))));
        }
        function handleProp(prop) {
          if ((!isCore && hasProperty(file, fileData, prop, null))) {
            if ((prop === "tags")) {
              let _tags = String(_prop || "").split(",");
              for (let i = 0; (i < _tags.length); i++) {
                (_tags[i] = ((_tags[i] === String(_tags[i] || "").toUpperCase()) ? _tags[i] : String(_tags[i] || "").toLowerCase()));
              }
              (newData.push(("tags: " + (_tags || []).join(", "))));
            } else {
              (newData.push(`${prop}: ${String(String(_prop || "").replaceAll("  ", " ") || "").trim()}`));
            }
          } else {
            if ((userExit || isCore)) {
              (newData.push(`${prop}: ${(((prop === "name") ? String(String(String(file || "").replaceAll("\\", "/") || "").split("/").Last() || "").replaceAll(".cs", "") : "null"))}`));
            } else {
              logOnce();
              addProperty(_file, prop, scriptData, newData);
            }
          }
        }
      }
      for (const dir of __iter(dirs)) {
        if ((__self.Directories || []).some((d => (String(Path.Combine(ClientFileSources.SkuaScriptsDIR, d) || "").replaceAll("\\", "/") === String(dir || "").replaceAll("\\", "/"))))) {
          continue;
        }
        _UpdateTags(dir);
      }
      function addProperty(file, prop, data, list) {
        let tags = (prop === "tags");
        let diag = __singleton("InputDialogViewModel");
        if ((Ioc.Default.GetRequiredService().ShowDialog(diag) !== true)) {
          (userExit = true);
          Bot.Log(`[${DateTime.Now}] (UpdateTags)  You have exited the tool, please wait a moment whilst it wraps things up.`);
          (list.push((prop + ": null")));
          return false;
        }
        let _tags = null;
        if (tags) {
          (_tags = String(diag.DialogTextInput || "").split(","));
          for (let i = 0; (i < _tags.length); i++) {
            (_tags[i] = ((_tags[i] === String(_tags[i] || "").toUpperCase()) ? _tags[i] : String(_tags[i] || "").toLowerCase()));
          }
        }
        (list.push(((prop + ": ") + ((tags ? (_tags || []).join(", ") : diag.DialogTextInput)))));
        return true;
      }
    }
    function removeDir(path) {
      let toReturn = String(path || "").replaceAll(ClientFileSources.SkuaScriptsDIR, "");
      return ((toReturn.length > 0) ? (toReturn || []).slice(1) : null);
    }
    function hasProperty(file, fileData, prop, propData) {
      let _fileData = fileData.TakeWhile((l => (l !== "*/")));
      if ((_fileData || []).some((l => (((((String(l || "").toLowerCase().startsWith(String(String(prop || "").toLowerCase() || "").toLowerCase()) && (l || []).includes(":")) && !String(l.TrimEnd() || "").toLowerCase().endsWith(String("null" || "").toLowerCase())) && (l !== ("name: " + String(String(String(file || "").replaceAll("\\", "/") || "").split("/").Last() || "").replaceAll(".cs", "")))) && !(!(String(l || "").split(":").Last()) || String(String(l || "").split(":").Last()).trim().length === 0)) && !(!(String(l || "").split(":").Last()) || String(String(l || "").split(":").Last()).trim().length === 0))))) {
        (propData = String(((_fileData || []).find((l => (String(l || "").toLowerCase().startsWith(String(String(prop || "").toLowerCase() || "").toLowerCase()) && (l || []).includes(":")))) ?? null) || "").split((String(prop || "").toLowerCase() + ":")).Last());
        return true;
      }
      (propData = "");
      return false;
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UpdateTags();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
