// Transpiled by AQMS Roslyn AST Transpiler from Story/DragonsOfYokai/01YokaiPirate.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/DragonsOfYokai/CoreDOY.js");

var YokaiPirate = globalThis.YokaiPirate = class YokaiPirate {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get DOY() { return __singleton("CoreDOY"); }
  set DOY(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DOY.YokaiPirate();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new YokaiPirate();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
