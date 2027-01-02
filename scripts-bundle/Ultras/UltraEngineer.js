// Transpiled by AQMS Roslyn AST Transpiler from Ultras/UltraEngineer.cs
if (typeof Include === "function") Include("Ultras/CoreEngine.js");
if (typeof Include === "function") Include("Ultras/CoreUltra.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");

var EngineerComp = globalThis.EngineerComp = { Unselected: 0, Fast: 1, Safe: 2, F2PFast: 3 };
var UltraEngineer = globalThis.UltraEngineer = class UltraEngineer {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "UltraEngineer";
    this.Options = [({}), ({}), CoreBots.Instance.SkipOptions];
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
    if ((((Bot.Config != null) && (Bot.Config.Options || []).includes(this.C.SkipOptions)) && !Bot.Config.Get(this.C.SkipOptions))) {
      Bot.Config.Configure();
    }
    Core.Boot();
    this.Prep();
    this.Fight();
    if (Bot.Config.Get("DoEnh")) {
      this.Adv.GearStore(true, true);
    }
    Bot.StopSync();
  }
  Prep() {
    let comp = Bot.Config.Get("DoEquipClasses");
    if ((comp !== EngineerComp.Unselected)) {
      let classes = ((comp === EngineerComp.Fast) ? ["Lich", "Legion Revenant", "ArchPaladin", "Lord of Order"] : ((comp === EngineerComp.Safe) ? ["Legion Revenant", "StoneCrusher", "ArchPaladin", "Lord of Order"] : ((comp === EngineerComp.F2PFast) ? ["Arcana Invoker", "Legion Revenant", "ArchPaladin", "Lord of Order"] : (() => { throw __singleton("InvalidOperationException"); })())));
      this.Ultra.EquipClassSync(classes, 4, "engineer_class.sync");
    }
    if (Bot.Config.Get("DoEnh")) {
      this.Adv.GearStore(false, true);
      this.DoEnhs();
    }
    this.Ultra.UseAlchemyPotions(this.Ultra.GetBestTonicPotion(), this.Ultra.GetBestElixirPotion());
    this.Ultra.BuyAlchemyPotion("Potent Honor Potion");
    Core.EquipConsumable("Potent Honor Potion");
  }
  Fight() {
    let map = "ultraengineer";
    let boss = "Ultra Engineer";
    let priority1 = "Defense Drone";
    let priority2 = "Attack Drone";
    let syncPath = this.Ultra.ResolveSyncPath("UltraItemCheck.sync");
    this.Ultra.ClearSyncFile(syncPath);
    Bot.Sleep(2500);
    this.C.EnsureAccept(8154);
    this.C.AddDrop("Engineer Insignia");
    Core.Join(map);
    this.Ultra.WaitForArmy(3, "ultra_engineer.sync");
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
      if (this.Ultra.CheckArmyProgressBool((() => Bot.TempInv.Contains("Ultra Engineer Defeated", 1)), syncPath)) {
        this.C.Logger("All players finished farm.");
        this.C.EnsureComplete(8154);
        if (Bot.Config.Get("DoEnh")) {
          this.Adv.GearStore(true, true);
        }
        break;
      }
      this.Ultra.KillWithPriority(boss, 3, priority1, 2, priority2, 1);
      Bot.Skills.UseSkill(5);
    }
  }
  DoEnhs() {
    let className = ((Bot.Player.CurrentClass?.Name) ?? "");
    if ((!(className) || String(className).trim().length === 0)) {
      return;
    }
    this.Adv.GearStore(true);
    switch (className) {
      case "Lich":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, WeaponSpecial.Ravenous, CapeSpecial.Lament);
        break;
      case "Legion Revenant":
        this.Adv.EnhanceEquipped(EnhancementType.Wizard, HelmSpecial.Pneuma, WeaponSpecial.Valiance, CapeSpecial.Vainglory);
        break;
      case "ArchPaladin":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, WeaponSpecial.Valiance, CapeSpecial.Lament);
        break;
      case "Lord of Order":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, WeaponSpecial.Awe_Blast, CapeSpecial.Absolution);
        break;
      case "StoneCrusher":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, HelmSpecial.Anima, WeaponSpecial.Valiance, CapeSpecial.Absolution);
        break;
      case "Arcana Invoker":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, WeaponSpecial.Ravenous, CapeSpecial.Vainglory);
        break;
      case "Chrono ShadowSlayer":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, WeaponSpecial.Valiance, CapeSpecial.Vainglory);
        break;
      case "Verus DoomKnight":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Anima, WeaponSpecial.Ravenous, CapeSpecial.Vainglory);
        break;
      case "Void Highlord":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Anima, WeaponSpecial.Valiance, CapeSpecial.Vainglory);
        break;
      case "Chaos Avenger":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Anima, WeaponSpecial.Valiance, CapeSpecial.Vainglory);
        break;
    }
  }
};
UltraEngineer.EngineerComp = EngineerComp;
UltraEngineer.prototype.EngineerComp = EngineerComp;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UltraEngineer();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
