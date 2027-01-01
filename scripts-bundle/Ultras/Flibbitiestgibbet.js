// Transpiled by AQMS Roslyn AST Transpiler from Ultras/Flibbitiestgibbet.cs
if (typeof Include === "function") Include("Ultras/CoreEngine.js");
if (typeof Include === "function") Include("Ultras/CoreUltra.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");

var PlayerCount = globalThis.PlayerCount = { Four: 4, Five: 5, Six: 6, Seven: 7 };
var ItemToFarm = globalThis.ItemToFarm = { All: 0, Flibbitiestgibbets_Essence: 73861, Flibbitigiblets: 70054, Void_Essentia: 73355, Chest_Plate: 40066 };
var Flibbitiestgibbet = globalThis.Flibbitiestgibbet = class Flibbitiestgibbet {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "Flibbitiestgibbet";
    this.Options = [({}), ({}), ({}), ({}), CoreBots.Instance.SkipOptions];
    this.C = Core;
    this.Bot = Bot;
  }
  get Core() { return __singleton("CoreEnginev1"); }
  set Core(_v) {}
  get Ultra() { return __singleton("CoreUltrav1"); }
  set Ultra(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get quantityToFarm() { return Bot.Config.Get("Quantity"); }
  set quantityToFarm(_v) {}
  get selectedItem() { return __singleton("ItemToFarm"); }
  set selectedItem(_v) {}
  get Players() { return Bot.Config.Get("PlayerCount"); }
  set Players(_v) {}
  GetQuantity(item) {
    return ((item === ItemToFarm.Void_Essentia) ? 1 : this.quantityToFarm);
  }
  ScriptMain(bot) {
    if ((((Bot.Config != null) && (Bot.Config.Options || []).includes(this.C.SkipOptions)) && !Bot.Config.Get(this.C.SkipOptions))) {
      Bot.Config.Configure();
    }
    Core.Boot();
    this.Fight();
    Bot.StopSync();
  }
  Fight() {
    let map = "voidflibbi";
    let boss = "Flibbitiestgibbet";
    if (Bot.Config.Get("DoEnh")) {
      this.DoEnh();
    }
    this.Ultra.UseAlchemyPotions(this.Ultra.GetBestTonicPotion(), this.Ultra.GetBestElixirPotion());
    let syncPath = this.Ultra.ResolveSyncPath("UltraItemCheck.sync");
    this.Ultra.ClearSyncFile(syncPath);
    Bot.Sleep(2500);
    this.C.EnsureAcceptmultiple(8653, 9418, 7713);
    this.C.AddDrop("Flibbitiestgibbet\u0027s ??? Essence", "Insatiable Hunger", "Chest Plate", "Starlit Journal Page 3 Scraps");
    Core.Join(map);
    this.Ultra.WaitForArmy((this.Players - 1), "Flibbitiestgibbet.sync");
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
      if (this.Ultra.CheckArmyProgressBool((() => this.InventoryHasItems()), syncPath)) {
        this.C.Jump("Enter", "Spawn");
        this.C.Logger("All players finished farm.");
        this.C.EnsureComplete(8547);
        if (Bot.Config.Get("DoEnh")) {
          this.Adv.GearStore(true, true);
        }
        break;
      }
      if (!Bot.Player.HasTarget) {
        Bot.Combat.Attack(boss);
      }
      Bot.Sleep(500);
    }
  }
  InventoryHasItems() {
    if ((this.selectedItem === ItemToFarm.All)) {
      return ((Enum.GetValues() || []).filter((i => (i !== ItemToFarm.All))) || []).every((i => Bot.Inventory.Contains(i, this.GetQuantity(i))));
    } else {
      return Bot.Inventory.Contains(this.selectedItem, this.GetQuantity(this.selectedItem));
    }
  }
  DoEnh() {
    const __self = this;
    let className = ((Bot.Player.CurrentClass?.Name) ?? "");
    if ((!(className) || String(className).trim().length === 0)) {
      return;
    }
    (className = String(className || "").toLowerCase());
    function WeaponChoice(primary, secondary) {
      return (__self.Adv.uDauntless() ? primary : secondary);
    }
    switch (className) {
      case "ArchPaladin":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, WeaponSpecial.Valiance, CapeSpecial.Lament);
        break;
      case "great thief":
        this.Adv.EnhanceEquipped((this.Adv.uVim() ? HelmSpecial.Vim : HelmSpecial.Forge), EnhancementType.Lucky, WeaponSpecial.Ravenous, CapeSpecial.Lament);
        break;
      case "verus doomknight":
        this.Adv.EnhanceEquipped(HelmSpecial.Anima, EnhancementType.Lucky, WeaponSpecial.Ravenous, CapeSpecial.Vainglory);
        break;
      case "legendary hero":
        this.Adv.EnhanceEquipped(HelmSpecial.Anima, EnhancementType.Lucky, WeaponSpecial.Valiance, CapeSpecial.Lament);
        break;
      case "legion revenant":
        this.Adv.EnhanceEquipped(HelmSpecial.Pneuma, EnhancementType.Wizard, WeaponSpecial.Ravenous, CapeSpecial.Vainglory);
        break;
      case "archfiend":
        this.Adv.EnhanceEquipped(HelmSpecial.Forge, EnhancementType.Lucky, WeaponSpecial.Ravenous, CapeSpecial.Lament);
        break;
      case "lord of order":
        this.Adv.EnhanceEquipped(HelmSpecial.Examen, EnhancementType.Lucky, WeaponSpecial.Elysium, CapeSpecial.Absolution);
        break;
      case "arcana invoker":
        this.Adv.EnhanceEquipped(HelmSpecial.Examen, EnhancementType.Lucky, WeaponSpecial.Elysium, CapeSpecial.Absolution);
        break;
      case "stonecrusher":
        this.Adv.EnhanceEquipped(HelmSpecial.Anima, EnhancementType.Fighter, WeaponSpecial.Valiance, CapeSpecial.Absolution);
        break;
      case "chrono shadowslayer":
      case "chrono shadowhunter":
        this.Adv.EnhanceEquipped(HelmSpecial.Vim, EnhancementType.Lucky, WeaponSpecial.Valiance, CapeSpecial.Vainglory);
        break;
      case "light caster":
        this.Adv.EnhanceEquipped(HelmSpecial.Pneuma, EnhancementType.Lucky, WeaponChoice(WeaponSpecial.Ravenous, WeaponSpecial.Praxis), CapeSpecial.Vainglory);
        break;
      case "king\u0027s echo":
        this.Adv.EnhanceEquipped(HelmSpecial.Examen, EnhancementType.Lucky, WeaponSpecial.Ravenous, CapeSpecial.Vainglory);
        break;
      case "shaman":
        this.Adv.EnhanceEquipped(HelmSpecial.Examen, EnhancementType.Lucky, WeaponSpecial.Ravenous, CapeSpecial.Lament);
        break;
      case "dragon of time":
        this.Adv.EnhanceEquipped(HelmSpecial.Pneuma, EnhancementType.Wizard, WeaponSpecial.Elysium, CapeSpecial.Vainglory);
        break;
      case "sentinel":
        this.Adv.EnhanceEquipped(HelmSpecial.Anima, EnhancementType.Lucky, WeaponSpecial.Ravenous, CapeSpecial.Vainglory);
        break;
      case "master ranger":
        this.Adv.EnhanceEquipped(HelmSpecial.Anima, EnhancementType.Lucky, WeaponChoice(WeaponSpecial.Arcanas_Concerto, WeaponSpecial.Praxis), CapeSpecial.Vainglory);
        break;
    }
  }
};
Flibbitiestgibbet.PlayerCount = PlayerCount;
Flibbitiestgibbet.prototype.PlayerCount = PlayerCount;
Flibbitiestgibbet.ItemToFarm = ItemToFarm;
Flibbitiestgibbet.prototype.ItemToFarm = ItemToFarm;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Flibbitiestgibbet();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
