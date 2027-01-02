// Transpiled by AQMS Roslyn AST Transpiler from Other/Various/KillYoshinoBoss.cs
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreFarms.js");

var KillYoshinoBoss = globalThis.KillYoshinoBoss = class KillYoshinoBoss {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Yoshino();
    Core.SetOptions(false);
  }
  Yoshino() {
    if (!Bot.Quests.IsAvailable(5720)) {
      return;
    }
    Core.EquipClass(ClassType.Solo);
    Core.AddDrop("Limited Event Coin");
    Core.EnsureAccept(5720);
    Core.KillMonster("yoshino", "r2", "Right", "*", "Limited Event Monster Proof");
    Core.JumpWait();
    this.Farm.ToggleBoost(BoostType.Gold);
    Core.Sleep();
    Core.EnsureComplete(5720);
    Bot.Wait.ForPickup("Limited Event Coin");
    this.Farm.ToggleBoost(BoostType.Gold, false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new KillYoshinoBoss();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
