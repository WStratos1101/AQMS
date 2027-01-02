// Transpiled by AQMS Roslyn AST Transpiler from Story/Legion/DageTheEvilIsland/00DoAllDageTheEvilIsland.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Legion/DageTheEvilIsland/CoreDageTheEvilIsland.js");

var DoAllDageTheEvillMapStory = globalThis.DoAllDageTheEvillMapStory = class DoAllDageTheEvillMapStory {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get CoreDageTheEvilIsland() { return __singleton("CoreDageTheEvilIsland"); }
  set CoreDageTheEvilIsland(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.CoreDageTheEvilIsland.CompleteDageTheEvilIslandStory();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DoAllDageTheEvillMapStory();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
