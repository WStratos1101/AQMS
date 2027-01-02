// Transpiled by AQMS Roslyn AST Transpiler from Ultras/UltraNulgath.cs
if (typeof Include === "function") Include("Ultras/CoreEngine.js");
if (typeof Include === "function") Include("Ultras/CoreUltra.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");

var NulgathComp = globalThis.NulgathComp = { Unselected: 0, Fast: 1, F2PFast: 2, Common: 3, Balanced: 4 };
var UltraNulgath = globalThis.UltraNulgath = class UltraNulgath {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "UltraNulgath";
    this.Options = [({}), ({}), ({}), ({}), CoreBots.Instance.SkipOptions];
    this.CurrentClass = null;
    this.a = "";
    this.b = "";
    this.C = Core;
    this.Bot = Bot;
  }
  get Core() { return __singleton("CoreEnginev1"); }
  set Core(_v) {}
  get Ultra() { return __singleton("CoreUltrav1"); }
  set Ultra(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    this.C.OneTimeMessage("Ultra Nulgath", "Deaths more then likely will happen, Suggested class and thier enhs are in the script at the top");
    if ((((Bot.Config != null) && (Bot.Config.Options || []).includes(this.C.SkipOptions)) && !Bot.Config.Get(this.C.SkipOptions))) {
      Bot.Config.Configure();
    }
    (this.a = (Bot.Config.Get("a") ?? ""));
    (this.b = (Bot.Config.Get("b") ?? ""));
    if (((!(this.a) || String(this.a).trim().length === 0) || (!(this.b) || String(this.b).trim().length === 0))) {
      this.C.Logger("Setup", "Fill both taunter classes in Script Options.");
      this.C.SetOptions(false);
    }
    (this.CurrentClass = ((__c => __c == null ? null : (__c.CurrentClass?.Name))(Bot.Player)));
    if (!(!(this.CurrentClass) || String(this.CurrentClass).trim().length === 0)) {
      if (((this.CurrentClass === this.a) || (this.CurrentClass === this.b))) {
        this.C.Logger("Taunter [Yes]");
      } else {
        this.C.Logger("Taunter [No]");
      }
    }
    Core.Boot();
    this.Prep();
    this.Fight();
    this.C.SetOptions(false);
  }
  Fight() {
    let map = "ultranulgath";
    let boss = "Nulgath the Archfiend";
    let syncPath = this.Ultra.ResolveSyncPath("UltraItemCheck.sync");
    this.Ultra.ClearSyncFile(syncPath);
    Bot.Sleep(2500);
    this.C.EnsureAccept(8692);
    this.C.AddDrop("Nulgath Insignia");
    Core.Join(map);
    this.Ultra.WaitForArmy(3, "ultra_nulgath.sync");
    void (Core.ChooseBestCell(boss));
    Bot.Player.SetSpawnPoint();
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
      if (this.Ultra.CheckArmyProgressBool((() => Bot.TempInv.Contains("Nulgath the Archfiend Defeated?", 1)), syncPath)) {
        this.C.Logger("All players finished farm.");
        Core.DisableSkills();
        Bot.Sleep(200);
        this.C.Jump("Enter", "Spawn");
        this.C.Join("whitemap");
        if (!Bot.Quests.IsDailyComplete(8692)) {
          this.C.EnsureComplete(8692);
        }
        if (Bot.Config.Get("DoEnh")) {
          this.Adv.GearStore(true, true);
        }
        break;
      }
      if ((((Bot.Player.CurrentClass?.Name) === this.a) || ((Bot.Player.CurrentClass?.Name) === this.b))) {
        Bot.Combat.Attack(2);
        Bot.Sleep(200);
      } else {
        if ((Bot.Monsters.MapMonsters || []).some((x => (((x != null) && (x.MapID === 1)) && (x.HP > 0))))) {
          Bot.Combat.Attack(1);
        } else {
          Bot.Combat.Attack(2);
        }
        Bot.Sleep(200);
      }
      if ((Bot.Player.Alive() && (Bot.Monsters.MapMonsters || []).some((x => (((((x?.MapID) === 2) || ((x?.MapID) === 1))) && (x.HP > 0)))))) {
        let focusAura = ((Bot.Target.Auras || []).find((x => ((x?.Name) === "Focus"))) ?? null);
        let remainingTime = ((focusAura != null) ? focusAura.Duration : 0);
        if ((((Bot.Player.CurrentClass?.Name) === this.a) && (remainingTime <= 0))) {
          Bot.Skills.UseSkill(5);
          Bot.Sleep(200);
        } else {
          if ((((Bot.Player.CurrentClass?.Name) === this.b) && (remainingTime <= 2))) {
            Bot.Skills.UseSkill(5);
            Bot.Sleep(200);
          }
        }
      }
    }
  }
  Prep() {
    let comp = Bot.Config.Get("DoEquipClasses");
    if ((comp !== NulgathComp.Unselected)) {
      let classes = ((comp === NulgathComp.Fast) ? [[(this.C.CheckInventory("Chrono ShadowSlayer") ? "Chrono ShadowSlayer" : "Chrono ShadowHunter")], ["Verus DoomKnight"], ["Legion Revenant"], ["Lord of Order"]] : ((comp === NulgathComp.F2PFast) ? [["Dragon of Time"], ["Dragon of Time"], ["Legion Revenant"], ["Lord of Order"]] : ((comp === NulgathComp.Common) ? [["King\u0027s Echo"], ["Legion Revenant"], ["ArchPaladin"], ["Lord of Order"]] : ((comp === NulgathComp.Balanced) ? [["Legion Revenant"], ["ArchPaladin"], [(this.C.CheckInventory("Infinity Titan") ? "Infinity Titan" : "StoneCrusher")], ["Lord of Order"]] : (() => { throw __singleton("NotImplementedException"); })()))));
      this.Ultra.EquipClassSync(classes, 4, "nulgath_class.sync", true);
    }
    if (Bot.Config.Get("DoEnh")) {
      this.Adv.GearStore(false, true);
      this.DoEnhs();
    }
    this.Ultra.UseAlchemyPotions(this.Ultra.GetBestTonicPotion(), this.Ultra.GetBestElixirPotion());
    if ((Bot.Inventory.Items || []).some((x => (((x != null) && x.Equipped) && (((x.Name === this.a) || (x.Name === this.b))))))) {
      this.Ultra.GetScrollOfEnrage();
      Core.EquipEnrage();
    }
  }
  DoEnhs() {
    let className = ((Bot.Player.CurrentClass?.Name) ?? "");
    if ((!(className) || String(className).trim().length === 0)) {
      return;
    }
    switch (className) {
      case "Chrono ShadowSlayer":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Vim, WeaponSpecial.Valiance, CapeSpecial.Vainglory);
        break;
      case "Verus DoomKnight":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Anima, WeaponSpecial.Ravenous, CapeSpecial.Vainglory);
        break;
      case "Legion Revenant":
        this.Adv.EnhanceEquipped(EnhancementType.Wizard, HelmSpecial.Pneuma, WeaponSpecial.Valiance, CapeSpecial.Vainglory);
        break;
      case "Lord of Order":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, WeaponSpecial.Awe_Blast, CapeSpecial.Absolution);
        break;
      case "Dragon of Time":
        this.Adv.EnhanceEquipped(EnhancementType.Wizard, HelmSpecial.Pneuma, WeaponSpecial.Elysium, CapeSpecial.Vainglory);
        break;
      case "King\u0027s Echo":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Examen, WeaponSpecial.Ravenous, CapeSpecial.Vainglory);
        break;
      case "Arcana Invoker":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Examen, WeaponSpecial.Ravenous, CapeSpecial.Vainglory);
        break;
      case "Archfiend":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, WeaponSpecial.Ravenous, CapeSpecial.Vainglory);
        break;
      case "Lich":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Examen, WeaponSpecial.Ravenous, CapeSpecial.Vainglory);
        break;
      case "ArchPaladin":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, WeaponSpecial.Valiance, CapeSpecial.Lament);
        break;
      case "StoneCrusher":
        this.Adv.EnhanceEquipped(EnhancementType.Wizard, HelmSpecial.Pneuma, WeaponSpecial.Valiance, CapeSpecial.Vainglory);
        break;
    }
  }
};
UltraNulgath.NulgathComp = NulgathComp;
UltraNulgath.prototype.NulgathComp = NulgathComp;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UltraNulgath();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
