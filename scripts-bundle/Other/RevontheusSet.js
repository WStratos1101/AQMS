// Transpiled by AQMS Roslyn AST Transpiler from Other/RevontheusSet.cs

var RevontheusSet = globalThis.RevontheusSet = class RevontheusSet {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "RevontheusSet";
    this.Options = [CoreBots.Instance.SkipOptions, ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetSet();
    Core.SetOptions(false);
  }
  GetSet() {
    let Set = ["Revontheus Visage", "Wings of Revontheus", "Revontheus"];
    if (Core.CheckInventory(Set)) {
      Core.Logger("You already have the set");
      return;
    }
    Core.AddDrop(Set);
    Core.EquipClass(ClassType.Solo);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(Set))) {
      Core.KillMonster("underworld", "r10", "Left", "Undead Legend", false);
    }
    if (Bot.Config.Get("Equip")) {
      Core.Equip(Set);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new RevontheusSet();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
