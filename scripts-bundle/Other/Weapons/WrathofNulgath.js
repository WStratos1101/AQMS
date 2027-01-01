// Transpiled by AQMS Roslyn AST Transpiler from Other/Weapons/WrathofNulgath.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Nation/Various/JuggernautItems.js");
if (typeof Include === "function") Include("Story/Legion/DarkWarLegionandNation.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");

var WrathofNulgath = globalThis.WrathofNulgath = class WrathofNulgath {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get juggernaut() { return __singleton("JuggernautItemsofNulgath"); }
  set juggernaut(_v) {}
  get DWLN() { return __singleton("DarkWarLegionandNation"); }
  set DWLN(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetSword();
    Core.SetOptions(false);
  }
  GetSword() {
    if (Core.CheckInventory("Wrath of Nulgath")) {
      return;
    }
    this.DWLN.DoBoth();
    Core.Logger("Farming Wrath of Nulgath.");
    this.juggernaut.JuggItems(JuggernautItemsofNulgath.RewardsSelection.Overfiend_Blade_of_Nulgath);
    this.Nation.FarmVoucher(false, true);
    this.Nation.FarmVoucher(true, true);
    this.Nation.FarmUni13(1);
    this.Nation.FarmTaintedGem(80);
    this.Nation.FarmDarkCrystalShard(60);
    this.Nation.FarmDiamondofNulgath(100);
    this.Adv.BuyItem("darkwarnation", 2123, "Wrath of Nulgath");
    Bot.Wait.ForPickup("Wrath of Nulgath");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new WrathofNulgath();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
