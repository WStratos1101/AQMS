// Transpiled by AQMS Roslyn AST Transpiler from Tools/ForDevelopers/SummarizeStatistics.cs

var SummarizeStats = globalThis.SummarizeStats = class SummarizeStats {
  constructor() {
    this.Options = [({}), ({})];
  }
  get _fileDialog() { return __singleton("IFileDialogService"); }
  set _fileDialog(_v) {}
  ScriptMain(Bot) {
    this.ReadData(Bot);
  }
  ReadData(Bot) {
    let path = null;
    if ((path == null)) {
      (this._fileDialog = Ioc.Default.GetRequiredService());
      (path = this._fileDialog.OpenFile(ClientFileSources.SkuaScriptsDIR, "Statistics File (*.csv)|*.csv"));
      if ((path == null)) {
        return;
      }
    }
    let file = Array.from(((File.ReadAllLines(path) || []).slice(3) || []).map((d => String((d || []).slice(1, -(1)) || "").split("\u0022,\u0022"))) || []);
    let data = [];
    for (const ar of __iter(file)) {
      (data.push([]));
    }
    let lastItem = data.Last();
    let days31 = (data || []).filter((x => (((lastItem.TimeStamp - x.TimeStamp)).TotalDays <= 31)));
    let days7 = (data || []).filter((x => (((lastItem.TimeStamp - x.TimeStamp)).TotalDays <= 7)));
    let hours24 = (data || []).filter((x => (((lastItem.TimeStamp - x.TimeStamp)).TotalHours <= 24)));
    Bot.Log("Basic Statistics\n");
    Bot.Log(("Dataset size:\t\t" + data.length));
    Bot.Log(("First datapoint:\t\t" + ((data || [])[0] ?? null).TimeStamp));
    Bot.Log(("Last datapoint:\t\t" + lastItem.TimeStamp));
    Bot.Log(("User Count (Total):\t" + (data.DistinctBy((x => x.UserID)) || []).length));
    Bot.Log(("User Count (31 Days):\t" + (days31.DistinctBy((x => x.UserID)) || []).length));
    Bot.Log(("User Count (7 Days):\t" + (days7.DistinctBy((x => x.UserID)) || []).length));
    Bot.Log(("User Count (24h):\t\t" + (hours24.DistinctBy((x => x.UserID)) || []).length));
    Bot.Log(("Amount of bots started (Total):\t" + ((data || []).filter((x => (x.Start === true))) || []).length));
    Bot.Log(("Amount of bots started (31 Days):\t" + ((days31 || []).filter((x => (x.Start === true))) || []).length));
    Bot.Log(("Amount of bots started (7 Days):\t" + ((days7 || []).filter((x => (x.Start === true))) || []).length));
    Bot.Log(("Amount of bots started (24h):\t" + ((hours24 || []).filter((x => (x.Start === true))) || []).length));
    let cTop = Bot.Config.Get("topAll");
    Bot.Log(`\nTop ${cTop} scripts (All Time)`);
    let topAll = (data || []).filter((x => !(!(x.ScriptPath) || String(x.ScriptPath).trim().length === 0))).GroupBy((x => ((__c => __c == null ? null : String(String(__c || "").replaceAll("\\", "/") || "").replaceAll(".cs", ""))(x.ScriptPath)))).OrderByDescending((x => (x || []).length));
    for (let i = 0; (i < cTop); ) {
      let script = ((topAll.Skip(i++) || [])[0] ?? null);
      Bot.Log(`#${i}	x${(script || []).length}	${script.Key}`);
    }
    let c31 = Bot.Config.Get("top31");
    Bot.Log(`\nTop ${c31} scripts (31 Days)`);
    let top31 = (days31 || []).filter((x => !(!(x.ScriptPath) || String(x.ScriptPath).trim().length === 0))).GroupBy((x => ((__c => __c == null ? null : String(String(__c || "").replaceAll("\\", "/") || "").replaceAll(".cs", ""))(x.ScriptPath)))).OrderByDescending((x => (x || []).length));
    for (let i = 0; (i < c31); ) {
      let script = ((top31.Skip(i++) || [])[0] ?? null);
      Bot.Log(`#${i}	x${(script || []).length}	${script.Key}`);
    }
  }
};

var DataObject = globalThis.DataObject = class DataObject {
  constructor() {
  }
  get TimeStamp() { return this.__p_TimeStamp ?? null; }
  set TimeStamp(v) { this.__p_TimeStamp = v; }
  get UserID() { return this.__p_UserID ?? 0; }
  set UserID(v) { this.__p_UserID = v; }
  get ScriptPath() { return this.__p_ScriptPath ?? null; }
  set ScriptPath(v) { this.__p_ScriptPath = v; }
  get Start() { return this.__p_Start ?? null; }
  set Start(v) { this.__p_Start = v; }
  get InstanceID() { return this.__p_InstanceID ?? null; }
  set InstanceID(v) { this.__p_InstanceID = v; }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SummarizeStats();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
