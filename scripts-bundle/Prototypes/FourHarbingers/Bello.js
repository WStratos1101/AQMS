// Transpiled by AQMS Roslyn AST Transpiler from Prototypes/FourHarbingers/Bello.cs
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Prototypes/FourHarbingers/CoreFourHarbingers.js");

var ClassChoice = globalThis.ClassChoice = { ArchPaladin: 0, Chaos_Avenger: 1 };
var Bello = globalThis.Bello = class Bello {
  constructor() {
    this.OptionsStorage = "FourHarbingers_Bello_v2";
    this.DontPreconfigure = true;
    this.DoAllMode = false;
    this.Options = [({}), ({}), ({}), ({}), CoreBots.Instance.SkipOptions];
    this.Bot = Bot;
    this.Core = Core;
    this.FarmModeOverride = CoreFourHarbingers.FarmMode.Once;
    this.FarmQuantityOverride = 1;
    this.FarmItemOverride = "";
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get FH() { return __singleton("CoreFourHarbingers"); }
  set FH(_v) {}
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
    this.FH.AddDrops("Infernal Winged Manticore", "Manticore of Malice", "Scroll of the Preacher", "Scroll of the Quartet", "Signet of the Endless Journey");
    Core.RegisterQuests(10851);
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
    this.FH.RunQuests(10851, this.FightBoss.bind(this), this.RestockPotions.bind(this), this.FH.GetFarmMode(this.DoAllMode, this.FarmModeOverride), this.FH.GetFarmQuantity(this.DoAllMode, this.FarmQuantityOverride), this.FH.GetFarmItem(this.DoAllMode, this.FarmItemOverride));
  }
  FightBoss() {
    try {
      Core.Join("fourharbingers-100000", "r3", "Bottom");
      Bot.Skills.Resume();
      if ((this.GetSelectedClass() === "ArchPaladin")) {
        Bot.Skills.StartAdvanced("3 | 2 | 1", 250, SkillUseMode.UseIfAvailable);
      } else {
        Bot.Skills.StartAdvanced("3 | 4 | 2 | 1", 250, SkillUseMode.UseIfAvailable);
      }
      while ((!Bot.ShouldStop() && !Bot.TempInv.Contains("Signet of the Endless Journey"))) {
        if (!Bot.Player.Alive()) {
          Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
          continue;
        }
        if (!this.FH.EnsureBossRoom("r3", "Bottom")) {
          continue;
        }
        if (((!Bot.Player.HasTarget || (Bot.Player.Target == null)) || (Bot.Player.Target.MapID !== 2))) {
          Bot.Combat.Attack(2);
        }
        if ((this.GetSelectedClass() === "ArchPaladin")) {
          this.ArchPaladinMechanics();
        }
        this.FH.RefreshPotion("Felicitous Philtre", "Felicitous Philtre");
        Bot.Sleep(100);
      }
    } finally {
      Bot.Combat.CancelAutoAttack();
      Bot.Skills.Resume();
    }
    return Bot.TempInv.Contains("Signet of the Endless Journey");
  }
  ArchPaladinMechanics() {
    let righteousSeal = Bot.Target.GetAura("Righteous Seal");
    if ((((righteousSeal != null) && (righteousSeal.RemainingTime < 1)) && Bot.Skills.CanUseSkill(4))) {
      Bot.Skills.UseSkill(4);
    }
  }
  GetSelectedClass() {
    if (this.DoAllMode) {
      return "ArchPaladin";
    }
    let classChoice = Bot.Config.Get("ClassChoice");
    if ((classChoice === ClassChoice.ArchPaladin)) {
      return "ArchPaladin";
    } else {
      if ((classChoice === ClassChoice.Chaos_Avenger)) {
        return "Chaos Avenger";
      } else {
        return "ArchPaladin";
      }
    }
  }
  ApplyEnhancements() {
    let weaponEnhancement = null;
    let helmEnhancement = HelmSpecial.None;
    let capeEnhancement = CapeSpecial.None;
    if (this.Adv.uValiance()) {
      (weaponEnhancement = WeaponSpecial.Valiance);
    } else {
      this.FH.WarnEnhancementFallback("Valiance is not unlocked. Health Vamp will be used instead.");
      (weaponEnhancement = WeaponSpecial.Health_Vamp);
    }
    if (this.Adv.uForgeHelm()) {
      (helmEnhancement = HelmSpecial.Forge);
    } else {
      this.FH.WarnEnhancementFallback("Forge helm is not unlocked. Lucky will be used on the helm instead.");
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
    if ((this.GetSelectedClass() === "ArchPaladin")) {
      this.FH.GetPotion("Fate Tonic", "Gold Voucher 500k", 4, 500000, 10, 8);
    } else {
      this.FH.GetPotion("Might Tonic", "Gold Voucher 500k", 2, 500000, 10, 8);
    }
    this.FH.GetPotion("Potent Battle Elixir", "Gold Voucher 500k", 4, 500000, 8);
    this.FH.GetPotion("Felicitous Philtre", "Gold Voucher 100k", 8, 100000, 100);
  }
  UsePotions() {
    if ((this.GetSelectedClass() === "ArchPaladin")) {
      this.FH.UsePotion("Fate Tonic", "Fate");
    } else {
      this.FH.UsePotion("Might Tonic", "Might");
    }
    this.FH.UsePotion("Potent Battle Elixir", "Potent Battle Elixir");
    this.FH.UsePotion("Felicitous Philtre", "Felicitous Philtre");
  }
  RestockPotions() {
    if (!this.FH.UsePotionsEnabled()) {
      return;
    }
    if ((this.GetSelectedClass() === "ArchPaladin")) {
      this.FH.RestockPotions(["Fate Tonic", "Potent Battle Elixir", "Felicitous Philtre"], this.GetPotions.bind(this), this.UsePotions.bind(this));
    } else {
      this.FH.RestockPotions(["Might Tonic", "Potent Battle Elixir", "Felicitous Philtre"], this.GetPotions.bind(this), this.UsePotions.bind(this));
    }
  }
};
Bello.ClassChoice = ClassChoice;
Bello.prototype.ClassChoice = ClassChoice;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Bello();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
