// Transpiled by AQMS Roslyn AST Transpiler from Story/Legion/DageTheEvilIsland/04EnvyMap.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Legion/DageTheEvilIsland/CoreDageTheEvilIsland.js");

var EnvyMap = globalThis.EnvyMap = class EnvyMap {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get CoreDageTheEvilIsland() { return __singleton("CoreDageTheEvilIsland"); }
  set CoreDageTheEvilIsland(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.CoreDageTheEvilIsland.EnvyMap();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EnvyMap();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
