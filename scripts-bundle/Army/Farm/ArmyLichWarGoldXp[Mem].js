// Transpiled by AQMS Roslyn AST Transpiler from Army/Farm/ArmyLichWarGoldXp[Mem].cs
if (typeof Include === "function") Include("Ultrasv3/Entwined Eclipse/CoreEngine.js");
if (typeof Include === "function") Include("Ultrasv3/Entwined Eclipse/CoreUltra.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Army/CoreArmyLite.js");

var FarmType = globalThis.FarmType = { Gold: 1, Exp: 2, Both: 3 };
var ArmyLichWarMem = globalThis.ArmyLichWarMem = class ArmyLichWarMem {
  constructor() {
    this.OptionsStorage = "ArmyLeveling2";
    this.DontPreconfigure = true;
    this.Options = [({}), this.sArmy.player1, this.sArmy.player2, this.sArmy.player3, this.sArmy.player4, this.sArmy.player5, this.sArmy.player6, this.sArmy.player7, this.sArmy.packetDelay, CoreBots.Instance.SkipOptions];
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
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(Bot) {
    this.C.SetOptions(true);
    this.Leveling();
    this.C.SetOptions(false);
  }
  Leveling() {
    if ((this.sArmy.Players().length <= 0)) {
      this.C.Logger("Players empty, please add players to the options ( scripts botton \u003E edit scripts option \u003E insert account names exactly as is)");
      return;
    }
    let WTFweDOING = Bot.Config.Get("Gold or EXP");
    let WeDoingThis = ((WTFweDOING === FarmType.Both) ? ((Bot.Player.Gold() >= 100000000) && (Bot.Player.Level() >= 100)) : ((WTFweDOING === FarmType.Gold) ? (Bot.Player.Gold() >= 100000000) : ((WTFweDOING === FarmType.Exp) ? (Bot.Player.Level() >= 100) : false)));
    if (!WeDoingThis) {
      if (((WTFweDOING === FarmType.Both) || (WTFweDOING === FarmType.Exp))) {
        this.Farm.ToggleBoost(BoostType.Experience);
      }
      if (((WTFweDOING === FarmType.Both) || (WTFweDOING === FarmType.Gold))) {
        this.Farm.ToggleBoost(BoostType.Gold);
      }
    }
    let map = "lichwar";
    let syncPath = this.Ultra.ResolveSyncPath("ArmyBool.sync");
    this.Ultra.ClearSyncFile(syncPath);
    Bot.Sleep(2500);
    this.C.Logger(`Players in Curreny Army: ${this.sArmy.Players().length}`);
    this.C.RegisterQuests(10282, 10283);
    Core.Join(map);
    this.C.Jump("r6", "Right");
    if ((this.sArmy.Players().length > 1)) {
      this.Ultra.WaitForArmy((this.sArmy.Players().length - 1), "ArmyLeveling.sync");
    }
    Bot.Player.SetSpawnPoint();
    Bot.Sleep(1500);
    (Bot.Options.AggroMonsters = true);
    while (!Bot.ShouldStop()) {
      if (this.Ultra.CheckArmyProgressBool((() => WeDoingThis), syncPath)) {
        (Bot.Options.AggroMonsters = false);
        this.C.JumpWait();
        this.C.Logger("All players finished farm.");
        this.Farm.ToggleBoost(BoostType.Gold, false);
        this.Farm.ToggleBoost(BoostType.Experience, false);
        break;
      }
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        continue;
      }
      Bot.Combat.Attack("*");
      Bot.Sleep(200);
    }
  }
};
ArmyLichWarMem.FarmType = FarmType;
ArmyLichWarMem.prototype.FarmType = FarmType;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ArmyLichWarMem();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
