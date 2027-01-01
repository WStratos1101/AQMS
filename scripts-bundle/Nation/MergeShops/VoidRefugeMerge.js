// Transpiled by AQMS Roslyn AST Transpiler from Nation/MergeShops/VoidRefugeMerge.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/Nation/VoidRefuge.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var VoidRefugeMerge = globalThis.VoidRefugeMerge = class VoidRefugeMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get VR() { return __singleton("VoidRefuge"); }
  set VR(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Venomous Fang Blade", "Unidentified 13", "Tainted Gem", "Dark Crystal Shard", "Diamond of Nulgath", "Unidentified 23", "Totem of Nulgath", "Blood Gem of the Archfiend", "Evolved Carnage of Nulgath", "Fiendish Remains", "Voucher of Nulgath (non-mem)", "Evolved Carnage Helm", "Evolved Carnage Crest", "Blood Void Spines", "Blood Void Spikes", "Gem of Nulgath", "Bloodletter Katana", "Bloodletter Katanas", "1st Betrayal Blade of Nulgath", "2nd Betrayal Blade of Nulgath", "3rd Betrayal Blade of Nulgath", "4th Betrayal Blade of Nulgath", "5th Betrayal Blade of Nulgath", "6th Betrayal Blade of Nulgath", "7th Betrayal Blade of Nulgath", "8th Betrayal Blade of Nulgath", "Unmoulded Fiend Essence", "Gold Voucher 25k"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.VR.Storyline();
    this.Adv.StartBuyAllMerge("voidrefuge", 2408, findIngredients, buyOnlyThis, buyMode);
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
        case "Venomous Fang Blade":
          Core.FarmingLogger(req.Name, quant);
          Core.HuntMonster("tercessuinotlim", "Ninja Spy", "Spy\u0027s Info", false, false);
          Core.HuntMonster("citadel", "Inquisitor Captain", "Captain\u0027s Info", false, false);
          Core.HuntMonster("lairattack", "Flame Dragon General", "Broken Fang Blade", false, false);
          Core.GetMapItem(12571, "museum");
          break;
        case "Unidentified 13":
          Core.FarmingLogger(req.Name, quant);
          __self.Nation.FarmUni13(quant);
          break;
        case "Tainted Gem":
          Core.FarmingLogger(req.Name, quant);
          __self.Nation.FarmTaintedGem(quant);
          break;
        case "Dark Crystal Shard":
          Core.FarmingLogger(req.Name, quant);
          __self.Nation.FarmDarkCrystalShard(quant);
          break;
        case "Diamond of Nulgath":
          Core.FarmingLogger(req.Name, quant);
          __self.Nation.FarmDiamondofNulgath(quant);
          break;
        case "Unidentified 23":
          Core.FarmingLogger(req.Name, quant);
          __self.Nation.TheAssistant("Unidentified 23", quant);
          break;
        case "Totem of Nulgath":
          Core.FarmingLogger(req.Name, quant);
          __self.Nation.FarmTotemofNulgath(quant);
          break;
        case "Blood Gem of the Archfiend":
          Core.FarmingLogger(req.Name, quant);
          __self.Nation.FarmBloodGem(quant);
          break;
        case "Evolved Carnage of Nulgath":
        case "Evolved Carnage Helm":
        case "Evolved Carnage Crest":
        case "Blood Void Spines":
        case "Blood Void Spikes":
        case "Bloodletter Katana":
        case "Bloodletter Katanas":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("voidrefuge", "Carnage", req.Name, quant, false, false);
          break;
        case "Fiendish Remains":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(9532);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("voidrefuge", "Paladin Ascendant", "Sussurating Helm", 3, false);
            Core.HuntMonster("voidrefuge", "Nation Outrider", "Scarred Coin", 8, false);
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("voidrefuge", "Carnage", "Carnage\u0027s Ichor", false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Voucher of Nulgath (non-mem)":
          Core.FarmingLogger(req.Name, quant);
          __self.Nation.FarmVoucher(false);
          break;
        case "Gem of Nulgath":
          Core.FarmingLogger(req.Name, quant);
          __self.Nation.FarmGemofNulgath(quant);
          break;
        case "1st Betrayal Blade of Nulgath":
        case "2nd Betrayal Blade of Nulgath":
        case "3rd Betrayal Blade of Nulgath":
        case "4th Betrayal Blade of Nulgath":
        case "5th Betrayal Blade of Nulgath":
        case "6th Betrayal Blade of Nulgath":
        case "7th Betrayal Blade of Nulgath":
        case "8th Betrayal Blade of Nulgath":
          Core.FarmingLogger(req.Name, quant);
          __self.Nation.KisstheVoid(0, req.Name);
          break;
        case "Unmoulded Fiend Essence":
          Core.FarmingLogger(req.Name, quant);
          __self.Adv.BuyItem("tercessuinotlim", 1951, "Unmoulded Fiend Essence");
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new VoidRefugeMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
