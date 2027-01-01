// Transpiled by AQMS Roslyn AST Transpiler from Farm/DarkWarLegionGold.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");
if (typeof Include === "function") Include("Story/Legion/DarkWarLegionandNation.js");

var DarkWarLegionGold = globalThis.DarkWarLegionGold = class DarkWarLegionGold {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get DWLaN() { return __singleton("DarkWarLegionandNation"); }
  set DWLaN(_v) {}
  ScriptMain(bot) {
    Core.SetOptions(true);
    this.DoDarkWarLegionGold();
    Core.SetOptions(false);
  }
  DoDarkWarLegionGold() {
    Core.EquipClass(ClassType.Farm);
    Core.Logger("Doing quest requirements.");
    this.DWLaN.DarkWarLegion();
    this.Farm.DarkWarLegion();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DarkWarLegionGold();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
