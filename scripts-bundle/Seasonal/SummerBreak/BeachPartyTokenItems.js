// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/SummerBreak/BeachPartyTokenItems.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/MemetsRealm/CoreMemet.js");

var BeachPartyTokenItems = globalThis.BeachPartyTokenItems = class BeachPartyTokenItems {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Memet() { return __singleton("MemetsRealm"); }
  set Memet(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.TokenItems();
    Core.SetOptions(false);
  }
  TokenItems() {
    if (!Core.isSeasonalMapActive("beachparty")) {
      return;
    }
    let rewards = Array.from(((Core.EnsureLoad(7010).Rewards || []).filter((x => (Core.IsMember ? true : !x.Upgrade))) || []).map((x => x.Name)) || []);
    if (Core.CheckInventory(rewards, false)) {
      return;
    }
    Core.AddDrop("Tiki Tokens");
    Core.AddDrop(rewards);
    this.Memet.BeachParty();
    Core.RegisterQuests(7010);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(rewards, false))) {
      Core.KillMonster("beachparty", "r3", "Left", "*", "Tiki Tokens", 5, false);
      Core.Sleep();
    }
    Core.CancelRegisteredQuests();
    Core.ToBank(rewards);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BeachPartyTokenItems();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
