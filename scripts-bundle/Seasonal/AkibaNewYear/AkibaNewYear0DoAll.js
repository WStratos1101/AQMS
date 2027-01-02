// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/AkibaNewYear/AkibaNewYear0DoAll.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/AkibaNewYear/Bingwen.js");
if (typeof Include === "function") Include("Seasonal/AkibaNewYear/LadyLua.js");
if (typeof Include === "function") Include("Seasonal/AkibaNewYear/Zhu.js");
if (typeof Include === "function") Include("Seasonal/AkibaNewYear/YokaiHunt.js");
if (typeof Include === "function") Include("Seasonal/AkibaNewYear/SenlinMas.js");
if (typeof Include === "function") Include("Seasonal/AkibaNewYear/Parades.js");

var AkibaNewYear0DoAll = globalThis.AkibaNewYear0DoAll = class AkibaNewYear0DoAll {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Bingwen() { return __singleton("Bingwen"); }
  set Bingwen(_v) {}
  get LadyLua() { return __singleton("LadyLua"); }
  set LadyLua(_v) {}
  get Parades() { return __singleton("Parades"); }
  set Parades(_v) {}
  get YokaiHunt() { return __singleton("YokaiHunt"); }
  set YokaiHunt(_v) {}
  get Zhu() { return __singleton("Zhu"); }
  set Zhu(_v) {}
  get SenlinMas() { return __singleton("SenlinMas"); }
  set SenlinMas(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.DoAll();
    Core.SetOptions(false);
  }
  DoAll() {
    this.Bingwen.Storyline();
    this.LadyLua.Storyline();
    this.Parades.Storyline();
    this.YokaiHunt.DoAll();
    this.Zhu.Storyline();
    this.SenlinMas.Storyline();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AkibaNewYear0DoAll();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
