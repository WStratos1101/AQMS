// Transpiled by AQMS Roslyn AST Transpiler from Story/DragonsOfYokai/00DoAll.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/DragonsOfYokai/CoreDOY.js");

var DragonsOfYokai = globalThis.DragonsOfYokai = class DragonsOfYokai {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get DOY() { return __singleton("CoreDOY"); }
  set DOY(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DOY.DoAll();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DragonsOfYokai();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
