// Transpiled by AQMS Roslyn AST Transpiler from Farm/SevenCirclesWarXP+Gold.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Legion/SevenCircles(War).js");

var SevenCirclesWarXP = globalThis.SevenCirclesWarXP = class SevenCirclesWarXP {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get SC() { return __singleton("SevenCircles"); }
  set SC(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DoSevenCirclesWarXP();
    Core.SetOptions(false);
  }
  DoSevenCirclesWarXP() {
    this.SC.CirclesWar(true, true);
    this.Farm.SevenCirclesWar(((Bot.Player.Level() === 100) ? 101 : 100), 100000000);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SevenCirclesWarXP();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
