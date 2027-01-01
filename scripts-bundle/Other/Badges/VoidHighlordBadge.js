// Transpiled by AQMS Roslyn AST Transpiler from Other/Badges/VoidHighlordBadge.cs
if (typeof Include === "function") Include("CoreStory.js");

var VoidHighlordBadge = globalThis.VoidHighlordBadge = class VoidHighlordBadge {
  constructor() {
    this.badge = "Void Highlord";
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.Badge();
    Core.SetOptions(false);
  }
  Badge() {
    if (Core.HasWebBadge(this.badge)) {
      Core.Logger(`Already have the ${this.badge} badge`);
      return;
    }
    if (!Core.CheckInventory("Void Highlord")) {
      return;
    }
    Core.Logger(`Doing the quest for ${this.badge} badge`);
    Core.EnsureAccept(7651);
    Core.HuntMonster("shadowblast", "Legion Fenrir", "Fiend Seal", 1, false);
    Core.EnsureComplete(7651);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new VoidHighlordBadge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
