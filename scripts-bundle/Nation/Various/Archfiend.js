// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/Archfiend.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Good/BLOD/CoreBLOD.js");
if (typeof Include === "function") Include("Evil/SDKA/CoreSDKA.js");
if (typeof Include === "function") Include("Other/Classes/Necromancer.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Evil/NSoD/CoreNSOD.js");

var ArchFiend = globalThis.ArchFiend = class ArchFiend {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get NSoD() { return __singleton("CoreNSOD"); }
  set NSoD(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(this.Nation.bagDrops || [])));
    Core.SetOptions();
    this.GetArchfiend();
    Core.SetOptions(false);
  }
  GetArchfiend(rankUp = true) {
    if (Core.CheckInventory("ArchFiend")) {
      if (rankUp) {
        this.Adv.RankUpClass("ArchFiend");
      }
      return;
    }
    this.AbyssalContract();
    Core.BuyItem("tercessuinotlim", 695, 18894, 1925);
    if (rankUp) {
      this.Adv.RankUpClass("ArchFiend");
    }
  }
  AbyssalContract() {
    if (Core.CheckInventory("Abyssal Contract")) {
      return;
    }
    Core.AddDrop(this.Nation.bagDrops);
    Core.AddDrop("Abyssal Contract");
    this.Farm.Experience(50);
    Core.EnsureAccept(8476);
    this.Nation.FarmUni13(3);
    this.Adv.BuyItem("tercessuinotlim", 1951, "Pink Star Diamond of Nulgath");
    Core.HuntMonster("mercutio", "Mercutio", "Immortal Joe\u0027s Black Star", 1, false);
    if (!Core.CheckInventory("Abyssal Star")) {
      this.Nation.FarmDarkCrystalShard(200);
      this.Nation.FarmTaintedGem(300);
      this.Nation.FarmGemofNulgath(200);
      Core.BuyItem("evilwarnul", 456, "Abyssal Star");
    }
    this.Adv.BuyItem("tercessuinotlim", 1951, "Gold Star of Avarice");
    if (!Core.CheckInventory("Blood Star of the Archfiend")) {
      this.Nation.FarmBloodGem(20);
      this.Nation.FarmTotemofNulgath(8);
      if (!Core.CheckInventory("Sepulchure\u0027s DoomKnight Armor")) {
        this.NSoD.RetrieveVoidAuras(2);
      } else {
        this.NSoD.VoidAuras(2);
      }
      this.Nation.ApprovalAndFavor(0, 999);
      Core.BuyItem("shadowblast", 1206, "Blood Star of the Archfiend");
    }
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("fiendshard", "Dirtlicker", "Dirtlicker Demoted", 1, false);
    Core.EnsureComplete(8476);
    Bot.Wait.ForPickup("Abyssal Contract");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ArchFiend();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
