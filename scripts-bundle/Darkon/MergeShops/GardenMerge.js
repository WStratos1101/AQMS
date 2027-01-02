// Transpiled by AQMS Roslyn AST Transpiler from Darkon/MergeShops/GardenMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Darkon/CoreDarkon.js");
if (typeof Include === "function") Include("Story/ElegyofMadness(Darkon)/CoreAstravia.js");

var GardenMerge = globalThis.GardenMerge = class GardenMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get Darkon() { return __singleton("CoreDarkon"); }
  set Darkon(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("garden", 1831, findIngredients, buyOnlyThis, buyMode);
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
        case "Darkon\u0027s Receipt":
          __self.Darkon.FarmReceipt(quant);
          break;
        case "Debris Fragment":
          Core.EquipClass(ClassType.Farm);
          Core.KillMonster("garden", "r2", "Left", "*", req.Name, quant, false);
          break;
        case "Darkon\u0027s Debris 1952":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.AddDrop("Darkon\u0027s Receipt");
          let EnoughPeople = false;
          Core.Join("doomvault", "r5", "Left", true);
          Core.RegisterQuests(7325);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name))) {
            if ((String(Bot.Map.Name() || "").toLowerCase() === "doomvault")) {
              while ((!Bot.ShouldStop() && (Bot.Player.Cell() !== "r5"))) {
                Core.Jump("r5", "Left");
                Core.Sleep();
              }
              (EnoughPeople = ((Bot.Map.CellPlayers?.Count) >= 3));
              if ((!EnoughPeople && Core.IsMember)) {
                Core.HuntMonster("ultravoid", "Ultra Kathool", "Ingredients?", 22, false, true);
              } else {
                Core.KillMonster("doomvault", "r5", "Left", "Binky", "Ingredients?", 22, false, true);
              }
              Bot.Wait.ForPickup("Darkon\u0027s Receipt");
            }
          }
          Core.CancelRegisteredQuests();
          break;
        case "Darkon\u0027s Debris 1935.1":
        case "Darkon\u0027s Debris 66 Angel Wing":
        case "Darkon\u0027s Debris 66 Fallen Wing":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("garden", "Creature 12", req.Name, false);
          break;
        case "Fa\u0027s Gamer Fuel":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("garden", "Fa", req.Name, quant, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GardenMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
