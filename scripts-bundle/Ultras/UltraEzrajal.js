// Transpiled by AQMS Roslyn AST Transpiler from Ultras/UltraEzrajal.cs
if (typeof Include === "function") Include("Ultras/CoreEngine.js");
if (typeof Include === "function") Include("Ultras/CoreUltra.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");

var EzrajalComp = globalThis.EzrajalComp = { Unselected: 0, Fast: 1, Safe: 2, F2PFastest: 3 };
var UltraEzrajal = globalThis.UltraEzrajal = class UltraEzrajal {
  constructor() {
    this.OptionsStorage = "UltraEzrajal2";
    this.DontPreconfigure = true;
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
    Bot.UltraBossHelper.EnableCounterAttack();
    this.C.AddDrop("Ezrajal Insignia");
    this.Prep();
    this.Fight();
    if (Bot.Config.Get("DoEnh")) {
      this.Adv.GearStore(true, true);
    }
    Bot.StopSync();
  }
  Prep() {
    let comp = Bot.Config.Get("DoEquipClasses");
    if ((comp !== EzrajalComp.Unselected)) {
      let classes = ((comp === EzrajalComp.Fast) ? [(this.C.CheckInventory("Chrono ShadowSlayer") ? "Chrono ShadowSlayer" : "Chrono ShadowHunter"), "Verus DoomKnight", "Legion Revenant", "Lord of Order"] : ((comp === EzrajalComp.Safe) ? ["Arcana Invoker", "Legion Revenant", "ArchPaladin", "Lord of Order"] : ((comp === EzrajalComp.F2PFastest) ? ["Arcana Invoker", "Verus DoomKnight", "Legion Revenant", "Lord of Order"] : (() => { throw __singleton("InvalidOperationException"); })())));
      this.Ultra.EquipClassSync(classes, 4, "ezrajal_class.sync");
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
    let map = "ultraezrajal";
    let boss = "Ultra Ezrajal";
    let syncPath = this.Ultra.ResolveSyncPath("UltraItemCheck.sync");
    this.Ultra.ClearSyncFile(syncPath);
    Bot.Sleep(2500);
    Core.Join(map);
    this.Ultra.WaitForArmy(3, "ultra_ezrajal.sync");
    void (Core.ChooseBestCell(boss));
    Bot.Player.SetSpawnPoint();
    Core.EnableSkills();
    this.C.EnsureAccept(8152);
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
      if (this.Ultra.CheckArmyProgressBool((() => Bot.TempInv.Contains("Ultra Ezrajal Defeated", 1)), syncPath)) {
        this.C.Logger("All players finished farm.");
        this.C.EnsureComplete(8152);
        Bot.UltraBossHelper.DisableCounterAttack();
        break;
      }
      if ((Bot.Player.HasTarget && (((__c => __c == null ? null : ((__c => __c == null ? null : (__c || []).some((a => ((a != null) && ((a?.Name) === "Counter Attack")))))(__c.Auras)))(Bot.Target)) === true))) {
        Bot.Combat.CancelAutoAttack();
        Bot.Sleep(6300);
      } else {
        Bot.Combat.Attack(boss);
      }
      Bot.Sleep(500);
    }
  }
  DoEnhs() {
    let className = ((Bot.Player.CurrentClass?.Name) ?? "");
    if ((!(className) || String(className).trim().length === 0)) {
      return;
    }
    switch (className) {
      case "Chrono ShadowSlayer":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.None, WeaponSpecial.Valiance, CapeSpecial.Vainglory);
        break;
      case "Verus DoomKnight":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Anima, WeaponSpecial.Ravenous, CapeSpecial.Vainglory);
        break;
      case "Legion Revenant":
        this.Adv.EnhanceEquipped(EnhancementType.Wizard, HelmSpecial.None, WeaponSpecial.Ravenous, CapeSpecial.Vainglory);
        break;
      case "Lord of Order":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, WeaponSpecial.Valiance, CapeSpecial.Absolution);
        break;
      case "Arcana Invoker":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.None, WeaponSpecial.Elysium, CapeSpecial.Absolution);
        break;
      case "ArchPaladin":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, WeaponSpecial.Valiance, CapeSpecial.Lament);
        break;
      case "Dragon of Time":
        this.Adv.EnhanceEquipped(EnhancementType.Healer, HelmSpecial.None, WeaponSpecial.Elysium, CapeSpecial.Absolution);
        break;
      case "Void Highlord":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, WeaponSpecial.Valiance, CapeSpecial.Vainglory);
        break;
      case "Chaos Avenger":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Anima, WeaponSpecial.Valiance, CapeSpecial.Vainglory);
        break;
    }
  }
};
UltraEzrajal.EzrajalComp = EzrajalComp;
UltraEzrajal.prototype.EzrajalComp = EzrajalComp;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UltraEzrajal();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
