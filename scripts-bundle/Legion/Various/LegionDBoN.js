// Transpiled by AQMS Roslyn AST Transpiler from Legion/Various/LegionDBoN.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Nation/Various/DragonBlade[mem].js");

var LegionDBoN = globalThis.LegionDBoN = class LegionDBoN {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get DBoN() { return __singleton("DragonBladeofNulgath"); }
  set DBoN(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(this.Nation.bagDrops || [])));
    (Core.BankingBlackList.push(...(this.DBoN.TwistedItems || [])));
    (Core.BankingBlackList.push(...(["DragonBlade of Nulgath", "Combat Trophy", "Basic War Sword", "Behemoth Blade of Shadow", "Behemoth Blade of Light"] || [])));
    Core.SetOptions();
    this.GetLegionDBoN();
    Core.SetOptions(false);
  }
  GetLegionDBoN() {
    if (Core.CheckInventory("Legion DragonBlade of Nulgath")) {
      return;
    }
    this.Legion.FarmLegionToken(5000);
    this.DBoN.GetDragonBlade(true);
    Bot.Wait.ForPickup("Legion DragonBlade of Nulgath");
    Core.BuyItem("underworld", 238, "Legion DragonBlade of Nulgath");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LegionDBoN();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
