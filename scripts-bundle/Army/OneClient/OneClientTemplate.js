// Transpiled by AQMS Roslyn AST Transpiler from Army/OneClient/OneClientTemplate.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Army/CoreArmyLite.js");

var OneClientTemplate = globalThis.OneClientTemplate = class OneClientTemplate {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Army() { return __singleton("CoreArmyLite"); }
  set Army(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Template();
    Core.SetOptions(false);
  }
  Template() {
    while ((!Bot.ShouldStop() && this.Army.doForAll())) {
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new OneClientTemplate();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
