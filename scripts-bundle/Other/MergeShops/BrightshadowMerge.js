// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/BrightshadowMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Story/ShadowsOfChaos/CoreSoC.js");

var BrightshadowMerge = globalThis.BrightshadowMerge = class BrightshadowMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
  get SoC() { return __singleton("CoreSoC"); }
  set SoC(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Shadow BeastMaster", "Venerated Essence", "Shadow BeastMaster\u0027s Locks", "Shadow BeastMaster\u0027s Shag", "Shadow BeastMaster\u0027s Beard", "Shadow BeastMaster Bow", "Shadow BeastMaster Knuckle", "ShadowFlame Glaive", "Shadow BeastMaster Hood", "Shadow BeastMaster Hood \u002B Mask", "Shadow BeastMaster Quiver", "ShadowFlame Spellsword", "Blight Essence", "ShadowFlame Spellsword\u0027s Sheathed Blade", "ShadowFlame Spellsword\u0027s Hip Blade", "SpellSword\u0027s Flame Blade", "ShadowFlame SpellSword\u0027s Blade", "ShadowFlame SpellSword\u0027s Daggers", "SpellSword\u0027s Reversed Daggers", "ShadowFlame SpellSword\u0027s Tome "] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.SoC.BrightShadow();
    this.SoC.BrightChaos();
    this.Adv.StartBuyAllMerge("brightshadow", 1921, findIngredients, buyOnlyThis, buyMode);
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
        case "Shadow BeastMaster":
        case "Shadow BeastMaster Bow":
        case "Shadow BeastMaster Hood":
        case "Shadow BeastMaster Hood \u002B Mask":
        case "Shadow BeastMaster Knuckle":
        case "Shadow BeastMaster Quiver":
        case "Shadow BeastMaster\u0027s Beard":
        case "Shadow BeastMaster\u0027s Locks":
        case "Shadow BeastMaster\u0027s Shag":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("brightshadow", "Gravelyn the Good", req.Name, quant, false);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Venerated Essence":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(7738);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("brightshadow", "Brightfall Light", "BrightFall Light", 5);
            Core.HuntMonster("brightshadow", "Brightfall Guard", "BrightFall Dark", 10);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "ShadowFlame Glaive":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("chaosamulet", "Shadowflame Warrior", req.Name, quant, false);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "ShadowFlame Spellsword":
        case "ShadowFlame Spellsword\u0027s Sheathed Blade":
        case "ShadowFlame Spellsword\u0027s Hip Blade":
        case "ShadowFlame SpellSword\u0027s Blade":
        case "ShadowFlame SpellSword\u0027s Daggers":
        case "ShadowFlame SpellSword\u0027s Tome":
        case "SpellSword\u0027s Flame Blade":
        case "SpellSword\u0027s Reversed Daggers":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("brightchaos", "Blight", req.Name, quant, false);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Blight Essence":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.RegisterQuests(7750);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("brightchaos", "Blight", "Blight Subdued", 4);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BrightshadowMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
