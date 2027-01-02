// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Mogloween/MergeShops/MogloweenSeasonalMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var MogloweenMergeMode = globalThis.MogloweenMergeMode = { all: 0, acOnly: 1, mergeMats: 2, select: 3 };
var MogloweenSeasonalMerge = globalThis.MogloweenSeasonalMerge = class MogloweenSeasonalMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = [CoreBots.Instance.SkipOptions, ({}), ({}), ({}), ({}), ({}), ({})];
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.LegionItems = ["Twisted Legion PumpkinLord Blade", "Creeper Legion Helm", "Creeper Flame Legion Helm", "Flaming Legion Helm", "Evil Legion Helm", "Barbed Legion PumpkinLord Shroud", "Battered Legion PumpkinLord Shroud", "Barbed Legion PumpkinLord Vines", "Barbed Legion PumpkinLord Cape", "Luminous Legion PumpkinLord Cape", "Legion PumpkinLord", "Legion Pumpking Overlord", "Legion Pumpking Morph", "Blade of the Pumpking Legion", "A Gourdly Legion Spirit", "Baby Dragon Dage"];
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Candy Corn", "Box-o-Chocolates", "Lol-E-Pop", "Ghostly Cape", "Cursed Bone Club", "Ivy Blade", "Blister\u0027s Chainsaw", "Medusa Curse", "Sinister Pumpkin Sickles", "Great Pumpkin King Sword", "Legion Token", "Diamond of Nulgath "] || [])));
    if (((Bot.Config != null) && !Bot.Config.Get(Core.SkipOptions))) {
      Bot.Config.Configure();
    }
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    if (!Core.isSeasonalMapActive("mogloween")) {
      return;
    }
    let selectedMode = (((__c => __c == null ? null : __c.Get("Generic", "mode"))(Bot.Config)) ?? MogloweenMergeMode.all);
    let shouldFarmLegionTokens = (((__c => __c == null ? null : __c.Get("Generic", "mogloweenBuyUndeadWarrior"))(Bot.Config)) ?? false);
    let resolvedMode = (buyMode ?? (((selectedMode === MogloweenMergeMode.acOnly) ? mergeOptionsEnum.acOnly : ((selectedMode === MogloweenMergeMode.mergeMats) ? mergeOptionsEnum.mergeMats : ((selectedMode === MogloweenMergeMode.select) ? mergeOptionsEnum.select : mergeOptionsEnum.all)))));
    this.Adv.StartBuyAllMerge("mogloween", 223, findIngredients, buyOnlyThis, (shouldFarmLegionTokens ? null : this.LegionItems), resolvedMode);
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
        case "Lol-E-Pop":
        case "Box-o-Chocolates":
        case "Candy Corn":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.KillMonster("candycorn", "r2", "Right", "*", req.Name, quant, false);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Ghostly Cape":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("mogloween", "Ghostly Sheet", req.Name, false);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Cursed Bone Club":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("candycorn", "Stalkwalker", req.Name, false);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Ivy Blade":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("mogloween", "Pumpkinhead Fred", req.Name, false);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Blister\u0027s Chainsaw":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("mogloween", "Blister", req.Name, false);
          Bot.Wait.ForPickup(req.Name);
          Core.CancelRegisteredQuests();
          break;
        case "Medusa Curse":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.BuyItem("mogloween", 30, req.Name);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Sinister Pumpkin Sickles":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("candycorn", "Field Guardian", req.Name, false);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Great Pumpkin King Sword":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("mogloween", "Great Pumpkin King", req.Name, false);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Legion Token":
          if (!shouldFarmLegionTokens) {
            Core.Logger("Skipping Legion Token requirement; Legion actions are disabled.");
            break;
          }
          __self.Legion.FarmLegionToken(quant);
          break;
        case "Diamond of Nulgath":
          __self.Nation.FarmDiamondofNulgath(quant);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MogloweenSeasonalMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
