// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/MayThe4th/DarkLord.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/MayThe4th/MurderMoonStory.js");
if (typeof Include === "function") Include("Seasonal/MayThe4th/MurderMoonMerge.js");

var DarkLord = globalThis.DarkLord = class DarkLord {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Merge() { return __singleton("MurderMoonMerge"); }
  set Merge(_v) {}
  get MMS() { return __singleton("MurderMoon"); }
  set MMS(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetDL();
    Core.SetOptions(false);
  }
  GetDL(rankUpClass = true) {
    if (!Core.isSeasonalMapActive("murdermoon")) {
      return;
    }
    if (Core.CheckInventory("Dark Lord")) {
      if (rankUpClass) {
        this.Adv.RankUpClass("Dark Lord");
      }
      return;
    }
    this.MMS.MurderMoonStory(true);
    Core.AddDrop(`Cyber Crystal`, "S Ring", "Fifth Lord\u0027s Filtrinator", "Dark Helmet", "Dotty");
    Core.EquipClass(ClassType.Farm);
    Core.RegisterQuests(8065);
    Core.KillMonster("murdermoon", "r2", "Left", "*", "Cyber Crystal", 66, false);
    Core.CancelRegisteredQuests();
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("murdermoon", "Fifth Sepulchure", "S Ring", 15, false);
    Core.HuntMonster(`murdermoon`, "Fifth Sepulchure", "Fifth Lord\u0027s Filtrinator", 15, false);
    Bot.Quests.UpdateQuest(7484);
    Core.HuntMonster("zorbaspalace", "Zorba the Bakk", "Dark Helmet", 1, false);
    Core.HuntMonster("zorbaspalace", "Zorba the Bakk", "Dotty", 15, false);
    this.Adv.BuyItem("murdermoon", 1998, "Gold Voucher 25k", 4);
    Core.BuyItem("murdermoon", 1998, "Dark Lord");
    Bot.Wait.ForItemBuy();
    if (rankUpClass) {
      this.Adv.RankUpClass("Dark Lord");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DarkLord();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
