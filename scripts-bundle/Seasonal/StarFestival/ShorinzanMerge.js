// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/StarFestival/ShorinzanMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var ShorinzanMerge = globalThis.ShorinzanMerge = class ShorinzanMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Deepest Desire", "Hidden Hope", "Simple Wish", "Fallen Star Shard", "Hashihime\u0027s Heart"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    if (!Core.isSeasonalMapActive("yokairiver")) {
      return;
    }
    this.Adv.StartBuyAllMerge("starfest", 2148, findIngredients, buyOnlyThis, buyMode);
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
        case "Deepest Desire":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(8753);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("Tercessuinotlim", "Tainted Elemental", "Tainted Essence Collected", 10);
            Core.KillMonster("tercessuinotlim", "m2", "Left", "*", "Makai Essence Collected", 20);
            Core.HuntMonster("necrodungeon", "SlimeSkull", "Necropolis Soul Collected", 15);
            Core.EquipClass(ClassType.Solo);
            Core.KillMonster("necrodungeon", "r22", "Down", "*", "Dracolich Soul Collected", 15);
            Core.HuntMonster("necrodungeon", "Doom Overlord", "Doom Power Catalyst", 2);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Hidden Hope":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.RegisterQuests(8751);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.KillMonster(`battleunderb`, "Enter", "Spawn", "*", "Bundle O\u0027 Bones", 30);
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonsterMapID(`Odokuro`, 1, "Odokuro\u0027s Occipital");
            Core.HuntMonster(`bonecastle`, "Vaden", "Vaden\u0027s Other Arm");
            Core.HuntMonster(`vordredboss`, "Vordred", "Vordred\u0027s Skull(s)", 3);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Simple Wish":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(8748);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            if (!Core.CheckInventory("Twilly Twig")) {
              Core.AddDrop("Twilly Twig");
              Core.EnsureAccept(11);
              Core.HuntMonster("farm", "Treeant", "Treeant Branch");
              Core.EnsureComplete(11);
              Bot.Wait.ForPickup("Twilly Twig");
            }
            Core.HuntMonster("brightoak", "Bright Treeant", "Brightest Branch", 6);
            Core.HuntMonster("farm", "Treeant", "Treant Leaf");
            Core.HuntMonster("guardiantree", "Blossoming Treeant", "Beautiful Blossom", 6);
            Core.HuntMonster("NibbleOn", "Mean Old Treeant", "Bitter Bark", 8);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Fallen Star Shard":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("starfest", "Fallen Star", req.Name, quant, false);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Hashihime\u0027s Heart":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("yokaistarriver", "Uji No Hashihime", req.Name, quant, false);
          Bot.Wait.ForPickup(req.Name);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ShorinzanMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
