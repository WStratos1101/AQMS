// Transpiled by AQMS Roslyn AST Transpiler from SkuaScriptsGenerator/Factories/Writers/SkuaScriptsJsonWriter.cs

var SkuaScriptsJsonWriter = globalThis.SkuaScriptsJsonWriter = class SkuaScriptsJsonWriter {
  constructor() {
  }
  Write() {
    let rawScriptsURL = "https://raw.githubusercontent.com/auqw/Scripts/Skua/";
    let scripts = [];
    for (const script of __iter(Directory.EnumerateFiles("./", "*.cs", SearchOption.AllDirectories))) {
      let firstLine = ((File.ReadLines(script) || [])[0] ?? null);
      if (String(firstLine || "").toLowerCase().startsWith(String("/*" || "").toLowerCase())) {
        let scriptInfo = __singleton("ScriptInfo");
        let lines = Array.from(File.ReadLines(script).Skip(1).TakeWhile((x => !String(x || "").toLowerCase().startsWith(String("*/" || "").toLowerCase()))) || []);
        for (const line of __iter(lines)) {
          let parts = String(line || "").split(":");
          if ((parts.length < 2)) {
            continue;
          }
          let key = String(parts[0] || "").trim();
          let value = String(parts[1] || "").trim();
          switch (key) {
            case "name":
              (scriptInfo.Name = value);
              break;
            case "description":
              (scriptInfo.Description = value);
              break;
            case "tags":
              (scriptInfo.Tags = Array.from(((String(value || "").split(",") || []).map((x => String(x || "").trim())) || []).map((x => ((x || []).every((c => char.IsUpper(c))) ? x : String(x || "").toLowerCase()))) || []));
              break;
          }
        }
        (scriptInfo.Path = String(script || "").replaceAll("./", ""));
        (scriptInfo.FileName = String(script || "").split("/").Last());
        (scriptInfo.DownloadUrl = (rawScriptsURL + scriptInfo.Path));
        let scriptB = File.ReadAllBytes(script);
        this.RemoveAllZeroWidth(scriptB);
        (scriptInfo.Size = scriptB.length);
        (scriptInfo.Sha256 = this.ComputeSha256(scriptB));
        (scripts.push(scriptInfo));
      }
    }
    let json = JsonConvert.SerializeObject(scripts, Formatting.Indented);
    Console.WriteLine(json);
  }
  RemoveAllZeroWidth(scriptB) {
    let scriptS = String(Regex || "").replaceAll(Encoding.UTF8.GetString(scriptB), "\\u200B|\\uFEFF");
    (scriptB = Encoding.UTF8.GetBytes(scriptS));
  }
  ComputeSha256(data) {
    let sha256 = SHA256.Create();
    let hash = sha256.ComputeHash(data);
    return String(String(String(BitConverter) || "").replaceAll("-", "") || "").toLowerCase();
  }
};

var ScriptInfo = globalThis.ScriptInfo = class ScriptInfo {
  constructor() {
  }
  get Name() { return this.__p_Name ?? null; }
  set Name(v) { this.__p_Name = v; }
  get Description() { return this.__p_Description ?? null; }
  set Description(v) { this.__p_Description = v; }
  get Tags() { return this.__p_Tags ?? null; }
  set Tags(v) { this.__p_Tags = v; }
  get Path() { return this.__p_Path ?? null; }
  set Path(v) { this.__p_Path = v; }
  get Size() { return this.__p_Size ?? null; }
  set Size(v) { this.__p_Size = v; }
  get Sha256() { return this.__p_Sha256 ?? null; }
  set Sha256(v) { this.__p_Sha256 = v; }
  get FileName() { return this.__p_FileName ?? null; }
  set FileName(v) { this.__p_FileName = v; }
  get DownloadUrl() { return this.__p_DownloadUrl ?? null; }
  set DownloadUrl(v) { this.__p_DownloadUrl = v; }
};

