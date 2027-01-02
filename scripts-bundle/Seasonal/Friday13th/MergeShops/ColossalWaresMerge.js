// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Friday13th/MergeShops/ColossalWaresMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/Doomwood/CoreDoomwood.js");
if (typeof Include === "function") Include("Evil/SDKA/CoreSDKA.js");
if (typeof Include === "function") Include("Evil/VordredsArmor.js");
if (typeof Include === "function") Include("Prototypes/MoreSkullsBoss.js");

var ColossalWaresMerge = globalThis.ColossalWaresMerge = class ColossalWaresMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get VA() { return __singleton("VordredArmor"); }
  set VA(_v) {}
  get MSWB() { return __singleton("MoreSkullsWorldBoss"); }
  set MSWB(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Pristine Skull", "Vordred\u0027s Armor", "Vordred\u0027s Helm", "Vordred\u0027s Chestpiece", "Vordred\u0027s Cape", "Grimskull\u0027s Favor", "Noxus\u0027 Favor"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    if (!Core.isSeasonalMapActive("moreskulls")) {
      Core.Logger("The seasonal map \u0027moreskulls\u0027 is not active.");
      return;
    }
    this.Adv.StartBuyAllMerge("moreskulls", 2591, findIngredients, buyOnlyThis, buyMode);
    function findIngredients() {
      let req = __self.Adv.externalItem;
      let quant = __self.Adv.externalQuant;
      let currentQuant = (req.Temp ? Bot.TempInv.GetQuantity(req.Name) : Bot.Inventory.GetQuantity(req.Name));
      if ((req == null)) {
        Core.Logger("req is NULL");
        return;
      }
      switch (req.Name) {
        default:
          let shouldStop = (!__self.Adv.matsOnly || !__self.dontStopMissingIng);
          Core.Logger((`The bot hasn't been taught how to get ${req.Name}.` + ((shouldStop ? " Please report the issue." : " Skipping"))), shouldStop, shouldStop);
          break;
        case "Pristine Skull":
          __self.MSWB.Setup(quant);
          break;
        case "Vordred\u0027s Armor":
        case "Vordred\u0027s Helm":
        case "Vordred\u0027s Chestpiece":
        case "Vordred\u0027s Cape":
          __self.VA.GetVordredsArmor(true);
          __self.Adv.BuyItem("stonewood", 2063, req.Name);
          break;
        case "Grimskull\u0027s Favor":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger("Grimskull\u0027s Favor requires membership to farm, skipping.");
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          Core.RegisterQuests(10282, 10283);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.HuntMonster("lichwar", "Noxus Warrior", false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Noxus\u0027 Favor":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger("Noxus\u0027 Favor requires membership to farm, skipping.");
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          Core.RegisterQuests(10278, 10279);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.HuntMonster("lichwar", "Grim Soldier", false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ColossalWaresMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
