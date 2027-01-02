// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/MayThe4th/MurderMoonStory.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var MurderMoon = globalThis.MurderMoon = class MurderMoon {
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
    this.MurderMoonStory();
    Core.SetOptions(false);
  }
  MurderMoonStory(StopEarly = false) {
    if ((Core.isCompletedBefore(9224) || !Core.isSeasonalMapActive("murdermoon"))) {
      return;
    }
    if (!this.Story.QuestProgression(8062)) {
      Core.EnsureAccept(8062);
      Core.KillMonster("murdermoon", "r2", "Left", "Tempest Soldier", "Soldiers Defeated", 6);
      Core.EnsureComplete(8062);
    }
    if (!this.Story.QuestProgression(8063)) {
      Core.EnsureAccept(8063);
      Core.KillMonster("murdermoon", "r2", "Left", "Tempest Soldier", "Murder Moon Plans");
      this.Story.MapItemQuest(8063, "murdermoon", 8373, 5);
    }
    this.Story.KillQuest(8064, "murdermoon", "Fifth Sepulchure");
    this.Story.KillQuest(9223, "murdermoon", "Tempest Soldier");
    if (StopEarly) {
      return;
    }
    if (!this.Story.QuestProgression(9224)) {
      this.Adv.GearStore(true);
      if (!Core.CheckInventory(["Dark Lord", "Darkside"], true)) {
        this.GetDL();
      } else {
        if (Core.CheckInventory("Dark Lord")) {
          Core.Equip("Dark Lord");
        } else {
          if (Core.CheckInventory("Darkside")) {
            Core.Equip("Darkside");
          } else {
            Core.Logger("Neither \u0060Darkside or \u0060Dark Lord\u0060 owned... guess we\u0027ll use what u have on peasant");
          }
        }
      }
      if (this.Adv.uElysium()) {
        let EquippedWeapon = Bot.Inventory.Items.Find((i => (((i != null) && i.Equipped) && (this.Adv.WeaponCatagories || []).includes(i.Category))));
        this.Adv.EnhanceItem(EquippedWeapon.Name, EnhancementType.Wizard, WeaponSpecial.Elysium);
      }
      this.Story.KillQuest(9224, "murdermoon", "Fourth Lynaria");
      this.Adv.GearStore(true, true);
    }
  }
  GetDL() {
    if (Core.CheckInventory("Dark Lord")) {
      return;
    }
    Core.AddDrop(`Cyber Crystal`, "S Ring", "Fifth Lord\u0027s Filtrinator", "Dark Helmet", "Dotty");
    Core.EquipClass(ClassType.Farm);
    Core.RegisterQuests(8065);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Cyber Crystal", 66))) {
      Core.KillMonster("murdermoon", "r2", "Left", "Tempest Soldier", "Tempest Soldier Badge", 5, false);
    }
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
    this.Adv.RankUpClass("Dark Lord");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MurderMoon();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
