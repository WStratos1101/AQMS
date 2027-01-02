// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv2/UltraDagev2.cs
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreEnginev3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreUltrav3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraPotions.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraGeneral.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraEnhancements.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");

var UltraDagev2 = globalThis.UltraDagev2 = class UltraDagev2 {
  constructor() {
    this.a = "";
    this.b = "";
    this.primaryDecayer = "";
    this.secondaryDecayer = "";
    this.fightStartTime = DateTime.MinValue;
    this.tauntOffsetSeconds = 0;
    this.TauntIntervalSeconds = 10;
    this.TauntWindowSeconds = 5;
    this.lastTauntTime = DateTime.MinValue;
    this.DontPreconfigure = true;
    this.OptionsStorage = "UltraDage-v2";
    this.Options = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), CoreBots.Instance.SkipOptions];
    this.C = Core;
    this.Bot = Bot;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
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
    (this.primaryDecayer = String(((Bot.Config.Get("primaryDecayer") ?? "")) || "").trim());
    (this.secondaryDecayer = String(((Bot.Config.Get("secondaryDecayer") ?? "")) || "").trim());
    this.C.SetOptions();
    Core.Boot();
    try {
      this.Prep();
      (Bot.Events.ExtensionPacketReceived += this.UltraDageListener);
      try {
        this.Fight();
      } finally {
        (Bot.Events.ExtensionPacketReceived -= this.UltraDageListener);
      }
    } finally {
      Core.DisableSkills();
      this.C.SetOptions(false);
      Bot.StopSync();
    }
  }
  IsTaunter() {
    return (Core.HasClassEquipped(this.a) || Core.HasClassEquipped(this.b));
  }
  IsPrimaryDecayer() {
    return Core.HasClassEquipped(this.primaryDecayer);
  }
  IsSecondaryDecayer() {
    return Core.HasClassEquipped(this.secondaryDecayer);
  }
  EquipPresetClasses() {
    UltraGeneral.EquipPresetClasses(this.Ultra, Bot, "dage_class-v2.sync");
  }
  Prep() {
    if (!this.C.isCompletedBefore(793)) {
      this.C.Logger("Player is not part of the Legion \u2014 quest turn-in may not be available, but the kill will still proceed.");
    }
    Bot.Quests.UpdateQuest(793);
    this.EquipPresetClasses();
    if (Bot.Config.Get("DoEnh")) {
      this.DoEnh();
    }
    let usePotions = Bot.Config.Get("UsePotions");
    let potionQuant = Bot.Config.Get("PotionQuantity");
    if (usePotions) {
      this.Pots.EnsureRecommendedPotions(potionQuant, this.IsTaunter(), "Dage");
    }
    this.EquipPresetClasses();
    if (usePotions) {
      this.Pots.UseRecommendedPotions(potionQuant, this.IsTaunter(), "Dage", false);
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
    this.C.Logger(`Taunter [${((this.IsTaunter() ? "Yes" : "No"))}] | Dage taunt offset: ${this.tauntOffsetSeconds}s (class: ${cn})`);
    if (this.IsTaunter()) {
      this.Ultra.GetScrollOfEnrage();
    }
    if ((this.IsPrimaryDecayer() || this.IsSecondaryDecayer())) {
      this.Ultra.GetScrollOfDecay();
    }
  }
  Fight() {
    let map = "ultradage";
    let boss = "Dage the Dark Lord";
    let syncPath = this.Ultra.ResolveSyncPath("UltraItemCheck.sync");
    let wipeDeadSyncPath = this.Ultra.ResolveSyncPath("UltraDageWipeDead.sync");
    let wipeAliveSyncPath = this.Ultra.ResolveSyncPath("UltraDageWipeAlive.sync");
    this.Ultra.ClearSyncFile(syncPath);
    this.Ultra.ClearSyncFile(wipeDeadSyncPath);
    this.Ultra.ClearSyncFile(wipeAliveSyncPath);
    Bot.Sleep(2500);
    this.C.AddDrop("Dage the Evil Insignia");
    this.C.EnsureAccept(8547);
    Core.Join(map);
    let armySize = Math.Max(1, Bot.Config.Get("ArmySize"));
    this.Ultra.WaitForArmy((armySize - 1), "ultra_dage.sync");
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
      if (this.Ultra.CheckArmyProgressBool((() => this.C.CheckInventory("Dage the Dark Lord Defeated", 1)), syncPath)) {
        this.C.Jump("Enter", "Spawn");
        if (!Bot.Quests.IsDailyComplete(8547)) {
          this.C.EnsureComplete(8547);
        }
        this.Ultra.JoinHouse();
        break;
      }
      if (!Bot.Player.HasTarget) {
        Bot.Combat.Attack(boss);
      }
      this.Pots.ActivateEquippedPotion();
      if ((this.IsTaunter() && Bot.Player.HasTarget)) {
        let timeSinceFightStart = (DateTime.Now - this.fightStartTime);
        let currentTime = timeSinceFightStart.TotalSeconds;
        let timeInCycle = (((currentTime - this.tauntOffsetSeconds)) % this.TauntIntervalSeconds);
        let inTauntWindow = ((timeInCycle >= 0) && (timeInCycle < this.TauntWindowSeconds));
        let cooldownExpired = (((DateTime.Now - this.lastTauntTime)).TotalSeconds >= (this.TauntIntervalSeconds - 1));
        if ((inTauntWindow && cooldownExpired)) {
          (this.lastTauntTime = DateTime.Now);
          Bot.Combat.Attack(boss);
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
      if ((this.IsPrimaryDecayer() && Core.HasAura("Legionnaire"))) {
        for (let i = 0; ((i < 20) && !Bot.ShouldStop()); i++) {
          if (!Bot.Player.Alive()) {
            break;
          }
          if (!Bot.Player.HasTarget) {
            Bot.Combat.Attack(boss);
          }
          Core.Cast(5);
          Bot.Sleep(25);
        }
      }
      if (((this.IsSecondaryDecayer() && Core.HasAura("Legionnaire")) && Core.Left("Legionnaire", 8))) {
        for (let i = 0; ((i < 20) && !Bot.ShouldStop()); i++) {
          if (!Bot.Player.Alive()) {
            break;
          }
          if (!Bot.Player.HasTarget) {
            Bot.Combat.Attack(boss);
          }
          Core.Cast(5);
          Bot.Sleep(25);
        }
      }
      Bot.Sleep(100);
    }
  }
  UltraDageListener(packet) {
    if ((((__c => __c == null ? null : ((__c => __c == null ? null : ((__c => __c == null ? null : String(__c))(__c.type)))(__c["params"])))(packet)) !== "json")) {
      return;
    }
    if (!Bot.Player.Alive()) {
      return;
    }
    let data = packet["params"].dataObj;
    if ((((__c => __c == null ? null : ((__c => __c == null ? null : String(__c))(__c.cmd)))(data)) !== "event")) {
      return;
    }
    let zoneSet = ((__c => __c == null ? null : ((__c => __c == null ? null : ((__c => __c == null ? null : String(__c))(__c.zoneSet)))(__c.args)))(data));
    if (!(!(zoneSet) || String(zoneSet).trim().length === 0)) {
      let targetX = (zoneSet.Equals("A", StringComparison.OrdinalIgnoreCase) ? 122 : (zoneSet.Equals("B", StringComparison.OrdinalIgnoreCase) ? 856 : 0));
      if ((targetX !== 0)) {
        void (Task.Run((() => { Bot.Player.WalkTo(targetX, 420); Bot.Wait.ForTrue((() => (Math.Abs((Bot.Player.X - targetX)) < 40)), 10); Bot.Sleep(2000);  })));
        return;
      }
    }
    if ((!(zoneSet) || String(zoneSet).trim().length === 0)) {
      void (Task.Run((() => { Bot.Sleep(5000); let middleX = 500; Bot.Player.WalkTo(middleX, 420); Bot.Wait.ForTrue((() => (Math.Abs((Bot.Player.X - middleX)) < 40)), 10);  })));
      return;
    }
  }
  DoEnh() {
    return this.Enh.ApplyDage();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UltraDagev2();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
