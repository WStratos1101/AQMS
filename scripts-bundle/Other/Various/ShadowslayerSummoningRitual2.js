// Transpiled by AQMS Roslyn AST Transpiler from Other/Various/ShadowslayerSummoningRitual2.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/7DeadlyDragons/Core7DD.js");
if (typeof Include === "function") Include("Story/GiantTaleStory.js");
if (typeof Include === "function") Include("Farm/BuyScrolls.js");
if (typeof Include === "function") Include("Story/ShadowSlayerK.js");
if (typeof Include === "function") Include("Other/Various/ShadowslayerSummoningRitual.js");

var ShadowslayerSummoningRitual2 = globalThis.ShadowslayerSummoningRitual2 = class ShadowslayerSummoningRitual2 {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get ShadowStory() { return __singleton("ShadowSlayerK"); }
  set ShadowStory(_v) {}
  get DD() { return __singleton("Core7DD"); }
  set DD(_v) {}
  get Scroll() { return __singleton("BuyScrolls"); }
  set Scroll(_v) {}
  get SSR() { return __singleton("ShadowslayerSummoningRitual"); }
  set SSR(_v) {}
  get SSK() { return __singleton("ShadowSlayerK"); }
  set SSK(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.LunateSigil();
    Core.SetOptions(false);
  }
  LunateSigil(quant = 30) {
    if (Core.CheckInventory("Lunate Sigil", quant)) {
      return;
    }
    if (!Core.isCompletedBefore(9845)) {
      this.SSK.DoAll();
    }
    this.SSR.GetAll(true);
    Core.AddDrop("Lunate Sigil");
    Core.FarmingLogger("Lunate Sigil", quant);
    while (!Core.CheckInventory("Lunate Sigil", quant)) {
      Core.Unbank(2918, 4789, 7963, 43641, 54759, 54796, 72147);
      Core.EnsureAccept(9846);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("chaoscave", "DracoWerePyre", "Chaotic Dragon Blade", 1, false);
      Core.HuntMonster("darkoviaforest", "Lich of the Stone", "Lich Crown", 1, false);
      Core.HuntMonster("borgars", "Burglinster", "Deep Fried Mecha Mace", 1, false);
      Core.HuntMonster("firewar", "Uriax", "Uriax\u0027s Tail", 1, false);
      Core.HuntMonster("maul", "Creature Creation", "Axe of Creation", 1, false);
      Core.HuntMonster("techdungeon", "Kalron the Cryptborg", "Zealous Cherubs", 1, false);
      Core.EnsureComplete(9846);
      Bot.Wait.ForPickup("Lunate Sigil");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ShadowslayerSummoningRitual2();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
