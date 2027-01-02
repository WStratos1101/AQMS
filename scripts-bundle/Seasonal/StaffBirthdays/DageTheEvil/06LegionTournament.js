// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/StaffBirthdays/DageTheEvil/06LegionTournament.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/StaffBirthdays/DageTheEvil/CoreDageBirthday.js");

var LegionTournament = globalThis.LegionTournament = class LegionTournament {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Dage() { return __singleton("CoreDageBirthday"); }
  set Dage(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Dage.LegionTournament();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LegionTournament();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
