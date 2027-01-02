// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv2/UltraNulgathv2.cs
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreEnginev3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreUltrav3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraPotions.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraGeneral.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraEnhancements.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");

var UltraNulgathv2 = globalThis.UltraNulgathv2 = class UltraNulgathv2 {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "UltraNulgath-v2";
    this.Options = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), CoreBots.Instance.SkipOptions];
    this.a = "";
    this.b = "";
    this.fightStartTime = DateTime.MinValue;
    this.tauntOffsetSeconds = 0;
    this.TauntIntervalSeconds = 10;
    this.TauntWindowSeconds = 5;
    this.lastTauntTime = DateTime.MinValue;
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
    this.C.OneTimeMessage("Ultra Nulgath", "Deaths more then likely will happen, Suggested class and thier enhs are in the script at the top");
    (this.a = (Bot.Config.Get("a") ?? ""));
    (this.b = (Bot.Config.Get("b") ?? ""));
    this.C.SetOptions();
    Core.Boot();
    try {
      this.Prep();
      this.Fight();
    } finally {
      Core.DisableSkills();
      this.C.SetOptions(false);
      Bot.StopSync();
    }
  }
  IsTaunter() {
    return (Core.HasClassEquipped(this.a) || Core.HasClassEquipped(this.b));
  }
  EquipPresetClasses() {
    UltraGeneral.EquipPresetClasses(this.Ultra, Bot, "nulgath_class-v2.sync");
  }
  Fight() {
    let map = "ultranulgath";
    let boss = "Nulgath the Archfiend";
    let syncPath = this.Ultra.ResolveSyncPath("UltraItemCheck.sync");
    let wipeDeadSyncPath = this.Ultra.ResolveSyncPath("UltraNulgathWipeDead.sync");
    let wipeAliveSyncPath = this.Ultra.ResolveSyncPath("UltraNulgathWipeAlive.sync");
    this.Ultra.ClearSyncFile(syncPath);
    this.Ultra.ClearSyncFile(wipeDeadSyncPath);
    this.Ultra.ClearSyncFile(wipeAliveSyncPath);
    Bot.Sleep(2500);
    this.C.EnsureAccept(8692);
    this.C.AddDrop("Nulgath Insignia");
    Core.Join(map);
    let armySize = Math.Max(1, Bot.Config.Get("ArmySize"));
    this.Ultra.WaitForArmy((armySize - 1), "ultra_nulgath.sync");
    void (Core.ChooseBestCell(boss));
    Bot.Player.SetSpawnPoint();
    Core.EnableSkills();
    (this.fightStartTime = DateTime.Now);
    this.C.Logger(`Fight start time synced: ${this.fightStartTime}`);
    let armyWipeDetected = false;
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
          Bot.Combat.CancelTarget();
          (this.fightStartTime = DateTime.MinValue);
          (this.lastTauntTime = DateTime.MinValue);
          (armyWipeDetected = false);
          this.C.Logger("Army wipe recovered \u2014 resetting taunt timing and resuming fight.");
          continue;
        }
        Bot.Combat.CancelTarget();
        this.C.Logger("Army wipe active \u2014 waiting for everyone to respawn before fighting.");
        Bot.Sleep(250);
        continue;
      }
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        (this.lastTauntTime = DateTime.MinValue);
        continue;
      }
      if (this.Ultra.CheckArmyProgressBool((() => Bot.TempInv.Contains("Nulgath the Archfiend Defeated?", 1)), syncPath)) {
        this.C.Logger("All players finished farm.");
        Core.DisableSkills();
        Bot.Sleep(200);
        this.C.Jump("Enter", "Spawn");
        this.C.Join("whitemap");
        if (!Bot.Quests.IsDailyComplete(8692)) {
          this.C.EnsureComplete(8692);
        }
        this.Ultra.JoinHouse();
        break;
      }
      if (this.IsTaunter()) {
        if (((Bot.Player.Target?.MapID) !== 2)) {
          Bot.Combat.Attack(2);
        }
      } else {
        if ((Bot.Monsters.MapMonsters || []).some((x => (((x != null) && (x.MapID === 1)) && (x.HP > 0))))) {
          if (((Bot.Player.Target?.MapID) !== 1)) {
            Bot.Combat.Attack(1);
          }
        } else {
          if (((Bot.Player.Target?.MapID) !== 2)) {
            Bot.Combat.Attack(2);
          }
        }
      }
      if ((this.IsTaunter() && Bot.Player.HasTarget)) {
        let timeSinceFightStart = (DateTime.Now - this.fightStartTime);
        let currentTime = timeSinceFightStart.TotalSeconds;
        let timeInCycle = (((currentTime - this.tauntOffsetSeconds)) % this.TauntIntervalSeconds);
        let inTauntWindow = ((timeInCycle >= 0) && (timeInCycle < this.TauntWindowSeconds));
        let cooldownExpired = (((DateTime.Now - this.lastTauntTime)).TotalSeconds >= (this.TauntIntervalSeconds - 1));
        if ((inTauntWindow && cooldownExpired)) {
          (this.lastTauntTime = DateTime.Now);
          Bot.Combat.Attack(2);
          this.C.Logger(`Taunt window (${currentTime}s into fight, offset ${this.tauntOffsetSeconds}s) — taunting!`);
          for (let i = 0; ((i < 60) && !Bot.ShouldStop()); i++) {
            if (!Bot.Player.Alive()) {
              break;
            }
            Core.Cast(5);
            Bot.Sleep(50);
          }
          this.C.Logger("Taunt done \u2014 60 presses complete.");
          Bot.Sleep(100);
        }
      }
      this.Pots.ActivateEquippedPotion();
      Bot.Sleep(100);
    }
  }
  Prep() {
    this.EquipPresetClasses();
    if (Bot.Config.Get("DoEnh")) {
      this.DoEnhs();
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
    let cn = (((__c => __c == null ? null : (__c.CurrentClass?.Name))(Bot.Player)) ?? "");
    if ((!(!(this.a) || String(this.a).trim().length === 0) && cn.Equals(this.a, StringComparison.OrdinalIgnoreCase))) {
      (this.tauntOffsetSeconds = 0);
    } else {
      if ((!(!(this.b) || String(this.b).trim().length === 0) && cn.Equals(this.b, StringComparison.OrdinalIgnoreCase))) {
        (this.tauntOffsetSeconds = 5);
      } else {
        (this.tauntOffsetSeconds = 0);
      }
    }
    this.C.Logger(`Taunter [${((this.IsTaunter() ? "Yes" : "No"))}] | Nulgath taunt offset: ${this.tauntOffsetSeconds}s (class: ${cn})`);
    if (this.IsTaunter()) {
      this.Ultra.GetScrollOfEnrage();
      Core.EquipEnrage();
    }
  }
  DoEnhs() {
    return this.Enh.Apply();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UltraNulgathv2();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
