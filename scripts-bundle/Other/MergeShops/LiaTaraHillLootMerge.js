// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/LiaTaraHillLootMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Story/AgeOfRuin/CoreAOR.js");

var LiaTaraHillLootMerge = globalThis.LiaTaraHillLootMerge = class LiaTaraHillLootMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get AOR() { return __singleton("CoreAOR"); }
  set AOR(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Salvaged Skye Armament", "Golden Catalyst", "Plasma Orb", "Drained Skye Obelisk"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.AOR.LiaTaraHill();
    this.Adv.StartBuyAllMerge("liatarahill", 2460, findIngredients, buyOnlyThis, buyMode);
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
        case "Salvaged Skye Armament":
          Core.FarmingLogger(req.Name, quant);
          Core.KillMonster("castleeblana", "r2", "Left", "Skye Warrior", req.Name, quant, req.Temp, false);
          break;
        case "Golden Catalyst":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(9815);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("liatarahill", "Undead Garde", "Garde\u0027s Brooch", 9, false);
            Core.HuntMonster("liatarahill", "Garde Wraith", "Ghost Blossoms", 9, false);
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("liatarahill", "Warden Illaria", "Illaria\u0027s Amulet", false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Plasma Orb":
        case "Drained Skye Obelisk":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("liatarahill", "Warden Illaria", req.Name, quant, req.Temp, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LiaTaraHillLootMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
