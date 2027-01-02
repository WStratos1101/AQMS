// Transpiled by AQMS Roslyn AST Transpiler from Prototypes/FourHarbingers/Fame.cs
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Prototypes/FourHarbingers/CoreFourHarbingers.js");

var ClassChoice = globalThis.ClassChoice = { Yami_no_Ronin: 0, Verus_DoomKnight: 1 };
var Fame = globalThis.Fame = class Fame {
  constructor() {
    this.OptionsStorage = "FourHarbingers_Fame_v2";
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
    this.FH.AddDrops("Scroll of the Benevolent", "Scroll of the Quartet", "Signet of the Filled Chalice");
    Core.RegisterQuests(10852);
    this.FH.ReturnToSafeRoom();
    if (!this.ValidateClassRequirements()) {
      return;
    }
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
    this.FH.RunQuests(10852, this.FightBoss.bind(this), this.RestockPotions.bind(this), this.FH.GetFarmMode(this.DoAllMode, this.FarmModeOverride), this.FH.GetFarmQuantity(this.DoAllMode, this.FarmQuantityOverride), this.FH.GetFarmItem(this.DoAllMode, this.FarmItemOverride));
  }
  FightBoss() {
    this.FH.StopSkills();
    let signetObtained = false;
    try {
      Core.Join("fourharbingers-100000", "r4", "Bottom");
      while ((!Bot.ShouldStop() && !Bot.TempInv.Contains("Signet of the Filled Chalice"))) {
        if (!Bot.Player.Alive()) {
          Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
          continue;
        }
        if (!this.FH.EnsureBossRoom("r4", "Bottom")) {
          continue;
        }
        if (((!Bot.Player.HasTarget || (Bot.Player.Target == null)) || (Bot.Player.Target.MapID !== 3))) {
          Bot.Combat.Attack(3);
        }
        this.UseSkills();
        this.FH.RefreshPotion("Felicitous Philtre", "Felicitous Philtre");
        Bot.Sleep(100);
      }
      (signetObtained = Bot.TempInv.Contains("Signet of the Filled Chalice"));
      Bot.Combat.CancelAutoAttack();
      if (((signetObtained && !Bot.ShouldStop()) && Bot.Self.HasActiveAura("Starvation"))) {
        Core.Logger("Waiting for Starvation to expire before fighting Fame again.");
        Bot.Wait.ForTrue((() => !Bot.Self.HasActiveAura("Starvation")), 20);
      }
    } finally {
      Bot.Combat.CancelAutoAttack();
    }
    return signetObtained;
  }
  UseSkills() {
    if ((this.GetSelectedClass() === "Yami no Ronin")) {
      if (Bot.Skills.CanUseSkill(3)) {
        Bot.Skills.UseSkill(3);
      } else {
        if (Bot.Skills.CanUseSkill(2)) {
          Bot.Skills.UseSkill(2);
        } else {
          if (Bot.Skills.CanUseSkill(1)) {
            Bot.Skills.UseSkill(1);
          }
        }
      }
    } else {
      if (Bot.Skills.CanUseSkill(2)) {
        Bot.Skills.UseSkill(2);
      } else {
        if (Bot.Skills.CanUseSkill(1)) {
          Bot.Skills.UseSkill(1);
        } else {
          if (Bot.Skills.CanUseSkill(3)) {
            Bot.Skills.UseSkill(3);
          } else {
            if (Bot.Skills.CanUseSkill(4)) {
              Bot.Skills.UseSkill(4);
            }
          }
        }
      }
    }
  }
  GetSelectedClass() {
    if (this.DoAllMode) {
      return "Yami no Ronin";
    }
    let classChoice = Bot.Config.Get("ClassChoice");
    if ((classChoice === ClassChoice.Yami_no_Ronin)) {
      return "Yami no Ronin";
    } else {
      if ((classChoice === ClassChoice.Verus_DoomKnight)) {
        return "Verus DoomKnight";
      } else {
        return "Yami no Ronin";
      }
    }
  }
  ValidateClassRequirements() {
    if ((this.GetSelectedClass() !== "Verus DoomKnight")) {
      return true;
    }
    if (this.Adv.uDauntless()) {
      return true;
    }
    Core.Logger("WARNING: Verus DoomKnight requires Dauntless for this fight. The script will stop.", true);
    return false;
  }
  ApplyEnhancements() {
    let weaponEnhancement = null;
    let helmEnhancement = HelmSpecial.None;
    let capeEnhancement = CapeSpecial.None;
    if ((this.GetSelectedClass() === "Yami no Ronin")) {
      if (this.Adv.uValiance()) {
        (weaponEnhancement = WeaponSpecial.Valiance);
      } else {
        this.FH.WarnEnhancementFallback("Valiance is not unlocked. Health Vamp will be used instead.");
        (weaponEnhancement = WeaponSpecial.Health_Vamp);
      }
      if (this.Adv.uVim()) {
        (helmEnhancement = HelmSpecial.Vim);
      } else {
        this.FH.WarnEnhancementFallback("Vim is not unlocked. Lucky will be used on the helm instead.");
      }
    } else {
      (weaponEnhancement = WeaponSpecial.Dauntless);
      if (this.Adv.uAnima()) {
        (helmEnhancement = HelmSpecial.Anima);
      } else {
        this.FH.WarnEnhancementFallback("Anima is not unlocked. Lucky will be used on the helm instead.");
      }
    }
    if (this.Adv.uAvarice()) {
      (capeEnhancement = CapeSpecial.Avarice);
    } else {
      this.FH.WarnEnhancementFallback("Avarice is not unlocked. Lucky will be used on the cape instead.");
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
    this.FH.GetPotion("Potent Battle Elixir", "Gold Voucher 500k", 4, 500000, 8);
    this.FH.GetPotion("Felicitous Philtre", "Gold Voucher 100k", 8, 100000, 100);
  }
  UsePotions() {
    this.FH.UsePotion("Fate Tonic", "Fate");
    this.FH.UsePotion("Potent Battle Elixir", "Potent Battle Elixir");
    this.FH.UsePotion("Felicitous Philtre", "Felicitous Philtre");
  }
  RestockPotions() {
    if (!this.FH.UsePotionsEnabled()) {
      return;
    }
    this.FH.RestockPotions(["Fate Tonic", "Potent Battle Elixir", "Felicitous Philtre"], this.GetPotions.bind(this), this.UsePotions.bind(this));
  }
};
Fame.ClassChoice = ClassChoice;
Fame.prototype.ClassChoice = ClassChoice;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Fame();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
