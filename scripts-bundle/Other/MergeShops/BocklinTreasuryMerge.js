// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/BocklinTreasuryMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Lynaria/CoreLynaria.js");
if (typeof Include === "function") Include("Other/MergeShops/BocklinGroveMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/BocklinArmoryMerge.js");
if (typeof Include === "function") Include("Story/SepulchureSaga/CoreSepulchure.js");

var BocklinTreasuryMerge = globalThis.BocklinTreasuryMerge = class BocklinTreasuryMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Lynaria() { return __singleton("CoreLynaria"); }
  set Lynaria(_v) {}
  get BocklinGroveM() { return __singleton("BocklinGroveMerge"); }
  set BocklinGroveM(_v) {}
  get BocklinArmoryM() { return __singleton("BocklinArmoryMerge"); }
  set BocklinArmoryM(_v) {}
  get Seppy() { return __singleton("CoreSepulchure"); }
  set Seppy(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Thronekeeper\u0027s Rune", "Champion Lynaria Armor", "Valen\u0027s Knightly Armor", "King Alteon\u0027s Armor Fragment", "Enthralling Gem Shard", "Bocklin Ornament", "Scion\u0027s Regalia", "Vaughn Crest"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Seppy.ShadowfallRise();
    this.Lynaria.DoAll();
    this.Adv.StartBuyAllMerge("bocklinsanctum", 2578, findIngredients, buyOnlyThis, buyMode);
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
        case "Thronekeeper\u0027s Rune":
          Core.FarmingLogger("Thronekeeper\u0027s Rune", quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(92791);
          Core.RegisterQuests((Core.IsMember ? 10267 : 10266));
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, req.Quantity))) {
            Core.HuntMonster("bocklinsanctum", "Thronekeeper", "Black Armorial Fleur", false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Champion Lynaria Armor":
          __self.BocklinGroveM.BuyAllMerge("Champion Lynaria Armor");
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Valen\u0027s Knightly Armor":
          __self.BocklinArmoryM.BuyAllMerge("Valen\u0027s Knightly Armor");
          Bot.Wait.ForPickup(req.Name);
          break;
        case "King Alteon\u0027s Armor Fragment":
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(93763);
          Core.HuntMonster("alteonfight", "King Alteon", req.Name, req.Quantity, req.Temp);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Enthralling Gem Shard":
          Core.FarmingLogger(req.Name, quant);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EnsureAccept((Core.IsMember ? 10242 : 10240));
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("bocklingrove", "Undead Garde", "Undead\u0027s Flag", 9);
            Core.HuntMonster("bocklingrove", "Garde Wraith", "Wraith\u0027s Scream", 6);
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("bocklingrove", "Elder Necromancer", "Necromancer\u0027s Coin", 1);
            Core.EnsureComplete((Core.IsMember ? 10242 : 10240));
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Bocklin Ornament":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.EnsureAccept((Core.IsMember ? 10255 : 10253));
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("bocklincastle", "Warped Revenant", "Twisted Arms", 50);
            Core.HuntMonster("bocklincastle", "Faceless Ritualist", "Wreath of Aster", 25);
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("bocklincastle", "Headless Knight", "Golden Anjou");
            Core.EnsureComplete((Core.IsMember ? 10255 : 10253));
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Scion\u0027s Regalia":
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(93762);
          Core.HuntMonster("bocklinsanctum", "Tarnished Scion", req.Name, req.Quantity, req.Temp);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Vaughn Crest":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          Core.HuntMonster("bocklincastle", "Garde Wraith", req.Name, quant, req.Temp, false);
          break;
        case "Gold Voucher 100k":
          __self.Farm.Voucher(req.Name, req.Quantity);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BocklinTreasuryMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
