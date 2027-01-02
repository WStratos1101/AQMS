// Transpiled by AQMS Roslyn AST Transpiler from Story/ElegyofMadness(Darkon)/8GenesisGarden.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/ElegyofMadness(Darkon)/CoreAstravia.js");

var CompleteGenesisGarden = globalThis.CompleteGenesisGarden = class CompleteGenesisGarden {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Astravia() { return __singleton("CoreAstravia"); }
  set Astravia(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Astravia.GenesisGarden();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CompleteGenesisGarden();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
