// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/DreadspaceReplicatorMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/Summer2015AdventureMap/CoreSummer.js");

var DreadspaceReplicatorMerge = globalThis.DreadspaceReplicatorMerge = class DreadspaceReplicatorMerge {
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
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get Dread() { return __singleton("CoreSummer"); }
  set Dread(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Red Space Fabric", "Blue Space Fabric", "Yellow Space Fabric", "Star Scrap Metal", "Daimyo", "Antimatter dye", "Cyber Brain Core", "Blinding Light of Dread Space", "Unstable Isotope"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Dread.DreadSpace(true);
    this.Adv.StartBuyAllMerge("dreadspace", 527, findIngredients, buyOnlyThis, buyMode);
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
        case "Red Space Fabric":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("dreadspace", "Red Trobble", req.Name, quant, false);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Blue Space Fabric":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("dreadspace", "Trobble", req.Name, quant, false);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Yellow Space Fabric":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("dreadspace", "Troblor", req.Name, quant, false);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Scrap Metal":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("dreadspace", "Undead Space Marine", req.Name, quant, false);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Antimatter dye":
        case "Star Scrap Metal":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(4289);
          Core.AddDrop(req.ID);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("dreadspace", "Undead Space Marine", "Golden Spork of Justice");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Daimyo":
          if (!Core.IsMember) {
            Core.Logger("Space Daimyo requires membership, unselect it to proceed.");
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            __self.Adv.BuyItem("necropolis", 422, "Daimyo");
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Cyber Brain Core":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("dreadspace", "Dread Space", req.Name, quant);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Unstable Isotope":
        case "Blinding Light of Dread Space":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonsterQuest(4294, "dreadspace", "Dra\u0027gorn");
            Bot.Wait.ForPickup(req.Name);
          }
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DreadspaceReplicatorMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
