// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv2/UltraEzrajalv2.cs
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreEnginev3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreUltrav3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraPotions.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraGeneral.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraEnhancements.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");

var UltraEzrajalv2 = globalThis.UltraEzrajalv2 = class UltraEzrajalv2 {
  constructor() {
    this.OptionsStorage = "UltraEzrajal-v2";
    this.DontPreconfigure = true;
    this.Options = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), CoreBots.Instance.SkipOptions];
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
    this.C.SetOptions();
    Core.Boot();
    Bot.UltraBossHelper.EnableCounterAttack();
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
    UltraGeneral.EquipPresetClasses(this.Ultra, Bot, "ezrajal_class-v2.sync");
  }
  Prep() {
    this.EquipPresetClasses();
    if (Bot.Config.Get("DoEnh")) {
      this.DoEnhs();
    }
    let usePotions = Bot.Config.Get("UsePotions");
    let potionQuant = Bot.Config.Get("PotionQuantity");
    if (usePotions) {
      this.Pots.EnsureRecommendedPotions(potionQuant);
    }
    this.EquipPresetClasses();
    if (usePotions) {
      this.Pots.UseRecommendedPotions(potionQuant, false);
    }
  }
  Fight() {
    let map = "ultraezrajal";
    let boss = "Ultra Ezrajal";
    let syncPath = this.Ultra.ResolveSyncPath("UltraItemCheck.sync");
    let wipeDeadSyncPath = this.Ultra.ResolveSyncPath("UltraEzrajalWipeDead.sync");
    let wipeAliveSyncPath = this.Ultra.ResolveSyncPath("UltraEzrajalWipeAlive.sync");
    this.Ultra.ClearSyncFile(syncPath);
    this.Ultra.ClearSyncFile(wipeDeadSyncPath);
    this.Ultra.ClearSyncFile(wipeAliveSyncPath);
    Bot.Sleep(2500);
    this.C.EnsureAccept(8152);
    this.C.AddDrop("Ezrajal Insignia");
    Core.Join(map);
    let armySize = Math.Max(1, Bot.Config.Get("ArmySize"));
    this.Ultra.WaitForArmy((armySize - 1), "ultra_ezrajal.sync");
    void (Core.ChooseBestCell(boss));
    Bot.Player.SetSpawnPoint();
    Core.EnableSkills();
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
      if (this.Ultra.CheckArmyProgressBool((() => Bot.TempInv.Contains("Ultra Ezrajal Defeated", 1)), syncPath)) {
        this.C.Logger("All players finished farm.");
        this.C.EnsureComplete(8152);
        Bot.UltraBossHelper.DisableCounterAttack();
        this.Ultra.JoinHouse();
        break;
      }
      if ((Bot.Player.HasTarget && (((__c => __c == null ? null : ((__c => __c == null ? null : (__c || []).some((a => ((a != null) && ((a?.Name) === "Counter Attack")))))(__c.Auras)))(Bot.Target)) === true))) {
        Bot.Combat.CancelAutoAttack();
        Bot.Sleep(6300);
      } else {
        Bot.Combat.Attack(boss);
      }
      this.Pots.ActivateEquippedPotion();
      Bot.Sleep(100);
    }
  }
  DoEnhs() {
    return this.Enh.Apply();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UltraEzrajalv2();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
