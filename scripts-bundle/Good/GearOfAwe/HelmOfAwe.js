// Transpiled by AQMS Roslyn AST Transpiler from Good/GearOfAwe/HelmOfAwe.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Good/GearOfAwe/CoreAwe.js");
if (typeof Include === "function") Include("CoreDailies.js");

var HelmOfAwe = globalThis.HelmOfAwe = class HelmOfAwe {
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
  get Awe() { return __singleton("CoreAwe"); }
  set Awe(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetHoA();
    Core.SetOptions(false);
  }
  GetHoA() {
    if (Core.CheckInventory("Helm of Awe")) {
      return;
    }
    Core.EquipClass(ClassType.Solo);
    this.Awe.GetAweRelic("Helm", 4175, 10, 5, "doomvaultb", "Undead Raxgore");
    Core.BuyItem("museum", 1129, "Helm of Awe");
    Core.ToBank("Legendary Awe Pass", "Guardian Awe Pass", "Armor of Awe Pass");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new HelmOfAwe();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
