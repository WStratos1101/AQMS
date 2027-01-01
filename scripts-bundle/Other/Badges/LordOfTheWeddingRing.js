// Transpiled by AQMS Roslyn AST Transpiler from Other/Badges/LordOfTheWeddingRing.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/ArtixWedding.js");

var LordOfTheWeddingRing = globalThis.LordOfTheWeddingRing = class LordOfTheWeddingRing {
  constructor() {
    this.badge = "Lord of the Wedding Ring";
    this.Bot = Bot;
    this.Core = Core;
  }
  get AW() { return __singleton("ArtixWedding"); }
  set AW(_v) {}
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
    Core.Logger(`Doing Artix Wedding story for ${this.badge} badge`);
    this.AW.ArtixWeddingComplete();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LordOfTheWeddingRing();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
