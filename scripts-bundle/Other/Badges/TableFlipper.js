// Transpiled by AQMS Roslyn AST Transpiler from Other/Badges/TableFlipper.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Borgars.js");

var TableFlipper = globalThis.TableFlipper = class TableFlipper {
  constructor() {
    this.badge = "Table Flipper";
    this.Bot = Bot;
    this.Core = Core;
  }
  get Borgars() { return __singleton("Borgars"); }
  set Borgars(_v) {}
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
    Core.Logger(`Doing Borgars story for ${this.badge} badge`);
    this.Borgars.StoryLine();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TableFlipper();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
