// Transpiled by AQMS Roslyn AST Transpiler from Hollowborn/HollowbornNation/1InTheFiendsShadow.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Hollowborn/Materials/HollowSoul.js");
if (typeof Include === "function") Include("Hollowborn/CoreHollowborn.js");

var Rewards = globalThis.Rewards = { All: 0, Hollowborn_Void_Sword: 1, Hollowborn_Soulreaper_of_Nulgath: 2, Hollowborn_Void_of_Nulgath: 3, Hollowborn_Void_Horns: 4, Hollowborn_Void_Helm: 5, None: 6 };
var InTheFiendsShadow = globalThis.InTheFiendsShadow = class InTheFiendsShadow {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "InTheFiendsShadow";
    this.Options = [CoreBots.Instance.SkipOptions, ({})];
    this.QuestID = 10789;
    this.SelectableRewards = ["Hollowborn Void Sword", "Hollowborn Soulreaper of Nulgath", "Hollowborn Void of Nulgath", "Hollowborn Void Horns", "Hollowborn Void Helm"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get HSoul() { return __singleton("HollowSoul"); }
  set HSoul(_v) {}
  get HB() { return __singleton("CoreHollowborn"); }
  set HB(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.FiendsShadow(Bot.Config.Get("RewardSelect"));
    Core.SetOptions(false);
  }
  FiendsShadow(reward = Rewards.All, QuestOnly = false, VoidSoulOnly = false, quant = 150) {
    let chosenReward = [];
    if (!QuestOnly) {
      (chosenReward = ((reward === Rewards.All) ? this.SelectableRewards : [String(String(reward) || "").replaceAll("_", " ")]));
    }
    if (!QuestOnly) {
      if (Core.CheckInventory(chosenReward)) {
        return;
      } else {
        if ((QuestOnly && Core.isCompletedBefore(this.QuestID))) {
          return;
        }
      }
    }
    this.HB.HardcoreContract();
    if (!QuestOnly) {
      Core.AddDrop(chosenReward);
    }
    Core.AddDrop("Void Soul");
    if ((((reward !== Rewards.None) && !QuestOnly) && !VoidSoulOnly)) {
      Core.Logger(`Reward Chosen: ${(((reward === Rewards.All) ? "All" : String(String(reward) || "").replaceAll("_", " ")))}`);
    }
    if (QuestOnly) {
      Core.EnsureAccept(this.QuestID);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("lair", "Onyx Lava Dragon", "Phoenix Blade", false);
      Core.FarmingLogger("Chaotic Tentacles");
      while ((!Bot.ShouldStop() && !Core.CheckInventory(16877))) {
        Core.KillMonster("stormtemple", "r16", "Left", "*");
      }
      this.Nation.FarmTotemofNulgath(1);
      this.HSoul.GetYaSoulsHeeeere(50);
      Core.EnsureComplete(this.QuestID);
      return;
    }
    if (VoidSoulOnly) {
      while ((!Bot.ShouldStop() && !Core.CheckInventory("Void Soul", quant))) {
        Core.EnsureAccept(this.QuestID);
        Core.EquipClass(ClassType.Solo);
        Core.HuntMonster("lair", "Onyx Lava Dragon", "Phoenix Blade", false);
        Core.FarmingLogger("Chaotic Tentacles");
        while ((!Bot.ShouldStop() && !Core.CheckInventory(16877))) {
          Core.KillMonster("stormtemple", "r16", "Left", "*");
        }
        this.Nation.FarmTotemofNulgath(1);
        this.HSoul.GetYaSoulsHeeeere(50);
        Core.EnsureComplete(this.QuestID);
      }
      return;
    }
    while ((!Bot.ShouldStop() && !Core.CheckInventory(chosenReward))) {
      Core.EnsureAccept(this.QuestID);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("lair", "Onyx Lava Dragon", "Phoenix Blade", false);
      Core.FarmingLogger("Chaotic Tentacles");
      while ((!Bot.ShouldStop() && !Core.CheckInventory(16877))) {
        Core.KillMonster("stormtemple", "r16", "Left", "*");
      }
      this.Nation.FarmTotemofNulgath(1);
      this.HSoul.GetYaSoulsHeeeere(50);
      Core.EnsureCompleteChoose(this.QuestID, chosenReward);
    }
  }
};
InTheFiendsShadow.Rewards = Rewards;
InTheFiendsShadow.prototype.Rewards = Rewards;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new InTheFiendsShadow();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
