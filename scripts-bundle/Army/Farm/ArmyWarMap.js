// Transpiled by AQMS Roslyn AST Transpiler from Army/Farm/ArmyWarMap.cs
if (typeof Include === "function") Include("Ultrasv3/Entwined Eclipse/CoreEngine.js");
if (typeof Include === "function") Include("Ultrasv3/Entwined Eclipse/CoreUltra.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");
if (typeof Include === "function") Include("Story/Oasis/CoreOasis.js");
if (typeof Include === "function") Include("Army/CoreArmyLite.js");

var LevelType = globalThis.LevelType = { LowtoMidLevel: 0, HighLevel: 1, SmallBoss: 2, BigBoss: 3 };
var ArmyWarMap = globalThis.ArmyWarMap = class ArmyWarMap {
  constructor() {
    this.OptionsStorage = "ArmyWar";
    this.DontPreconfigure = true;
    this.Options = [({}), ({}), ({}), ({}), this.sArmy.player1, this.sArmy.player2, this.sArmy.player3, this.sArmy.player4, this.sArmy.player5, this.sArmy.player6, this.sArmy.player7, this.sArmy.packetDelay, CoreBots.Instance.SkipOptions];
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
    this.C.SetOptions(true);
    this.Leveling();
    this.C.SetOptions(false);
  }
  Leveling() {
    let Solo = Bot.Config.Get("Solo");
    let Endless = Bot.Config.Get("Endless");
    let levelType = Bot.Config.Get("LevelingArea");
    let classType = Bot.Config.Get("ClassType");
    if (!Solo) {
      if ((this.sArmy.Players().length <= 0)) {
        this.C.Logger("Players empty, please add players to the options (scripts button \u003E edit scripts option \u003E insert account names exactly as is)");
        return;
      }
    }
    let quest = this.C.InitializeWithRetries((() => Bot.Quests.EnsureLoad(10778)));
    if ((quest == null)) {
      this.C.Logger("Failed to load quest 10778. Please check your connection or the server status.");
      return;
    }
    let QuestNerfed = ((quest.Gold < 2500) || (quest.XP < 6000));
    if (QuestNerfed) {
      if ((Bot.ShowMessageBox("\u0022CarcossaCourt\u0027s war quests have been nerfed, continue?", "War Nerfed", true) === false)) {
        return;
      }
    }
    let map = "carcossacourt";
    let syncPath = this.Ultra.ResolveSyncPath("ArmyBool.sync");
    this.Ultra.ClearSyncFile(syncPath);
    void (this.GetCellPad(levelType));
    Bot.Sleep(2500);
    this.C.Logger(("Players in Current Army: " + ((Solo ? "Yourself" : `${this.sArmy.Players().length}`))));
    let questMap = ({});
    this.C.EquipClass(classType);
    this.C.AddDrop("A Revelation");
    this.C.RegisterQuests(questMap[levelType]);
    Core.Join(map);
    this.C.Jump(cell, pad);
    if (!Solo) {
      if ((this.sArmy.Players().length > 1)) {
        this.Ultra.WaitForArmy((this.sArmy.Players().length - 1), "ArmyWarMap.sync");
      }
    }
    Bot.Player.SetSpawnPoint();
    Bot.Sleep(1500);
    (Bot.Options.AggroMonsters = true);
    this.C.SavedState(true, map);
    while (!Bot.ShouldStop()) {
      if (this.C.CheckSaveState()) {
        this.C.ExecuteSaveState();
      }
      if ((!Endless && (((((Solo && (Bot.Player != null)) && (Bot.Player.Level() >= 100))) || this.Ultra.CheckArmyProgressBool((() => ((Bot.Player != null) && (Bot.Player.Level() >= 100))), syncPath))))) {
        (Bot.Options.AggroMonsters = false);
        this.C.JumpWait();
        this.C.Logger("All players finished farm.");
        break;
      }
      if (((Bot.Player != null) && !Bot.Player.Alive())) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        continue;
      }
      if (((Bot.Player?.Cell) !== cell)) {
        Bot.Map.Jump(cell, pad, false);
        Bot.Wait.ForCellChange(cell);
      }
      Bot.Combat.Attack("*");
      Bot.Sleep(500);
    }
  }
  GetCellPad(type) {
    return ((type === LevelType.LowtoMidLevel) ? ["Enter", "Spawn"] : ((type === LevelType.HighLevel) ? ["r5", "Left"] : ((type === LevelType.SmallBoss) ? ["r8", "Left"] : ((type === LevelType.BigBoss) ? ["r9", "Center"] : ["Enter", "Spawn"]))));
  }
};
ArmyWarMap.LevelType = LevelType;
ArmyWarMap.prototype.LevelType = LevelType;
ArmyWarMap.GetCellPad = (...__a) => __singleton("ArmyWarMap").GetCellPad(...__a);

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ArmyWarMap();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
