// Transpiled by AQMS Roslyn AST Transpiler from Other/Badges/CelestialChampion.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/Extra/CelestialArena.js");

var CelestialArenaChampion = globalThis.CelestialArenaChampion = class CelestialArenaChampion {
  constructor() {
    this.badge = "Celestial Champion";
    this.Bot = Bot;
    this.Core = Core;
  }
  get CA() { return __singleton("CelestialArenaQuests"); }
  set CA(_v) {}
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
    Core.Logger(`Doing Celestial Arena Challenge for ${this.badge} badge`);
    this.CA.Arena1to10();
    this.CA.Arena11to20();
    this.CA.Arena21to29();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CelestialArenaChampion();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
