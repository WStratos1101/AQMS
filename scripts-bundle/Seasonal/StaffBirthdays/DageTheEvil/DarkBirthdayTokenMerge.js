// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/StaffBirthdays/DageTheEvil/DarkBirthdayTokenMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("Seasonal/StaffBirthdays/DageTheEvil/CoreDageBirthday.js");
if (typeof Include === "function") Include("Story/Legion/SevenCircles(War).js");
if (typeof Include === "function") Include("Story/Legion/AtlasPromenade.js");
if (typeof Include === "function") Include("Story/Legion/AtlasKingdom.js");
if (typeof Include === "function") Include("Story/Legion/AtlasFalls.js");
if (typeof Include === "function") Include("Legion/MergeShops/AtlasFallsGearMerge.js");

var DarkBirthdayTokenMerge = globalThis.DarkBirthdayTokenMerge = class DarkBirthdayTokenMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  get Dage() { return __singleton("CoreDageBirthday"); }
  set Dage(_v) {}
  get AFGM() { return __singleton("AtlasFallsGearMerge"); }
  set AFGM(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Legion Token", "Obsidian Rock", "Shard of Armor", "Helm Piece", "Leg Pieces", "Arm Pieces", "Cape Piece", "Weapon Shard", "Sworn Legion Sovereign", "Legion Sovereign", "Legion Sovereign Helm", "Legion Sovereign Horns", "Legion Sovereign Locks", "Empowered Legion Sovereign Locks", "Legion Sovereign Banner", "Legion Sovereign Cloak", "Legion Sovereign Crown", "Evanescence", "Dual Evanescence", "Terror of Enyo", "Eclipse of Enyo", "Eclipses of Enyo", "Hand of the Legion Sovereign", "Hands of the Legion Sovereign"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    if (!Core.isSeasonalMapActive("darkbirthday")) {
      return;
    }
    this.Dage.Undervoid();
    if (!Core.CheckInventory("Undead Champion")) {
      this.Adv.BuyItem("underworld", 216, "Undead Champion");
    }
    this.Adv.StartBuyAllMerge("darkbirthday", 1697, findIngredients, buyOnlyThis, buyMode);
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
        case "Legion Token":
          __self.Legion.FarmLegionToken(quant);
          break;
        case "Obsidian Rock":
          __self.Legion.ObsidianRock(quant);
          break;
        case "Shard of Armor":
        case "Helm Piece":
        case "Leg Pieces":
        case "Arm Pieces":
          if (Core.isCompletedBefore(793)) {
            Core.FarmingLogger(req.Name, quant);
            Core.EquipClass(ClassType.Farm);
            Core.RegisterQuests(3408);
            while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
              Core.KillMonster("underworld", "r8", "Left", "*", "Dread Head", 20, false);
              Bot.Wait.ForPickup(req.Name);
            }
            Core.CancelRegisteredQuests();
          } else {
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("undervoid", "Conquest", req.Name, quant, false);
          }
          break;
        case "Weapon Shard":
        case "Cape Piece":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("undervoid", "Conquest", req.Name, quant, false);
          break;
        case "Sworn Legion Sovereign":
        case "Legion Sovereign":
        case "Legion Sovereign Helm":
        case "Legion Sovereign Horns":
        case "Legion Sovereign Locks":
        case "Empowered Legion Sovereign Locks":
        case "Legion Sovereign Banner":
        case "Legion Sovereign Cloak":
        case "Legion Sovereign Crown":
        case "Evanescence":
        case "Dual Evanescence":
        case "Terror of Enyo":
        case "Eclipse of Enyo":
        case "Eclipses of Enyo":
        case "Hand of the Legion Sovereign":
        case "Hands of the Legion Sovereign":
          Core.FarmingLogger(req.Name, quant);
          __self.AFGM.BuyAllMerge(req.Name);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DarkBirthdayTokenMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
