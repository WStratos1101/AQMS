// Transpiled by AQMS Roslyn AST Transpiler from Ultras/UltraWarden.cs
if (typeof Include === "function") Include("Ultras/CoreEngine.js");
if (typeof Include === "function") Include("Ultras/CoreUltra.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");

var WardenComp = globalThis.WardenComp = { Unselected: 0, Recommended: 1 };
var UltraWarden = globalThis.UltraWarden = class UltraWarden {
  constructor() {
    this.a = "";
    this.b = "";
    this.DontPreconfigure = true;
    this.OptionsStorage = "UltraWarden";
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
  ScriptMain(bot) {
    if ((((Bot.Config != null) && (Bot.Config.Options || []).includes(this.C.SkipOptions)) && !Bot.Config.Get(this.C.SkipOptions))) {
      Bot.Config.Configure();
    }
    (this.a = String(((Bot.Config.Get("a") ?? "")) || "").trim());
    (this.b = String(((Bot.Config.Get("b") ?? "")) || "").trim());
    if (((!(this.a) || String(this.a).trim().length === 0) && (!(this.b) || String(this.b).trim().length === 0))) {
      Core.Log("Setup", "Fill at least one taunter class (Primary or Backup) in Script Options.");
      Bot.StopSync();
      return;
    }
    Core.Boot();
    this.Prep();
    this.Fight();
    Bot.StopSync();
  }
  IsTaunter() {
    return (Core.HasClassEquipped(this.a) || Core.HasClassEquipped(this.b));
  }
  Prep() {
    let comp = Bot.Config.Get("DoEquipClasses");
    if ((comp !== WardenComp.Unselected)) {
      let classes = ((comp === WardenComp.Recommended) ? ["Legion Revenant", "ArchPaladin", "Lord of Order", "Verus DoomKnight"] : (() => { throw __singleton("InvalidOperationException"); })());
      this.Ultra.EquipClassSync(classes, 4, "warden_class.sync");
    }
    this.Ultra.UseAlchemyPotions(this.Ultra.GetBestTonicPotion(), this.Ultra.GetBestElixirPotion());
    if (this.IsTaunter()) {
      this.Ultra.GetScrollOfEnrage();
    }
  }
  Fight() {
    let map = "ultrawarden";
    let boss = "Ultra Warden";
    let syncPath = this.Ultra.ResolveSyncPath("UltraItemCheck.sync");
    this.Ultra.ClearSyncFile(syncPath);
    Bot.Sleep(2500);
    this.C.EnsureAccept(8153);
    this.C.AddDrop("Warden Insignia");
    Core.Join(map);
    this.Ultra.WaitForArmy(3, "ultra_warden.sync");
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
      if (this.Ultra.CheckArmyProgressBool((() => Bot.TempInv.Contains("Ultra Warden Defeated", 1)), syncPath)) {
        this.C.Jump("Enter", "Spawn");
        this.C.Logger("All players finished farm.");
        this.C.EnsureComplete(8153);
        if (Bot.Config.Get("DoEnh")) {
          this.Adv.GearStore(true, true);
        }
        break;
      }
      if ((Core.HasClassEquipped(this.a) || Core.HasClassEquipped(this.b))) {
        this.Ultra.UltraWardenTaunter();
      }
      Bot.Combat.Attack("*");
      Bot.Sleep(250);
    }
  }
};
UltraWarden.WardenComp = WardenComp;
UltraWarden.prototype.WardenComp = WardenComp;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UltraWarden();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
