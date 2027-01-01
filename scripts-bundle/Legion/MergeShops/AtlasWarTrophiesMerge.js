// Transpiled by AQMS Roslyn AST Transpiler from Legion/MergeShops/AtlasWarTrophiesMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("Story/Legion/SevenCircles(War).js");
if (typeof Include === "function") Include("Story/Legion/AtlasPromenade.js");

var AtlasWarTrophiesMerge = globalThis.AtlasWarTrophiesMerge = class AtlasWarTrophiesMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get AP() { return __singleton("AtlasPromenade"); }
  set AP(_v) {}
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Broken Chain", "Atlas Crest", "Atlas Axis Blade", "Legion Token", "Barrensoul Psalm", "Underworld Ritualist Aeterna Adornment", "Underworld Ritualist Aeterna Hood", "Underworld Ritualist Aeterna Horns", "Underworld Ritualist Adornments", "Underworld Ritualist Horned Mask", "Underworld Ritualist Mask", "Underworld Ritualist Horned Hood", "Underworld Ritualist Adorned Hood", "Underworld Ritualist Horned Adornment", "Underworld Ritualist Adorned Mask", "Underworld Ritualist Hood", "Underworld Ritualist", "Pale Corpse Wax Candelabras", "Pale Corpse Wax Candelabra"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.AP.Storyline();
    this.Adv.StartBuyAllMerge("atlaspromenade", 2564, findIngredients, buyOnlyThis, buyMode);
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
        case "Broken Chain":
          Core.FarmingLogger(req.Name, quant);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EnsureAccept(10115);
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("atlaspromenade", "Atlas Light Magus", "Atlas Citizenship", 6);
            Core.HuntMonster("atlaspromenade", "Wrath Guard", "Wrath Scar", 12);
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("atlaspromenade", "Usurper Lord Slaine", "Slaine\u0027s Barbed Chain");
            Core.EnsureComplete(10115);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Atlas Crest":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("atlaspromenade", "Atlas Light Magus", req.Name, quant, false, false);
          break;
        case "Atlas Axis Blade":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("atlaspromenade", "Atlas Knight", req.Name, quant, false, false);
          break;
        case "Legion Token":
          __self.Legion.FarmLegionToken(quant);
          break;
        case "Barrensoul Psalm":
        case "Underworld Ritualist Aeterna Adornment":
        case "Underworld Ritualist Aeterna Hood":
        case "Underworld Ritualist Aeterna Horns":
        case "Underworld Ritualist Adornments":
        case "Underworld Ritualist Horned Mask":
        case "Underworld Ritualist Mask":
        case "Underworld Ritualist Horned Hood":
        case "Underworld Ritualist Adorned Hood":
        case "Underworld Ritualist Horned Adornment":
        case "Underworld Ritualist Adorned Mask":
        case "Underworld Ritualist Hood":
        case "Underworld Ritualist":
        case "Underworld Ritualist Aeterna Adornment Horns":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("atlaspromenade", "Usurper Lord Slaine", req.Name, quant, false, false);
          break;
        case "Pale Corpse Wax Candelabras":
        case "Pale Corpse Wax Candelabra":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("atlaspromenade", "Twisted Warrior", req.Name, quant, false, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AtlasWarTrophiesMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
