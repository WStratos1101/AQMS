// Transpiled by AQMS Roslyn AST Transpiler from Army/Farm/ArmyLeveling.cs
if (typeof Include === "function") Include("Ultrasv3/Entwined Eclipse/CoreEngine.js");
if (typeof Include === "function") Include("Ultrasv3/Entwined Eclipse/CoreUltra.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Army/CoreArmyLite.js");

var ArmyLeveling = globalThis.ArmyLeveling = class ArmyLeveling {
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
  ScriptMain(Bot) {
    this.C.SetOptions(true);
    this.Prereqs();
    this.Leveling();
    this.C.SetOptions(false);
  }
  Leveling() {
    if (!Bot.Config.Get("Solo")) {
      if ((this.sArmy.Players().length <= 0)) {
        this.C.Logger("Players empty, please add players to the options ( scripts botton \u003E edit scripts option \u003E insert account names exactly as is)");
        return;
      }
    }
    let map = "shadowbattleon";
    let syncPath = this.Ultra.ResolveSyncPath("ArmyBool.sync");
    this.Ultra.ClearSyncFile(syncPath);
    Bot.Sleep(2500);
    this.C.Logger(("Players in Current Army: " + ((Bot.Config.Get("Solo") ? "Yourself" : `${this.sArmy.Players().length}`))));
    this.C.RegisterQuests(9421, 9422, 9426);
    Core.Join(map);
    this.C.Jump("r11", "Left");
    if (!Bot.Config.Get("Solo")) {
      if ((this.sArmy.Players().length > 1)) {
        this.Ultra.WaitForArmy((this.sArmy.Players().length - 1), "ArmyLeveling.sync");
      }
    }
    Bot.Player.SetSpawnPoint();
    Bot.Sleep(1500);
    (Bot.Options.AggroMonsters = true);
    while (!Bot.ShouldStop()) {
      if ((((Bot.Config.Get("Solo") && (Bot.Player.Level() >= 100))) || this.Ultra.CheckArmyProgressBool((() => (Bot.Player.Level() >= 100)), syncPath))) {
        (Bot.Options.AggroMonsters = false);
        this.C.JumpWait();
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
  Prereqs() {
    if (this.C.isCompletedBefore(9425)) {
      return;
    }
    this.Story.PreLoad(this);
    this.C.Logger("Doing \u0022shadowbattleon\u0022 prerequisite quests");
    this.Story.KillQuest(9422, "shadowbattleon", "Doomed Beast");
    this.Story.KillQuest(9423, "shadowbattleon", "Doomed Beast");
    this.Story.KillQuest(9424, "shadowbattleon", "Possessed Armor");
    this.Story.KillQuest(9425, "shadowbattleon", "Ouro Spawn");
    this.C.Logger("Quests are done, Leaving map and rejoining to join the armies RoomNumber.");
    this.C.Join("whitemap-999999");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ArmyLeveling();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
