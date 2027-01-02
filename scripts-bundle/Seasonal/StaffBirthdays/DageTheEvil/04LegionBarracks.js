// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/StaffBirthdays/DageTheEvil/04LegionBarracks.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/StaffBirthdays/DageTheEvil/CoreDageBirthday.js");

var LegionBarracks = globalThis.LegionBarracks = class LegionBarracks {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Dage() { return __singleton("CoreDageBirthday"); }
  set Dage(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Dage.LegionBarracks();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LegionBarracks();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
