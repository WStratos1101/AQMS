// Transpiled by AQMS Roslyn AST Transpiler from Prototypes/FourHarbingers/Halosis.cs
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Prototypes/FourHarbingers/CoreFourHarbingers.js");

var ClassChoice = globalThis.ClassChoice = { Dragon_of_Time: 0, Chaos_Avenger: 1 };
var Halosis = globalThis.Halosis = class Halosis {
  constructor() {
    this.OptionsStorage = "FourHarbingers_Halosis_v2";
    this.DontPreconfigure = true;
    this.DoAllMode = false;
    this.Options = [({}), ({}), ({}), ({}), CoreBots.Instance.SkipOptions];
    this.Bot = Bot;
    this.Core = Core;
    this._dieNowDetected = false;
    this._skillOneReserved = false;
    this._autoAttackCancelled = false;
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
    try {
      this.Run();
    } finally {
      this.FH.StopSkills();
      Core.CancelRegisteredQuests();
      if (!this.DoAllMode) {
        Core.SetOptions(false);
      }
    }
  }
  Run() {
    this.FH.AddDrops("Celestial Winged Manticore", "Manticore of Light", "Scroll of the Quartet", "Scroll of the Wanderer", "Signet of Inner Conflict");
    Core.RegisterQuests(10850);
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
    this.FH.RunQuests(10850, this.FightBoss.bind(this), this.RestockPotions.bind(this), this.FH.GetFarmMode(this.DoAllMode, this.FarmModeOverride), this.FH.GetFarmQuantity(this.DoAllMode, this.FarmQuantityOverride), this.FH.GetFarmItem(this.DoAllMode, this.FarmItemOverride));
  }
  FightBoss() {
    (this._dieNowDetected = false);
    (this._dieNowDetectedAt = DateTimeOffset.MinValue);
    (this._skillOneReserved = false);
    (this._autoAttackCancelled = false);
    (Bot.Flash.FlashCall -= this.HalosisFlashListener);
    (Bot.Flash.FlashCall += this.HalosisFlashListener);
    try {
      Core.Join("fourharbingers-100000", "r2", "Bottom");
      Bot.Skills.Resume();
      if ((this.GetSelectedClass() === "Dragon of Time")) {
        Bot.Skills.StartAdvanced("3 | 2 | 1 | 2 | 4 | 2", 250, SkillUseMode.WaitForCooldown);
      } else {
        Bot.Skills.StartAdvanced("3 | 4 | 2 | 1");
      }
      while ((!Bot.ShouldStop() && !Bot.TempInv.Contains("Signet of Inner Conflict"))) {
        if (!Bot.Player.Alive()) {
          Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
          if (Bot.Player.Alive()) {
            (this._dieNowDetected = false);
            (this._dieNowDetectedAt = DateTimeOffset.MinValue);
            (this._skillOneReserved = false);
            (this._autoAttackCancelled = false);
            if ((this.GetSelectedClass() === "Dragon of Time")) {
              Bot.Skills.StartAdvanced("3 | 2 | 1 | 2 | 4 | 2", 250, SkillUseMode.WaitForCooldown);
            } else {
              Bot.Skills.StartAdvanced("3 | 4 | 2 | 1");
            }
            Bot.Skills.Resume();
          }
          continue;
        }
        if (!this.FH.EnsureBossRoom("r2", "Bottom")) {
          continue;
        }
        if (((!Bot.Player.HasTarget || (Bot.Player.Target == null)) || (Bot.Player.Target.MapID !== 1))) {
          Bot.Combat.Attack(1);
        }
        if ((this.GetSelectedClass() === "Chaos Avenger")) {
          if (this.ChaosAvengerMechanics()) {
            this.FH.RefreshPotion("Felicitous Philtre", "Felicitous Philtre");
          }
        } else {
          this.FH.RefreshPotion("Potent Honor Potion", "Potent Honor Malice");
        }
        Bot.Sleep(100);
      }
    } finally {
      (Bot.Flash.FlashCall -= this.HalosisFlashListener);
      Bot.Combat.CancelAutoAttack();
      Bot.Skills.Resume();
      (this._dieNowDetected = false);
      (this._dieNowDetectedAt = DateTimeOffset.MinValue);
      (this._skillOneReserved = false);
      (this._autoAttackCancelled = false);
    }
    return Bot.TempInv.Contains("Signet of Inner Conflict");
  }
  ChaosAvengerMechanics() {
    if (Bot.Self.HasActiveAura("Crits Inverted")) {
      Bot.Skills.Pause();
      (this._autoAttackCancelled = true);
      Bot.Combat.CancelAutoAttack();
      return false;
    }
    if (this._dieNowDetected) {
      let elapsedMilliseconds = ((DateTimeOffset.UtcNow - this._dieNowDetectedAt)).TotalMilliseconds;
      Bot.Skills.Pause();
      if (this._autoAttackCancelled) {
        (this._autoAttackCancelled = false);
        Bot.Combat.Attack(1);
      }
      if (((elapsedMilliseconds >= 2000) && Bot.Skills.CanUseSkill(1))) {
        Bot.Skills.UseSkill(1);
        (this._dieNowDetected = false);
        (this._dieNowDetectedAt = DateTimeOffset.MinValue);
        Bot.Skills.Resume();
      }
      return false;
    }
    if (this._autoAttackCancelled) {
      (this._autoAttackCancelled = false);
      Bot.Combat.Attack(1);
    }
    Bot.Skills.Resume();
    if ((!this._skillOneReserved && (Bot.Player.Target != null))) {
      if (((Bot.Player.Target.MaxHP > 0) && ((Bot.Player.Target.HP * 100) <= (Bot.Player.Target.MaxHP * 40)))) {
        (this._skillOneReserved = true);
        this.FH.StopSkills();
        Bot.Skills.StartAdvanced("3 | 4 | 2");
        Core.Logger("Halosis reached 40% HP. Skill 1 is now reserved for Die now.");
      }
    }
    return true;
  }
  HalosisFlashListener(name, args) {
    try {
      if (Bot.ShouldStop()) {
        return;
      }
      if (!Bot.Map.Name().Equals("fourharbingers", StringComparison.OrdinalIgnoreCase)) {
        return;
      }
      if (!name.Equals("packetFromServer", StringComparison.OrdinalIgnoreCase)) {
        return;
      }
      if ((args.length === 0)) {
        return;
      }
      if ((this.GetSelectedClass() !== "Chaos Avenger")) {
        return;
      }
      let rawPacket = args[0];
      if ((!(rawPacket) || String(rawPacket).trim().length === 0)) {
        return;
      }
      let packet = Newtonsoft.Json.JsonConvert.DeserializeObject(rawPacket);
      if ((packet == null)) {
        return;
      }
      let body = packet["b"];
      if ((body == null)) {
        return;
      }
      let data = body["o"];
      if ((data == null)) {
        return;
      }
      let command = data["cmd"];
      if ((command == null)) {
        return;
      }
      if ((String(command) !== "ct")) {
        return;
      }
      let animations = data["anims"];
      if ((animations == null)) {
        return;
      }
      for (const animation of __iter(animations)) {
        let messageValue = animation["msg"];
        if ((messageValue == null)) {
          continue;
        }
        let message = String(messageValue);
        if (((message === "Die now.") || (message === "Die now"))) {
          (this._dieNowDetected = true);
          (this._dieNowDetectedAt = DateTimeOffset.UtcNow);
          Core.Logger("Die now detected. Skill 1 will be used after 2 seconds.");
        }
      }
    } catch (_err) {
    }
  }
  GetSelectedClass() {
    if (this.DoAllMode) {
      return "Dragon of Time";
    }
    let classChoice = Bot.Config.Get("ClassChoice");
    if ((classChoice === ClassChoice.Dragon_of_Time)) {
      return "Dragon of Time";
    } else {
      if ((classChoice === ClassChoice.Chaos_Avenger)) {
        return "Chaos Avenger";
      } else {
        return "Dragon of Time";
      }
    }
  }
  ApplyEnhancements() {
    let weaponEnhancement = null;
    let helmEnhancement = HelmSpecial.None;
    let capeEnhancement = CapeSpecial.None;
    if ((this.GetSelectedClass() === "Dragon of Time")) {
      if (this.Adv.uElysium()) {
        (weaponEnhancement = WeaponSpecial.Elysium);
      } else {
        if (this.Adv.uValiance()) {
          this.FH.WarnEnhancementFallback("Elysium is not unlocked. Valiance will be used instead.");
          (weaponEnhancement = WeaponSpecial.Valiance);
        } else {
          this.FH.WarnEnhancementFallback("Elysium and Valiance are not unlocked. Awe Blast will be used instead.");
          (weaponEnhancement = WeaponSpecial.Awe_Blast);
        }
      }
      if (this.Adv.uPneuma()) {
        (helmEnhancement = HelmSpecial.Pneuma);
      } else {
        this.FH.WarnEnhancementFallback("Pneuma is not unlocked. Wizard will be used on the helm instead.");
      }
      if (this.Adv.uVainglory()) {
        (capeEnhancement = CapeSpecial.Vainglory);
      } else {
        this.FH.WarnEnhancementFallback("Vainglory is not unlocked. Wizard will be used on the cape instead.");
      }
      if ((weaponEnhancement === WeaponSpecial.Awe_Blast)) {
        if (!this.Adv.uAwe()) {
          this.FH.WarnEnhancementFallback("Awe enhancements are not unlocked. Enhancement setup will continue.");
        }
      }
      this.Adv.EnhanceEquipped(EnhancementType.Wizard, capeEnhancement, helmEnhancement, weaponEnhancement, true);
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
  }
  GetPotions() {
    if ((this.GetSelectedClass() === "Dragon of Time")) {
      this.FH.GetPotion("Sage Tonic", "Gold Voucher 500k", 2, 500000, 10, 8);
      this.FH.GetPotion("Potent Malevolence Elixir", "Gold Voucher 500k", 4, 500000, 8);
      this.FH.GetPotion("Potent Honor Potion", "Gold Voucher 500k", 4, 500000, 20, 0, "Good", 10);
    } else {
      this.FH.GetPotion("Might Tonic", "Gold Voucher 500k", 2, 500000, 10, 8);
      this.FH.GetPotion("Potent Battle Elixir", "Gold Voucher 500k", 4, 500000, 8);
      this.FH.GetPotion("Felicitous Philtre", "Gold Voucher 100k", 8, 100000, 100);
    }
  }
  UsePotions() {
    if ((this.GetSelectedClass() === "Dragon of Time")) {
      this.FH.UsePotion("Sage Tonic", "Sage");
      this.FH.UsePotion("Potent Malevolence Elixir", "Potent Malevolence Elixir");
      this.FH.UsePotion("Potent Honor Potion", "Potent Honor Malice");
    } else {
      this.FH.UsePotion("Might Tonic", "Might");
      this.FH.UsePotion("Potent Battle Elixir", "Potent Battle Elixir");
      this.FH.UsePotion("Felicitous Philtre", "Felicitous Philtre");
    }
  }
  RestockPotions() {
    if (!this.FH.UsePotionsEnabled()) {
      return;
    }
    if ((this.GetSelectedClass() === "Dragon of Time")) {
      this.FH.RestockPotions(["Sage Tonic", "Potent Malevolence Elixir", "Potent Honor Potion"], this.GetPotions.bind(this), this.UsePotions.bind(this));
    } else {
      this.FH.RestockPotions(["Might Tonic", "Potent Battle Elixir", "Felicitous Philtre"], this.GetPotions.bind(this), this.UsePotions.bind(this));
    }
  }
};
Halosis.ClassChoice = ClassChoice;
Halosis.prototype.ClassChoice = ClassChoice;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Halosis();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
