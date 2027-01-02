// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/NecroticSwordoftheAbyss.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Good/BLOD/CoreBLOD.js");
if (typeof Include === "function") Include("Evil/SDKA/CoreSDKA.js");
if (typeof Include === "function") Include("Other/Classes/Necromancer.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Nation/AssistingCragAndBamboozle[Mem].js");
if (typeof Include === "function") Include("Nation/VHL/CoreVHL.js");
if (typeof Include === "function") Include("Evil/NSoD/CoreNSOD.js");

var NSoA = globalThis.NSoA = class NSoA {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get VHL() { return __singleton("CoreVHL"); }
  set VHL(_v) {}
  get NSOD() { return __singleton("CoreNSOD"); }
  set NSOD(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(this.Nation.bagDrops || [])));
    Core.SetOptions();
    this.GetNSoA();
    Core.SetOptions(false);
  }
  GetNSoA() {
    if (Core.CheckInventory("Necrotic Sword of the Abyss")) {
      return;
    }
    this.NSOD.GetNSOD();
    this.VHL.VHLChallenge(2);
    this.VHL.VHLCrystals();
    this.Adv.BuyItem("tercessuinotlim", 1355, "Necrotic Sword of the Abyss");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new NSoA();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
