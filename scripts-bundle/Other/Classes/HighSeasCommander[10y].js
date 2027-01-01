// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/HighSeasCommander[10y].cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var HighSeasCommander = globalThis.HighSeasCommander = class HighSeasCommander {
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
    this.GetHSC();
    Core.SetOptions(false);
  }
  GetHSC(rankUpClass = true) {
    if (Core.CheckInventory("HighSeas Commander")) {
      return;
    }
    if (!Core.HasAchievement(27, "ip14")) {
      Core.Logger("This bot requires you to have an account of 10 years or older.", true);
      return;
    }
    this.UnlockFarm();
    Core.Logger("Farming for HighSeas Commander");
    Core.BuyItem(Bot.Map.Name(), 1647, "Enchanted Pirate");
    Core.AddDrop("HighSeas Commander", "Enchanted Token");
    Core.EnsureAccept(6921);
    if (!Core.CheckInventory("Enchanted Token", 50)) {
      Core.RegisterQuests(6922);
      Core.Logger(`Farming Enchanted Tokens (${Bot.Inventory.GetQuantity("Enchanted Token")}/50)`);
      while (!Core.CheckInventory("Enchanted Token", 50)) {
        Core.HuntMonster("natatorium", "Merdraconian", "Merdraconian Defeated", 5);
        Core.HuntMonster("natatorium", "Anglerfish", "Anglerfish Defeated", 5);
        Core.HuntMonster("natatorium", "Nessie", "Nessie Defeated");
        Bot.Wait.ForPickup("Enchanted Token");
      }
      Core.CancelRegisteredQuests();
    }
    Core.EnsureComplete(6921);
    Bot.Wait.ForPickup("HighSeas Commander");
    if (rankUpClass) {
      this.Adv.RankUpClass("HighSeas Commander");
    }
  }
  UnlockFarm() {
    if (Core.isCompletedBefore(6920)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(6918, "highseas", "Skeleton Crew");
    this.Story.KillQuest(6919, "highseas", "Pirate Crew");
    this.Story.KillQuest(6920, "highseas", "Capt. Beard");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new HighSeasCommander();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
