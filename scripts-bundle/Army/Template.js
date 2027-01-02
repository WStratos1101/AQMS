// Transpiled by AQMS Roslyn AST Transpiler from Army/Template.cs
if (typeof Include === "function") Include("Ultrasv3/Entwined Eclipse/CoreEngine.js");
if (typeof Include === "function") Include("Ultrasv3/Entwined Eclipse/CoreUltra.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Army/CoreArmyLite.js");

var CheckType = globalThis.CheckType = { Bool: 1, Item: 2 };
var ArmyTemplate = globalThis.ArmyTemplate = class ArmyTemplate {
  constructor() {
    this.OptionsStorage = "Fill me in";
    this.DontPreconfigure = true;
    this.Options = [this.sArmy.player1, this.sArmy.player2, this.sArmy.player3, this.sArmy.player4, this.sArmy.player5, this.sArmy.player6, this.sArmy.player7, this.sArmy.packetDelay, CoreBots.Instance.SkipOptions];
    this.C = Core;
    this.Bot = Bot;
    this.sCore = Core;
  }
  get Core() { return __singleton("CoreEngine"); }
  set Core(_v) {}
  get Ultra() { return __singleton("CoreUltra"); }
  set Ultra(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sArmy() { return __singleton("CoreArmyLite"); }
  set sArmy(_v) {}
  get Army() { return __singleton("CoreArmyLite"); }
  set Army(_v) {}
  ScriptMain(Bot) {
    (this.C.BankingBlackList.push(...(["add", "any", "drops", "needed"] || [])));
    this.C.SetOptions(true);
    this.Examples();
    this.C.SetOptions(false);
  }
  Examples() {
    this.Ultra.ArmyHandler("map", [1, 2, 3], "SyncFileName", "Cell", CoreUltra.CheckType.Item, "QuestItem", 1, true, false, this.sArmy.Players().length, "QuestReward");
  }
};
ArmyTemplate.CheckType = CheckType;
ArmyTemplate.prototype.CheckType = CheckType;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ArmyTemplate();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
