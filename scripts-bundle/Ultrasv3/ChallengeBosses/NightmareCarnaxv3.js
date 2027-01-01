// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv3/ChallengeBosses/NightmareCarnaxv3.cs
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreEnginev3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreUltrav3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraPotions.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraGeneral.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraEnhancements.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");

var NightmareCarnax = globalThis.NightmareCarnax = class NightmareCarnax {
  constructor() {
    this._fbsMuteFile = "";
    this.usePotions = false;
    this.DontPreconfigure = true;
    this.OptionsStorage = "NightmareCarnax-v3";
    this.Options = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), CoreBots.Instance.SkipOptions];
    this.C = Core;
    this.Bot = Bot;
  }
  get Core() { return __singleton("CoreEnginev3"); }
  set Core(_v) {}
  get Ultra() { return __singleton("CoreUltrav3"); }
  set Ultra(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Pots() { return __singleton("UltraPotions"); }
  set Pots(_v) {}
  get Enh() { return __singleton("UltraEnhancements"); }
  set Enh(_v) {}
  ScriptMain(bot) {
    this.C.SetOptions(true);
    (this._fbsMuteFile = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData), "Skua", "fbs_mute.sync"));
    try {
      File.WriteAllText(this._fbsMuteFile, String(DateTimeOffset.UtcNow.ToUnixTimeSeconds()));
    } catch (_err) {
    }
    Core.Boot();
    try {
      this.Prep();
      this.Fight();
    } finally {
      try {
        if (File.Exists(this._fbsMuteFile)) {
          File.Delete(this._fbsMuteFile);
        }
      } catch (_err) {
      }
      Core.DisableSkills();
      this.C.SetOptions(false);
      Bot.StopSync();
    }
  }
  EquipPresetClasses() {
    UltraGeneral.EquipPresetClasses(this.Ultra, Bot, "nightmarecarnax_class-v3.sync");
  }
  Prep() {
    this.EquipPresetClasses();
    (this.usePotions = Bot.Config.Get("UsePotions"));
    if (Bot.Config.Get("DoEnh")) {
      this.DoEnhs();
    }
    let potionQuant = Bot.Config.Get("PotionQuantity");
    if (this.usePotions) {
      this.Pots.EnsureRecommendedPotions(potionQuant, false);
      this.Pots.UseRecommendedPotions(potionQuant, false, false);
    }
    Bot.Sleep(2500);
  }
  HasBossTarget(boss) {
    return (Bot.Player.HasTarget && (String((Bot.Player.Target?.Name) || "").toLowerCase() === String(boss || "").toLowerCase()));
  }
  Fight() {
    let map = "darkcarnax";
    let boss = "Nightmare Carnax";
    let syncPath = this.Ultra.ResolveSyncPath("UltraItemCheck.sync");
    let wipeDeadSyncPath = this.Ultra.ResolveSyncPath("NightmareCarnaxWipeDead.sync");
    let wipeAliveSyncPath = this.Ultra.ResolveSyncPath("NightmareCarnaxWipeAlive.sync");
    this.Ultra.ClearSyncFile(syncPath);
    this.Ultra.ClearSyncFile(wipeDeadSyncPath);
    this.Ultra.ClearSyncFile(wipeAliveSyncPath);
    Bot.Sleep(2500);
    this.C.AddDrop("Calamitous Ruin");
    this.C.RegisterQuests(8872);
    Core.Join(map);
    let armySize = Math.Max(1, Bot.Config.Get("ArmySize"));
    this.Ultra.WaitForArmy((armySize - 1), "darkcarnax.sync");
    void (Core.ChooseBestCell(boss));
    Bot.Player.SetSpawnPoint();
    this.C.Logger("Fight start synced.");
    let armyWipeDetected = false;
    while (!Bot.ShouldStop()) {
      try {
        File.WriteAllText(this._fbsMuteFile, String(DateTimeOffset.UtcNow.ToUnixTimeSeconds()));
      } catch (_err) {
      }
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
          (armyWipeDetected = false);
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
      if (this.Ultra.CheckArmyProgressBool((() => this.C.CheckInventory("Calamitous Ruin", 1)), syncPath)) {
        this.C.Logger("All players finished farm.");
        this.Ultra.JoinHouse();
        this.C.CancelRegisteredQuests();
        if (Bot.Config.Get("DoEnh")) {
          this.Adv.GearStore(true, true);
        }
        break;
      }
      if (!this.HasBossTarget(boss)) {
        Bot.Combat.Attack(boss);
      }
      if (this.usePotions) {
        this.Pots.ActivateEquippedPotion();
      }
      Bot.Sleep(100);
    }
  }
  DoEnhs() {
    return this.Enh.Apply();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new NightmareCarnax();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
