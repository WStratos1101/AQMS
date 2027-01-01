// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/AkibaNewYear/LadyLuasMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/AkibaNewYear/LadyLua.js");

var LadyLuasMerge = globalThis.LadyLuasMerge = class LadyLuasMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get LL() { return __singleton("LadyLua"); }
  set LL(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Tidal Byakko Warrior", "Lua\u0027s Lucky Envelope", "Tidal Byakko Warrior Hair", "Tidal Byakko Warrior Locks", "Tidal Tiger Blissus\u0027 Fighting Stance", "Tidal Byakko Wakizashi", "Tidal Byakko Wakizashis", "Tidal Byakko Fan", "Tidal Byakko Fans", "Tidal Byakko\u0027s Grasps", "Tidal Byakko\u0027s Claws", "Lady Lua\u0027s Fan"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.LL.Storyline();
    this.Adv.StartBuyAllMerge("akibacny", 2108, findIngredients, buyOnlyThis, buyMode);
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
        case "Tidal Byakko Warrior":
        case "Tidal Byakko Warrior Hair":
        case "Tidal Byakko Warrior Locks":
        case "Tidal Tiger Blissus\u0027 Fighting Stance":
        case "Tidal Byakko Wakizashi":
        case "Tidal Byakko Wakizashis":
        case "Tidal Byakko Fan":
        case "Tidal Byakko Fans":
        case "Tidal Byakko\u0027s Grasps":
        case "Tidal Byakko\u0027s Claws":
        case "Lady Lua\u0027s Fan":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("akibacny", "Umitora", req.Name, false, false);
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Lua\u0027s Lucky Envelope":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.RegisterQuests(8506);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("akibacny", "Umitora", req.Name, quant, false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LadyLuasMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
