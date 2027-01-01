// Transpiled by AQMS Roslyn AST Transpiler from Other/Badges/YokaiAscension.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/DragonsOfYokai/CoreDOY.js");

var YokaiAscension = globalThis.YokaiAscension = class YokaiAscension {
  constructor() {
    this.badge = "Yokai Ascension";
    this.Bot = Bot;
    this.Core = Core;
  }
  get DOY() { return __singleton("CoreDOY"); }
  set DOY(_v) {}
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
    Core.Logger(`Doing Yokai Realm story for ${this.badge} badge`);
    this.DOY.YokaiRealm();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new YokaiAscension();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
