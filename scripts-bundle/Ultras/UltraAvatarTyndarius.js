// Transpiled by AQMS Roslyn AST Transpiler from Ultras/UltraAvatarTyndarius.cs
if (typeof Include === "function") Include("Ultras/CoreEngine.js");
if (typeof Include === "function") Include("Ultras/CoreUltra.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");

var TyndariusComp = globalThis.TyndariusComp = { Unselected: 0, Safe: 1, Fast: 2, F2PFast: 3 };
var Ball2killer = globalThis.Ball2killer = { ChronoShadowSlayer: 0, ChronoShadowHunter: 1, ChaosAvenger: 2, KingsEcho: 3, StoneCrusher: 4, ArcanaInvoker: 5, DragonofTime: 6, Ball2killer_CurrentClass: 7 };
var Ball1Taunter = globalThis.Ball1Taunter = { LegionRevenant: 0, Lich: 1, Ball1Taunter_Current: 2 };
var DebuffTyndarius = globalThis.DebuffTyndarius = { LordOfOrder: 0, DragonofTime: 1, DebuffTyndarius_Current: 2 };
var MustTauntTyndarius = globalThis.MustTauntTyndarius = { ArchPaladin: 0, VerusDoomknight: 1, MustTauntTyndarius_Current: 2 };
var UltraAvatarTyndarius = globalThis.UltraAvatarTyndarius = class UltraAvatarTyndarius {
  constructor() {
    this.isBall2killer = false;
    this.isBall1Taunter = false;
    this.isMustTauntTyn = false;
    this.isFocusTyn = false;
    this.DontPreconfigure = true;
    this.OptionsStorage = "UltraAvatarTyndarius3";
    this.Options = [({}), ({}), ({}), ({}), ({}), ({}), CoreBots.Instance.SkipOptions];
    this.C = Core;
    this.Bot = Bot;
  }
  get Core() { return __singleton("CoreEnginev1"); }
  set Core(_v) {}
  get Ultra() { return __singleton("CoreUltrav1"); }
  set Ultra(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  NormalizeString(input) {
    return String(String(((input ?? "")) || "").trim() || "").toLowerCase();
  }
  ScriptMain(bot) {
    this.C.Join("whitemap");
    if ((((Bot.Config != null) && (Bot.Config.Options || []).includes(this.C.SkipOptions)) && !Bot.Config.Get(this.C.SkipOptions))) {
      Bot.Config.Configure();
    }
    if (((this.NormalizeString(this.GetDescription(Bot.Config.Get("Ball1Taunter"))) === "Dragon of Time") && (this.NormalizeString(this.GetDescription(Bot.Config.Get("Ball2killer"))) === "Dragon of Time"))) {
      this.C.Logger("Ball1Taunter \u0026 Ball2Killer are set to Dragon of Time, choose something else", "Fix This", true, true);
    }
    Core.Boot();
    this.Prep();
    this.Fight();
    Bot.StopSync();
  }
  Prep() {
    let comp = Bot.Config.Get("DoEquipClasses");
    if ((comp !== TyndariusComp.Unselected)) {
      let classes = ((comp === TyndariusComp.Safe) ? ["Chaos Avenger", "Legion Revenant", "ArchPaladin", "Lord of Order"] : ((comp === TyndariusComp.Fast) ? [(this.C.CheckInventory("Chrono ShadowSlayer") ? "Chrono ShadowSlayer" : "Chrono ShadowHunter"), "Legion Revenant", "ArchPaladin", "Lord of Order"] : ((comp === TyndariusComp.F2PFast) ? ["King\u0027s Echo", "Legion Revenant", "ArchPaladin", "Lord of Order"] : (() => { throw __singleton("InvalidOperationException"); })())));
      this.Ultra.EquipClassSync(classes, 4, "tyndarius_class.sync");
    }
    (this.isBall1Taunter = (this.NormalizeString(Bot.Player.CurrentClass.Name) === this.NormalizeString(this.GetDescription(Bot.Config.Get("Ball1Taunter")))));
    (this.isBall2killer = (this.NormalizeString(Bot.Player.CurrentClass.Name) === this.NormalizeString(this.GetDescription(Bot.Config.Get("Ball2killer")))));
    (this.isMustTauntTyn = (this.NormalizeString(Bot.Player.CurrentClass.Name) === this.NormalizeString(this.GetDescription(Bot.Config.Get("MustTauntTyndarius")))));
    (this.isFocusTyn = (this.NormalizeString(Bot.Player.CurrentClass.Name) === this.NormalizeString(this.GetDescription(Bot.Config.Get("DebuffTyndarius")))));
    if (Bot.Config.Get("DoEnh")) {
      this.DoEnh();
    }
    this.Ultra.UseAlchemyPotions(this.Ultra.GetBestTonicPotion(), this.Ultra.GetBestElixirPotion());
    if (((this.isBall1Taunter || this.isMustTauntTyn) || this.isFocusTyn)) {
      this.Ultra.GetScrollOfEnrage();
      Core.EquipEnrage();
    }
  }
  Fight() {
    let map = "ultratyndarius";
    let boss = "Ultra Avatar Tyndarius";
    let syncPath = this.Ultra.ResolveSyncPath("UltraItemCheck.sync");
    this.Ultra.ClearSyncFile(syncPath);
    Bot.Sleep(2500);
    this.C.AddDrop("Avatar Tyndarius Insignia");
    this.C.EnsureAccept(8245);
    Core.Join(map);
    this.Ultra.WaitForArmy(3, "ultra_tyndarius.sync");
    void (Core.ChooseBestCell(boss));
    Core.EnableSkills();
    while (!Bot.ShouldStop()) {
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        continue;
      }
      if ((Bot.Player.Cell() !== bestCell)) {
        Bot.Sleep(200);
        this.C.Jump(bestCell, bestPad);
        Bot.Wait.ForCellChange(bestCell);
        continue;
      }
      if (this.Ultra.CheckArmyProgressBool((() => Bot.TempInv.Contains("Ultra Avatar Tyndarius Defeated", 1)), syncPath)) {
        this.C.Jump("Enter", "Spawn");
        this.C.Logger("All players finished farm.");
        if (Bot.Config.Get("DoEnh")) {
          this.Adv.GearStore(true, true);
        }
        break;
      }
      if ((Bot.Map.Name() !== map)) {
        Core.Join(map);
      }
      if ((Bot.Player.Cell() !== "Boss")) {
        Bot.Map.Jump("Boss", "Left", false);
        Bot.Wait.ForCellChange("Boss");
      }
      let Ball1alive = (Bot.Monsters.CurrentAvailableMonsters || []).some((x => (((x != null) && x.Alive) && (x.MapID === 1))));
      let Ball2alive = (Bot.Monsters.CurrentAvailableMonsters || []).some((x => (((x != null) && x.Alive) && (x.MapID === 3))));
      let BothDead = (!Ball1alive && !Ball2alive);
      this.C.Logger(`Ball1: ${Ball1alive} | Ball2: ${Ball2alive} | BothDead: ${BothDead}`);
      if (this.isBall1Taunter) {
        if (BothDead) {
          Bot.Combat.Attack(2);
        } else {
          if (Ball1alive) {
            Bot.Combat.Attack(1);
            Bot.Wait.ForTrue((() => ((Bot.Player.Target?.MapID) === 1)), 20);
          }
        }
        if (Bot.Skills.CanUseSkill(5)) {
          Bot.Skills.UseSkill(5);
        }
      }
      if (this.isBall2killer) {
        if (Ball2alive) {
          Bot.Combat.Attack(3);
        } else {
          if (Ball1alive) {
            Bot.Combat.Attack(1);
          } else {
            Bot.Combat.Attack(2);
          }
        }
      }
      if (this.isMustTauntTyn) {
        Bot.Combat.Attack(2);
        if (Bot.Skills.CanUseSkill(5)) {
          Bot.Skills.UseSkill(5);
        }
      }
      if (this.isFocusTyn) {
        Bot.Combat.Attack(2);
      }
      if (Bot.ShouldStop()) {
        this.C.Jump("Enter", "Spawn");
      }
    }
    Bot.Sleep(500);
  }
  GetDescription(value) {
    let field = value.GetType().GetField(String(value));
    let attribute = ((__c => __c == null ? null : ((__c.GetCustomAttributes("DescriptionAttribute", false) || [])[0] ?? null))(field));
    return ((attribute?.Description) ?? String(value));
  }
  DoEnh() {
    let className = ((Bot.Player.CurrentClass?.Name) ?? "");
    if ((!(className) || String(className).trim().length === 0)) {
      return;
    }
    switch (String(className || "").toLowerCase()) {
      case "chrono shadowslayer":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Vim, WeaponSpecial.Valiance, CapeSpecial.Vainglory);
        break;
      case "legion revenant":
        this.Adv.EnhanceEquipped(EnhancementType.Wizard, HelmSpecial.Pneuma, WeaponSpecial.Valiance, CapeSpecial.Vainglory);
        break;
      case "archpaladin":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, WeaponSpecial.Valiance, CapeSpecial.Lament);
        break;
      case "lord of order":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, WeaponSpecial.Valiance, CapeSpecial.Absolution);
        break;
      case "chaos avenger":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Anima, WeaponSpecial.Valiance, CapeSpecial.Vainglory);
        break;
      case "king\u0027s echo":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Examen, WeaponSpecial.Ravenous, CapeSpecial.Vainglory);
        break;
      case "arcana invoker":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Examen, WeaponSpecial.Ravenous, CapeSpecial.Vainglory);
        break;
      case "lich":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Examen, WeaponSpecial.Ravenous, CapeSpecial.Penitence);
        break;
      case "verus doomknight":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Anima, WeaponSpecial.Ravenous, CapeSpecial.Vainglory);
        break;
      case "dragon of time":
        this.Adv.EnhanceEquipped(EnhancementType.Wizard, HelmSpecial.Pneuma, WeaponSpecial.Elysium, CapeSpecial.Vainglory);
        break;
      default:
        this.Adv.SmartEnhance(Bot.Player.CurrentClass.Name);
        break;
    }
  }
};
UltraAvatarTyndarius.TyndariusComp = TyndariusComp;
UltraAvatarTyndarius.prototype.TyndariusComp = TyndariusComp;
UltraAvatarTyndarius.Ball2killer = Ball2killer;
UltraAvatarTyndarius.prototype.Ball2killer = Ball2killer;
UltraAvatarTyndarius.Ball1Taunter = Ball1Taunter;
UltraAvatarTyndarius.prototype.Ball1Taunter = Ball1Taunter;
UltraAvatarTyndarius.DebuffTyndarius = DebuffTyndarius;
UltraAvatarTyndarius.prototype.DebuffTyndarius = DebuffTyndarius;
UltraAvatarTyndarius.MustTauntTyndarius = MustTauntTyndarius;
UltraAvatarTyndarius.prototype.MustTauntTyndarius = MustTauntTyndarius;
UltraAvatarTyndarius.GetDescription = (...__a) => __singleton("UltraAvatarTyndarius").GetDescription(...__a);

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UltraAvatarTyndarius();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
