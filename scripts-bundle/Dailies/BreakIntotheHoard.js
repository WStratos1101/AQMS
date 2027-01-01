// Transpiled by AQMS Roslyn AST Transpiler from Dailies/BreakIntotheHoard.cs
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/BoneBreak.js");

var BreakIntotheHoard = globalThis.BreakIntotheHoard = class BreakIntotheHoard {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  get BoneBreak() { return __singleton("BoneBreak"); }
  set BoneBreak(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.BoneBreak.StoryLine();
    this.Daily.BreakIntotheHoard(false, true);
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BreakIntotheHoard();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
