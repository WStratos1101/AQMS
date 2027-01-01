// Transpiled by AQMS Roslyn AST Transpiler from Ultras/UltraDarkon.cs
if (typeof Include === "function") Include("Ultras/CoreEngine.js");
if (typeof Include === "function") Include("Ultras/CoreUltra.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");

var DarkonComp = globalThis.DarkonComp = { Unselected: 0, Recommended: 1, Alternative: 2 };
var UltraDarkon = globalThis.UltraDarkon = class UltraDarkon {
  constructor() {
    this.className = null;
    this.DontPreconfigure = true;
    this.OptionsStorage = "UltraDarkon";
    this.Options = [({}), ({}), CoreBots.Instance.SkipOptions];
    this.taunting = true;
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
    this.C.Logger("This script uses the \u0060spam taunt method.. and works..maybe ^_^");
    (this.className = ((__c => __c == null ? null : ((__c => __c == null ? null : String(__c || "").toLowerCase())(__c.Name)))(Bot.Player.CurrentClass)));
    Core.Boot();
    this.Prep();
    this.Kill();
    this.C.SetOptions(false);
  }
  Prep() {
    if ((((Bot.Config != null) && (Bot.Config.Options || []).includes(this.C.SkipOptions)) && !Bot.Config.Get(this.C.SkipOptions))) {
      Bot.Config.Configure();
    }
    let comp = Bot.Config.Get("DoEquipClasses");
    if ((comp !== DarkonComp.Unselected)) {
      let classes = ((comp === DarkonComp.Recommended) ? ["LightCaster", "Legion Revenant", "Lord of Order", "StoneCrusher"] : ((comp === DarkonComp.Alternative) ? ["ArchPaladin", "Legion Revenant", "Lord of Order", "StoneCrusher"] : (() => { throw __singleton("InvalidOperationException"); })()));
      this.Ultra.EquipClassSync(classes, 4, "darkon_class.sync");
    }
    if ((((Bot.Player.CurrentClass?.Name) === "Alpha Omega") || ((Bot.Player.CurrentClass?.Name) === "Alpha DOOMmega"))) {
      (this.taunting = false);
    }
    this.Adv.GearStore(true);
    if (Bot.Config.Get("DoEnh")) {
      this.DoEnhs();
    }
    if ((Bot.Player.CurrentClass.Name === "Stonecrusher")) {
      this.C.HuntMonster("poisonforest", "Xavier Lionfang", "Divine Elixir", 10, false);
      this.Ultra.UseAlchemyPotions("Divine Elixir");
    } else {
      this.Ultra.UseAlchemyPotions(this.Ultra.GetBestTonicPotion(), this.Ultra.GetBestElixirPotion());
    }
    this.Ultra.GetScrollOfEnrage();
    Bot.Sleep(2500);
  }
  Kill() {
    if (!this.C.isCompletedBefore(8733)) {
      this.C.Logger("Quest 8733 (\u0022The World\u0022) not completed. Run: \u0060\u0022Story\\ElegyofMadness(Darkon)\\0CompleteAll.cs\u0060 to be able to complete the quest, or just let this run to help get the kill.");
      Bot.Quests.UpdateQuest(8733);
    }
    let syncPath = this.Ultra.ResolveSyncPath("UltraItemCheck.sync");
    this.Ultra.ClearSyncFile(syncPath);
    Bot.Sleep(2500);
    this.C.EnsureAccept(8746);
    this.C.AddDrop("Darkon Insignia");
    Core.Join("ultradarkon");
    this.Ultra.WaitForArmy(3, "Ultra_Darkon.sync");
    void (Core.ChooseBestCell("Darkon the Conductor"));
    Bot.Player.SetSpawnPoint();
    Core.EnableSkills();
    while (!Bot.ShouldStop()) {
      if (this.Ultra.CheckArmyProgressBool((() => Bot.TempInv.Contains("Darkon the Conductor Defeated", 1)), syncPath)) {
        this.C.Jump("Enter", "Spawn");
        this.C.Logger("All players finished farm.");
        this.C.EnsureComplete(8746);
        Bot.Wait.ForPickup("Darkon Insignia");
        this.C.Logger("Restoring enhancements!");
        if (Bot.Config.Get("DoEnh")) {
          this.Adv.GearStore(true, true);
        }
        break;
      }
      if (((Bot.Player?.Alive) === false)) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        if (((Bot.Player.CurrentClass?.Name) === "Stonecrusher")) {
          this.Ultra.UseAlchemyPotions("Divine Elixir");
          Bot.Sleep(2500);
          Core.EquipEnrage();
        }
        continue;
      }
      if (((Bot.Player?.Cell) !== bestCell)) {
        Bot.Sleep(200);
        this.C.Jump(bestCell, bestPad);
        Bot.Wait.ForCellChange(bestCell);
        continue;
      }
      if (!Bot.Player.HasTarget) {
        Bot.Combat.Attack("*");
      }
      Bot.Sleep(200);
      if (((this.taunting && !(Bot.Target.Auras || []).some((x => ((x != null) && (x.Name === "Focus"))))) && Bot.Skills.CanUseSkill(5))) {
        Bot.Skills.UseSkill(5);
      }
    }
  }
  DoEnhs() {
    let className = ((Bot.Player.CurrentClass?.Name) ?? "");
    if ((!(className) || String(className).trim().length === 0)) {
      return;
    }
    switch (className) {
      case "LightCaster":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Pneuma, WeaponSpecial.Ravenous, CapeSpecial.Penitence);
        break;
      case "Legion Revenant":
        this.Adv.EnhanceEquipped(EnhancementType.Wizard, HelmSpecial.Pneuma, WeaponSpecial.Valiance, CapeSpecial.Penitence);
        break;
      case "Lord of Order":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, WeaponSpecial.Valiance, CapeSpecial.Absolution);
        break;
      case "StoneCrusher":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, HelmSpecial.Anima, WeaponSpecial.Valiance, CapeSpecial.Absolution);
        break;
      case "Chrono ShadowSlayer":
      case "Chrono ShadowHunter":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, WeaponSpecial.Arcanas_Concerto, CapeSpecial.Lament);
        break;
      case "Paladin Chronomancer":
        this.Adv.EnhanceEquipped(EnhancementType.Wizard, HelmSpecial.None, WeaponSpecial.Mana_Vamp, CapeSpecial.Absolution);
        break;
      case "ArchPaladin":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.None, WeaponSpecial.Valiance, CapeSpecial.None);
        break;
      case "Alpha Omega":
      case "Alpha DOOMmega":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Vim, WeaponSpecial.Praxis, CapeSpecial.Avarice);
        break;
      case "Arcana Invoker":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, WeaponSpecial.Ravenous, CapeSpecial.Penitence);
        break;
      case "Lich":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Examen, WeaponSpecial.Ravenous, CapeSpecial.Penitence);
        break;
      case "Hollowborn Vindicator":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, WeaponSpecial.Dauntless, CapeSpecial.Penitence);
        break;
      case "King\u0027s Echo":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Examen, WeaponSpecial.Ravenous, CapeSpecial.Lament);
        break;
    }
  }
};
UltraDarkon.DarkonComp = DarkonComp;
UltraDarkon.prototype.DarkonComp = DarkonComp;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UltraDarkon();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
