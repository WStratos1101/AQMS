// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/FishingGearMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var FishingGearMerge = globalThis.FishingGearMerge = class FishingGearMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.waitTimer = 3500;
    this.startingRep = this.Farm.FactionRep("Fishing");
    this.currentRep = this.Farm.FactionRep("Fishing");
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Fishin\u0027 Chips"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Farm.FishingREP(2);
    this.Adv.StartBuyAllMerge("greenguardwest", 363, findIngredients, buyOnlyThis, buyMode);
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
        case "Fishin\u0027 Chips":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          let legendDailyDone = (!Core.IsMember || Bot.Quests.IsDailyComplete(1684));
          let nonLegendDailyDone = Bot.Quests.IsDailyComplete(1683);
          if (!legendDailyDone) {
            Core.EnsureAccept(1684);
          }
          if (!nonLegendDailyDone) {
            Core.EnsureAccept(1683);
          }
          (Bot.Events.ExtensionPacketReceived += FishingWaiter);
          Core.RegisterQuests(1682, 1614, 1615);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            __self.Farm.GetBaitandDynamite(0, 20);
            Core.Join("fishing");
            while ((!Bot.ShouldStop() && !Bot.Player.IsLoggedIn())) {
              let i = 0;
              Core.Logger(`Waiting for play to load ${i++}`);
              Core.Sleep();
            }
            while (((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant)) && Core.CheckInventory("Fishing Dynamite"))) {
              Core.Sleep();
              Bot.Send.Packet("%xt%zm%FishCast%1%Dynamite%30%");
              Core.Logger(`CatchTimer™ Delay: ${__self.waitTimer}ms`);
              Core.Sleep(__self.waitTimer);
              Bot.Send.Packet("%xt%zm%getFish%1%false%");
            }
            (Bot.Events.ExtensionPacketReceived -= FishingWaiter);
            (__self.waitTimer = 0);
            while ((!Bot.ShouldStop() && Bot.TempInv.Contains("Fish Caught", 30))) {
              Core.HuntMonster("greenguardwest", "Slime", false);
            }
            while ((!Bot.ShouldStop() && Bot.TempInv.Contains("Endangered Fish", 5))) {
              Core.HuntMonster("greenguardwest", "Frogzard", false);
            }
            if ((!legendDailyDone && Bot.Quests.CanCompleteFullCheck(1684))) {
              Core.EnsureComplete(1684);
              (legendDailyDone = true);
            }
            if ((!nonLegendDailyDone && Bot.Quests.CanCompleteFullCheck(1683))) {
              Core.EnsureComplete(1683);
              (nonLegendDailyDone = true);
            }
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
      }
    }
    function FishingWaiter(packet) {
      let type = packet["params"].type;
      let data = packet["params"].dataObj;
      if (((!(type == null)) && (type === "json"))) {
        let cmd = String(data.cmd);
        switch (cmd) {
          case "castWait":
            if ((!(data.wait == null))) {
              (__self.waitTimer = data.wait);
              Core.Logger(`Derp Moosefish: ${data.derp}, Set CatchTimer™: ${__self.waitTimer}ms`);
            }
            break;
          case "CatchResult":
            for (const c of __iter(data.catchResult)) {
              if ((((c == null) || (c["act"] == null)) || (c["myRep"] === 0))) {
                continue;
              }
              switch (c["act"]) {
                case "Miss":
                case "CatchPole":
                  Core.Logger(`${c["act"]}`);
                  break;
              }
              if ((c["myRep"] !== 0)) {
                Core.Logger(`${c["myRep"]}`);
              }
            }
            break;
        }
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FishingGearMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
