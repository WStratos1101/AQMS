// Transpiled by AQMS Roslyn AST Transpiler from Other/Various/ShadowslayerSummoningRitual.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/7DeadlyDragons/Core7DD.js");
if (typeof Include === "function") Include("Story/GiantTaleStory.js");
if (typeof Include === "function") Include("Farm/BuyScrolls.js");
if (typeof Include === "function") Include("Story/ShadowSlayerK.js");

var ShadowslayerSummoningRitual = globalThis.ShadowslayerSummoningRitual = class ShadowslayerSummoningRitual {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get ShadowStory() { return __singleton("ShadowSlayerK"); }
  set ShadowStory(_v) {}
  get DD() { return __singleton("Core7DD"); }
  set DD(_v) {}
  get Scroll() { return __singleton("BuyScrolls"); }
  set Scroll(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetAll();
    Core.SetOptions(false);
  }
  GetAll(MovetoQuest2 = false, itemFarm = null) {
    this.ShadowStory.Storyline();
    let RewardOptions = Core.EnsureLoad(8835).Rewards;
    let RewardsList = [];
    for (const Item of __iter(RewardOptions)) {
      (RewardsList.push(Item.Name));
    }
    let Rewards = Array.from(RewardsList || []);
    Core.AddDrop(Rewards);
    let count = 0;
    Core.CheckSpaces(count, Rewards);
    this.ShadowSlayersApprentice();
    if (!(!(itemFarm) || String(itemFarm).trim().length === 0)) {
      (Rewards = [itemFarm]);
    }
    for (const item of __iter(Rewards)) {
      if ((((!MovetoQuest2 && Core.CheckInventory(item, false))) || ((MovetoQuest2 && Core.CheckInventory("Sparkly Shadowslayer Relic"))))) {
        continue;
      }
      while ((!Bot.ShouldStop() && ((((!MovetoQuest2 && !Core.CheckInventory(item, false))) || ((MovetoQuest2 && !Core.CheckInventory("Sparkly Shadowslayer Relic"))))))) {
        Core.Logger((`Getting ${item}. Rewards Left: ${(Rewards.length - count)} more item` + (((((Rewards.length - count)) > 1) ? "s" : ""))));
        Core.EnsureAccept(8835);
        this.Scroll.BuyScroll(Scrolls.SpiritRend, 30);
        this.Scroll.BuyScroll(Scrolls.Eclipse, 15);
        this.Scroll.BuyScroll(Scrolls.BlessedShard, 30);
        Core.AddDrop("Meat Ration", "Grain Ration", "Dairy Ration");
        while ((!Bot.ShouldStop() && !Core.CheckInventory("Meat Ration"))) {
          Core.EnsureAccept(8263);
          Core.HuntMonster("cellar", "GreenRat", "Green Mystery Meat", 10);
          Core.EnsureComplete(8263);
          Bot.Wait.ForPickup("Meat Ration");
        }
        while ((!Bot.ShouldStop() && !Core.CheckInventory("Grain Ration", 2))) {
          Core.EnsureAccept(8264);
          Core.KillMonster("castletunnels", "r5", "Left", "Blood Maggot", "Bundle of Rice", 3);
          Core.EnsureComplete(8264);
          Bot.Wait.ForPickup("Grain Ration");
        }
        while ((!Bot.ShouldStop() && !Core.CheckInventory("Dairy Ration"))) {
          Core.EnsureAccept(8265);
          Core.KillMonster("odokuro", "Boss", "Right", "O-dokuro", "Bone Hurt Juice", 5);
          Core.EnsureComplete(8265);
          Bot.Wait.ForPickup("Dairy Ration");
        }
        Core.EnsureComplete(8835);
        Core.ToBank(item);
      }
      let AbandonThese = [2309, 2317, 8263, 8264, 8265, 8835];
      Bot.Quests.UnregisterQuests(AbandonThese);
      Core.AbandonQuest(AbandonThese);
    }
  }
  ShadowSlayersApprentice() {
    if (!Core.CheckInventory("ShadowSlayer\u0027s Apprentice")) {
      Core.FarmingLogger("ShadowSlayer\u0027s Apprentice", 1);
      Core.AddDrop("Shadowslayer Apprentice Badge");
      Core.HuntMonster("chaosbeast", "Kathool", "Chibi Eldritch Yume", false);
      Core.EnsureAccept(8266);
      this.Daily.EldersBlood();
      if (!Core.CheckInventory("Holy Wasabi")) {
        Core.AddDrop("Holy Wasabi");
        Core.EnsureAccept(1075);
        Core.EquipClass(ClassType.Farm);
        Core.HuntMonster("doomwood", "Doomwood Ectomancer", "Dried Wasabi Powder", 4);
        Core.GetMapItem(428, 1, "lightguard");
        Core.Join("lightguard");
        Core.EnsureComplete(1075);
        Bot.Wait.ForPickup("Holy Wasabi");
      }
      this.Adv.BuyItem("alchemyacademy", 2036, "Sage Tonic", 3);
      this.DD.HazMatSuit();
      Core.HuntMonster("sloth", "Phlegnn", "Unnatural Ooze", 8);
      Core.HuntMonster("beehive", "Killer Queen Bee", "Sleepy Honey");
      Core.EnsureComplete(8266);
      Core.BuyItem("safiria", 2044, "ShadowSlayer\u0027s Apprentice");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ShadowslayerSummoningRitual();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
