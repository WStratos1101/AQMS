// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv2/UltraAvatarTyndariusv2.cs
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreEnginev3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreUltrav3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraPotions.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraGeneral.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraEnhancements.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");

var UltraAvatarTyndariusv2 = globalThis.UltraAvatarTyndariusv2 = class UltraAvatarTyndariusv2 {
  constructor() {
    this.isBall1Taunter = false;
    this.isBall2Killer = false;
    this.isTynTaunter = false;
    this.tynFightStartTime = DateTime.MinValue;
    this.tynTauntOffset = 0;
    this.TynTauntInterval = 12;
    this.TynTauntWindow = 6;
    this.tynLastTaunt = DateTime.MinValue;
    this.DontPreconfigure = true;
    this.OptionsStorage = "UltraAvatarTyndarius-v2";
    this.Options = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), CoreBots.Instance.SkipOptions];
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
  NormalizeString(s) {
    return String(String(((s ?? "")) || "").trim() || "").toLowerCase();
  }
  HasAssignedClass(name) {
    return (!(!(name) || String(name).trim().length === 0) && (this.NormalizeString((Bot.Player.CurrentClass?.Name)) === this.NormalizeString(name)));
  }
  ScriptMain(bot) {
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
  EquipPresetClasses() {
    UltraGeneral.EquipPresetClasses(this.Ultra, Bot, "tyndarius_class-v2.sync");
  }
  Prep() {
    this.EquipPresetClasses();
    let ball1 = String(((Bot.Config.Get("Ball1Taunter") ?? "")) || "").trim();
    let ball2 = String(((Bot.Config.Get("Ball2Killer") ?? "")) || "").trim();
    let tyn1 = String(((Bot.Config.Get("TynTaunter1") ?? "")) || "").trim();
    let tyn2 = String(((Bot.Config.Get("TynTaunter2") ?? "")) || "").trim();
    (this.isBall1Taunter = this.HasAssignedClass(ball1));
    (this.isBall2Killer = this.HasAssignedClass(ball2));
    (this.isTynTaunter = (this.HasAssignedClass(tyn1) || this.HasAssignedClass(tyn2)));
    let cn = ((Bot.Player.CurrentClass?.Name) ?? "");
    if (cn.Equals(tyn1, StringComparison.OrdinalIgnoreCase)) {
      (this.tynTauntOffset = 0);
    } else {
      if (cn.Equals(tyn2, StringComparison.OrdinalIgnoreCase)) {
        (this.tynTauntOffset = 5);
      } else {
        (this.tynTauntOffset = 0);
      }
    }
    this.C.Logger(`Tyndarius — Ball1Taunter: ${this.isBall1Taunter} | Ball2Killer: ${this.isBall2Killer} | TynTaunter: ${this.isTynTaunter} (offset ${this.tynTauntOffset}s)`);
    if (Bot.Config.Get("DoEnh")) {
      this.DoEnh();
    }
    let usePotions = Bot.Config.Get("UsePotions");
    let potionQuant = Bot.Config.Get("PotionQuantity");
    if (usePotions) {
      this.Pots.EnsureRecommendedPotions(potionQuant, (this.isBall1Taunter || this.isTynTaunter));
    }
    this.EquipPresetClasses();
    if (usePotions) {
      this.Pots.UseRecommendedPotions(potionQuant, (this.isBall1Taunter || this.isTynTaunter), false);
    }
    if ((this.isBall1Taunter || this.isTynTaunter)) {
      this.Ultra.GetScrollOfEnrage();
    }
  }
  Fight() {
    let map = "ultratyndarius";
    let boss = "Ultra Avatar Tyndarius";
    let syncPath = this.Ultra.ResolveSyncPath("UltraItemCheck.sync");
    let wipeDeadSyncPath = this.Ultra.ResolveSyncPath("UltraAvatarTyndariusWipeDead.sync");
    let wipeAliveSyncPath = this.Ultra.ResolveSyncPath("UltraAvatarTyndariusWipeAlive.sync");
    this.Ultra.ClearSyncFile(syncPath);
    this.Ultra.ClearSyncFile(wipeDeadSyncPath);
    this.Ultra.ClearSyncFile(wipeAliveSyncPath);
    Bot.Sleep(2500);
    this.C.AddDrop("Avatar Tyndarius Insignia");
    this.C.EnsureAccept(8245);
    Core.Join(map);
    let armySize = Math.Max(1, Bot.Config.Get("ArmySize"));
    this.Ultra.WaitForArmy((armySize - 1), "ultra_tyndarius.sync");
    void (Core.ChooseBestCell(boss));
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
          (this.tynFightStartTime = DateTime.MinValue);
          (this.tynLastTaunt = DateTime.MinValue);
          (armyWipeDetected = false);
          this.C.Logger("Army wipe recovered \u2014 resetting Tyndarius timer and resuming fight.");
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
      if (this.Ultra.CheckArmyProgressBool((() => Bot.TempInv.Contains("Ultra Avatar Tyndarius Defeated", 1)), syncPath)) {
        this.C.Jump("Enter", "Spawn");
        this.C.Logger("All players finished farm.");
        this.C.EnsureComplete(8245);
        Core.DisableSkills();
        this.Ultra.JoinHouse();
        break;
      }
      if ((Bot.Map.Name() !== map)) {
        Core.Join(map);
      }
      if ((Bot.Player.Cell() !== "Boss")) {
        Bot.Map.Jump("Boss", "Left", false);
        Bot.Wait.ForCellChange("Boss");
      }
      let ball1Alive = (Bot.Monsters.CurrentAvailableMonsters || []).some((x => (((x != null) && x.Alive) && (x.MapID === 1))));
      let ball2Alive = (Bot.Monsters.CurrentAvailableMonsters || []).some((x => (((x != null) && x.Alive) && (x.MapID === 3))));
      let bothDead = (!ball1Alive && !ball2Alive);
      if (this.isBall1Taunter) {
        if (ball1Alive) {
          this.AttackTarget(1);
          for (let i = 0; ((i < 20) && !Bot.ShouldStop()); i++) {
            if (!Bot.Player.Alive()) {
              break;
            }
            this.AttackTarget(1);
            Core.Cast(5);
            Bot.Sleep(25);
          }
        } else {
          if (ball2Alive) {
            this.AttackTarget(3);
            Bot.Sleep(250);
          } else {
            this.AttackTarget(2);
            Bot.Sleep(250);
          }
        }
      } else {
        if (this.isBall2Killer) {
          if (ball2Alive) {
            this.AttackTarget(3);
          } else {
            if (ball1Alive) {
              this.AttackTarget(1);
            } else {
              this.AttackTarget(2);
              Bot.Sleep(250);
            }
          }
        }
      }
      if ((bothDead || ((!this.isBall1Taunter && !this.isBall2Killer)))) {
        if ((this.tynFightStartTime === DateTime.MinValue)) {
          (this.tynFightStartTime = DateTime.Now);
          this.C.Logger("Balls down \u2014 Tyndarius timer started.");
        }
        this.AttackTarget(2);
        if (this.isTynTaunter) {
          let elapsed = (DateTime.Now - this.tynFightStartTime);
          let t = elapsed.TotalSeconds;
          let cycle = (((t - this.tynTauntOffset)) % this.TynTauntInterval);
          let inWindow = ((cycle >= 0) && (cycle < this.TynTauntWindow));
          let cooled = (((DateTime.Now - this.tynLastTaunt)).TotalSeconds >= (this.TynTauntInterval - 1));
          if ((inWindow && cooled)) {
            (this.tynLastTaunt = DateTime.Now);
            this.C.Logger(`Tyndarius taunt (${t}s, offset ${this.tynTauntOffset}s)`);
            for (let i = 0; ((i < 60) && !Bot.ShouldStop()); i++) {
              if (!Bot.Player.Alive()) {
                break;
              }
              this.AttackTarget(2);
              Core.Cast(5);
              Bot.Sleep(50);
            }
            this.C.Logger("Tyndarius taunt done.");
            Bot.Sleep(100);
          } else {
            this.AttackTarget(2);
            Bot.Sleep(250);
          }
        } else {
          Bot.Sleep(250);
        }
      }
      this.Pots.ActivateEquippedPotion();
      Bot.Sleep(100);
    }
  }
  DoEnh() {
    return this.Enh.Apply();
  }
  __ov_AttackTarget_0(mapID) {
    if ((((!Bot.Player.HasTarget || (Bot.Player.Target == null)) || !Bot.Player.Target.Alive) || (Bot.Player.Target.MapID !== mapID))) {
      Bot.Combat.Attack(mapID);
    }
  }
  __ov_AttackTarget_1(name) {
    if ((((!Bot.Player.HasTarget || (Bot.Player.Target == null)) || !Bot.Player.Target.Alive) || !Bot.Player.Target.Name.Equals(name, StringComparison.OrdinalIgnoreCase))) {
      Bot.Combat.Attack(name);
    }
  }
  AttackTarget(...__a) {
    const __n = __a.length;
    if (__n >= 1 && __n <= 1 && typeof __a[0] === "number") return this.__ov_AttackTarget_0(...__a);
    if (__n >= 1 && __n <= 1 && typeof __a[0] === "string") return this.__ov_AttackTarget_1(...__a);
    if (__n >= 1 && __n <= 1) return this.__ov_AttackTarget_0(...__a);
    if (__n >= 1 && __n <= 1) return this.__ov_AttackTarget_1(...__a);
    return this.__ov_AttackTarget_0(...__a);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UltraAvatarTyndariusv2();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
