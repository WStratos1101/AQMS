// Transpiled by AQMS Roslyn AST Transpiler from Story/Summer2015AdventureMap/4Collector.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/Summer2015AdventureMap/CoreSummer.js");

var Collector = globalThis.Collector = class Collector {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Summer() { return __singleton("CoreSummer"); }
  set Summer(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Summer.Collector();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Collector();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
