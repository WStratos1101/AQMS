// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/KathoolAdept.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/AgeOfRuin/CoreAOR.js");
if (typeof Include === "function") Include("Other/MergeShops/UndineCommissaryMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/SeaviewSouvenirsMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/TwilightZoneMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/AbyssalZoneMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/TrenchObserveMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/SeaVoiceMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/MidnightZoneMerge.js");

var KathoolAdept = globalThis.KathoolAdept = class KathoolAdept {
  constructor() {
    this.RequiredArmors = ["Kathool Acolyte", "Ashray Elf Warden", "Midnight Glaucus Sage", "DeepWater Drow", "Ashray Villager", "Evacuation Protocol Suit", "Undine Defence Director", "Elven Heritage Guardian"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get AOR() { return __singleton("CoreAOR"); }
  set AOR(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(this.RequiredArmors || [])));
    (Core.BankingBlackList.push(...(["Adeptus Kathooli", "Johnnyfish", "Kultist\u0027s Morsel", "Kathool Adept"] || [])));
    Core.SetOptions();
    try {
      this.GetClass();
    } finally {
      Core.SetOptions(false);
    }
  }
  GetClass(rankUpClass = true) {
    if (Core.CheckInventory(104429, false)) {
      Core.Logger("Kathool Adept is already owned.");
      if (rankUpClass) {
        this.Adv.RankUpClass("Kathool Adept");
      }
      return;
    }
    this.Farm.Experience(80);
    if (Bot.ShouldStop()) {
      return;
    }
    this.AOR.SeaVoice();
    if (Bot.ShouldStop()) {
      return;
    }
    Bot.Wait.ForTrue((() => Core.isCompletedBefore(9348, false)), 20);
    if (Bot.ShouldStop()) {
      return;
    }
    if (!Core.isCompletedBefore(9348, false)) {
      Core.Logger("Voice in the Sea saga completion was not confirmed. Class quests will not start.");
      return;
    }
    Core.AddDrop(104429, 104532, 104533);
    Core.Join("callofkathool");
    if (!Bot.Quests.IsUnlocked(10920)) {
      if (Core.CheckInventory(78153)) {
        Core.Logger("Using the owned Adeptus Kathooli shortcut.");
        if (!this.AcceptQuest(10919)) {
          return;
        }
        Core.EnsureComplete(10919);
      } else {
        if (!this.BottomFeeder()) {
          return;
        }
      }
      Bot.Wait.ForTrue((() => Bot.Quests.IsUnlocked(10920)), 20);
      if (Bot.ShouldStop()) {
        return;
      }
      if (!Bot.Quests.IsUnlocked(10920)) {
        Core.Logger("Call of Kathool is still locked. Unlock quest completion was not confirmed.");
        return;
      }
    }
    Core.Join("callofkathool");
    if (!this.AcceptQuest(10920)) {
      return;
    }
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("callofkathool", "Mad Morsel", "Kathool\u0027s Morsel Consumed", false);
    if (Bot.ShouldStop()) {
      return;
    }
    if (!Bot.TempInv.Contains(104534)) {
      Core.Logger("The Mad Morsel quest drop was not obtained.");
      return;
    }
    Core.EnsureComplete(10920, 104429);
    Bot.Wait.ForTrue((() => Bot.Inventory.Contains(104429)), 20);
    if (Bot.Inventory.Contains(104429)) {
      Core.Logger("Kathool Adept obtained.");
      if (rankUpClass) {
        this.Adv.RankUpClass("Kathool Adept");
      }
    } else {
      Core.Logger("The Kathool Adept reward was not received. Check the quest and inventory space.");
    }
  }
  BottomFeeder() {
    this.FarmRequiredArmors();
    if (Bot.ShouldStop()) {
      return false;
    }
    for (const armor of __iter(this.RequiredArmors)) {
      if ((!Core.CheckInventory(armor) || !Bot.Inventory.Contains(armor))) {
        Core.Logger(`Required armor is missing from inventory: ${armor}.`);
        return false;
      }
    }
    this.Farm.SomniaREP();
    if (Bot.ShouldStop()) {
      return false;
    }
    if ((this.Farm.FactionRank("Somnia") < 10)) {
      Core.Logger("Bottom Feeder requires rank 10 Somnia.");
      return false;
    }
    this.Farm.FishingREP();
    if (Bot.ShouldStop()) {
      return false;
    }
    if ((this.Farm.FactionRank("Fishing") < 10)) {
      Core.Logger("Johnnyfish requires rank 10 Fishing.");
      return false;
    }
    Core.BuyItem("greenguardwest", 363, 104533, 15252);
    if (Bot.ShouldStop()) {
      return false;
    }
    if ((!Core.CheckInventory(104533) || !Bot.Inventory.Contains(104533))) {
      Core.Logger("Johnnyfish is missing from inventory.");
      return false;
    }
    Core.Join("callofkathool");
    if (!this.AcceptQuest(10918)) {
      return false;
    }
    Core.EquipClass(ClassType.Farm);
    Core.HuntMonster("callofkathool", "Kathool Kultist", "Kultist\u0027s Morsel", 75, false, false);
    if (Bot.ShouldStop()) {
      return false;
    }
    if (!Bot.Inventory.Contains(104532, 75)) {
      Core.Logger("Bottom Feeder requires 75 Kultist morsels in inventory.");
      return false;
    }
    Core.EnsureComplete(10918);
    return !Bot.ShouldStop();
  }
  FarmRequiredArmors() {
    if ((!Bot.ShouldStop() && !Core.CheckInventory("Ashray Villager"))) {
      __singleton("SeaviewSouvenirsMerge").BuyAllMerge("Ashray Villager");
    }
    if ((!Bot.ShouldStop() && !Core.CheckInventory("Undine Defence Director"))) {
      __singleton("UndineCommissaryMerge").BuyAllMerge("Undine Defence Director");
    }
    if ((!Bot.ShouldStop() && !Core.CheckInventory("Evacuation Protocol Suit"))) {
      __singleton("TwilightZoneMerge").BuyAllMerge("Evacuation Protocol Suit");
    }
    if ((!Bot.ShouldStop() && !Core.CheckInventory("Elven Heritage Guardian"))) {
      __singleton("MidnightZoneMerge").BuyAllMerge("Elven Heritage Guardian");
    }
    if ((!Bot.ShouldStop() && !Core.CheckInventory("DeepWater Drow"))) {
      __singleton("TrenchObserveMerge").BuyAllMerge("DeepWater Drow");
    }
    if ((!Bot.ShouldStop() && !Core.CheckInventory("Ashray Elf Warden"))) {
      __singleton("AbyssalZoneMerge").BuyAllMerge("Ashray Elf Warden");
    }
    if ((!Bot.ShouldStop() && !Core.CheckInventory("Midnight Glaucus Sage"))) {
      let seaVoice = __singleton("SeaVoiceMerge");
      if (!Core.CheckInventory("Midnight Glaucus Mystic")) {
        seaVoice.BuyAllMerge("Glaucus Sage");
        seaVoice.BuyAllMerge("Midnight Glaucus Mystic");
      }
      seaVoice.BuyAllMerge("Midnight Glaucus Sage");
    }
    if ((!Bot.ShouldStop() && !Core.CheckInventory("Kathool Acolyte"))) {
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("deepchaos", "Kathool", "Kathool Acolyte", false, false);
    }
  }
  AcceptQuest(questID) {
    if (Bot.ShouldStop()) {
      return false;
    }
    Core.EnsureAccept(questID);
    if (Bot.ShouldStop()) {
      return false;
    }
    if (Bot.Quests.IsInProgress(questID)) {
      return true;
    }
    Core.Logger(`Quest ${questID} was not accepted. Check its requirements.`);
    return false;
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new KathoolAdept();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
