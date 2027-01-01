// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv2/ChampionDrakathv2.cs
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreEnginev3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreUltrav3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraPotions.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraGeneral.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraEnhancements.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");

var HowManyTaunts = globalThis.HowManyTaunts = { One: 1, Two: 2, Three: 3, Four: 4 };
var ChampionDrakathv2 = globalThis.ChampionDrakathv2 = class ChampionDrakathv2 {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "ChampionDrakath-v2";
    this.a = "";
    this.b = "";
    this.c = "";
    this.d = "";
    this.previousHP = 0;
    this.roundThresholds = [18000000, 16000000, 14000000, 12000000, 10000000, 8000000, 6000000, 4000000];
    this.Options = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), CoreBots.Instance.SkipOptions];
    this.SoloTaunt = false;
    this.C = Core;
    this.Bot = Bot;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Core() { return __singleton("CoreEnginev3"); }
  set Core(_v) {}
  get Ultra() { return __singleton("CoreUltrav3"); }
  set Ultra(_v) {}
  get Pots() { return __singleton("UltraPotions"); }
  set Pots(_v) {}
  get Enh() { return __singleton("UltraEnhancements"); }
  set Enh(_v) {}
  ScriptMain(bot) {
    (this.a = String(((Bot.Config.Get("a") ?? "")) || "").trim());
    (this.b = String(((Bot.Config.Get("b") ?? "")) || "").trim());
    (this.c = String(((Bot.Config.Get("c") ?? "")) || "").trim());
    (this.d = String(((Bot.Config.Get("d") ?? "")) || "").trim());
    (this.SoloTaunt = Bot.Config.Get("SoloTaunt"));
    if ((((this.SoloTaunt && (!(this.a) || String(this.a).trim().length === 0))) || (((!this.SoloTaunt && (!(this.a) || String(this.a).trim().length === 0)) && (!(this.b) || String(this.b).trim().length === 0))))) {
      Core.Log("Setup", "Primary taunter required.");
      Bot.StopSync();
      return;
    }
    if (this.SoloTaunt) {
      (this.b = "");
      (this.c = "");
      (this.d = "");
    }
    this.C.SetOptions();
    Core.Boot();
    try {
      this.Prep();
      this.Fight();
      this.C.JumpWait();
    } finally {
      Core.DisableSkills();
      this.C.SetOptions(false);
      Bot.StopSync();
    }
  }
  IsTaunter() {
    let currentClass = ((Bot.Player.CurrentClass?.Name) ?? "");
    if ((!(currentClass) || String(currentClass).trim().length === 0)) {
      return false;
    }
    let taunterCount = Bot.Config.Get("HowManyTaunts");
    if ((((taunterCount >= 1) && !(!(this.a) || String(this.a).trim().length === 0)) && currentClass.Equals(this.a, StringComparison.OrdinalIgnoreCase))) {
      return true;
    }
    if ((((taunterCount >= 2) && !(!(this.b) || String(this.b).trim().length === 0)) && currentClass.Equals(this.b, StringComparison.OrdinalIgnoreCase))) {
      return true;
    }
    if ((((taunterCount >= 3) && !(!(this.c) || String(this.c).trim().length === 0)) && currentClass.Equals(this.c, StringComparison.OrdinalIgnoreCase))) {
      return true;
    }
    if ((((taunterCount >= 4) && !(!(this.d) || String(this.d).trim().length === 0)) && currentClass.Equals(this.d, StringComparison.OrdinalIgnoreCase))) {
      return true;
    }
    return false;
  }
  MyTaunterIndex() {
    let currentClass = ((Bot.Player.CurrentClass?.Name) ?? "");
    let taunterCount = Bot.Config.Get("HowManyTaunts");
    if ((((taunterCount >= 1) && !(!(this.a) || String(this.a).trim().length === 0)) && currentClass.Equals(this.a, StringComparison.OrdinalIgnoreCase))) {
      return 0;
    }
    if ((((taunterCount >= 2) && !(!(this.b) || String(this.b).trim().length === 0)) && currentClass.Equals(this.b, StringComparison.OrdinalIgnoreCase))) {
      return 1;
    }
    if ((((taunterCount >= 3) && !(!(this.c) || String(this.c).trim().length === 0)) && currentClass.Equals(this.c, StringComparison.OrdinalIgnoreCase))) {
      return 2;
    }
    if ((((taunterCount >= 4) && !(!(this.d) || String(this.d).trim().length === 0)) && currentClass.Equals(this.d, StringComparison.OrdinalIgnoreCase))) {
      return 3;
    }
    return -1;
  }
  EquipPresetClasses() {
    UltraGeneral.EquipPresetClasses(this.Ultra, Bot, "champion_drakath_class-v2.sync");
  }
  Prep() {
    this.EquipPresetClasses();
    if (Bot.Config.Get("DoEnh")) {
      this.Enh.Apply();
    }
    let usePotions = Bot.Config.Get("UsePotions");
    let potionQuant = Bot.Config.Get("PotionQuantity");
    if (usePotions) {
      this.Pots.EnsureRecommendedPotions(potionQuant, this.IsTaunter());
    }
    this.EquipPresetClasses();
    if (usePotions) {
      this.Pots.UseRecommendedPotions(potionQuant, this.IsTaunter(), false);
    }
    if (this.IsTaunter()) {
      this.Ultra.GetScrollOfEnrage();
    }
  }
  Fight() {
    let map = "championdrakath";
    let boss = "Champion Drakath";
    let syncPath = this.Ultra.ResolveSyncPath("UltraItemCheck.sync");
    let wipeDeadSyncPath = this.Ultra.ResolveSyncPath("ChampionDrakathWipeDead.sync");
    let wipeAliveSyncPath = this.Ultra.ResolveSyncPath("ChampionDrakathWipeAlive.sync");
    this.Ultra.ClearSyncFile(syncPath);
    this.Ultra.ClearSyncFile(wipeDeadSyncPath);
    this.Ultra.ClearSyncFile(wipeAliveSyncPath);
    Bot.Sleep(2500);
    this.C.EnsureAccept(8300);
    this.C.AddDrop("Champion Drakath Insignia");
    Core.Join(map);
    let armySize = Math.Max(1, Bot.Config.Get("ArmySize"));
    this.Ultra.WaitForArmy((armySize - 1), "champion_drakath.sync");
    void (Core.ChooseBestCell(boss));
    Bot.Player.SetSpawnPoint();
    Core.EnableSkills();
    let tauntFired = [];
    (this.previousHP = 0);
    let myIndex = this.MyTaunterIndex();
    let taunterCount = Bot.Config.Get("HowManyTaunts");
    let buffer = Bot.Config.Get("ThresholdBuffer");
    let armyWipeDetected = false;
    let thresholds = Array.from((this.roundThresholds || []).map((t => (t + buffer))) || []);
    this.C.Logger(`Thresholds: [${((thresholds || []).map((t => `${t}`)) || []).join(", ")}] (buffer: ${buffer})`);
    while (!Bot.ShouldStop()) {
      let allDead = UltraGeneral.IsWholeArmyDead(this.Ultra, Bot, wipeDeadSyncPath);
      if (allDead) {
        if (!armyWipeDetected) {
          this.C.Logger("Army wipe detected \u2014 all clients dead.");
        }
        (armyWipeDetected = true);
      }
      if (armyWipeDetected) {
        let allAlive = UltraGeneral.IsWholeArmyAlive(this.Ultra, Bot, wipeAliveSyncPath);
        if (allAlive) {
          this.C.Logger("Army wipe recovered \u2014 all clients alive again.");
          this.Ultra.ClearSyncFile(wipeDeadSyncPath);
          this.Ultra.ClearSyncFile(wipeAliveSyncPath);
          (armyWipeDetected = false);
          (this.previousHP = 0);
          for (let j = 0; (j < tauntFired.length); j++) {
            (tauntFired[j] = false);
          }
          this.C.Logger("Army wipe recovered \u2014 resuming fight.");
          continue;
        }
        Bot.Combat.CancelTarget();
        this.C.Logger("Army wipe active \u2014 waiting for everyone to respawn before fighting.");
        Bot.Sleep(250);
        continue;
      }
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        continue;
      }
      if (this.Ultra.CheckArmyProgressBool((() => Bot.TempInv.Contains("Champion Drakath Defeated")), syncPath)) {
        Bot.Sleep(2500);
        this.C.Jump("Enter", "Spawn");
        if (!Bot.Quests.IsDailyComplete(8300)) {
          this.C.EnsureComplete(8300);
        } else {
          Bot.Log("Daily already Complete");
        }
        this.Ultra.JoinHouse();
        break;
      }
      Bot.Combat.Attack("*");
      this.Pots.ActivateEquippedPotion();
      Bot.Sleep(100);
      if ((((myIndex >= 0) && Bot.Player.HasTarget) && ((Bot.Player.Target?.HP) > 0))) {
        if (((Bot.Player.Target?.HP) > (this.previousHP + 1000000))) {
          this.C.Logger("Boss HP reset detected - clearing taunt flags");
          for (let j = 0; (j < tauntFired.length); j++) {
            (tauntFired[j] = false);
          }
        }
        (this.previousHP = ((Bot.Player.Target?.HP) ?? 0));
        for (let i = 0; (i < thresholds.length); i++) {
          if (tauntFired[i]) {
            continue;
          }
          if (((Bot.Player.Target?.HP) > thresholds[i])) {
            continue;
          }
          if (((i % taunterCount) !== myIndex)) {
            (tauntFired[i] = true);
            continue;
          }
          this.C.Logger(`${(this.roundThresholds[i] / 1000000)}M threshold — my turn (slot ${myIndex}), taunting!`);
          Bot.Combat.Attack(boss);
          for (let p = 0; ((p < 60) && !Bot.ShouldStop()); p++) {
            if (!Bot.Player.Alive()) {
              Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
              for (let j = i; (j < tauntFired.length); j++) {
                (tauntFired[j] = false);
              }
              /* [skipped: GotoStatement] */
            }
            Core.Cast(5);
            Bot.Sleep(50);
          }
          (tauntFired[i] = true);
          Bot.Sleep(100);
          break;
        }
        if ((Bot.Player.HasTarget && ((Bot.Player.Target?.HP) <= 2100000))) {
          this.C.Logger(`HP < 2M — continuous taunt (slot ${myIndex})`);
          Bot.Combat.Attack(boss);
          for (let p = 0; ((p < 60) && !Bot.ShouldStop()); p++) {
            if (!Bot.Player.Alive()) {
              break;
            }
            Core.Cast(5);
            Bot.Sleep(50);
          }
          Bot.Sleep(100);
        }
      }
    }
    this.C.JumpWait();
  }
};
ChampionDrakathv2.HowManyTaunts = HowManyTaunts;
ChampionDrakathv2.prototype.HowManyTaunts = HowManyTaunts;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ChampionDrakathv2();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
