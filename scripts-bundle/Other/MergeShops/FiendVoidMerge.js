// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/FiendVoidMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Good/BLOD/CoreBLOD.js");
if (typeof Include === "function") Include("Evil/SDKA/CoreSDKA.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Other/Classes/Necromancer.js");
if (typeof Include === "function") Include("Evil/NSoD/CoreNSOD.js");
if (typeof Include === "function") Include("Story/Nation/FiendVoid.js");

var FiendVoidMerge = globalThis.FiendVoidMerge = class FiendVoidMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.BossDrops = ["Abyssal Corruption Kama", "Abyssal Corruption Kamas", "Abyssal Master Backsword", "Abyssal Master Backswords", "Fiendish Apprentice Grin", "Fiendish Deathstalker Cloak", "Nation\u0027s Legacy Plaque", "ShadowBone Covenant", "ShadowBone Covenants", "ShadowBone Shell", "ShadowBone Skull", "ShadowBone Void of Nulgath"];
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get NSoD() { return __singleton("CoreNSOD"); }
  set NSoD(_v) {}
  get FiendVoid() { return __singleton("FiendVoid"); }
  set FiendVoid(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Unidentified 13", "Blood Gem of the Archfiend", "Totem of Nulgath", "Bones from the Void Realm", "Unidentified 23", "ArchFiend Bone", "Diamond of Nulgath", "Gem of Nulgath", "Nulgath\u0027s Approval", "Voucher of Nulgath (non-mem)", "Dark Crystal Shard", "Tainted Gem"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuildItemCache() {
    let cache = [];
    for (const item of __iter(Bot.Inventory.Items)) {
      if (((item?.Name) != null)) {
        (cache.push(item.Name));
      }
    }
    if ((Bot.Bank.Items != null)) {
      for (const item of __iter(Bot.Bank.Items)) {
        if (((item?.Name) != null)) {
          (cache.push(item.Name));
        }
      }
    }
    return cache;
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.FiendVoid.FiendVoid_Questline();
    this.Adv.StartBuyAllMerge("fiendvoid", 2669, findIngredients, buyOnlyThis, buyMode);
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
        case "Bones from the Void Realm":
          __self.NSoD.BonesVoidRealm(1);
          break;
        case "ArchFiend Bone":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          let itemCache = __self.BuildItemCache();
          Core.AddDrop(Array.from((__self.BossDrops || []).filter((drop => !(itemCache || []).includes(drop))) || []));
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          Core.RegisterQuests((Core.IsMember ? 10571 : 10570));
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.HuntMonster("fiendvoid", "Void Fang", "Diluted Venom", 6, false);
            Core.HuntMonster("fiendvoid", "Arachnid Seeker", "Seeker Thorax", 6, false);
            Core.HuntMonster("fiendvoid", "Archfiend Casimir", "Covetous Hand", 1, false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Unidentified 13":
          __self.Nation.FarmUni13(quant);
          break;
        case "Blood Gem of the Archfiend":
          __self.Nation.FarmBloodGem(quant);
          break;
        case "Totem of Nulgath":
          __self.Nation.FarmTotemofNulgath(quant);
          break;
        case "Unidentified 23":
          Core.FarmingLogger(req.Name, quant);
          __self.Nation.TheAssistant("Unidentified 23", quant);
          break;
        case "Diamond of Nulgath":
          __self.Nation.FarmDiamondofNulgath(quant);
          break;
        case "Gem of Nulgath":
          __self.Nation.FarmGemofNulgath(quant);
          break;
        case "Nulgath\u0027s Approval":
          __self.Nation.ApprovalAndFavor(quant, 0);
          break;
        case "Voucher of Nulgath (non-mem)":
          __self.Nation.FarmVoucher(false);
          break;
        case "Dark Crystal Shard":
          __self.Nation.FarmDarkCrystalShard(quant);
          break;
        case "Tainted Gem":
          __self.Nation.FarmTaintedGem(quant);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FiendVoidMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
