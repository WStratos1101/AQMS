// Transpiled by AQMS Roslyn AST Transpiler from Other/Armor/FiendofLight.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/SepulchureSaga/CoreSepulchure.js");

var RewardsSelection = globalThis.RewardsSelection = { All: 0, Fiend_of_Light: 44276, Fiend_of_Light_Helm: 44278, Fiend_of_Light_Hair: 44279, Fiend_of_Light_Winged_Hair: 44280, Fiend_of_Light_Blinded_Hair: 44281, Fiend_of_Light_Locks: 44282, Fiend_of_Light_Helm_Locks: 44283, Fiend_of_Light_Backblades: 44284, Fiend_of_Light_Wings: 44285, Fiend_of_Light_Wings_Tail: 44286, Fiend_of_Light_Tail: 44287, Fiend_of_Light_Blade: 44288, Doomed_Fiend_of_Light_Blade: 44289, Fiend_of_Light_Blades: 44290 };
var FiendofLight = globalThis.FiendofLight = class FiendofLight {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "FiendOfLight";
    this.Options = [CoreBots.Instance.SkipOptions, ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get CoreSS() { return __singleton("CoreSepulchure"); }
  set CoreSS(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.FiendOfLight();
    Core.SetOptions(false);
  }
  FiendOfLight() {
    let reward = Bot.Config.Get("RewardSelect");
    let chosenReward = ((reward === RewardsSelection.All) ? Core.QuestRewards(6408) : [((Core.QuestRewards(6408) || []).find((x => (x === String(String(String(reward) || "").toLowerCase() || "").replaceAll("_", " ")))) ?? null)]);
    if (Core.CheckInventory(chosenReward)) {
      return;
    }
    this.CoreSS.SepulchuresRise();
    while ((!Bot.ShouldStop() && !Core.CheckInventory(chosenReward))) {
      Core.EnsureAccept(6408);
      Core.HuntMonster("darkplane", "Light Spirit", "Crystallized Memory", 10);
      Core.EnsureCompleteChoose(6408, chosenReward);
    }
  }
};
FiendofLight.RewardsSelection = RewardsSelection;
FiendofLight.prototype.RewardsSelection = RewardsSelection;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FiendofLight();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
