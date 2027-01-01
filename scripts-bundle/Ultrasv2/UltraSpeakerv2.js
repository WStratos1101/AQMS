// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv2/UltraSpeakerv2.cs
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreEnginev3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreUltrav3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraPotions.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraGeneral.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraEnhancements.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");

var UltraSpeakerv2 = globalThis.UltraSpeakerv2 = class UltraSpeakerv2 {
  constructor() {
    this.className = null;
    this.DontPreconfigure = true;
    this.OptionsStorage = "UltraSpeaker-v2";
    this.fightStartTime = DateTime.MinValue;
    this.tauntOffsetSeconds = 0;
    this.tauntIntervalSeconds = 12;
    this.TauntWindowSeconds = 4;
    this.lastTauntTime = DateTime.MinValue;
    this.Options = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), CoreBots.Instance.SkipOptions];
    this.C = Core;
    this.Bot = Bot;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Pots() { return __singleton("UltraPotions"); }
  set Pots(_v) {}
  get Enh() { return __singleton("UltraEnhancements"); }
  set Enh(_v) {}
  get Core() { return __singleton("CoreEnginev3"); }
  set Core(_v) {}
  get Ultra() { return __singleton("CoreUltrav3"); }
  set Ultra(_v) {}
  ScriptMain(bot) {
    this.C.SetOptions();
    this.C.Logger("This script uses the \u0060corner spam taunt method.. and works ^_^");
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
  EquipPresetClasses() {
    UltraGeneral.EquipPresetClasses(this.Ultra, Bot, "speaker_class-v2.sync");
  }
  Prep() {
    this.EquipPresetClasses();
    (this.className = ((__c => __c == null ? null : ((__c => __c == null ? null : String(__c || "").toLowerCase())(__c.Name)))(Bot.Player.CurrentClass)));
    if (Bot.Config.Get("DoEnh")) {
      this.DoEnh();
    }
    let t1 = String(((Bot.Config.Get("Taunter1") ?? "")) || "").trim();
    let t2 = String(((Bot.Config.Get("Taunter2") ?? "")) || "").trim();
    let t3 = String(((Bot.Config.Get("Taunter3") ?? "")) || "").trim();
    let cn = (this.className ?? "");
    let isTaunter = ((cn.Equals(t1, StringComparison.OrdinalIgnoreCase) || cn.Equals(t2, StringComparison.OrdinalIgnoreCase)) || cn.Equals(t3, StringComparison.OrdinalIgnoreCase));
    let usePotions = Bot.Config.Get("UsePotions");
    let potionQuant = Bot.Config.Get("PotionQuantity");
    if (usePotions) {
      this.Pots.EnsureRecommendedPotions(potionQuant, isTaunter);
    }
    this.EquipPresetClasses();
    if (usePotions) {
      this.Pots.UseRecommendedPotions(potionQuant, isTaunter, false);
    }
    if (cn.Equals(t1, StringComparison.OrdinalIgnoreCase)) {
      (this.tauntOffsetSeconds = 0);
    } else {
      if (cn.Equals(t2, StringComparison.OrdinalIgnoreCase)) {
        (this.tauntOffsetSeconds = 4);
      } else {
        if (cn.Equals(t3, StringComparison.OrdinalIgnoreCase)) {
          (this.tauntOffsetSeconds = 8);
        } else {
          (this.tauntOffsetSeconds = 0);
        }
      }
    }
    this.C.Logger(`Taunter [${((isTaunter ? "Yes" : "No"))}] | Speaker taunt offset: ${this.tauntOffsetSeconds}s (class: ${cn})`);
    if (isTaunter) {
      this.Ultra.GetScrollOfEnrage();
    }
  }
  Fight() {
    if (!Bot.Quests.IsUnlocked(9173)) {
      Bot.Log("Ultra Quest isn\u0027t unlocked, we\u0027ll fakeunlock it so you can atleast get the quest drop");
    }
    let syncPath = this.Ultra.ResolveSyncPath("UltraItemCheck.sync");
    this.Ultra.ClearSyncFile(syncPath);
    Bot.Sleep(2500);
    (Bot.Options.DisableCollisions = true);
    this.C.EnsureAccept(9173);
    this.C.AddDrop("The First Speaker Silenced");
    if (!Bot.Quests.IsUnlocked(9173)) {
      Bot.Quests.UpdateQuest(9125);
    }
    Core.Join("ultraspeaker");
    let armySize = Math.Max(1, Bot.Config.Get("ArmySize"));
    this.Ultra.WaitForArmy((armySize - 1), "ultra_speaker.sync");
    Core.ChooseBestCell("The First Speaker");
    Core.EnableSkills();
    let wipeDeadSyncPath = this.Ultra.ResolveSyncPath("UltraSpeakerWipeDead.sync");
    let wipeAliveSyncPath = this.Ultra.ResolveSyncPath("UltraSpeakerWipeAlive.sync");
    this.Ultra.ClearSyncFile(wipeDeadSyncPath);
    this.Ultra.ClearSyncFile(wipeAliveSyncPath);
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
      let allComplete = this.Ultra.CheckArmyProgressBool((() => Bot.Inventory.Contains("The First Speaker Silenced", 1)), syncPath);
      if (allComplete) {
        this.C.Jump("Enter", "Spawn");
        this.C.Logger("All players finished farm.");
        if (Bot.Quests.IsDailyComplete(9173)) {
          this.C.Logger("Weekly already complete, try again Friday morning");
          if (Bot.Config.Get("DoEnh")) {
            return;
          }
        } else {
          this.C.EnsureComplete(9173);
        }
        this.Ultra.JoinHouse();
        break;
      }
      if ((Bot.Self.Auras || []).some((a => (a.Name === "Stasis")))) {
        Core.DisableSkills();
        Bot.Wait.ForTrue((() => !(Bot.Self.Auras || []).some((a => (a.Name === "Stasis")))), 20);
        Core.EnableSkills();
        continue;
      }
      if (((Bot.Player?.Cell) === "Boss")) {
        let minX = 0;
        let maxX = 100;
        let minY = 485;
        let maxY = 500;
        let isInBox = ((((Bot.Player.Position.X >= minX) && (Bot.Player.Position.X <= maxX)) && (Bot.Player.Position.Y >= minY)) && (Bot.Player.Position.Y <= maxY));
        if (!isInBox) {
          let rand = new Random();
          let randomX = rand.Next(minX, (maxX + 1));
          let randomY = rand.Next(minY, (maxY + 1));
          Bot.Player.WalkTo(randomX, randomY);
          Bot.Sleep(500);
        }
      }
      if ((((__c => __c == null ? null : (__c || []).some((m => (((m != null) && (m.Name === "The First Speaker")) && m.Alive))))(Bot.Monsters.CurrentMonsters)) === true)) {
        Bot.Combat.Attack("The First Speaker");
        this.Pots.ActivateEquippedPotion();
        let cn = (((__c => __c == null ? null : (__c.CurrentClass?.Name))(Bot.Player)) ?? "");
        let t1 = String(((Bot.Config.Get("Taunter1") ?? "")) || "").trim();
        let t2 = String(((Bot.Config.Get("Taunter2") ?? "")) || "").trim();
        let t3 = String(((Bot.Config.Get("Taunter3") ?? "")) || "").trim();
        let isTaunter = ((cn.Equals(t1, StringComparison.OrdinalIgnoreCase) || cn.Equals(t2, StringComparison.OrdinalIgnoreCase)) || cn.Equals(t3, StringComparison.OrdinalIgnoreCase));
        if ((isTaunter && ((Bot.Player?.HasTarget) === true))) {
          let timeSinceFightStart = (DateTime.Now - this.fightStartTime);
          let currentTime = timeSinceFightStart.TotalSeconds;
          let timeInCycle = (((currentTime - this.tauntOffsetSeconds)) % this.tauntIntervalSeconds);
          let inTauntWindow = ((timeInCycle >= 0) && (timeInCycle < this.TauntWindowSeconds));
          let cooldownExpired = (((DateTime.Now - this.lastTauntTime)).TotalSeconds >= (this.tauntIntervalSeconds - 1));
          if ((inTauntWindow && cooldownExpired)) {
            (this.lastTauntTime = DateTime.Now);
            Bot.Combat.Attack("The First Speaker");
            this.C.Logger(`Taunt window (${currentTime}s into fight, offset ${this.tauntOffsetSeconds}s)`);
            this.C.Logger(`${this.className} executing taunt!`);
            for (let i = 0; ((i < 60) && !Bot.ShouldStop()); i++) {
              if (!Bot.Player.Alive()) {
                break;
              }
              if (!Bot.Player.HasTarget) {
                Bot.Combat.Attack("The First Speaker");
              }
              Core.Cast(5);
              Bot.Sleep(50);
            }
            this.C.Logger("Taunt done \u2014 60 presses complete.");
            Bot.Sleep(100);
          }
        }
      }
      Bot.Sleep(100);
    }
  }
  DoEnh() {
    return this.Enh.ApplyNoVainglory();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UltraSpeakerv2();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
