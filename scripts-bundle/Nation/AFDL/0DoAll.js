// Transpiled by AQMS Roslyn AST Transpiler from Nation/AFDL/0DoAll.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Nation/AFDL/WillpowerExtraction.js");
if (typeof Include === "function") Include("Nation/AFDL/NulgathDemandsWork.js");
if (typeof Include === "function") Include("Nation/AFDL/EnoughDOOMforanArchfiend.js");
if (typeof Include === "function") Include("Nation/Various/GoldenHanzoVoid.js");

var ADFL = globalThis.ADFL = class ADFL {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get WillpowerExtraction() { return __singleton("WillpowerExtraction"); }
  set WillpowerExtraction(_v) {}
  get NulgathDemandsWork() { return __singleton("NulgathDemandsWork"); }
  set NulgathDemandsWork(_v) {}
  get DOOM() { return __singleton("EnoughDOOMforanArchfiend"); }
  set DOOM(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(this.Nation.bagDrops || [])));
    (Core.BankingBlackList.push(...(["ArchFiend DoomLord", "Undead Essence", "Chaorruption Essence", "Essence Potion", "Essence of Klunk", "Living Star Essence", "Bone Dust", "Undead Energy"] || [])));
    Core.SetOptions();
    this.DOOM.AFDL();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ADFL();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
