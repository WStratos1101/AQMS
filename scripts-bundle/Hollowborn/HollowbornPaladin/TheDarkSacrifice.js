// Transpiled by AQMS Roslyn AST Transpiler from Hollowborn/HollowbornPaladin/TheDarkSacrifice.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Hollowborn/CoreHollowborn.js");
if (typeof Include === "function") Include("Hollowborn/HollowbornPaladin/CoreHollowbornPaladin.js");
if (typeof Include === "function") Include("Good/BLoD/CoreBLOD.js");
if (typeof Include === "function") Include("Chaos/DrakathsArmor.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Chaos/AscendedDrakathGear.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Story/TowerOfDoom.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Story/Artixpointe.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");

var TheDarkSacrifice = globalThis.TheDarkSacrifice = class TheDarkSacrifice {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get HB() { return __singleton("CoreHollowborn"); }
  set HB(_v) {}
  get HBPal() { return __singleton("CoreHollowbornPaladin"); }
  set HBPal(_v) {}
  get ADG() { return __singleton("AscendedDrakathGear"); }
  set ADG(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get APointe() { return __singleton("Artixpointe"); }
  set APointe(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.HBPal.HBShadowOfFate();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TheDarkSacrifice();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
