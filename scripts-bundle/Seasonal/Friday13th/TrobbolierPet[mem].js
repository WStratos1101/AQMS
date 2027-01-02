// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Friday13th/TrobbolierPet[mem].cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Seasonal/Friday13th/Story/CoreFriday13th.js");

var TrobbolierPet = globalThis.TrobbolierPet = class TrobbolierPet {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get F13() { return __singleton("CoreFriday13th"); }
  set F13(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetAll();
    Core.SetOptions(false);
  }
  GetAll() {
    if (!Core.IsMember) {
      return;
    }
    this.F13.Wormhole();
    let rewardOptions = Core.EnsureLoad(5067).Rewards;
    let logMessage = __singleton("StringBuilder");
    for (const item of __iter(rewardOptions)) {
      let status = (Core.CheckInventory(item.Name, false) ? "\u2714\uFE0F" : "\u274C");
      logMessage.AppendLine(`- ${item.Name}: ${status}`);
    }
    Bot.Log(logMessage);
    Bot.Drops.Add(Array.from((rewardOptions || []).map((item => item.Name)) || []));
    Core.EquipClass(ClassType.Farm);
    for (const item of __iter(rewardOptions)) {
      while ((!Bot.ShouldStop() && !Core.CheckInventory(item.ID, false))) {
        Core.EnsureAccept(5067);
        Core.HuntMonsterMapID("wormhole", 13, "Blue Trobbolier Fluff", 4, false);
        Core.HuntMonsterMapID("wormhole", 27, "Purple Trobbolier Fluff", 4, false);
        Core.HuntMonsterMapID("wormhole", 24, "Green Trobbolier Fluff", 4, false);
        Core.HuntMonsterMapID("wormhole", 11, "Red Trobbolier Fluff", 4, false);
        Core.EnsureCompleteChoose(5067, Core.QuestRewards(5067));
        Bot.Wait.ForPickup("*");
        Core.ToBank(Array.from(((rewardOptions || []).filter((item => Bot.Inventory.Contains(item.Name))) || []).map((item => item.Name)) || []));
        Bot.Drops.Remove(item.ID);
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TrobbolierPet();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
