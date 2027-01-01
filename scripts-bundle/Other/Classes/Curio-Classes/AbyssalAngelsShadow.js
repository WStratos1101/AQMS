// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/Curio-Classes/AbyssalAngelsShadow.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var AbyssalAngelsShadow = globalThis.AbyssalAngelsShadow = class AbyssalAngelsShadow {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetAbyssal();
    Core.SetOptions(false);
  }
  GetAbyssal(rankUpClass = true) {
    if (Core.CheckInventory("Abyssal Angel Shadow")) {
      return;
    }
    if (!Core.CheckInventory(34584)) {
      Core.Logger(`This bot requires "Abyssal Angel [34584]", stopping the bot`);
      return;
    }
    this.Adv.RankUpClass("Abyssal Angel");
    Core.BuyItem("curio", 1657, "Abyssal Angel Shadow");
    if (rankUpClass) {
      this.Adv.RankUpClass("Abyssal Angel Shadow");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AbyssalAngelsShadow();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
