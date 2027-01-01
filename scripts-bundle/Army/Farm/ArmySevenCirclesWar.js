// Transpiled by AQMS Roslyn AST Transpiler from Army/Farm/ArmySevenCirclesWar.cs
if (typeof Include === "function") Include("Ultrasv3/Entwined Eclipse/CoreEngine.js");
if (typeof Include === "function") Include("Ultrasv3/Entwined Eclipse/CoreUltra.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Army/CoreArmyLite.js");
if (typeof Include === "function") Include("Story/Legion/SevenCircles(War).js");

var ArmySevenCirclesWar = globalThis.ArmySevenCirclesWar = class ArmySevenCirclesWar {
  constructor() {
    this.OptionsStorage = "ArmySevenCirclesWar";
    this.DontPreconfigure = true;
    this.Options = [({}), ({}), ({}), this.Army.player1, this.Army.player2, this.Army.player3, this.Army.player4, this.Army.player5, this.Army.player6, this.Army.player7, this.Army.packetDelay, CoreBots.Instance.SkipOptions];
    this.C = Core;
    this.Bot = Bot;
  }
  get Core() { return __singleton("CoreEngine"); }
  set Core(_v) {}
  get Ultra() { return __singleton("CoreUltra"); }
  set Ultra(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Army() { return __singleton("CoreArmyLite"); }
  set Army(_v) {}
  get SC() { return __singleton("SevenCircles"); }
  set SC(_v) {}
  ScriptMain(bot) {
    this.C.SetOptions(true);
    (Bot.Lite.ReacceptQuest = true);
    try {
      this.SC.Circles();
      if (!Bot.ShouldStop()) {
        this.Leveling();
      }
    } finally {
      (Bot.Options.AggroMonsters = false);
      (Bot.Lite.ReacceptQuest = false);
      this.C.CancelRegisteredQuests();
      this.C.SetOptions(false);
    }
  }
  Leveling() {
    let solo = (((__c => __c == null ? null : __c.Get("Solo"))(Bot.Config)) ?? false);
    let endless = (((__c => __c == null ? null : __c.Get("Endless"))(Bot.Config)) ?? false);
    let classType = (((__c => __c == null ? null : __c.Get("ClassType"))(Bot.Config)) ?? ClassType.Farm);
    let players = this.Army.Players();
    if ((!solo && (players.length === 0))) {
      this.C.Logger("Players empty. Add account names in the script options or enable Solo Farm.");
      return;
    }
    let map = "sevencircleswar";
    let cell = "Enter";
    let pad = "Spawn";
    let syncPath = this.Ultra.ResolveSyncPath("ArmyBool.sync");
    this.Ultra.ClearSyncFile(syncPath);
    (this.C.PrivateRooms = true);
    (this.C.PrivateRoomNumber = this.Army.getRoomNr());
    this.Farm.ToggleBoost(BoostType.Experience);
    this.Farm.ToggleBoost(BoostType.Gold);
    this.C.EquipClass(classType);
    this.C.RegisterQuests(7980, 7981);
    Bot.Sleep(2500);
    this.C.Logger(("Players in Current Army: " + ((solo ? "Yourself" : String(players.length)))));
    Core.Join(map);
    this.C.Jump(cell, pad);
    if ((!solo && (players.length > 1))) {
      this.Ultra.WaitForArmy((players.length - 1), "ArmySevenCirclesWar.sync");
    }
    Bot.Player.SetSpawnPoint();
    Bot.Sleep(1500);
    (Bot.Options.AggroMonsters = true);
    try {
      while (!Bot.ShouldStop()) {
        if ((!endless && ((((solo && (Bot.Player.Level() >= 100))) || this.Ultra.CheckArmyProgressBool((() => (Bot.Player.Level() >= 100)), syncPath))))) {
          (Bot.Options.AggroMonsters = false);
          this.C.JumpWait();
          this.C.Logger("All players finished farm.");
          break;
        }
        if (!Bot.Player.Alive()) {
          Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
          continue;
        }
        if ((Bot.Player.Cell() !== cell)) {
          Bot.Map.Jump(cell, pad);
          Bot.Wait.ForCellChange(cell);
        }
        Bot.Combat.Attack("*");
        Bot.Sleep(500);
      }
    } finally {
      (Bot.Options.AggroMonsters = false);
      this.C.CancelRegisteredQuests();
      this.Farm.ToggleBoost(BoostType.Experience, false);
      this.Farm.ToggleBoost(BoostType.Gold, false);
      this.C.JumpWait();
      this.Army.WaitForParty("whitemap");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ArmySevenCirclesWar();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
