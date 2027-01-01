// Transpiled by AQMS Roslyn AST Transpiler from Custom/InfernalArena/InfernalArenaMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Custom/InfernalArena/InfernalArena.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/Extra/CelestialArena.js");
if (typeof Include === "function") Include("Custom/InfernalArena/InfernalArenaLW.js");

var InfernalArenaMerge = globalThis.InfernalArenaMerge = class InfernalArenaMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get IA() { return __singleton("InfernalArena"); }
  set IA(_v) {}
  get IA_LW() { return __singleton("InfernalArenaLW"); }
  set IA_LW(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Tainted Blade of Na\u0027al", "Champion\u0027s Seal", "Tainted Dagger of Na\u0027al", "Cervus Dente", "Infernal Krampus\u0027 Claw", "Infernal Emblem", "Axe of the Infernal Defiler", "Infernal Incantation", "Scythe Shard", "Duo\u0027s Dinner", "Infernal Badge", "Scythe of Azalith"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.IA.DoStory(true);
    Core.Logger("The mobs are strong so this may take a while.");
    this.Adv.StartBuyAllMerge("infernalarena", 2334, findIngredients, buyOnlyThis, buyMode);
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
        case "Tainted Blade of Na\u0027al":
        case "Champion\u0027s Seal":
        case "Tainted Dagger of Na\u0027al":
          Core.FarmingLogger(req.Name, quant);
          __self.IA_LW.FarmNaal(req.Name, quant, false);
          break;
        case "Cervus Dente":
          Core.FarmingLogger(req.Name, quant);
          __self.IA_LW.FarmCervusMalus(req.Name, quant, false);
          break;
        case "Infernal Krampus\u0027 Claw":
        case "Infernal Emblem":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("infernalarena", "Infernal Krampus", req.Name, quant, false, false);
          break;
        case "Axe of the Infernal Defiler":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("infernalarena", "Destructive Defiler", req.Name, quant, false, false);
          break;
        case "Infernal Incantation":
          Core.FarmingLogger(req.Name, quant);
          __self.IA_LW.FarmKeyOfSholemoh(req.Name, quant, false);
          break;
        case "Scythe Shard":
          Core.FarmingLogger(req.Name, quant);
          __self.IA_LW.FarmAzalithsScythe(req.Name, quant, false);
          break;
        case "Duo\u0027s Dinner":
          Core.FarmingLogger(req.Name, quant);
          __self.IA_LW.FarmDeadlyDuo(req.Name, quant, false);
          break;
        case "Infernal Badge":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("infernalarena", "Infernal Mage", req.Name, quant, false, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new InfernalArenaMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
