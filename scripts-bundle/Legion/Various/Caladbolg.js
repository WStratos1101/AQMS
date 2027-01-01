// Transpiled by AQMS Roslyn AST Transpiler from Legion/Various/Caladbolg.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");

var Caladbolg = globalThis.Caladbolg = class Caladbolg {
  constructor() {
    this.Options = [({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetCaladbolg(Bot.Config.Get("other"));
    Core.SetOptions(false);
  }
  GetCaladbolg(otherRewards = false) {
    let target = (otherRewards ? ["Caladbolg", "Caladboogly", "Dual Caladbolgs"] : ["Caladbolg"]);
    if (Core.CheckInventory(target)) {
      return;
    }
    if (!Core.CheckInventory("Altar Of Caladbolg")) {
      Core.Logger("This bot requires you to have a \u0022Altar Of Caladbolg\u0022. Stopping the bot.", true);
      return;
    }
    if (!Core.CheckInventory("Legion Titan")) {
      if (!Core.CheckInventory("Essence of the Undead Legend")) {
        Core.Logger("This bot requires you to have a \u0022Essence of the Undead Legend\u0022 (Seasonal - March). Stopping the bot.", true);
        return;
      }
      if (!Core.CheckInventory("Undead Legend")) {
        if (!Core.CheckInventory("Undead Legion Overlord")) {
          this.Legion.FarmLegionToken(300);
          this.Adv.BuyItem("underworld", 238, "Undead Legion Overlord");
        }
        this.Legion.FarmLegionToken(200);
        this.Adv.BuyItem("underworld", 238, "Undead Legend");
      }
      this.Adv.BuyItem("underworld", 238, "Legion Titan");
    }
    let QuestID = (Core.CheckInventory(11953) ? 1960 : 3419);
    Core.AddDrop(Array.from((Core.EnsureLoad(QuestID).Rewards || []).map((x => x.Name)) || []));
    Core.RegisterQuests(QuestID);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(target))) {
      if (!Core.CheckInventory("Legion Token", 5)) {
        this.Legion.FarmLegionToken(5);
      }
      Core.KillMonster("underworld", "r9", "Left", 20, 13148, true);
    }
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Caladbolg();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
