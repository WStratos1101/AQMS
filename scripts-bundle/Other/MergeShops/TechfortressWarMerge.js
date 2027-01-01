// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/TechfortressWarMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Good/BLoD/CoreBLOD.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Story/Doomwood/CoreDoomwood.js");
if (typeof Include === "function") Include("Other/Weapons/PinkBladeofDestruction.js");

var TechfortressWarMerge = globalThis.TechfortressWarMerge = class TechfortressWarMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
  get PBOD() { return __singleton("PinkBladeOfDestruciton"); }
  set PBOD(_v) {}
  get Dailies() { return __singleton("CoreDailies"); }
  set Dailies(_v) {}
  get BLOD() { return __singleton("CoreBLOD"); }
  set BLOD(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("techfortress", 1902, findIngredients, buyOnlyThis, buyMode);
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
        case "Deadtech War Medal":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(7638, 7638, 7639, 7641);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.KillMonster("techfortress", "Enter", "Spawn", "*", false);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Pink Blade of Destruction":
          __self.PBOD.GetPBoD();
          break;
        case "Unicorn Essence":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("undergroundlabb", "Ultra Brutalcorn", "Unicorn Essence", quant, false);
          break;
        case "Silver":
          __self.Dailies.MineCrafting(["Silver"], quant);
          break;
        case "Spirit Orb":
          __self.BLOD.SpiritOrb(quant);
          break;
        case "Loyal Spirit Orb":
          __self.BLOD.LoyalSpiritOrb(quant);
          break;
        case "Blinding Aura":
          __self.BLOD.BlindingAura(quant);
          break;
        case "Sanctified Silver of Destiny":
          __self.BLOD.UpgradeMetal(MineCraftingMetalsEnum.Silver);
          break;
        case "Brilliant Aura":
          __self.BLOD.BrilliantAura(quant);
          break;
        case "Shard of An Orb":
          Core.FarmingLogger(req.Name, quant);
          __self.BLOD.BlindingLightOfDestiny(BLODMethod.Fewest_Hours);
          Core.EquipClass(ClassType.Solo);
          Core.RegisterQuests(7654);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            while ((!Bot.ShouldStop() && !Core.CheckInventory(55903, 10))) {
              Core.KillMonster("dflesson", "r12", "Right", "Fluffy the Dracolich", false);
            }
            Core.KillMonster("dflesson", "r3", "Right", "Fire Elemental", "Fire Elemental\u0027s Bracer", 5, false);
            Core.KillMonster("dflesson", "r6", "Right", "Tog", "Tog Claw", 5, false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Purified Undead Dragon Essence":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(7655, 7291);
          Core.AddDrop("Rainbow Moonstone");
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            if (!Core.CheckInventory("Rainbow Moonstone", 5)) {
              Core.EquipClass(ClassType.Farm);
              while ((!Bot.ShouldStop() && !Core.CheckInventory("Rainbow Moonstone", 5))) {
                Core.HuntMonster("earthstorm", "Diamond Golem", "Chip of Diamond");
                Core.HuntMonster("earthstorm", "Emerald Golem", "Chip of Emerald");
                Core.HuntMonster("earthstorm", "Ruby Golem", "Chip of Ruby");
                Core.HuntMonster("earthstorm", "Sapphire Golem", "Chip of Sapphire");
                Bot.Wait.ForPickup("Rainbow Moonstone");
              }
            }
            Core.EquipClass(ClassType.Solo);
            Core.KillMonster("doomwood", "r10", "Right", "Undead Paladin", "Purification Orb", 10, false);
            Core.KillMonster("desolich", "r3", "Left", "Desolich", "Desolich\u0027s Dark Horn", 3, false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TechfortressWarMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
