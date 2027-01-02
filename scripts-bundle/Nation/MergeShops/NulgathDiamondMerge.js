// Transpiled by AQMS Roslyn AST Transpiler from Nation/MergeShops/NulgathDiamondMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Good/BLoD/CoreBLOD.js");
if (typeof Include === "function") Include("Nation/Various/TarosManslayer.js");
if (typeof Include === "function") Include("Nation/Various/PurifiedClaymoreOfDestiny.js");
if (typeof Include === "function") Include("Nation/Various/DragonBlade[mem].js");

var NulgathDiamondMerge = globalThis.NulgathDiamondMerge = class NulgathDiamondMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Dailies() { return __singleton("CoreDailies"); }
  set Dailies(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get Taro() { return __singleton("TarosManslayer"); }
  set Taro(_v) {}
  get BLOD() { return __singleton("CoreBLOD"); }
  set BLOD(_v) {}
  get DBoN() { return __singleton("DragonBladeofNulgath"); }
  set DBoN(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Diamond of Nulgath", "Archfiend\u0027s Favor", "Nulgath\u0027s Approval", "Taro\u0027s Manslayer", "Dark Crystal Shard", "Tainted Gem", "Blade of Holy Might", "Blood Gem of the Archfiend", "Unidentified 13", "Iron", "Gem of Nulgath", "Totem of Nulgath", "Bone Dust", "Cloak of Nulgath", "Staff of Imp Fire", "Cool Head", "Primal Dread Fang", "Random Weapon of Nulgath", "Voucher of Nulgath (non-mem)", "Unidentified 27", "Crystal Phoenix Blade of Nulgath", "Gold Star of Avarice"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("evilwarnul", 456, findIngredients, buyOnlyThis, buyMode);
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
        case "Diamond of Nulgath":
          __self.Nation.FarmDiamondofNulgath(quant);
          break;
        case "Archfiend\u0027s Favor":
          __self.Nation.ApprovalAndFavor(0, quant);
          break;
        case "Nulgath\u0027s Approval":
          __self.Nation.ApprovalAndFavor(quant, 0);
          break;
        case "Taro\u0027s Manslayer":
          __self.Taro.GuardianTaro(true);
          break;
        case "Dark Crystal Shard":
          __self.Nation.FarmDarkCrystalShard(quant);
          break;
        case "Tainted Gem":
          __self.Nation.FarmTaintedGem(quant);
          break;
        case "Blade of Holy Might":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("northlands", "Aisha\u0027s Drake", "Blade of Holy Might", false);
          break;
        case "Blood Gem of the Archfiend":
          __self.Nation.FarmBloodGem(quant);
          break;
        case "Unidentified 13":
          __self.Nation.FarmUni13(quant);
          break;
        case "Iron":
          __self.BLOD.UnlockMineCrafting();
          __self.Dailies.MineCrafting(["Iron"], quant);
          break;
        case "Gem of Nulgath":
          __self.Nation.FarmGemofNulgath(quant);
          break;
        case "Totem of Nulgath":
          __self.Nation.FarmTotemofNulgath(quant);
          break;
        case "Bone Dust":
          __self.Farm.BattleUnderB("Bone Dust", quant);
          break;
        case "Cloak of Nulgath":
          Core.BuyItem("tercessuinotlim", 4667, "Cloak of Nulgath");
          break;
        case "Staff of Imp Fire":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("bludrut2", "Fire Elemental", "Staff of Imp Fire", false);
          break;
        case "Cool Head":
          Core.BuyItem("tercessuinotlim", 4826, "Cool Head");
          break;
        case "Primal Dread Fang":
          __self.Nation.Supplies("Primal Dread Fang", quant);
          break;
        case "Random Weapon of Nulgath":
          __self.Nation.Supplies("Random Weapon of Nulgath", quant);
          break;
        case "Voucher of Nulgath (non-mem)":
          __self.Nation.FarmVoucher(false);
          break;
        case "Unidentified 27":
          Core.FarmingLogger(req.Name, quant);
          Core.EnsureAccept(584);
          __self.Nation.Supplies("Unidentified 26");
          Core.ResetQuest(7551);
          Core.DarkMakaiItem("Dark Makai Sigil");
          Core.EnsureComplete(584);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Crystal Phoenix Blade of Nulgath":
          Core.FarmingLogger(req.Name, quant);
          __self.Nation.FarmDiamondofNulgath(13);
          __self.Nation.FarmDarkCrystalShard(50);
          __self.Nation.FarmTotemofNulgath(3);
          __self.Nation.FarmGemofNulgath(20);
          __self.Nation.FarmVoucher(false);
          __self.Nation.FarmTaintedGem(50);
          Core.EnsureAccept(837);
          Core.HuntMonster("underworld", "Undead Bruiser", "Undead Bruiser Rune");
          Core.EnsureComplete(837, req.ID);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Gold Star of Avarice":
          Core.FarmingLogger(req.Name, quant);
          __self.Adv.BuyItem("tercessuinotlim", 1951, req.Name);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new NulgathDiamondMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
