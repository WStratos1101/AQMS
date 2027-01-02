// Transpiled by AQMS Roslyn AST Transpiler from Hollowborn/HollowbornChaosEnvoy/5ShadowOfDisdain.cs
if (typeof Include === "function") Include("Chaos/ChaosAvengerPreReqs.js");
if (typeof Include === "function") Include("Chaos/DrakathsArmor.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Good/BLoD/CoreBLOD.js");
if (typeof Include === "function") Include("Hollowborn/CoreHollowborn.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Chaos/AscendedDrakathGear.js");
if (typeof Include === "function") Include("Chaos/EternalDrakathSet.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/CoreQOM.js");
if (typeof Include === "function") Include("Story/StarSinc.js");
if (typeof Include === "function") Include("Story/TitanAttack.js");
if (typeof Include === "function") Include("Story/TowerOfDoom.js");
if (typeof Include === "function") Include("Other/MergeShops/TitanStrikeGearMerge.js");
if (typeof Include === "function") Include("Hollowborn/HollowbornChaosEnvoy/CoreHollowbornChaosEnvoy.js");
if (typeof Include === "function") Include("Other/Badges/ChaosPuppetMaster.js");

var HBCE5 = globalThis.HBCE5 = class HBCE5 {
  constructor() {
    this.OptionsStorage = this.sHBCE.OptionsStorage;
    this.DontPreconfigure = true;
    this.Options = this.sHBCE.Options;
    this.Bot = Bot;
    this.Core = Core;
  }
  get HBCE() { return __singleton("CoreHollowbornChaosEnvoy"); }
  set HBCE(_v) {}
  get sHBCE() { return __singleton("CoreHollowbornChaosEnvoy"); }
  set sHBCE(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.HBCE.ShadowsOfDisdain(Bot.Config.Get("Shadows Of Disdain"));
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new HBCE5();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
