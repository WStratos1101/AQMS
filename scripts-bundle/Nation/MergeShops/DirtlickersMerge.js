// Transpiled by AQMS Roslyn AST Transpiler from Nation/MergeShops/DirtlickersMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Good/BLOD/CoreBLOD.js");
if (typeof Include === "function") Include("Nation/Various/TheLeeryContract[Member].js");
if (typeof Include === "function") Include("Nation/Various/JuggernautItems.js");

var DirtlickersMerge = globalThis.DirtlickersMerge = class DirtlickersMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get BLOD() { return __singleton("CoreBLOD"); }
  set BLOD(_v) {}
  get TLC() { return __singleton("TheLeeryContract"); }
  set TLC(_v) {}
  get Jugger() { return __singleton("JuggernautItemsofNulgath"); }
  set Jugger(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Nulgath Nation House", "Pink Star Diamond of Nulgath", "Musgravite of Nulgath", "Nulgath\u0027s Approval", "Totem of Nulgath", "Voucher of Nulgath (non-mem)", "Voucher of Nulgath", "Unidentified 13", "Dark Crystal Shard", "Tainted Gem", "Gem of Nulgath", "Corpse Maker of Nulgath", "Overfiend Blade of Nulgath", "Archfiend\u0027s Favor", "Hadean Onyx of Nulgath", "Essence of Nulgath", "Letter from Asuka and Tendou", "Chain of Nulgath", "Yulgath\u0027s Hut", "Unidentified 10"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("archportal", 1211, findIngredients, buyOnlyThis, buyMode);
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
        case "Nulgath Nation House":
          Core.FarmingLogger(req.Name, quant);
          Core.AddDrop(req.Name, "Cemaros\u0027 Amethyst", "Aluminium", "NUE Necronomicon");
          __self.Nation.FarmUni10(400);
          __self.Nation.FarmUni13(1);
          __self.Nation.FarmVoucher(false);
          __self.Nation.FarmDiamondofNulgath(300);
          __self.Nation.FarmDarkCrystalShard(250);
          __self.Nation.FarmTotemofNulgath(30);
          __self.Nation.FarmGemofNulgath(150);
          __self.Nation.FarmTaintedGem(200);
          __self.Nation.FarmBloodGem(100);
          __self.Nation.ApprovalAndFavor(1000, 0);
          __self.Farm.ChaosREP(2);
          Core.BuyItem("mountdoomskull", 776, "Cemaros\u0027 Amethyst");
          __self.BLOD.UnlockMineCrafting();
          __self.Daily.MineCrafting(["Aluminum"]);
          __self.Farm.DoomWoodREP();
          __self.Farm.Gold(999);
          Core.BuyItem("lightguard", 277, "NUE Necronomicon");
          Core.EnsureAccept(4779);
          if (!Core.EnsureComplete(4779)) {
            Core.Logger("Could not complete the quest, stopping bot", true);
            return;
          }
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Pink Star Diamond of Nulgath":
          __self.Adv.BuyItem("tercessuinotlim", 1951, "Pink Star Diamond of Nulgath");
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Musgravite of Nulgath":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("timelibrary", "Ancient Chest", req.Name, quant, false);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Nulgath\u0027s Approval":
          __self.Nation.ApprovalAndFavor(quant, 0);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Diamond of Nulgath":
          __self.Nation.FarmDiamondofNulgath(300);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Totem of Nulgath":
          __self.Nation.FarmTotemofNulgath(quant);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Voucher of Nulgath (non-mem)":
          __self.Nation.FarmVoucher(false, true);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Voucher of Nulgath":
          __self.Nation.FarmVoucher(true, true);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Unidentified 13":
          __self.Nation.FarmUni13(quant);
          Bot.Wait.ForPickup(req.Name);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Dark Crystal Shard":
          __self.Nation.FarmDarkCrystalShard(quant);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Tainted Gem":
          if ((Core.CheckInventory("Gemstone of Nulgath") && Core.IsMember)) {
            __self.Nation.ForgeTaintedGems(quant);
          } else {
            __self.Nation.FarmTaintedGem(quant);
          }
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Gem of Nulgath":
          __self.Nation.FarmGemofNulgath(quant);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Corpse Maker of Nulgath":
          Core.FarmingLogger(req.Name, quant);
          __self.TLC.QuestItems(TheLeeryContract.RewardsSelection.Corpse_Maker_of_Nulgath);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Overfiend Blade of Nulgath":
          Core.FarmingLogger(req.Name, quant);
          __self.Jugger.JuggItems(JuggernautItemsofNulgath.RewardsSelection.Overfiend_Blade_of_Nulgath);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Archfiend\u0027s Favor":
          __self.Nation.ApprovalAndFavor(0, quant);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Hadean Onyx of Nulgath":
          Core.HuntMonster("tercessuinotlim", "Shadow of Nulgath", req.Name, quant, false);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Essence of Nulgath":
          __self.Nation.EssenceofNulgath(quant);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Letter from Asuka and Tendou":
          Core.HuntMonster("citadel", "Burning Witch", req.Name, quant, false);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Chain of Nulgath":
          Core.HuntMonster("necrocavern", "Shadow Dragon", req.Name, quant, false);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Yulgath\u0027s Hut":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("originul", "Fiend Champion", req.Name, quant, false);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Unidentified 10":
          __self.Nation.FarmUni10(quant);
          Bot.Wait.ForPickup(req.Name);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DirtlickersMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
