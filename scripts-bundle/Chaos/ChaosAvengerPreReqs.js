// Transpiled by AQMS Roslyn AST Transpiler from Chaos/ChaosAvengerPreReqs.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");

var ChaosAvengerClass = globalThis.ChaosAvengerClass = class ChaosAvengerClass {
  constructor() {
    this.CavItems = ["Fragment of the Dragon", "Fragment of the Queen", "Fragments of the Lords B", "Fragments of the Lords A", "Fragment of Mount Doomskull", "Parallel Chaos Amulet"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get LOC() { return __singleton("Core13LoC"); }
  set LOC(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(this.CavItems || [])));
    Core.SetOptions();
    this.GetClass();
    Core.SetOptions(false);
  }
  GetClass(rankup = true) {
    if ((Core.CheckInventory("Empowered Chaos Avenger\u0027s GreatSword") || Core.CheckInventory("Chaos Avenger"))) {
      if (rankup) {
        this.Adv.RankUpClass("Chaos Avenger");
      }
      return;
    }
    if (!Core.isCompletedBefore(3881)) {
      this.Story.PreLoad(this);
    }
    this.LOC.Hero();
    Core.EnsureAccept(8301);
    this.FragmentoftheDragon();
    this.FragmentofMountDoomskull();
    this.FragmentsoftheLordsA();
    this.FragmentsoftheLordsB();
    this.FragmentoftheQueen();
    this.ParallelChaosAmulet();
    this.CompleteandBuy();
    if (rankup) {
      this.Adv.RankUpClass("Chaos Avenger");
    }
  }
  ParallelChaosAmulet() {
    if (Core.CheckInventory("Parallel Chaos Amulet")) {
      return;
    }
    if (Core.CheckInventory("Champion Drakath Insignia", 20)) {
      Core.Join("championdrakath");
      Core.BuyItem("championdrakath", 2055, "Parallel Chaos Amulet");
      return;
    } else {
      Core.Logger("not enough insigs");
      Bot.StopSync();
    }
  }
  FragmentoftheDragon() {
    if (Core.CheckInventory("Fragment of the Dragon")) {
      return;
    }
    Core.EquipClass(ClassType.Solo);
    Core.Join("chaoslord");
    Bot.Wait.ForMapLoad("chaoslord");
    Core.Jump("r2", "Left");
    Bot.Wait.ForCellChange("r2");
    let kys = ((Bot.Monsters.MapMonsters || []).find((x => ((x != null) && ((x.MapID === 1))))) ?? null);
    if ((kys != null)) {
      Core.KillMonster("chaoslord", "r2", "Left", ((kys.MapID === 0) ? 1 : kys.MapID), "Fragment of the Dragon", false);
    } else {
      Core.Logger("No monster found");
      return;
    }
  }
  FragmentofMountDoomskull() {
    if (Core.CheckInventory("Fragment of Mount Doomskull", 1300)) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    Core.HuntMonster("mountdoomskull", "Chaorrupted Rogue", "Fragment of Mount Doomskull", 1300, false);
  }
  FragmentsoftheLordsA() {
    if (Core.CheckInventory("Fragments of the Lords A")) {
      return;
    }
    Core.EquipClass(ClassType.Solo);
    let Ledgermayne = true;
    Core.KillEscherion("Escherion\u0027s Robe");
    Core.KillVath("Vath\u0027s Chaotic Dragonlord Armor");
    Core.KillKitsune("Chaos Shogun Armor");
    Core.HuntMonster("wolfwing", "Wolfwing", "Wolfwing Armor", false);
    Core.HuntMonster("palooza", "Discordia", "Discordia Armor", false);
    Core.HuntMonster("Ledgermayne", "Ledgermayne", "Ledgermayne", !Ledgermayne, Ledgermayne);
    Core.BuyItem("championdrakath", 2055, "Fragments of the Lords A");
  }
  FragmentsoftheLordsB() {
    if (Core.CheckInventory("Fragments of the Lords B")) {
      return;
    }
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("djinn", "Tibicenas", "Tibicenas", false);
    Core.HuntMonster("dreamnexus", "Khasaanda", "Soul of Chaos Armor", false);
    Core.HuntMonster("mqlesson", "Dragonoid", "Dragonoid of Hours", false);
    Core.HuntMonster("timespace", "Chaos Lord Iadoa", "Iadoa", false);
    Bot.Quests.UpdateQuest(2814);
    Core.HuntMonster("stormtemple", "Chaos Lord Lionfang", "Chaos Lionfang Armor", false);
    Core.HuntMonster("swordhavenfalls", "Chaos Lord Alteon", "Chaos Lord Alteon", false);
    this.Adv.GearStore(true);
    Core.KillXiang("Xiang Chaos");
    this.Adv.GearStore(true, true);
    Core.BuyItem("championdrakath", 2055, "Fragments of the Lords B");
  }
  FragmentoftheQueen() {
    if (Core.CheckInventory("Fragment of the Queen", 13)) {
      return;
    }
    Bot.Quests.UpdateQuest(8094);
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("transformation", "Queen of Monsters", "Fragment of the Queen", 13, false);
  }
  CompleteandBuy() {
    if (!Core.CheckInventory(this.CavItems)) {
      for (const item of __iter((this.CavItems || []).filter((x => !Core.CheckInventory(x))))) {
        Core.Logger(`Missing: ${item}`);
      }
      return;
    }
    Core.Unbank(this.CavItems);
    Core.EnsureComplete(8301);
    Bot.Wait.ForQuestComplete(8301);
    this.Adv.BuyItem("championdrakath", 2056, "Chaos Avenger");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ChaosAvengerClass();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
