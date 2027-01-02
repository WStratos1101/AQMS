// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/TheGameofGemstones(Gold[Members]).cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var TheGameofGemstones = globalThis.TheGameofGemstones = class TheGameofGemstones {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Tendurrr The Assistant", "Unidentified 13"] || [])));
    Core.SetOptions();
    this.Gold();
    Core.SetOptions(false);
  }
  Gold(quant = 100000000) {
    if (!Core.IsMember) {
      return;
    }
    this.Nation.FarmUni13(1);
    if (!Core.CheckInventory("Tendurrr The Assistant")) {
      Core.KillMonster("tercessuinotlim", "m2", "Left", "*", "Tendurrr The Assistant", false);
    }
    Bot.Quests.UpdateQuest(597);
    Core.RegisterQuests(5815);
    while ((!Bot.ShouldStop() && (Bot.Player.Gold() < quant))) {
      this.Nation.ApprovalAndFavor(1, 0);
      Core.HuntMonster("Lavarun", "Mega Tyndarius", "Archfiend\u0027s Amber", false);
      Core.KillMonster("Catacombs", "Boss2", "Left", "Dr. De\u0027Sawed", "Phantasmia\u0027s Charoite", false);
      this.Farm.BludrutBrawlBoss("Yoshino\u0027s Citrine", 1);
      Core.HuntMonster("Wolfwing", "Wolfwing", "Tendou\u0027s Moonstone", false);
      Core.HuntMonsterMapID("baconcatyou", 1, "Asuka\u0027s Ruby", false);
    }
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TheGameofGemstones();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
