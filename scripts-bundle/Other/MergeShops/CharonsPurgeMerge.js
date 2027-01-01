// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/CharonsPurgeMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/IsleOfFotia/CoreIsleOfFotia.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");

var CharonsPurgeMerge = globalThis.CharonsPurgeMerge = class CharonsPurgeMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
  get CoreIsleOfFotia() { return __singleton("CoreIsleOfFotia"); }
  set CoreIsleOfFotia(_v) {}
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Molten Sword", "Magitech Plating", "Ancient Undead Helm", "Ash Priest Hood", "The Scythe of Lost Hope", "Priest of the Ashes", "Legion Beast Within", "Psyche", "Molten Staff "] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.CoreIsleOfFotia.CompleteALL();
    (this.Adv.AltFarmItems.push("Psyche"));
    this.Adv.StartBuyAllMerge("styx", 670, findIngredients, buyOnlyThis, buyMode);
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
        case "Molten Sword":
        case "Ash Priest Hood":
        case "Priest of the Ashes":
          __self.Adv.BuyItem("Fotia", 649, req.Name);
          break;
        case "Magitech Plating":
          __self.Adv.BuyItem("UnderRealm", 660, req.Name);
          break;
        case "Ancient Undead Helm":
          __self.Legion.JoinLegion();
          __self.Adv.BuyItem("RavenScar", 615, req.Name);
          break;
        case "The Scythe of Lost Hope":
          Core.FarmingLogger(req.Name, quant);
          __self.Legion.ApprovalAndFavor(0, 50);
          __self.Adv.BuyItem("UnderWorld", 454, req.Name);
          break;
        case "Legion Beast Within":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          __self.Legion.ObsidianRock(60);
          __self.Legion.SoulForgeHammer();
          Core.RegisterQuests(2743);
          while (!Core.CheckInventory("Solidified Soul", 50)) {
            Core.HuntMonster("ShadowFallInvasion", "Bone Creeper", "Shards of a Soul", 10);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          __self.Legion.FarmLegionToken(50);
          __self.Adv.BuyItem("underworld", 577, req.Name);
          break;
        case "Golden Bough":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.EnsureAccept(3010);
          Core.HuntMonster("UnderRealm", "Underworld Soul", "Souls Released", 8);
          Core.EnsureComplete(3010);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Molten Staff":
          Core.HuntMonster("Fotia", "Fotia Elemental", req.Name, false);
          break;
        case "Psyche":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.RegisterQuests(3041);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("Judgement", "Aeacus", "Aeacus\u0027 Permission");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CharonsPurgeMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
