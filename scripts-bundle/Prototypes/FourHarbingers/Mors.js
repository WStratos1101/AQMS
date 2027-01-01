// Transpiled by AQMS Roslyn AST Transpiler from Prototypes/FourHarbingers/Mors.cs
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Prototypes/FourHarbingers/CoreFourHarbingers.js");

var ClassChoice = globalThis.ClassChoice = { Legion_Revenant: 0 };
var Mors = globalThis.Mors = class Mors {
  constructor() {
    this.OptionsStorage = "FourHarbingers_Mors_v2";
    this.DontPreconfigure = true;
    this.DoAllMode = false;
    this.Options = [({}), ({}), ({}), ({}), CoreBots.Instance.SkipOptions];
    this.Bot = Bot;
    this.Core = Core;
    this._counterCastDetected = false;
    this._counterCastDetectedAt = DateTimeOffset.MinValue;
    this._counterStopLogged = false;
    this._counterAttackActive = false;
    this.FarmModeOverride = CoreFourHarbingers.FarmMode.Once;
    this.FarmQuantityOverride = 1;
    this.FarmItemOverride = "";
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get FH() { return __singleton("CoreFourHarbingers"); }
  set FH(_v) {}
  get _counterCastDetectedAt() { return __singleton("DateTimeOffset"); }
  set _counterCastDetectedAt(_v) {}
  get FarmModeOverride() { return __singleton("FarmMode"); }
  set FarmModeOverride(_v) {}
  ScriptMain(bot) {
    if (!this.DoAllMode) {
      Core.SetOptions(true);
    }
    Bot.UltraBossHelper.DisableCounterAttack();
    try {
      this.Run();
    } finally {
      this.FH.StopSkills();
      Bot.UltraBossHelper.EnableCounterAttack();
      Core.CancelRegisteredQuests();
      if (!this.DoAllMode) {
        Core.SetOptions(false);
      }
    }
  }
  Run() {
    if ((this.GetSelectedClass() === "King\u0027s Echo")) {
      Core.Logger("WARNING: King\u0027s Echo is still in testing and will probably fail.", true);
    }
    this.FH.AddDrops("Manticore of Darkness", "Scroll of the Innocent", "Scroll of the Quartet", "Signet of the Long Quiet");
    Core.RegisterQuests(10853);
    this.FH.ReturnToSafeRoom();
    if (!this.FH.EquipClass(this.GetSelectedClass())) {
      return;
    }
    if (this.FH.DoEnhancementsEnabled()) {
      this.ApplyEnhancements();
    }
    if (this.FH.UsePotionsEnabled()) {
      this.GetPotions();
    }
    Core.Join("fourharbingers-100000", "Enter", "Spawn");
    if (this.FH.UsePotionsEnabled()) {
      this.UsePotions();
    }
    this.FH.RunQuests(10853, this.FightBoss.bind(this), this.RestockPotions.bind(this), this.FH.GetFarmMode(this.DoAllMode, this.FarmModeOverride), this.FH.GetFarmQuantity(this.DoAllMode, this.FarmQuantityOverride), this.FH.GetFarmItem(this.DoAllMode, this.FarmItemOverride));
  }
  FightBoss() {
    (this._counterCastDetected = false);
    (this._counterCastDetectedAt = DateTimeOffset.MinValue);
    (this._counterStopLogged = false);
    (this._counterAttackActive = false);
    this.FH.StopSkills();
    (Bot.Flash.FlashCall -= this.MorsFlashListener);
    (Bot.Flash.FlashCall += this.MorsFlashListener);
    try {
      Core.Join("fourharbingers-100000", "r5", "Bottom");
      if ((this.GetSelectedClass() === "King\u0027s Echo")) {
        Bot.Skills.StartAdvanced("3 | 1 | 2 | 1 | 2 | 3 | 1 | 2 | 1 | 2 | 4", 250, SkillUseMode.WaitForCooldown);
      } else {
        Bot.Skills.StartAdvanced("3 | 4 | 2 | 1", 250, SkillUseMode.UseIfAvailable);
      }
      while ((!Bot.ShouldStop() && !Bot.TempInv.Contains("Signet of the Long Quiet"))) {
        if (!Bot.Player.Alive()) {
          Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
          if (Bot.Player.Alive()) {
            (this._counterCastDetected = false);
            (this._counterCastDetectedAt = DateTimeOffset.MinValue);
            (this._counterStopLogged = false);
            (this._counterAttackActive = false);
            if ((this.GetSelectedClass() === "King\u0027s Echo")) {
              Bot.Skills.StartAdvanced("3 | 1 | 2 | 1 | 2 | 3 | 1 | 2 | 1 | 2 | 4", 250, SkillUseMode.WaitForCooldown);
            } else {
              Bot.Skills.StartAdvanced("3 | 4 | 2 | 1", 250, SkillUseMode.UseIfAvailable);
            }
            Bot.Skills.Resume();
          }
          continue;
        }
        if (!this.FH.EnsureBossRoom("r5", "Bottom")) {
          continue;
        }
        if (!this.CounterAttackMechanics()) {
          Bot.Sleep(100);
          continue;
        }
        if (((!Bot.Player.HasTarget || (Bot.Player.Target == null)) || (Bot.Player.Target.MapID !== 4))) {
          Bot.Combat.Attack(4);
        }
        if ((this.GetSelectedClass() === "Legion Revenant")) {
          this.FH.RefreshPotion("Potent Honor Potion", "Potent Honor Malice");
        } else {
          this.FH.RefreshPotion("Felicitous Philtre", "Felicitous Philtre");
        }
        Bot.Sleep(100);
      }
    } finally {
      (Bot.Flash.FlashCall -= this.MorsFlashListener);
      Bot.Combat.CancelAutoAttack();
      Bot.Skills.Resume();
      (this._counterCastDetected = false);
      (this._counterCastDetectedAt = DateTimeOffset.MinValue);
      (this._counterStopLogged = false);
      (this._counterAttackActive = false);
    }
    return Bot.TempInv.Contains("Signet of the Long Quiet");
  }
  CounterAttackMechanics() {
    if (this.FH.HasMonsterAura(4, "Counter Attack")) {
      (this._counterCastDetected = false);
      (this._counterCastDetectedAt = DateTimeOffset.MinValue);
      (this._counterAttackActive = true);
      Bot.Skills.Pause();
      Bot.Combat.CancelAutoAttack();
      if (!this._counterStopLogged) {
        (this._counterStopLogged = true);
        Core.Logger("Counter Cast: attacks stopped.");
      }
      if ((this.GetSelectedClass() === "King\u0027s Echo")) {
        Bot.Combat.CancelTarget();
      }
      return false;
    }
    if (this._counterCastDetected) {
      let elapsedMilliseconds = ((DateTimeOffset.UtcNow - this._counterCastDetectedAt)).TotalMilliseconds;
      if ((elapsedMilliseconds < 1000)) {
        return true;
      }
      if ((elapsedMilliseconds < 4000)) {
        Bot.Skills.Pause();
        Bot.Combat.CancelAutoAttack();
        if (!this._counterStopLogged) {
          (this._counterStopLogged = true);
          Core.Logger("Counter Cast: attacks stopped.");
        }
        return false;
      }
      (this._counterCastDetected = false);
      (this._counterCastDetectedAt = DateTimeOffset.MinValue);
      (this._counterStopLogged = false);
    }
    if (this._counterAttackActive) {
      (this._counterAttackActive = false);
      if ((this.GetSelectedClass() === "King\u0027s Echo")) {
        Bot.Skills.StartAdvanced("3 | 1 | 2 | 1 | 2 | 3 | 1 | 2 | 1 | 2 | 4", 250, SkillUseMode.WaitForCooldown);
      }
      Bot.Skills.Resume();
      Core.Logger("Counter Attack ended. Attacks resumed.");
    }
    return true;
  }
  MorsFlashListener(name, args) {
    try {
      if ((((Bot.ShouldStop() || !Bot.Map.Name().Equals("fourharbingers", StringComparison.OrdinalIgnoreCase)) || ((!name.Equals("packetFromServer", StringComparison.OrdinalIgnoreCase) && !name.Equals("pext", StringComparison.OrdinalIgnoreCase)))) || (args.length === 0))) {
        return;
      }
      let rawPacket = (((__c => __c == null ? null : String(__c))(args[0])) ?? "");
      if ((rawPacket.IndexOf("Mors prepares a counter attack", StringComparison.OrdinalIgnoreCase) < 0)) {
        return;
      }
      if ((this._counterCastDetected || this._counterAttackActive)) {
        return;
      }
      (this._counterCastDetected = true);
      (this._counterCastDetectedAt = DateTimeOffset.UtcNow);
      (this._counterStopLogged = false);
      Core.Logger("Counter Cast detected. Attacks will stop in 1 second.");
    } catch (_err) {
    }
  }
  GetSelectedClass() {
    if (this.DoAllMode) {
      return "Legion Revenant";
    }
    let classChoice = Bot.Config.Get("ClassChoice");
    if ((classChoice === ClassChoice.Legion_Revenant)) {
      return "Legion Revenant";
    } else {
      if (String(classChoice).Equals("Kings_Echo", StringComparison.OrdinalIgnoreCase)) {
        return "King\u0027s Echo";
      } else {
        return "Legion Revenant";
      }
    }
  }
  ApplyEnhancements() {
    let weaponEnhancement = null;
    let helmEnhancement = HelmSpecial.None;
    let capeEnhancement = CapeSpecial.None;
    if (this.Adv.uElysium()) {
      (weaponEnhancement = WeaponSpecial.Elysium);
    } else {
      this.FH.WarnEnhancementFallback("Elysium is not unlocked. Health Vamp will be used instead.");
      (weaponEnhancement = WeaponSpecial.Health_Vamp);
    }
    if ((this.GetSelectedClass() === "King\u0027s Echo")) {
      if (this.Adv.uExamen()) {
        (helmEnhancement = HelmSpecial.Examen);
      } else {
        this.FH.WarnEnhancementFallback("Examen is not unlocked. Wizard will be used on the helm instead.");
      }
    } else {
      if (this.Adv.uPneuma()) {
        (helmEnhancement = HelmSpecial.Pneuma);
      } else {
        this.FH.WarnEnhancementFallback("Pneuma is not unlocked. Wizard will be used on the helm instead.");
      }
    }
    if (this.Adv.uAbsolution()) {
      (capeEnhancement = CapeSpecial.Absolution);
    } else {
      this.FH.WarnEnhancementFallback("Absolution is not unlocked. Wizard will be used on the cape instead.");
    }
    if ((weaponEnhancement === WeaponSpecial.Health_Vamp)) {
      if (!this.Adv.uAwe()) {
        this.FH.WarnEnhancementFallback("Awe enhancements are not unlocked. Enhancement setup will continue.");
      }
    }
    if ((this.GetSelectedClass() === "Legion Revenant")) {
      this.Adv.EnhanceEquipped(EnhancementType.Wizard, capeEnhancement, helmEnhancement, weaponEnhancement, true);
    } else {
      this.Adv.EnhanceEquipped(EnhancementType.Lucky, capeEnhancement, helmEnhancement, weaponEnhancement, true);
    }
  }
  GetPotions() {
    if ((this.GetSelectedClass() === "Legion Revenant")) {
      this.FH.GetPotion("Sage Tonic", "Gold Voucher 500k", 2, 500000, 10, 8);
    } else {
      this.FH.GetPotion("Fate Tonic", "Gold Voucher 500k", 4, 500000, 10, 8);
    }
    this.FH.GetPotion("Potent Revitalize Elixir", "Gold Voucher 500k", 8, 500000, 20);
    if ((this.GetSelectedClass() === "Legion Revenant")) {
      this.FH.GetPotion("Potent Honor Potion", "Gold Voucher 500k", 4, 500000, 20, 0, "Good", 10);
    } else {
      this.FH.GetPotion("Felicitous Philtre", "Gold Voucher 100k", 8, 100000, 100);
    }
  }
  UsePotions() {
    if ((this.GetSelectedClass() === "Legion Revenant")) {
      this.FH.UsePotion("Sage Tonic", "Sage");
      this.FH.UsePotion("Potent Revitalize Elixir", "Potent Revitalize Elixir");
      this.FH.UsePotion("Potent Honor Potion", "Potent Honor Malice");
    } else {
      this.FH.UsePotion("Fate Tonic", "Fate");
      this.FH.UsePotion("Potent Revitalize Elixir", "Potent Revitalize Elixir");
      this.FH.UsePotion("Felicitous Philtre", "Felicitous Philtre");
    }
  }
  RestockPotions() {
    if (!this.FH.UsePotionsEnabled()) {
      return;
    }
    if ((this.GetSelectedClass() === "Legion Revenant")) {
      this.FH.RestockPotions(["Sage Tonic", "Potent Revitalize Elixir", "Potent Honor Potion"], this.GetPotions.bind(this), this.UsePotions.bind(this));
    } else {
      this.FH.RestockPotions(["Fate Tonic", "Potent Revitalize Elixir", "Felicitous Philtre"], this.GetPotions.bind(this), this.UsePotions.bind(this));
    }
  }
};
Mors.ClassChoice = ClassChoice;
Mors.prototype.ClassChoice = ClassChoice;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Mors();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
