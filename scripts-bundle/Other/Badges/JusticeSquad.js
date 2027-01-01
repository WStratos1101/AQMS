// Transpiled by AQMS Roslyn AST Transpiler from Other/Badges/JusticeSquad.cs

var JusticeSquadBadge = globalThis.JusticeSquadBadge = class JusticeSquadBadge {
  constructor() {
    this.badge = "Justice Squad";
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Badge();
    Core.SetOptions(false);
  }
  Badge() {
    if (Core.HasWebBadge(this.badge)) {
      Core.Logger(`Already have the ${this.badge} badge`);
      return;
    }
    Core.Logger(`Doing a quest for the ${this.badge}`);
    Core.AddDrop("Enchanted Justice Blade");
    Core.EnsureAccept(5722);
    Core.HuntMonster("battleontown", "Frogzard", "Quill Pen", false);
    Core.EnsureComplete(5722);
    Core.TrashCan("Enchanted Justice Blade");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new JusticeSquadBadge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
