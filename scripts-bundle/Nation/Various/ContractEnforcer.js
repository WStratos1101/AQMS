// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/ContractEnforcer.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Good/BLoD/CoreBLOD.js");
if (typeof Include === "function") Include("Nation/Various/TarosManslayer.js");
if (typeof Include === "function") Include("Nation/Various/PurifiedClaymoreOfDestiny.js");
if (typeof Include === "function") Include("Nation/Various/DragonBlade[mem].js");
if (typeof Include === "function") Include("Nation/MergeShops/NulgathDiamondMerge.js");
if (typeof Include === "function") Include("Nation/Various/TheLeeryContract[Member].js");
if (typeof Include === "function") Include("Nation/Various/JuggernautItems.js");
if (typeof Include === "function") Include("Nation/MergeShops/DirtlickersMerge.js");

var ContractEnforcer = globalThis.ContractEnforcer = class ContractEnforcer {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get NDM() { return __singleton("NulgathDiamondMerge"); }
  set NDM(_v) {}
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  get DLM() { return __singleton("DirtlickersMerge"); }
  set DLM(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetArmor();
    Core.SetOptions(false);
  }
  GetArmor() {
    if (Core.CheckInventory("Contract Enforcer of Nulgath")) {
      return;
    }
    if (!Core.CheckInventory("Malakai\u0027s Katana Pet")) {
      Core.Logger("Malakai\u0027s Katana Pet required for this armor, getting it now.");
      this.NDM.BuyAllMerge("Malakai\u0027s Katana Pet");
    }
    Core.AddDrop("Contract Enforcer of Nulgath");
    this.Adornments();
    this.Armaments();
    this.Nation.FarmUni13(3);
    this.Nation.FarmDarkCrystalShard(100);
    this.Nation.FarmTotemofNulgath(5);
    this.Nation.FarmBloodGem(25);
    this.DLM.BuyAllMerge("Shadow Legacy of Nulgath");
    this.Adv.BuyItem("tercessuinotlim", 1951, "Unmoulded Fiend Essence");
    Core.EnsureAccept(10050);
    Core.HuntMonster("ebilcorphq", "Dage the Evil", "Dage\u0027s Contract", false);
    if (!Core.CheckInventory("Pearl of Nulgath", 4)) {
      this.Daily.PearlOfNulgath();
      if (!Core.CheckInventory("Pearl of Nulgath", 4)) {
        Core.Logger(`You need 4 Pearls of Nulgath to complete the quest, you have ${Bot.Inventory.GetQuantity("Pearl of Nulgath")}/4`);
        return;
      }
    }
    if (!Core.CheckInventory(Core.QuestRequirements(10050))) {
      if (!Core.CheckInventory(Core.QuestRequirements(10050))) {
        Core.Logger("You need to have both rewards from both quests in order to complete the quest. Run the script again tomorrow.");
        return;
      }
    }
    Core.EnsureComplete(10050);
    Core.ToBank(Core.QuestRewards(10048, 10049));
  }
  Adornments() {
    if (Core.CheckInventory(Core.QuestRewards(10048))) {
      return;
    }
    Core.AddDrop(Core.QuestRewards(10048));
    this.Nation.FarmUni13(1);
    this.Nation.FarmDiamondofNulgath(250);
    this.Nation.FarmVoucher(true, true);
    Core.HuntMonster("evilwarnul", "Undead Legend", "Wings of Revontheus", false);
    this.Nation.ApprovalAndFavor(1000, 1000);
    if (!Core.CheckInventory("Pearl of Nulgath", 2)) {
      this.Daily.PearlOfNulgath();
      if (!Core.CheckInventory("Pearl of Nulgath", 2)) {
        Core.Logger(`You need 2 Pearls of Nulgath to complete the quest, you have ${(Bot.Inventory.GetQuantity("Pearl of Nulgath") / 2)}`);
        return;
      }
    }
    Core.EnsureAccept(10048);
    Core.EnsureCompleteChoose(10048);
  }
  Armaments() {
    if (Core.CheckInventory(Core.QuestRewards(10049))) {
      return;
    }
    Core.AddDrop(Core.QuestRewards(10049));
    this.Nation.FarmUni13(1);
    this.Nation.FarmTaintedGem(150);
    this.Nation.Supplies("Random Weapon of Nulgath");
    this.Nation.FarmGemofNulgath(35);
    Bot.Quests.UpdateQuest(9531);
    Core.HuntMonster("voidrefuge", "Carnage", "Bloodletter Katana", false);
    if (!Core.CheckInventory("Pearl of Nulgath", 3)) {
      this.Daily.PearlOfNulgath();
      if (!Core.CheckInventory("Pearl of Nulgath", 3)) {
        Core.Logger(`You need 3 Pearls of Nulgath to complete the quest, you have ${(Bot.Inventory.GetQuantity("Pearl of Nulgath") / 3)}`);
        return;
      }
    }
    Core.EnsureAccept(10049);
    Core.EnsureCompleteChoose(10049);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ContractEnforcer();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
