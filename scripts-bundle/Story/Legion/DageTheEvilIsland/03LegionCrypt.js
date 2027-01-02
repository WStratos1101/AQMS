// Transpiled by AQMS Roslyn AST Transpiler from Story/Legion/DageTheEvilIsland/03LegionCrypt.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Legion/DageTheEvilIsland/CoreDageTheEvilIsland.js");

var LegionCrypt = globalThis.LegionCrypt = class LegionCrypt {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get CoreDageTheEvilIsland() { return __singleton("CoreDageTheEvilIsland"); }
  set CoreDageTheEvilIsland(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.CoreDageTheEvilIsland.LegionCrypt();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LegionCrypt();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
