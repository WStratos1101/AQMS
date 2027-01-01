// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv3/DoAllUltrasStorys.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/ExaltiaTower.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Story/IsleOfFotia/CoreIsleOfFotia.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");
if (typeof Include === "function") Include("Story/ElegyofMadness(Darkon)/CoreAstravia.js");
if (typeof Include === "function") Include("Story/Hollowborn/CoreHollowbornStory.js");
if (typeof Include === "function") Include("Story/Legion/DageChallengeStory.js");

var DoAllUltrasStory = globalThis.DoAllUltrasStory = class DoAllUltrasStory {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Exaltia() { return __singleton("ExaltiaTower"); }
  set Exaltia(_v) {}
  get SoW() { return __singleton("CoreSoW"); }
  set SoW(_v) {}
  get Fotia() { return __singleton("CoreIsleOfFotia"); }
  set Fotia(_v) {}
  get LoC() { return __singleton("Core13LoC"); }
  set LoC(_v) {}
  get Astravia() { return __singleton("CoreAstravia"); }
  set Astravia(_v) {}
  get Hollowborn() { return __singleton("CoreHollowbornStory"); }
  set Hollowborn(_v) {}
  get DageChallenge() { return __singleton("DageChallengeStory"); }
  set DageChallenge(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    Core.EquipClass(ClassType.Solo);
    this.DoAllUltrasPrereqs();
    Core.SetOptions(false);
  }
  DoAllUltrasPrereqs() {
    Core.Logger("Leveling to 80 for Ultra Nulgath");
    this.Farm.Experience(80);
    Core.Logger("Exaltia Tower story \u2192 Ultra Ezrajal / Warden / Engineer");
    this.Exaltia.StoryLine();
    Core.Logger("Shadows of War story \u2192 Ultra Avatar Tyndarius");
    this.SoW.Tyndarius();
    Core.Logger("13 Lords of Chaos story \u2192 Champion Drakath");
    this.LoC.Complete13LOC(true);
    Core.Logger("Dage Challenge story \u2192 Ultra Dage");
    this.DageChallenge.DageChallengeQuests();
    Core.Logger("Elegy of Madness / Astravia story \u2192 Ultra Drago \u002B Ultra Darkon");
    this.Astravia.CompleteCoreAstravia();
    Core.Logger("Hollowborn story \u2192 Ultra Gramiel");
    this.Hollowborn.DoAll();
    Core.Logger("Shadows of War story \u2192 Ultra Avatar Tyndarius \u002B Ultra Speaker");
    this.SoW.CompleteCoreSoW();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DoAllUltrasStory();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
