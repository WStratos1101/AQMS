// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/SkyChargedGrenadier[9yMem].cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var SkyChargedGrenadier = globalThis.SkyChargedGrenadier = class SkyChargedGrenadier {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetSCG();
    Core.SetOptions(false);
  }
  GetSCG(rankUpClass = true) {
    if (Core.CheckInventory("SkyCharged Grenadier")) {
      return;
    }
    if (!Core.HasAchievement(28, "ip14")) {
      Core.Logger("This bot requires you to have 9 Years Membership or more.", true);
      return;
    }
    if (Core.isCompletedBefore(6933)) {
      return;
    }
    this.Story.PreLoad(this);
    Core.EquipClass(ClassType.Farm);
    Core.AddDrop("SkyCharged Grenadier", "Charged Grenade");
    this.Story.KillQuest(6930, "skycharged", "Sky Pirate Draconian");
    this.Story.KillQuest(6931, "skycharged", ["Sky Pirate Dragon", "Sky Pirate Draconian"]);
    this.Story.KillQuest(6932, "skycharged", ["Gladius", "Rehydrated Gell Oh No"]);
    Core.EnsureAccept(6933);
    Core.RegisterQuests(6934);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Charged Grenade", 50))) {
      Core.HuntMonster("skycharged", "Sky Pirate Draconian", "Sky Pirate Draconian Chased Off", 10);
      Bot.Wait.ForPickup("Charged Grenade");
    }
    this.Adv.BuyItem("skycharged", 1648, "Evolved Grenadier");
    Core.EnsureComplete(6933);
    Bot.Wait.ForPickup("SkyCharged Grenadier");
    if (rankUpClass) {
      this.Adv.RankUpClass("SkyCharged Grenadier");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SkyChargedGrenadier();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
