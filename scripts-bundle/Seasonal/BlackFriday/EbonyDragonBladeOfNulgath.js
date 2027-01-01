// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/BlackFriday/EbonyDragonBladeOfNulgath.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Nation/Various/DragonBlade[mem].js");
if (typeof Include === "function") Include("Nation/Materials/DiamondofNulgath.js");

var EbonyDragonBladeofNulgath = globalThis.EbonyDragonBladeofNulgath = class EbonyDragonBladeofNulgath {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get DBoN() { return __singleton("DragonBladeofNulgath"); }
  set DBoN(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.EbonyDbon();
    Core.SetOptions(false);
  }
  EbonyDbon() {
    if (Core.CheckInventory("Ebony DragonBlade of Nulgath")) {
      return;
    }
    if ((!Core.IsMember && !Core.CheckInventory("DragonBlade of Nulgath"))) {
      Core.Logger("You must be a member to farm DragonBlade of Nulgath! (Required to merge Ebony DBoN)");
      return;
    }
    (Core.BankingBlackList.push(...(["DragonBlade of Nulgath", "Diamond of Nulgath", "Ebony DragonBlade of Nulgath"] || [])));
    if (!Core.CheckInventory("Diamond of Nulgath", 100)) {
      this.Nation.FarmDiamondofNulgath(100);
    }
    if (!Core.CheckInventory("DragonBlade of Nulgath")) {
      this.DBoN.GetDragonBlade(true);
    }
    Core.BuyItem("evilwarnul", 456, "Ebony DragonBlade of Nulgath");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EbonyDragonBladeofNulgath();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
