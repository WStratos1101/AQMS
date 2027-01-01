// Transpiled by AQMS Roslyn AST Transpiler from Darkon/CoreDarkon.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/ElegyofMadness(Darkon)/CoreAstravia.js");

var CoreDarkon = globalThis.CoreDarkon = class CoreDarkon {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Astravia() { return __singleton("CoreAstravia"); }
  set Astravia(_v) {}
  ScriptMain(Bot) {
    Core.RunCore();
  }
  FarmReceipt(Quantity = 222, MaxStack = false) {
    return this.FirstErrand(Quantity, MaxStack);
  }
  FirstErrand(Quantity = 222, MaxStack = false) {
    let quest = Core.InitializeWithRetries((() => Core.EnsureLoad(7324)));
    if (MaxStack) {
      (Quantity = (((__c => __c == null ? null : (((__c.Rewards || []).find((x => (x.Name === "Darkon\u0027s Receipt"))) ?? null)?.MaxStack))(quest)) ?? Quantity));
    }
    if (Core.CheckInventory("Darkon\u0027s Receipt", Quantity)) {
      return;
    }
    Core.AddDrop("Darkon\u0027s Receipt");
    Core.FarmingLogger("Darkon\u0027s Receipt", Quantity);
    Core.EquipClass(ClassType.Farm);
    if (Core.CheckInventory(52924)) {
      Core.Logger("Preselling existing bananas as it can break.. somehow (AE fuckery?)");
      Core.SellItem(52924, true);
    }
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Darkon\u0027s Receipt", Quantity))) {
      Core.EnsureAccept(7324);
      Core.KillMonster("arcangrove", "LeftBack", "Left", "*", "Banana", 22, false);
      Core.EnsureComplete(7324);
    }
    Core.CancelRegisteredQuests();
  }
  SecondErrand(Quantity = 222, escapeWhile = false, MaxStack = false) {
    let quest = Core.InitializeWithRetries((() => Core.EnsureLoad(7325)));
    if (MaxStack) {
      (Quantity = (((__c => __c == null ? null : (((__c.Rewards || []).find((x => (x.Name === "Darkon\u0027s Receipt"))) ?? null)?.MaxStack))(quest)) ?? Quantity));
    }
    if (Core.CheckInventory("Darkon\u0027s Receipt", Quantity)) {
      return;
    }
    let EnoughPeople = false;
    Core.AddDrop("Darkon\u0027s Receipt");
    Core.FarmingLogger("Darkon\u0027s Receipt", Quantity);
    Core.EquipClass(ClassType.Solo);
    Bot.Quests.UpdateQuest(2954);
    Core.Join("doomvault", "r5", "Left");
    Core.RegisterQuests(7325);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Darkon\u0027s Receipt", Quantity))) {
      if ((String(Bot.Map.Name() || "").toLowerCase() === "doomvault")) {
        while ((!Bot.ShouldStop() && (Bot.Player.Cell() !== "r5"))) {
          Core.Jump("r5", "Left");
          Core.Sleep(5000);
        }
        if ((Bot.Map.PlayerCount >= 3)) {
          (EnoughPeople = true);
        } else {
          (EnoughPeople = false);
        }
      }
      if (((!EnoughPeople && !Core.IsMember) && escapeWhile)) {
        Core.CancelRegisteredQuests();
        return;
      }
      if ((!EnoughPeople && Core.IsMember)) {
        Core.HuntMonster("ultravoid", "Ultra Kathool", "Ingredients?", 22, false, true, false);
      } else {
        Core.KillMonster("doomvault", "r5", "Left", "Binky", "Ingredients?", 22, false, true, false);
      }
      Bot.Wait.ForPickup("Darkon\u0027s Receipt");
    }
    Core.CancelRegisteredQuests();
  }
  ThirdErrand(Quantity = 222, MaxStack = false) {
    let quest = Core.InitializeWithRetries((() => Core.EnsureLoad(7326)));
    if (MaxStack) {
      (Quantity = (((__c => __c == null ? null : (((__c.Rewards || []).find((x => (x.Name === "Darkon\u0027s Receipt"))) ?? null)?.MaxStack))(quest)) ?? Quantity));
    }
    if (Core.CheckInventory("Darkon\u0027s Receipt", Quantity)) {
      return;
    }
    Core.AddDrop("Darkon\u0027s Receipt");
    Core.FarmingLogger("Darkon\u0027s Receipt", Quantity);
    Core.EquipClass(ClassType.Dodge);
    Core.RegisterQuests(7326);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Darkon\u0027s Receipt", Quantity))) {
      this.Adv.GearStore(true);
      Core.HuntMonster("tercessuinotlim", "Nulgath", "Nulgath\u0027s mask", 1, false, true);
      Bot.Wait.ForPickup("Darkon\u0027s Receipt");
    }
    this.Adv.GearStore(true, true);
    Core.CancelRegisteredQuests();
  }
  Teeth(Quantity = 300, MaxStack = false) {
    let quest = Core.InitializeWithRetries((() => Core.EnsureLoad(7780)));
    if (MaxStack) {
      (Quantity = (((__c => __c == null ? null : (((__c.Rewards || []).find((x => (x.Name === "Teeth"))) ?? null)?.MaxStack))(quest)) ?? Quantity));
    }
    if (Core.CheckInventory("Teeth", Quantity)) {
      return;
    }
    Core.AddDrop("Teeth");
    this.Astravia.Eridani();
    Core.FarmingLogger("Teeth", Quantity);
    Core.EquipClass(ClassType.Solo);
    Core.RegisterQuests(7780);
    while ((!Bot.ShouldStop() && (!Core.CheckInventory("Teeth", Quantity)))) {
      Core.HuntMonster("eridani", "Wolf-Like Creature", "Tooth", 28, false, false);
      (Bot.Options.AttackWithoutTarget = true);
      Core.KillMonster("eridani", "r4", "Left", "Creature 15", "Wisdom Tooth", 4, false, false);
      (Bot.Options.AttackWithoutTarget = false);
      Bot.Wait.ForPickup("Teeth");
    }
    Core.CancelRegisteredQuests();
  }
  LasGratitude(Quantity = 300, MaxStack = false) {
    let quest = Core.InitializeWithRetries((() => Core.EnsureLoad(8001)));
    if (MaxStack) {
      (Quantity = (((__c => __c == null ? null : (((__c.Rewards || []).find((x => (x.Name === "La\u0027s Gratitude"))) ?? null)?.MaxStack))(quest)) ?? Quantity));
    }
    if (Core.CheckInventory("La\u0027s Gratitude", Quantity)) {
      return;
    }
    Core.AddDrop("La\u0027s Gratitude");
    this.Astravia.Astravia();
    Core.FarmingLogger("La\u0027s Gratitude", Quantity);
    Core.EquipClass(ClassType.Solo);
    Core.RegisterQuests(8001);
    while ((!Bot.ShouldStop() && (!Core.CheckInventory("La\u0027s Gratitude", Quantity)))) {
      Core.HuntMonster("astravia", "Creature 27", "Broken Dog Tag", 20, false);
      Core.HuntMonster("astravia", "Creature 27", "Intact Dog Tag", 5, false);
      Bot.Wait.ForPickup("La\u0027s Gratitude");
    }
    Core.CancelRegisteredQuests();
  }
  AstravianMedal(Quantity = 300, MaxStack = false) {
    let quest = Core.InitializeWithRetries((() => Core.EnsureLoad(8257)));
    if (MaxStack) {
      (Quantity = (((__c => __c == null ? null : (((__c.Rewards || []).find((x => (x.Name === "Astravian Medal"))) ?? null)?.MaxStack))(quest)) ?? Quantity));
    }
    if (Core.CheckInventory("Astravian Medal", Quantity)) {
      return;
    }
    Core.AddDrop("Astravian Medal");
    this.Astravia.AstraviaCastle();
    Core.FarmingLogger("Astravian Medal", Quantity);
    Core.RegisterQuests(8257);
    while ((!Bot.ShouldStop() && (!Core.CheckInventory("Astravian Medal", Quantity)))) {
      Core.EquipClass(ClassType.Farm);
      (Bot.Options.AttackWithoutTarget = true);
      Core.HuntMonster("astraviacastle", "Creature 27", "Defaced Portrait", 10, false);
      Core.HuntMonster("astraviacastle", "Creature 20", "Smashed Sculpture", 4, false);
      (Bot.Options.AttackWithoutTarget = false);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("astraviacastle", "The Sun", "Burned Banana", false);
      Bot.Wait.ForPickup("Astravian Medal");
    }
    Core.CancelRegisteredQuests();
  }
  AMelody(Quantity = 300, MaxStack = false) {
    let quest = Core.InitializeWithRetries((() => Core.EnsureLoad(8396)));
    if (MaxStack) {
      (Quantity = (((__c => __c == null ? null : (((__c.Rewards || []).find((x => (x.Name === "A Melody"))) ?? null)?.MaxStack))(quest)) ?? Quantity));
    }
    if (Core.CheckInventory("A Melody", Quantity)) {
      return;
    }
    Core.AddDrop("A Melody");
    this.Astravia.AstraviaJudgement();
    Core.FarmingLogger("A Melody", Quantity);
    Core.RegisterQuests(8396);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("A Melody", Quantity))) {
      Core.EquipClass(ClassType.Farm);
      Core.KillMonster("astraviajudge", "r3", "Left", "*", "Brass", 10, false);
      Core.KillMonster("astraviajudge", "r2", "Left", "*", "Sinew", 10, false);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("astraviajudge", "La", "Knight\u0027s Favor", false);
      Bot.Wait.ForPickup("A Melody");
    }
    Core.CancelRegisteredQuests();
  }
  BanditsCorrespondence(Quantity = 3000, MaxStack = false) {
    let quest = Core.InitializeWithRetries((() => Core.EnsureLoad(8531)));
    if (MaxStack) {
      (Quantity = (((__c => __c == null ? null : (((__c.Rewards || []).find((x => (x.Name === "Bandit\u0027s Correspondence"))) ?? null)?.MaxStack))(quest)) ?? Quantity));
    }
    if (Core.CheckInventory("Bandit\u0027s Correspondence", Quantity)) {
      return;
    }
    Core.AddDrop("Bandit\u0027s Correspondence");
    this.Astravia.EridaniPast();
    Core.FarmingLogger("Bandit\u0027s Correspondence", Quantity);
    Core.RegisterQuests(8531);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Bandit\u0027s Correspondence", Quantity))) {
      Core.EquipClass(ClassType.Farm);
      Core.KillMonster("eridanipast", "r3", "Left", "Dog", "Dogs Confiscated", 12, false);
      Core.KillMonster("eridanipast", "r9", "Left", "Bandit", "Bandit Contraband", 12, false);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonsterMapID("eridanipast", 19, "Seraphic Sparred", false);
      Bot.Wait.ForPickup("Bandit\u0027s Correspondence");
    }
    Core.CancelRegisteredQuests();
  }
  SukisPrestiege(Quantity = 300, MaxStack = false) {
    let quest = Core.InitializeWithRetries((() => Core.EnsureLoad(8602)));
    if (MaxStack) {
      (Quantity = (((__c => __c == null ? null : (((__c.Rewards || []).find((x => (x.Name === "Suki\u0027s Prestige"))) ?? null)?.MaxStack))(quest)) ?? Quantity));
    }
    if (Core.CheckInventory("Suki\u0027s Prestige", Quantity)) {
      return;
    }
    Core.AddDrop("Suki\u0027s Prestige");
    this.Astravia.CompleteCoreAstravia();
    Core.FarmingLogger("Suki\u0027s Prestige", Quantity);
    Core.RegisterQuests(8602);
    while ((!Bot.ShouldStop() && (!Core.CheckInventory("Suki\u0027s Prestige", Quantity)))) {
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("astraviapast", "Regulus", "Regulus\u0027 Rematch Won", false);
      Core.HuntMonster("astraviapast", "Titania", "Titania\u0027s Rematch Won", false);
      Core.HuntMonster("astraviapast", "Aurola", "Aurola\u0027s Rematch Won", false);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("astraviapast", "Astravian Soldier", "Soldiers Trained", 8, false);
      Bot.Wait.ForPickup("Suki\u0027s Prestige");
    }
    Core.CancelRegisteredQuests();
  }
  AncientRemnant(Quantity = 300, MaxStack = false) {
    let quest = Core.InitializeWithRetries((() => Core.EnsureLoad(8641)));
    if (MaxStack) {
      (Quantity = (((__c => __c == null ? null : (((__c.Rewards || []).find((x => (x.Name === "Ancient Remnant"))) ?? null)?.MaxStack))(quest)) ?? Quantity));
    }
    if (Core.CheckInventory("Ancient Remnant", Quantity)) {
      return;
    }
    Core.AddDrop("Ancient Remnant");
    this.Astravia.FirstObservatory();
    Core.FarmingLogger("Ancient Remnant", Quantity);
    Core.RegisterQuests(8641);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Ancient Remnant", Quantity))) {
      Core.JumpWait();
      Core.EquipClass(ClassType.Farm);
      Core.KillMonster("firstobservatory", "r7", "Left", "Ancient Creature", "Creature Samples", 6, false);
      Core.KillMonster("firstobservatory", "r6", "Left", "Ancient Turret", "Turret Pieces", 12, false);
      Core.JumpWait();
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster(`firstobservatory`, "Empress\u2019 Finger", "Alprecha Observed", false);
      Bot.Wait.ForPickup("Ancient Remnant");
    }
    Core.CancelRegisteredQuests();
  }
  WheelofFortune(FlowerQuantity = 1000, ScaleQuantity = 1000, MaxStack = false) {
    let quest = Core.InitializeWithRetries((() => Core.EnsureLoad(8688)));
    if ((quest == null)) {
      Core.Logger("Quest 8688 not found, please ensure you have the Elegy of Madness story completed.");
      return;
    }
    if (MaxStack) {
      (FlowerQuantity = ((((quest.Rewards || []).find((x => (x.Name === "Mourning Flower"))) ?? null)?.MaxStack) ?? FlowerQuantity));
      (ScaleQuantity = ((((quest.Rewards || []).find((x => (x.Name === "Jus Divinum Scale"))) ?? null)?.MaxStack) ?? ScaleQuantity));
    }
    if ((Core.CheckInventory("Mourning Flower", FlowerQuantity) && Core.CheckInventory("Jus Divinum Scale", ScaleQuantity))) {
      return;
    }
    if (((FlowerQuantity > 0) && (ScaleQuantity > 0))) {
      Core.Logger((`Farming Mourning Flower (${Core.dynamicQuant("Mourning Flower", false)}/${FlowerQuantity}) ` + `and Jus Divinum Scale (${Core.dynamicQuant("Jus Divinum Scale", false)}/${ScaleQuantity})`));
    }
    Core.AddDrop("Mourning Flower", "Jus Divinum Scale");
    this.Astravia.GenesisGarden();
    Core.RegisterQuests(8688);
    while (((!Bot.ShouldStop() && !Core.CheckInventory("Mourning Flower", FlowerQuantity)) || !Core.CheckInventory("Jus Divinum Scale", ScaleQuantity))) {
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("genesisgarden", "Long-eared Beast", "Beast Subject", 7, false);
      Core.HuntMonster("genesisgarden", "Undead Humanoid", "Humanoid Subject", 7, false);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("genesisgarden", "Ancient Mecha", "Replacement Parts", 7, false);
    }
    Core.CancelRegisteredQuests();
  }
  UnfinishedMusicalScore(Quantity = 300) {
    if (Core.CheckInventory("Unfinished Musical Score", Quantity)) {
      return;
    }
    Bot.Quests.UpdateQuest(8733);
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("theworld", "Encore Darkon", "Unfinished Musical Score", Quantity, false);
    Bot.Wait.ForPickup("Unfinished Musical Score");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreDarkon();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
