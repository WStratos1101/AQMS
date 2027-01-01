// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/LightCaster.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Other/Classes/LightMage.js");
if (typeof Include === "function") Include("Other/Weapons/AvatarOfDeathsScythe.js");
if (typeof Include === "function") Include("Other/Weapons/GuardianOfSpiritsBlade.js");
if (typeof Include === "function") Include("Other/Weapons/LanceOfTime.js");
if (typeof Include === "function") Include("Other/Weapons/BurningBlade.js");
if (typeof Include === "function") Include("Other/Weapons/BurningBladeOfAbezeth.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/Extra/CelestialArena.js");
if (typeof Include === "function") Include("Other/MergeShops/CelestialChampMerge.js");

var LightCaster = globalThis.LightCaster = class LightCaster {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get LM() { return __singleton("LightMage"); }
  set LM(_v) {}
  get AODS() { return __singleton("AvatarOfDeathsScythe"); }
  set AODS(_v) {}
  get GOSB() { return __singleton("GuardianOfSpiritsBlade"); }
  set GOSB(_v) {}
  get LOT() { return __singleton("LanceOfTime"); }
  set LOT(_v) {}
  get BB() { return __singleton("BurningBlade"); }
  set BB(_v) {}
  get BBOA() { return __singleton("BurningBladeOfAbezeth"); }
  set BBOA(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetLC();
    Core.SetOptions(false);
  }
  GetLC(rankUpClass = true) {
    if (Core.CheckInventory("LightCaster")) {
      if (rankUpClass) {
        this.Adv.RankUpClass("LightCaster");
      }
      return;
    }
    Core.AddDrop("LightCaster", "Aranx\u0027s Pure Light");
    this.Farm.Experience(80);
    this.GOSB.GetGoSB();
    this.AODS.GetAoDS();
    this.LOT.GetLoT();
    this.BB.GetBurningBlade();
    this.LM.GetLM(false);
    this.BBOA.GetBBoA();
    Core.EquipClass(ClassType.Solo);
    Core.EnsureAccept(6495);
    Core.HuntMonster("celestialarenad", "Aranx", "Aranx\u0027s Pure Light", false);
    Core.EnsureComplete(6495);
    Bot.Wait.ForPickup("LightCaster");
    if (rankUpClass) {
      this.Adv.RankUpClass("LightCaster");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LightCaster();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
