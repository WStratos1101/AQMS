// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/DeepTrobbleMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Darkon/CoreDarkon.js");
if (typeof Include === "function") Include("Story/ElegyofMadness(Darkon)/CoreAstravia.js");

var DeepTrobbleMerge = globalThis.DeepTrobbleMerge = class DeepTrobbleMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Astravia() { return __singleton("CoreAstravia"); }
  set Astravia(_v) {}
  get CDarkon() { return __singleton("CoreDarkon"); }
  set CDarkon(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Bounty Hunter Dubloon", "Deep Trobble Plunger", "Darkon\u0027s Receipt", "La\u0027s Gratitude", "Astravian Medal", "A Melody", "Suki\u0027s Prestige", "Ancient Remnant", "Mourning Flower", "Unfinished Musical Score"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("pirates", 2338, findIngredients, buyOnlyThis, buyMode);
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
        case "Bounty Hunter Dubloon":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.RegisterQuests(9394);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.HuntMonsterMapID("dreadspace", 48, "Trobble Captured");
          }
          Bot.Wait.ForPickup(req.Name);
          Core.CancelRegisteredQuests();
          break;
        case "Deep Trobble Plunger":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID))) {
            Core.EnsureAccept(9157);
            Core.HuntMonster("brightoak", "Bright Treeant", "Chunk of Rubber", 10);
            Core.HuntMonster("marsh", "Marsh Tree", "Broken Sticks", 8);
            __self.Adv.BuyItem("yulgar", 16, 16946, 10477);
            Core.EnsureComplete(9157);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Darkon\u0027s Receipt":
          __self.CDarkon.FarmReceipt(quant);
          break;
        case "La\u0027s Gratitude":
          __self.CDarkon.LasGratitude(quant);
          break;
        case "Astravian Medal":
          __self.CDarkon.AstravianMedal(quant);
          break;
        case "A Melody":
          __self.CDarkon.AMelody(quant);
          break;
        case "Suki\u0027s Prestige":
          __self.CDarkon.SukisPrestiege(quant);
          break;
        case "Ancient Remnant":
          __self.CDarkon.AncientRemnant(quant);
          break;
        case "Mourning Flower":
          __self.CDarkon.WheelofFortune(quant, 0);
          break;
        case "Unfinished Musical Score":
          __self.CDarkon.UnfinishedMusicalScore(quant);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DeepTrobbleMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
