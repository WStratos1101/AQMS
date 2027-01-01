// Transpiled by AQMS Roslyn AST Transpiler from Ultras/Xyfrag.cs
if (typeof Include === "function") Include("Ultras/CoreEngine.js");
if (typeof Include === "function") Include("Ultras/CoreUltra.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");

var Xyfrag = globalThis.Xyfrag = class Xyfrag {
  constructor() {
    this.taunter = "";
    this.DontPreconfigure = true;
    this.OptionsStorage = "Xyfrag";
    this.Options = [({}), CoreBots.Instance.SkipOptions];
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
    (Bot.Options.InfiniteRange = true);
    (this.taunter = String(((Bot.Config.Get("taunter") ?? "")) || "").trim());
    if ((!(this.taunter) || String(this.taunter).trim().length === 0)) {
      Core.Log("Setup", "Fill the taunter class in Script Options.");
      Bot.StopSync();
      return;
    }
    Core.Boot();
    this.Prep();
    this.Fight();
    (Bot.Events.ExtensionPacketReceived -= this.Ultra.GenericChargeListener);
    Bot.StopSync();
  }
  IsTaunter() {
    return Core.HasClassEquipped(this.taunter);
  }
  Prep() {
    this.Ultra.UseAlchemyPotions(this.Ultra.GetBestTonicPotion(), this.Ultra.GetBestElixirPotion());
    if (this.IsTaunter()) {
      (Bot.Events.ExtensionPacketReceived += this.Ultra.GenericChargeListener);
      this.Ultra.GetScrollOfEnrage();
    }
  }
  Fight() {
    let map = "voidxyfrag";
    let boss = "Xyfrag";
    let syncPath = this.Ultra.ResolveSyncPath("UltraItemCheck.sync");
    this.Ultra.ClearSyncFile(syncPath);
    Bot.Sleep(2500);
    this.C.EnsureAcceptmultiple(9091, 9418);
    this.C.AddDrop("Xyfrag\u0027s ??? Essence", "Xyfrag\u0027s Slimy Tooth", "Void Energy");
    Core.Join(map);
    this.Ultra.WaitForArmy(6, "xyfrag.sync");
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
      if (this.Ultra.CheckArmyProgressBool((() => Bot.TempInv.Contains("Xyfrag\u0027s Slimy Tooth", 5)), syncPath)) {
        this.C.Jump("Enter", "Spawn");
        this.C.Logger("All players finished farm.");
        this.C.EnsureComplete(8547);
        if (Bot.Config.Get("DoEnh")) {
          this.Adv.GearStore(true, true);
        }
        break;
      }
      if (Core.HasClassEquipped(this.taunter)) {
        Core.DisableSkills();
        if ((Bot.Player.HasTarget && Bot.Skills.CanUseSkill(5))) {
          while (!Bot.ShouldStop()) {
            if (Bot.Skills.CanUseSkill(5)) {
              Bot.Skills.UseSkill(5);
            }
            Bot.Sleep(500);
            if ((Bot.Player.HasTarget && (Bot.Target.Auras || []).some((x => ((x != null) && (x.Name === "Focus")))))) {
              Core.EnableSkills();
              break;
            }
          }
          Bot.Sleep(300);
        }
      }
      Bot.Combat.Attack(boss);
      Bot.Sleep(500);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Xyfrag();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
