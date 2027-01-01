// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/ThePoisonousDeal.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Nation/Various/TaintedClaymore.js");

var ThePoisonousDeal = globalThis.ThePoisonousDeal = class ThePoisonousDeal {
  constructor() {
    this.OptionsStorage = "PoisonousDeal";
    this.DontPreconfigure = true;
    this.Options = [CoreBots.Instance.SkipOptions, ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get TC() { return __singleton("TaintedClaymore"); }
  set TC(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(this.Nation.bagDrops || [])));
    Core.SetOptions();
    this.Deal(Bot.Config.Get("TaintedQuantity"), Bot.Config.Get("ShardQuantity"));
    Core.SetOptions(false);
  }
  Deal(TaintedQuant, ShardQuant) {
    if (!Core.CheckInventory(this.Nation.CragName)) {
      Core.Logger(`${this.Nation.CragName} missing. stopping`);
      return;
    }
    this.Nation.DragonSlayerReward();
    this.TC.DoAll();
    Core.AddDrop("Tainted Gem", "Dark Crystal Shard");
    Core.FarmingLogger("Tainted Gem", TaintedQuant);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Tainted Gem", TaintedQuant))) {
      Core.EnsureAccept(4776);
      this.Nation.Supplies("Unidentified 3");
      this.Nation.FarmBloodGem(2);
      this.Nation.FarmUni10(30);
      Core.EnsureComplete(4776, 4769);
      Bot.Wait.ForPickup("Tainted Gem");
    }
    Core.FarmingLogger("Dark Crystal Shard", ShardQuant);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Dark Crystal Shard", ShardQuant))) {
      Core.EnsureAccept(4776);
      this.Nation.Supplies("Unidentified 3");
      this.Nation.FarmBloodGem(2);
      this.Nation.FarmUni10(30);
      Core.EnsureComplete(4776, 4770);
      Bot.Wait.ForPickup("Dark Crystal Shard");
    }
    if (Bot.Config.Get("BankItems")) {
      Core.ToBank(this.Nation.bagDrops);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ThePoisonousDeal();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
