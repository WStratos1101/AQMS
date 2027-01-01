// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/TalkLikeaPirateDay/MergeShops/BlazeBeardMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var BlazebeardMerge = globalThis.BlazebeardMerge = class BlazebeardMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
    (Core.BankingBlackList.push(...(["Alpha Pirate Class Token", "Blaze Gem", "Explorer Pistol", "Pirate Class Token", "Pirate Mage Token"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("blazebeard", 108, findIngredients, buyOnlyThis, buyMode);
    function findIngredients() {
      let req = __self.Adv.externalItem;
      let quant = __self.Adv.externalQuant;
      if ((req == null)) {
        return;
      }
      switch (req.Name) {
        case "Alpha Pirate Class Token":
          Core.FarmingLogger(req.Name, quant);
          if (!Core.CheckInventory("Classic Alpha Pirate")) {
            Core.Logger("Cannot automate Classic Alpha Pirate [22] for New Alpha Pirate Class [4552] from this map.", true, true);
          }
          Core.RegisterQuests(4552);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("blazebeard", "Undead Pirate", "Rusty Nail", 1);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Blaze Gem":
        case "Explorer Pistol":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("ManaCannon", "Blazebeard", req.Name, false);
          break;
        case "Pirate Class Token":
          Core.FarmingLogger(req.Name, quant);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(252, 1))) {
            while ((!Bot.ShouldStop() && !Core.CheckInventory(252, 1))) {
              Core.Logger("Recursive quest dependency detected at New Pirate Class [4551].", true, true);
              Bot.Wait.ForPickup(252);
            }
            Core.EnsureAccept(4551);
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("blazebeard", "Undead Pirate", "Rusty Nail", 1);
            Core.EnsureComplete(4551);
            Bot.Wait.ForPickup(252);
          }
          Core.RegisterQuests(4551);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("blazebeard", "Undead Pirate", "Rusty Nail", 1);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Pirate Mage Token":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests((Core.IsMember ? 4531 : 4528));
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("blazebeard", "Pirate Crew", "Crew Member Beaten", 10);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        default:
          let shouldStop = (!__self.Adv.matsOnly || !__self.dontStopMissingIng);
          Core.Logger(`The bot hasn't been taught how to get ${req.Name}.`, shouldStop, shouldStop);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BlazebeardMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
