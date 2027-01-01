// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/BlackFriday/EbilMegaMallMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/BlackFriday/EbilMegaMallStory.js");

var EbilMegaMallMerge = globalThis.EbilMegaMallMerge = class EbilMegaMallMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get EbilMegaMall() { return __singleton("EbilMegaMall"); }
  set EbilMegaMall(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["EbilCorp Scalper", "Pockeymog Card Pack", "EbilCorp Scalper Morph", "EbilCorp Scalper Locks", "EbilCorp Scalper Hair", "EbilCorp Scalper Visage", "Mogugu Display Case", "Red Mogugu Box", "Yellow Mogugu Box", "Blue Mogugu Box", "Blue Mogugu Critter", "Yellow Mogugu Critter", "Red Mogugu Critter", "Black Mogugu Critter", "Black Mogugu Box"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.EbilMegaMall.StoryLine();
    (this.Adv.MergeItemisinShopExceptions = ["Common Mogugu", "Super Rare Mogugu", "Super Super Rare Mogugu", "Super Super Super Rare Mogugu"]);
    Core.AddDrop(Array.from(this.Adv.MergeItemisinShopExceptions || []));
    this.Adv.StartBuyAllMerge("ebilmegamall", 2641, findIngredients, buyOnlyThis, buyMode);
    function findIngredients() {
      let req = __self.Adv.externalItem;
      let quant = __self.Adv.externalQuant;
      let currentQuant = (req.Temp ? Bot.TempInv.GetQuantity(req.Name) : Bot.Inventory.GetQuantity(req.Name));
      if ((req == null)) {
        Core.DebugLogger(__self, "req is NULL");
        return;
      }
      switch (req.Name) {
        default:
          let shouldStop = (!__self.Adv.matsOnly || !__self.dontStopMissingIng);
          Core.Logger((`The bot hasn't been taught how to get ${req.Name}.` + ((shouldStop ? " Please report the issue." : " Skipping"))), shouldStop, shouldStop);
          break;
        case "Common Mogugu":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.RegisterQuests(10509);
          Core.KillMonster("ebilmegamall", "r8", "Left", "*", req.Name, quant, req.Temp);
          Bot.Wait.ForPickup(req.Name);
          Core.CancelRegisteredQuests();
          break;
        case "Super Rare Mogugu":
          __self.HandleMogugu(req.Name, quant, ["Common Mogugu", "Super Rare Mogugu"], [10]);
          break;
        case "Super Super Rare Mogugu":
          __self.HandleMogugu(req.Name, quant, ["Common Mogugu", "Super Rare Mogugu", "Super Super Rare Mogugu"], [100, 10]);
          break;
        case "Super Super Super Rare Mogugu":
          __self.HandleMogugu(req.Name, quant, ["Common Mogugu", "Super Rare Mogugu", "Super Super Rare Mogugu", "Super Super Super Rare Mogugu"], [1000, 100, 10]);
          break;
        case "EbilCorp Scalper":
        case "Pockeymog Card Pack":
        case "EbilCorp Scalper Morph":
        case "EbilCorp Scalper Locks":
        case "EbilCorp Scalper Hair":
        case "EbilCorp Scalper Visage":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.DebugLogger(__self, `${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          Core.HuntMonster("ebilmegamall", "Scalper", req.Name, quant, req.Temp, false);
          break;
        case "Mogugu Display Case":
        case "Red Mogugu Box":
        case "Yellow Mogugu Box":
        case "Blue Mogugu Box":
        case "Blue Mogugu Critter":
        case "Yellow Mogugu Critter":
        case "Red Mogugu Critter":
        case "Black Mogugu Critter":
        case "Black Mogugu Box":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.DebugLogger(__self, `${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.AddDrop("Mogugu Display Case", "Red Mogugu Box", "Yellow Mogugu Box", "Blue Mogugu Box", "Blue Mogugu Critter", "Yellow Mogugu Critter", "Red Mogugu Critter", "Black Mogugu Critter", "Black Mogugu Box");
          Core.RegisterQuests(10509);
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("ebilmegamall", "Black BOGOdrone Prime", req.Name, quant, req.Temp, false);
          break;
      }
    }
  }
  HandleMogugu(finalName, quant, tiers, multipliers) {
    Core.FarmingLogger(finalName, quant);
    Core.EquipClass(ClassType.Solo);
    Core.RegisterQuests(10509);
    Core.Unbank(tiers);
    let needed = quant;
    let MAX_STACK = 1000;
    while ((!Bot.ShouldStop() && (needed > 0))) {
      if (Core.CheckInventory(finalName, needed)) {
        (needed = 0);
        continue;
      }
      let maxMult = multipliers[0];
      let batchSize = Math.Min(needed, (MAX_STACK / maxMult));
      if ((batchSize === 0)) {
        (batchSize = 1);
      }
      for (let t = 0; (t < (tiers.length - 1)); t++) {
        let tierName = tiers[t];
        let tierNeeded = (batchSize * multipliers[t]);
        let current = Bot.Inventory.GetQuantity(tierName);
        let missing = (tierNeeded - current);
        if ((missing <= 0)) {
          continue;
        }
        if ((t === 0)) {
          let goal = (current + missing);
          Core.FarmingLogger("Common Mogugu", goal);
          while ((!Bot.ShouldStop() && (Bot.Inventory.GetQuantity("Common Mogugu") < goal))) {
            Core.KillMonster("ebilmegamall", "r8", "Left", "*", false);
            Bot.Wait.ForPickup("Common Mogugu");
          }
        } else {
          Core.BuyItem("ebilmegamall", 2641, tierName, missing);
          Bot.Wait.ForPickup(tierName);
        }
      }
      let canBuyFinal = true;
      for (let i = 0; (i < multipliers.length); i++) {
        if (!Core.CheckInventory(tiers[i], (batchSize * multipliers[i]))) {
          (canBuyFinal = false);
          break;
        }
      }
      if (canBuyFinal) {
        Core.BuyItem("ebilmegamall", 2641, finalName, batchSize);
        Bot.Wait.ForPickup(finalName);
        (needed -= batchSize);
      }
    }
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EbilMegaMallMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
