// Transpiled by AQMS Roslyn AST Transpiler from Prototypes/FourHarbingers/AnethyxosAbsolution.cs
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Prototypes/FourHarbingers/CoreFourHarbingers.js");

var ClassChoice = globalThis.ClassChoice = { Kings_Echo: 0, Chaos_Avenger: 1 };
var AnethyxosAbsolution = globalThis.AnethyxosAbsolution = class AnethyxosAbsolution {
  constructor() {
    this.OptionsStorage = "FourHarbingers_AnethyxosAbsolution_v2";
    this.DontPreconfigure = true;
    this.DoAllMode = false;
    this.Options = [({}), ({}), ({}), ({}), CoreBots.Instance.SkipOptions];
    this.Bot = Bot;
    this.Core = Core;
    this._resolvedClass = null;
    this._dieNow = false;
    this._lowHealthSkills = false;
    this._dieNowHandled = false;
    this.FarmModeOverride = CoreFourHarbingers.FarmMode.Once;
    this.FarmQuantityOverride = 1;
    this.FarmItemOverride = "";
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get FH() { return __singleton("CoreFourHarbingers"); }
  set FH(_v) {}
  get _dieNowDetectedAt() { return __singleton("DateTimeOffset"); }
  set _dieNowDetectedAt(_v) {}
  get FarmModeOverride() { return __singleton("FarmMode"); }
  set FarmModeOverride(_v) {}
  ScriptMain(bot) {
    if (!this.DoAllMode) {
      Core.SetOptions(true);
    }
    Bot.UltraBossHelper.DisableCounterAttack();
    (Bot.Flash.FlashCall -= this.AbsolutionFlashListener);
    (Bot.Flash.FlashCall += this.AbsolutionFlashListener);
    try {
      this.Run();
    } finally {
      (Bot.Flash.FlashCall -= this.AbsolutionFlashListener);
      Core.CancelRegisteredQuests();
      if (!this.DoAllMode) {
        Core.SetOptions(false);
      }
    }
  }
  Run() {
    let resolvedClass = null;
    (this._resolvedClass = null);
    this.FH.AddDrops("Anethyx\u2019o\u2019s Absolution Orbs", "Manticore of Infinity", "Scroll of the Heretic", "Scroll of the Quartet", "Signet of the Broken Bond");
    Core.RegisterQuests(10854);
    this.FH.ReturnToSafeRoom();
    let selectedClass = this.GetSelectedClass();
    let fallbackClass = "";
    if ((selectedClass === "King\u0027s Echo")) {
      (fallbackClass = "Chaos Avenger");
    } else {
      (fallbackClass = "King\u0027s Echo");
    }
    if (!this.FH.EquipClass(selectedClass, fallbackClass, !this.DoAllMode, null)) {
      return;
    }
    (this._resolvedClass = resolvedClass);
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
    this.FH.RunQuests(10854, this.FightBoss.bind(this), this.RestockPotions.bind(this), this.FH.GetFarmMode(this.DoAllMode, this.FarmModeOverride), this.FH.GetFarmQuantity(this.DoAllMode, this.FarmQuantityOverride), this.FH.GetFarmItem(this.DoAllMode, this.FarmItemOverride));
  }
  FightBoss() {
    (this._dieNow = false);
    (this._dieNowDetectedAt = DateTimeOffset.MinValue);
    (this._lowHealthSkills = false);
    (this._dieNowHandled = false);
    try {
      Core.Join("fourharbingers-100000", "r6", "Bottom");
      this.StartNormalSkills();
      while ((!Bot.ShouldStop() && !Bot.TempInv.Contains("Signet of the Broken Bond"))) {
        if (!Bot.Player.Alive()) {
          Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
          if (Bot.Player.Alive()) {
            (this._dieNow = false);
            (this._dieNowDetectedAt = DateTimeOffset.MinValue);
            (this._lowHealthSkills = false);
            (this._dieNowHandled = false);
            this.StartNormalSkills();
            Bot.Skills.Resume();
          }
          continue;
        }
        if (!this.FH.EnsureBossRoom("r6", "Bottom")) {
          continue;
        }
        if (this.HandleDieNow()) {
          Bot.Sleep(100);
          continue;
        }
        this.ApplyLowHealthSkills();
        if (this.StopForAuras()) {
          Bot.Sleep(100);
          continue;
        }
        if (((!Bot.Player.HasTarget || (Bot.Player.Target == null)) || (Bot.Player.Target.MapID !== 5))) {
          Bot.Combat.Attack(5);
        }
        Bot.Skills.Resume();
        this.FH.RefreshPotion("Felicitous Philtre", "Felicitous Philtre");
        Bot.Sleep(100);
      }
    } finally {
      Bot.Combat.CancelAutoAttack();
      Bot.Skills.Resume();
      (this._dieNow = false);
      (this._dieNowDetectedAt = DateTimeOffset.MinValue);
      (this._lowHealthSkills = false);
      (this._dieNowHandled = false);
    }
    return Bot.TempInv.Contains("Signet of the Broken Bond");
  }
  StartNormalSkills() {
    if ((this.GetSelectedClass() === "King\u0027s Echo")) {
      this.ReplaceSkillProvider("3 | 1 | 2 | 1 | 2 | 3 | 1 | 2 | 1 | 2 | 4", 250, SkillUseMode.WaitForCooldown);
    } else {
      this.ReplaceSkillProvider("3 | 4 | 2 | 1", 250, SkillUseMode.UseIfAvailable);
    }
  }
  ReplaceSkillProvider(skills, skillTimeout, skillMode) {
    Bot.Skills.LoadAdvanced(skills, skillTimeout, skillMode);
    if ((Bot.Skills.OverrideProvider != null)) {
      Bot.Skills.SetProvider(Bot.Skills.OverrideProvider);
    }
    if (!Bot.Skills.TimerRunning) {
      Bot.Skills.Start();
    }
  }
  ApplyLowHealthSkills() {
    if ((this._lowHealthSkills || this._dieNowHandled)) {
      return;
    }
    let boss = ((Bot.Monsters.MapMonsters || []).find((m => (m.MapID === 5))) ?? null);
    if (((((boss == null) || (boss.MaxHP <= 0)) || (boss.HP <= 0)) || (boss.HP > (boss.MaxHP * 0.25)))) {
      return;
    }
    (this._lowHealthSkills = true);
    if ((this.GetSelectedClass() === "King\u0027s Echo")) {
      this.ReplaceSkillProvider("1 | 2", 250, SkillUseMode.WaitForCooldown);
    } else {
      this.ReplaceSkillProvider("3 | 4 | 2", 250, SkillUseMode.UseIfAvailable);
    }
  }
  StopForAuras() {
    if ((!this.FH.HasMonsterAura(5, "Counter Attack") && !Bot.Self.HasActiveAura("Crits Inverted"))) {
      return false;
    }
    Bot.Skills.Pause();
    Bot.Combat.CancelAutoAttack();
    Bot.Combat.CancelTarget();
    return true;
  }
  HandleDieNow() {
    if ((!this._dieNow || this._dieNowHandled)) {
      return false;
    }
    Bot.Skills.Pause();
    if (((this.GetSelectedClass() === "King\u0027s Echo") && ((Bot.Self.HasActiveAura("Waiting For Corvak") || (Bot.Player.MP() <= (Bot.Player.MaxMP() / 2)))))) {
      if (((!Bot.Player.HasTarget || (Bot.Player.Target == null)) || (Bot.Player.Target.MapID !== 5))) {
        Bot.Combat.Attack(5);
        return true;
      }
      if (Bot.Skills.CanUseSkill(4)) {
        Bot.Skills.UseSkill(4);
        Bot.Sleep(100);
      }
      Bot.Combat.CancelAutoAttack();
      return true;
    }
    if (((DateTimeOffset.UtcNow - this._dieNowDetectedAt) < TimeSpan.FromSeconds(2))) {
      if ((this.GetSelectedClass() === "King\u0027s Echo")) {
        Bot.Combat.CancelAutoAttack();
      }
      return true;
    }
    if (((!Bot.Player.HasTarget || (Bot.Player.Target == null)) || (Bot.Player.Target.MapID !== 5))) {
      Bot.Combat.Attack(5);
      return true;
    }
    if ((this.GetSelectedClass() === "King\u0027s Echo")) {
      if (!Bot.Skills.CanUseSkill(3)) {
        Bot.Combat.CancelAutoAttack();
        return true;
      }
      if (!Bot.Skills.UseSkill(3)) {
        Bot.Combat.CancelAutoAttack();
        return true;
      }
    } else {
      if (!Bot.Skills.CanUseSkill(1)) {
        return true;
      }
      if (!Bot.Skills.UseSkill(1)) {
        return true;
      }
    }
    (this._dieNow = false);
    (this._dieNowDetectedAt = DateTimeOffset.MinValue);
    (this._lowHealthSkills = false);
    (this._dieNowHandled = true);
    this.StartNormalSkills();
    Bot.Skills.Resume();
    return true;
  }
  AbsolutionFlashListener(name, args) {
    let rawPacket = null;
    try {
      if (((((Bot.ShouldStop() || !Bot.Map.Name().Equals("fourharbingers", StringComparison.OrdinalIgnoreCase)) || !name.Equals("packetFromServer", StringComparison.OrdinalIgnoreCase)) || (args.length === 0)) || (!((rawPacket = args[0]) != null)))) {
        return;
      }
      let packet = JsonConvert.DeserializeObject(rawPacket);
      let data = ((__c => __c == null ? null : (__c["b"]?.["o"]))(packet));
      if (((((__c => __c == null ? null : ((__c => __c == null ? null : String(__c))(__c.cmd)))(data)) !== "ct") || ((data?.anims) == null))) {
        return;
      }
      for (const animation of __iter(data.anims)) {
        if ((((__c => __c == null ? null : ((__c => __c == null ? null : String(__c))(__c.msg)))(animation)) !== "Die now.")) {
          continue;
        }
        if ((this._dieNow || this._dieNowHandled)) {
          return;
        }
        (this._dieNow = true);
        (this._dieNowDetectedAt = DateTimeOffset.UtcNow);
        Bot.Skills.Pause();
        Core.Logger("Die now detected. Preparing the defensive skill.");
        return;
      }
    } catch (_err) {
    }
  }
  GetSelectedClass() {
    if (!(!(this._resolvedClass) || String(this._resolvedClass).trim().length === 0)) {
      return this._resolvedClass;
    }
    if (this.DoAllMode) {
      return "King\u0027s Echo";
    }
    let classChoice = Bot.Config.Get("ClassChoice");
    if ((classChoice === ClassChoice.Kings_Echo)) {
      return "King\u0027s Echo";
    } else {
      if ((classChoice === ClassChoice.Chaos_Avenger)) {
        return "Chaos Avenger";
      } else {
        return "King\u0027s Echo";
      }
    }
  }
  ApplyEnhancements() {
    let weaponEnhancement = null;
    let helmEnhancement = HelmSpecial.None;
    let capeEnhancement = CapeSpecial.None;
    if ((this.GetSelectedClass() === "King\u0027s Echo")) {
      if (this.Adv.uElysium()) {
        (weaponEnhancement = WeaponSpecial.Elysium);
      } else {
        this.FH.WarnEnhancementFallback("Elysium is not unlocked. Health Vamp will be used instead.");
        (weaponEnhancement = WeaponSpecial.Health_Vamp);
      }
      if (this.Adv.uExamen()) {
        (helmEnhancement = HelmSpecial.Examen);
      } else {
        this.FH.WarnEnhancementFallback("Examen is not unlocked. Lucky will be used on the helm instead.");
      }
    } else {
      if (this.Adv.uPraxis()) {
        (weaponEnhancement = WeaponSpecial.Praxis);
      } else {
        this.FH.WarnEnhancementFallback("Praxis is not unlocked. Health Vamp will be used instead.");
        (weaponEnhancement = WeaponSpecial.Health_Vamp);
      }
      if (this.Adv.uAnima()) {
        (helmEnhancement = HelmSpecial.Anima);
      } else {
        this.FH.WarnEnhancementFallback("Anima is not unlocked. Lucky will be used on the helm instead.");
      }
    }
    if (this.Adv.uPenitence()) {
      (capeEnhancement = CapeSpecial.Penitence);
    } else {
      this.FH.WarnEnhancementFallback("Penitence is not unlocked. Lucky will be used on the cape instead.");
    }
    if ((weaponEnhancement === WeaponSpecial.Health_Vamp)) {
      if (!this.Adv.uAwe()) {
        this.FH.WarnEnhancementFallback("Awe enhancements are not unlocked. Enhancement setup will continue.");
      }
    }
    this.Adv.EnhanceEquipped(EnhancementType.Lucky, capeEnhancement, helmEnhancement, weaponEnhancement, true);
  }
  GetPotions() {
    this.FH.GetPotion("Fate Tonic", "Gold Voucher 500k", 4, 500000, 10, 8);
    if ((this.GetSelectedClass() === "King\u0027s Echo")) {
      this.FH.GetPotion("Potent Revitalize Elixir", "Gold Voucher 500k", 8, 500000, 20);
    } else {
      this.FH.GetPotion("Potent Battle Elixir", "Gold Voucher 500k", 4, 500000, 20);
    }
    this.FH.GetPotion("Felicitous Philtre", "Gold Voucher 100k", 8, 100000, 100);
  }
  UsePotions() {
    this.FH.UsePotion("Fate Tonic", "Fate");
    if ((this.GetSelectedClass() === "King\u0027s Echo")) {
      this.FH.UsePotion("Potent Revitalize Elixir", "Potent Revitalize Elixir");
    } else {
      this.FH.UsePotion("Potent Battle Elixir", "Potent Battle Elixir");
    }
    this.FH.UsePotion("Felicitous Philtre", "Felicitous Philtre");
  }
  RestockPotions() {
    if (!this.FH.UsePotionsEnabled()) {
      return;
    }
    if ((this.GetSelectedClass() === "King\u0027s Echo")) {
      this.FH.RestockPotions(["Fate Tonic", "Potent Revitalize Elixir", "Felicitous Philtre"], this.GetPotions.bind(this), this.UsePotions.bind(this));
    } else {
      this.FH.RestockPotions(["Fate Tonic", "Potent Battle Elixir", "Felicitous Philtre"], this.GetPotions.bind(this), this.UsePotions.bind(this));
    }
  }
};
AnethyxosAbsolution.ClassChoice = ClassChoice;
AnethyxosAbsolution.prototype.ClassChoice = ClassChoice;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AnethyxosAbsolution();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
