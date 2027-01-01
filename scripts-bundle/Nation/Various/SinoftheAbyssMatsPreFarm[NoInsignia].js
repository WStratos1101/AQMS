// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/SinoftheAbyssMatsPreFarm[NoInsignia].cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var SofAPreFarm = globalThis.SofAPreFarm = class SofAPreFarm {
  constructor() {
    this.OptionsStorage = "SinoftheAbyss";
    this.DontPreconfigure = true;
    this.Options = [({}), CoreBots.Instance.SkipOptions];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(this.Nation.bagDrops || [])));
    Core.SetOptions();
    this.SofAMats();
    Core.SetOptions(false);
  }
  SofAMats() {
    if (Core.CheckInventory("Sin of the Abyss")) {
      return;
    }
    Core.Logger(`MergeSword config: ${Bot.Config.Get("MergeSword")}`);
    this.Nation.FarmTaintedGem(300);
    this.Nation.FarmDarkCrystalShard(200);
    this.Nation.FarmDiamondofNulgath(500);
    this.Nation.FarmTotemofNulgath(50);
    this.Nation.FarmGemofNulgath(150);
    this.Nation.FarmBloodGem(50);
    Core.Logger("Materials Farm finished. Get the Insignias yourself if you own them, and if the option is enabled it\u0027ll buy them.");
    let mergeSwordEnabled = Bot.Config.Get("MergeSword");
    if (mergeSwordEnabled) {
      let insigniasRequired = 25;
      let insigniasOwned = Bot.Inventory.GetQuantity("Nulgath Insignia");
      if (Core.CheckInventory("Nulgath Insignia", insigniasRequired)) {
        this.Adv.BuyItem("ultranulgath", 2137, "Sin of the Abyss");
        Core.Logger("Merging Sin of the Abyss...");
      } else {
        let missingInsignias = (insigniasRequired - insigniasOwned);
        Core.Logger(`Missing ${missingInsignias}/25 Nulgath Insignias. Get off your lazy ass and farm more!`);
      }
    } else {
      Core.Logger("MergeSword option is disabled. Fucking farm those Insignias yourself!");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SofAPreFarm();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
