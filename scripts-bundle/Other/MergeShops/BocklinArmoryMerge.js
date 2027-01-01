// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/BocklinArmoryMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Lynaria/CoreLynaria.js");
if (typeof Include === "function") Include("Other/MergeShops/BocklinGroveMerge.js");

var BocklinArmoryMerge = globalThis.BocklinArmoryMerge = class BocklinArmoryMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get Lyn() { return __singleton("CoreLynaria"); }
  set Lyn(_v) {}
  get BGM() { return __singleton("BocklinGroveMerge"); }
  set BGM(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Bocklin Ornament", "Monster Blood", "Vaughn Crest", "Chiral Valley Knight", "Chiral Valley Duke", "Chiral Valley Noble", "Antlered Golden Anjou Helm", "Regal Golden Anjou Helm", "Golden Anjou Helm", "Anjou Duke\u0027s Helm", "Vaughn\u0027s Crimson Sash", "Vaughn\u0027s Sash and Aquitaine", "Gem of Anjou", "Aquitaine", "Dual Aquitaine", "Forbidden EarthVessel Harpoon", "Forbidden EarthVessel Sword", "Forbidden EarthVessel Swords", "Forbidden EarthVessel Dagger", "Forbidden EarthVessel Daggers", "Forbidden EarthVessel Rapier", "Forbidden EarthVessel Rapiers", "Forbidden EarthVessel Kris", "Forbidden Dual EarthVessel Kris"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Lyn.BocklinCastle();
    this.Adv.StartBuyAllMerge("bocklincastle", 2577, findIngredients, buyOnlyThis, buyMode);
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
        case "Bocklin Ornament":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.HuntMonsterQuest((Core.IsMember ? 10255 : 10253), ["bocklincastle", "Faceless Ritualist", ClassType.Farm], ["bocklincastle", "Headless Knight", ClassType.Solo], ["bocklincastle", "Warped Revenant", ClassType.Farm]);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Monster Blood":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(req.ID);
          Core.HuntMonster("ebondungeon", "Dethrix", req.Name, quant, req.Temp, false);
          break;
        case "Vaughn Crest":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          Core.HuntMonster("bocklincastle", "Garde Wraith", req.Name, quant, req.Temp, false);
          break;
        case "Chiral Valley Knight":
        case "Chiral Valley Duke":
        case "Chiral Valley Noble":
        case "Antlered Golden Anjou Helm":
        case "Regal Golden Anjou Helm":
        case "Anjou Duke\u0027s Helm":
        case "Vaughn\u0027s Sash and Aquitaine":
        case "Aquitaine":
        case "Dual Aquitaine":
          __self.BGM.BuyAllMerge(req.Name);
          break;
        case "Golden Anjou Helm":
        case "Vaughn\u0027s Crimson Sash":
        case "Gem of Anjou":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("bocklingrove", "Elder Necromancer", req.Name, quant, req.Temp, false);
          break;
        case "Forbidden EarthVessel Harpoon":
        case "Forbidden EarthVessel Sword":
        case "Forbidden EarthVessel Swords":
        case "Forbidden EarthVessel Dagger":
        case "Forbidden EarthVessel Daggers":
        case "Forbidden EarthVessel Rapier":
        case "Forbidden EarthVessel Rapiers":
        case "Forbidden EarthVessel Kris":
        case "Forbidden Dual EarthVessel Kris":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop(req.ID);
          Core.HuntMonster("bocklincastle", "Headless Knight", req.Name, quant, req.Temp, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BocklinArmoryMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
