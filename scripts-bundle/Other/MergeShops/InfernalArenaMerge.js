// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/InfernalArenaMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/Extra/InfernalArena.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/Extra/CelestialArena.js");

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
          Core.Equip((Core.CheckInventory("Chaos Avenger") ? "Chaos Avenger" : (Core.CheckInventory("Void HighLord (IoDA)") ? "Void HighLord (IoDA)" : "Void Highlord")));
          Core.HuntMonster("infernalarena", "Na\u0027al", req.Name, quant, false, false);
          break;
        case "Cervus Dente":
          Core.FarmingLogger(req.Name, quant);
          if (Core.CheckInventory(["Legion DoomKnight", "Classic Legion DoomKnight"], true)) {
            Core.Equip((Core.CheckInventory("Legion DoomKnight") ? "Legion DoomKnight" : "Classic Legion DoomKnight"));
          }
          Core.HuntMonster("infernalarena", "Cervus Malus", req.Name, quant, false, false);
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
          Core.UseBossClass("Dragon of Time");
          Core.HuntMonster("infernalarena", "Key of Sholemoh", req.Name, quant, false, false);
          break;
        case "Scythe Shard":
          Core.UseDodgeClass("Lord of Order");
          Core.HuntMonster("infernalarena", "Azalith\u0027s Scythe", req.Name, quant, false, false);
          break;
        case "Duo\u0027s Dinner":
          Core.FarmingLogger(req.Name, quant);
          Core.UseBossClass();
          Core.HuntMonster("infernalarena", "Deadly Duo", req.Name, quant, false, false);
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
