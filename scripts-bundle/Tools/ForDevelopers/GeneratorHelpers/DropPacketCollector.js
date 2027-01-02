// Transpiled by AQMS Roslyn AST Transpiler from Tools/ForDevelopers/GeneratorHelpers/DropPacketCollector.cs
if (typeof Include === "function") Include("Tools/ForDevelopers/GeneratorHelpers/GenerateSupportUtils.js");

var DropPacketCollector = globalThis.DropPacketCollector = class DropPacketCollector {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    Core.SetOptions(true);
    try {
      let monsters = this.Collect();
      Core.Logger(`Collected drops for ${monsters.length} monster(s) in /${Bot.Map.Name()}.`);
      for (const monster of __iter(monsters)) {
        Core.Logger(`${monster.MonsterName} [MonID ${monster.MonsterID}; Instances ${monster.Instances.length}]`);
        if ((monster.Instances.length === 0)) {
          Core.Logger("  (no instances)");
          continue;
        }
        for (const instance of __iter(monster.Instances)) {
          Core.Logger(`  Cell ${instance.Cell} [MonMapID ${instance.MonMapID}]`);
          if ((instance.Items.length === 0)) {
            Core.Logger("    (no drops)");
            continue;
          }
          for (const item of __iter(instance.Items)) {
            Core.Logger(`    ${item.ID} | ${item.Name}${((item.Temp ? " [Temp]" : ""))}`);
          }
        }
      }
    } catch (ex) {
      Core.Logger(`Drop collection failed: ${ex.Message}`, true);
    } finally {
      Core.SetOptions(false);
    }
  }
  Collect(timeoutSeconds = 10) {
    let monsters = Array.from((Bot.Monsters.MapMonsters || []).filter((monster => (monster != null))).OrderBy((monster => monster.Cell)).ThenBy((monster => monster.MapID)) || []);
    if ((monsters.length === 0)) {
      return Array.Empty();
    }
    let originalCell = Bot.Player.Cell();
    let originalPad = Bot.Player.Pad();
    let queriedMonMapIDs = [];
    let responses = [];
    try {
      let monsterCells = (Bot.Map.Cells || []).filter((cell => (monsters || []).some((monster => monster.Cell.Equals(cell, StringComparison.OrdinalIgnoreCase))))).Concat((monsters || []).map((monster => monster.Cell))).Distinct(StringComparer.OrdinalIgnoreCase);
      for (const cell of __iter(monsterCells)) {
        if (Bot.ShouldStop()) {
          break;
        }
        if (!Bot.Player.Cell().Equals(cell, StringComparison.OrdinalIgnoreCase)) {
          let pad = (cell.Equals("Enter", StringComparison.OrdinalIgnoreCase) ? "Spawn" : "Left");
          Bot.Map.Jump(cell, pad, false);
          Bot.Wait.ForCellChange(cell);
          Bot.Sleep(500);
        }
        for (const monster of __iter((monsters || []).filter((monster => (monster.Cell.Equals(cell, StringComparison.OrdinalIgnoreCase) && (queriedMonMapIDs.push(monster.MapID))))))) {
          (responses.push([monster, this.Request(monster.MapID, timeoutSeconds)]));
        }
      }
    } finally {
      if ((!Bot.ShouldStop() && !Bot.Player.Cell().Equals(originalCell, StringComparison.OrdinalIgnoreCase))) {
        Bot.Map.Jump(originalCell, originalPad, false);
        Bot.Wait.ForCellChange(originalCell);
      }
    }
    let result = [];
    for (const group of __iter(responses.GroupBy((x => x.Monster.ID)))) {
      let first = ((group || [])[0] ?? null).Monster;
      let instances = Array.from(((group || []).map((entry => __singleton("MonsterInstanceDrops"))).GroupBy((instance => instance.MonMapID)) || []).map((grouped => ((grouped || [])[0] ?? null))).OrderBy((instance => instance.Cell)).ThenBy((instance => instance.MonMapID)) || []);
      (result.push(__singleton("MonsterDrops")));
    }
    return Array.from(result.OrderBy((monster => monster.MonsterName)) || []);
  }
  Request(monMapID, timeoutSeconds) {
    const __self = this;
    let id = null;
    let token = null;
    let array = null;
    let obj = null;
    let response = null;
    let received = __singleton("ManualResetEventSlim");
    function Listener(packet) {
      try {
        let root = (((token = packet) != null) ? token : JToken.FromObject(packet));
        let data = (root["params"]?.["dataObj"]);
        if ((((((((__c => __c == null ? null : ((__c => __c == null ? null : String(__c))(__c["type"])))(root["params"])) !== "json") || (((__c => __c == null ? null : ((__c => __c == null ? null : String(__c))(__c["cmd"])))(data)) !== "monsterDrops")) || (((__c => __c == null ? null : __c.Value())(data["MonMapID"])) !== monMapID)) || (data["items"] == null)) || (data["items"].Type === JTokenType.Null))) {
          return;
        }
        (response = data);
        received.Set();
      } catch (_err) {
      }
    }
    (Bot.Events.ExtensionPacketReceived += Listener);
    try {
      let deadline = DateTime.UtcNow.AddSeconds(Math.Max(1, timeoutSeconds));
      while (((!Bot.ShouldStop() && !received.IsSet) && (DateTime.UtcNow < deadline))) {
        Bot.Send.Packet(`%xt%zm%getMonsterDrops%${Bot.Map.RoomID}%${monMapID}%`);
        received.Wait(500);
      }
    } finally {
      (Bot.Events.ExtensionPacketReceived -= Listener);
    }
    if ((response == null)) {
      throw __singleton("TimeoutException");
    }
    let items = (((array = response["items"]) != null) ? (array.Children() || []).map((item => this.ParseItem(item))) : (((obj = response["items"]) != null) ? (obj.Properties() || []).map((property => this.ParseItem(property.Value, (int.TryParse(property.Name, null) ? id : 0)))) : Enumerable.Empty()));
    return Array.from(((items || []).filter((item => (item.ID > 0))).GroupBy((item => item.ID)) || []).map(this.MergeDropItem.bind(this)).OrderBy((item => item.ID)) || []);
  }
  ParseItem(item, keyedID = 0) {
    let itemID = GeneratorSupportUtils.ReadInt(item, "ItemID", "ID", "iItemID");
    return [];
  }
  MergeDropItem(items) {
    let first = ((items || [])[0] ?? null);
    return null;
  }
  ReadString(item, names) {
    for (const name of __iter(names)) {
      if (!(!(((__c => __c == null ? null : String(__c))(item[name]))) || String(((__c => __c == null ? null : String(__c))(item[name]))).trim().length === 0)) {
        return String(item[name]);
      }
    }
    return "";
  }
  ReadStrings(item, name) {
    let array = null;
    let value = null;
    return (((array = item[name]) != null) ? [] : (((value = item[name]) != null) ? [String(value)] : Array.Empty()));
  }
};
DropPacketCollector.ParseItem = (...__a) => __singleton("DropPacketCollector").ParseItem(...__a);
DropPacketCollector.MergeDropItem = (...__a) => __singleton("DropPacketCollector").MergeDropItem(...__a);
DropPacketCollector.ReadString = (...__a) => __singleton("DropPacketCollector").ReadString(...__a);
DropPacketCollector.ReadStrings = (...__a) => __singleton("DropPacketCollector").ReadStrings(...__a);

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DropPacketCollector();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
