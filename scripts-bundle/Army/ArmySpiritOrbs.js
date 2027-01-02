// Transpiled by AQMS Roslyn AST Transpiler from Army/ArmySpiritOrbs.cs
if (typeof Include === "function") Include("Ultrasv3/Entwined Eclipse/CoreEngine.js");
if (typeof Include === "function") Include("Ultrasv3/Entwined Eclipse/CoreUltra.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Army/CoreArmyLite.js");

var ArmySpiritOrbs = globalThis.ArmySpiritOrbs = class ArmySpiritOrbs {
  constructor() {
    this.OptionsStorage = "Army_Gold";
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
    (this.C.BankingBlackList.push(...(["Spirit Orb", "Bone Dust"] || [])));
    this.C.SetOptions(true);
    this.GetSO();
    this.C.SetOptions(false);
  }
  GetSO(quant = 10000) {
    if ((this.sArmy.Players().length <= 0)) {
      this.C.Logger("Players empty, please add players to the options ( scripts botton \u003E edit scripts option \u003E insert account names exactly as is)");
      return;
    }
    let map = "necroproject";
    let syncPath = this.Ultra.ResolveSyncPath("UltraItemCheck.sync");
    this.Ultra.ClearSyncFile(syncPath);
    Bot.Sleep(2500);
    this.C.Logger(`Players in Curreny Army: ${this.sArmy.Players().length}`);
    Bot.Quests.UpdateQuest(9901);
    this.C.AddDrop("Spirit Orb", "Bone Dust");
    this.C.RegisterQuests(2083);
    Core.Join(map);
    this.C.Jump("r5", "Left");
    if ((this.sArmy.Players().length > 1)) {
      this.Ultra.WaitForArmy((this.sArmy.Players().length - 1), "ArmySpiritOrbs.sync");
    }
    Bot.Player.SetSpawnPoint();
    Bot.Sleep(1500);
    (Bot.Options.AggroMonsters = true);
    while (!Bot.ShouldStop()) {
      if (this.Ultra.CheckArmyProgress("Spirit Orb", 65000, false, syncPath)) {
        (Bot.Options.AggroMonsters = false);
        this.C.Jump("Enter", "Spawn");
        this.C.Logger("All players finished farm.");
        break;
      }
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        continue;
      }
      Bot.Combat.Attack("*");
      Bot.Sleep(500);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ArmySpiritOrbs();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
