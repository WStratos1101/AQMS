// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/LuckyDay/LuckyDayShamrockFairMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");

var LuckyDayShamrockFairMerge = globalThis.LuckyDayShamrockFairMerge = class LuckyDayShamrockFairMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Golden Ticket", "Lucky Clover", "Rainbow Shard"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null, ShopItemID = []) {
    const __self = this;
    if ((!Core.isSeasonalMapActive("rainbow") || !Core.isSeasonalMapActive("luck"))) {
      return;
    }
    this.Adv.StartBuyAllMerge("rainbow", 256, findIngredients, buyOnlyThis, buyMode, ShopItemID);
    function findIngredients() {
      let req = __self.Adv.externalItem;
      let quant = __self.Adv.externalQuant;
      let currentQuant = (req.Temp ? Bot.TempInv.GetQuantity(req.Name) : Bot.Inventory.GetQuantity(req.Name));
      if ((req == null)) {
        Core.Logger("req is NULL");
        return;
      }
      if ((req.Name === "Luck Clover")) {
        if (!__self.Daily.CheckDailyv2((Core.CheckInventory(971) ? 1761 : 1759))) {
          Core.Logger(`Luck Clover Daily unavailable ${((((Bot.Inventory.Items.Concat(Bot.Bank.Items) || []).find((x => ((x?.ID) === 971))) ?? null)?.Quantity) ?? 0)}/${quant}`);
          return;
        }
      }
      switch (req.Name) {
        default:
          let shouldStop = (!__self.Adv.matsOnly || !__self.dontStopMissingIng);
          Core.Logger((`The bot hasn't been taught how to get ${req.Name}.` + ((shouldStop ? " Please report the issue." : " Skipping"))), shouldStop, shouldStop);
          break;
        case "Golden Ticket":
          Core.FarmingLogger(req.Name, quant);
          Core.Join("luck");
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            if ((Bot.Map.Name() !== "luck")) {
              Core.Join("luck");
            }
            Core.SendPackets("%xt%zm%getMapItem%10173%101%");
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Lucky Clover":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          while (((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant)) && __self.Daily.CheckDailyv2((Core.CheckInventory(971) ? 1761 : 1759)))) {
            Core.EnsureAccept((Core.CheckInventory(971) ? 1761 : 1759));
            Core.HuntMonster("rainbow", "Lucky Harms", "Clover Leaves");
            Core.EnsureComplete((Core.CheckInventory(971) ? 1761 : 1759));
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          if (!Core.CheckInventory(req.Name, quant)) {
            Core.Logger(`not enough ${req.Name}. Run this again tomarrow!`);
            break;
          }
          break;
        case "Rainbow Shard":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(1758);
          Core.KillMonster("rainbow", "Well", "Left", "Rainbow Rat", req.Name, quant, false, false);
          Bot.Wait.ForPickup(req.Name);
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LuckyDayShamrockFairMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
