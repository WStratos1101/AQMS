// Transpiled by AQMS Roslyn AST Transpiler from Hollowborn/HollowbornDoomKnight/ADarkKnightReturns.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Hollowborn/CoreHollowborn.js");
if (typeof Include === "function") Include("Hollowborn/HollowbornPaladin/CoreHollowbornPaladin.js");
if (typeof Include === "function") Include("Hollowborn/HollowbornDoomKnight/CoreHollowbornDoomKnight.js");
if (typeof Include === "function") Include("Good/BLoD/CoreBLOD.js");
if (typeof Include === "function") Include("Evil/SDKA/CoreSDKA.js");
if (typeof Include === "function") Include("Evil/NSoD/CoreNSOD.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Chaos/DrakathsArmor.js");
if (typeof Include === "function") Include("Chaos/AscendedDrakathGear.js");
if (typeof Include === "function") Include("Story/TowerOfDoom.js");
if (typeof Include === "function") Include("Story/Artixpointe.js");
if (typeof Include === "function") Include("Other/Classes/Necromancer.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Evil/SepulchuresOriginalHelm.js");
if (typeof Include === "function") Include("Story/Doomwood/CoreDoomwood.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");
if (typeof Include === "function") Include("Story/ThroneofDarkness/CoreToD.js");

var ADKReturns = globalThis.ADKReturns = class ADKReturns {
  constructor() {
    this.OptionsStorage = this.sHDK.OptionsStorage;
    this.DontPreconfigure = true;
    this.Options = this.sHDK.Options;
    this.Bot = Bot;
    this.Core = Core;
  }
  get HDK() { return __singleton("CoreHollowbornDoomKnight"); }
  set HDK(_v) {}
  get sHDK() { return __singleton("CoreHollowbornDoomKnight"); }
  set sHDK(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.HDK.GetAll();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ADKReturns();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
