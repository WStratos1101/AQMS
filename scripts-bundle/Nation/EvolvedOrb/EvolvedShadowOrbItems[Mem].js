// Transpiled by AQMS Roslyn AST Transpiler from Nation/EvolvedOrb/EvolvedShadowOrbItems[Mem].cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Other/Classes/REP-based/Bard.js");
if (typeof Include === "function") Include("Nation/EvolvedOrb/EvolvedShadowOrb[Mem].js");
if (typeof Include === "function") Include("Other/MergeShops/BattleConGearMerge.js");
if (typeof Include === "function") Include("Other/Various/Potions.js");

var EvolvedShadowOrbItems = globalThis.EvolvedShadowOrbItems = class EvolvedShadowOrbItems {
  constructor() {
    this.Rewards = ["Evolved Shadow of Nulgath", "Evolved Shadow Helm", "Evolved Shadow Spear of Nulgath"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get ESO() { return __singleton("EvolvedShadowOrb"); }
  set ESO(_v) {}
  get Bard() { return __singleton("Bard"); }
  set Bard(_v) {}
  get BCon() { return __singleton("BattleConGearMerge"); }
  set BCon(_v) {}
  get Potion() { return __singleton("PotionBuyer"); }
  set Potion(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.GetItems();
    Core.SetOptions(false);
  }
  GetItems() {
    if (!Core.IsMember) {
      Core.Logger("This bot requiers membership.");
      return;
    }
    if (Core.CheckInventory(this.Rewards, false)) {
      Core.Logger("You already own all Evolved Shadow Orb quest items.");
      return;
    }
    this.ESO.GetEvolvedShadowOrb();
    Core.Unbank("Evolved Shadow Orb");
    this.RebornDarkSide();
    this.VoidEmotions();
    this.ShapeNothingness();
  }
  RebornDarkSide() {
    if (Core.CheckInventory("Evolved Shadow of Nulgath")) {
      Core.Logger("\u0022Evolved Shadow of Nulgath\u0022 owned");
      return;
    }
    let requiredItems = ["Evolved Shadow Orb", "Platinum Coin of Nulgath: 2500"];
    for (const item of __iter(requiredItems)) {
      if (!Core.CheckInventory(item)) {
        Core.Logger(`Missing required item: ${item}. CANNOT PROCEED, STOPPING THE BOT`, true);
        return;
      }
    }
    for (const q of __iter([4773, 4772, 4771])) {
      switch (q) {
        case 4773:
        case 4772:
          let req = ((q === 4772) ? 4813 : 5430);
          if ((!Core.IsMember || !Core.CheckInventory(req))) {
            continue;
          }
          Core.HuntMonster("lightguard", "Mysterious Spirit", "Lightguardian Spirit Blade");
          this.Adv.BuyItem("citadel", 44, 843);
          if (!Core.CheckInventory("Scroll of Dark Energy", 30)) {
            Core.JoinSWF("mobius", "ChiralValley/town-Mobius-21Feb14.swf", "Slugfit", "Bottom");
            Core.HuntMonster("mobius", "Slugfit", "Mystic Quills", 3, false);
            Core.BuyItem("dragonrune", 549, "Ember Ink", 3);
            while (((!Bot.ShouldStop() && Core.CheckInventory("Ember Ink")) && !Core.CheckInventory("Scroll of Dark Energy", 30))) {
              Core.ChainComplete(2298);
            }
            Bot.Wait.ForPickup("Scroll of Dark Energy");
          }
          if (!Core.CheckInventory("Scroll of Dark Grip", 30)) {
            Core.JoinSWF("mobius", "ChiralValley/town-Mobius-21Feb14.swf", "Slugfit", "Bottom");
            Core.HuntMonster("mobius", "Slugfit", "Mystic Quills", 3, false);
            Core.BuyItem("dragonrune", 549, "Runik Ink", 3);
            while (((!Bot.ShouldStop() && Core.CheckInventory("Runik Ink")) && !Core.CheckInventory("Scroll of Dark Grip", 30))) {
              Core.ChainComplete(2349);
            }
          }
          this.Nation.EssenceofNulgath(80);
          this.Nation.FarmTotemofNulgath(10);
          Core.EnsureComplete(q);
          Bot.Wait.ForPickup(33182);
          return;
        case 4771:
          Core.AddDrop("Evolved Shadow of Nulgath");
          this.Bard.GetBard(true);
          this.Nation.FarmUni13(3);
          this.Adv.BuyItem("tercessuinotlim", 1951, "Unidentified 25");
          this.Nation.FarmVoucher(true);
          if (!Core.CheckInventory("Behemoth Blade of Shadow")) {
            Core.EquipClass(ClassType.Solo);
            if (!Core.CheckInventory("Basic War Sword")) {
              this.Farm.BludrutBrawlBoss(100);
              Core.BuyItem("battleon", 222, "Basic War Sword");
            }
            if (!Core.CheckInventory("Steel Afterlife")) {
              this.Farm.BludrutBrawlBoss(100);
              Core.BuyItem("battleon", 222, "Steel Afterlife");
            }
            if (!Core.CheckInventory("Behemoth Blade of Shadow")) {
              this.Farm.BludrutBrawlBoss(500);
              Core.BuyItem("battleon", 222, "Behemoth Blade of Shadow");
            }
          }
          Core.EquipClass(ClassType.Farm);
          this.Nation.ApprovalAndFavor(1, 0);
          this.Nation.FarmFiendToken(30);
          this.BCon.BuyAllMerge("Azure Starblade");
          Bot.Wait.ForPickup("Evolved Shadow of Nulgath");
          return;
      }
    }
    Core.Logger("No valid quest path found.", true);
  }
  VoidEmotions() {
    if (Core.CheckInventory("Evolved Shadow Helm")) {
      Core.Logger("\u0022Evolved Shadow Helm\u0022 owned");
      return;
    }
    if (!Core.CheckInventory("Platinum Coin of Nulgath: 300")) {
      Core.Logger("Platinum Coin of Nulgath 300 not found");
      return;
    }
    Core.AddDrop("Evolved Shadow Helm");
    Core.EnsureAccept(4774);
    Core.EquipClass(ClassType.Farm);
    this.Nation.FarmDarkCrystalShard(10);
    this.Nation.FarmDiamondofNulgath(50);
    this.Nation.FarmVoucher(false);
    this.Nation.FarmBloodGem(5);
    Core.EquipClass(ClassType.Solo);
    Core.KillMonster("chaoslord", "r2", "Left", "*", "There is no Myself", false);
    Core.EnsureComplete(4774);
    Bot.Wait.ForPickup("Evolved Shadow Helm");
  }
  ShapeNothingness() {
    if (Core.CheckInventory("Evolved Shadow Spear of Nulgath")) {
      Core.Logger("\u0022Evolved Shadow Spear of Nulgath\u0022 owned");
      return;
    }
    if (!Core.CheckInventory("Platinum Coin of Nulgath: 2500")) {
      Core.Logger("Platinum Coin of Nulgath 2500 not found");
      return;
    }
    Core.AddDrop("Unidentified 29", "Random Weapon of Nulgath", "Evolved Shadow Spear of Nulgath");
    Core.EnsureAccept(4775);
    Core.EquipClass(ClassType.Farm);
    this.Nation.FarmUni10(30);
    this.Nation.FarmTaintedGem(30);
    this.Nation.FarmDarkCrystalShard(30);
    this.Nation.Supplies("Unidentified 29");
    this.Nation.Supplies("Random Weapon of Nulgath");
    this.Nation.FarmVoucher(false);
    this.Nation.FarmTotemofNulgath(10);
    this.Adv.BuyItem("alchemyacademy", 2036, 12055, 15, 7653);
    Core.EnsureComplete(4775);
    Bot.Wait.ForPickup("Evolved Shadow Spear of Nulgath");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EvolvedShadowOrbItems();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
