// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/AkibaNewYear/YokaiNewYearMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var YokaiNewYearMerge = globalThis.YokaiNewYearMerge = class YokaiNewYearMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
    (Core.BankingBlackList.push(...(["Emblem of Righteousness", "Lucky Red Envelope", "Super Lucky Red Envelope", "Emblem of Good Luck", "Emblem of Knowledge", "Emblem of Longevity", "Luckier Red Envelope", "Bunny", "Gold Medallion", "Lunar Firecracker", "Fuchsia Dye", "Magenta Dye"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    if (!Core.isSeasonalMapActive("akibacny")) {
      return;
    }
    this.Adv.StartBuyAllMerge("akibacny", 252, findIngredients, buyOnlyThis, buyMode);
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
        case "Emblem of Righteousness":
        case "Emblem of Good Luck":
        case "Emblem of Knowledge":
        case "Emblem of Longevity":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          if (!Core.IsMember) {
            Core.RegisterQuests(1582);
            while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
              Core.HuntMonster("mafic", "Mafic Dragon", "Magmas Spirit");
              Bot.Wait.ForPickup(req.Name);
            }
          } else {
            Core.RegisterQuests(1584);
            while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
              Core.HuntMonster("j6", "Sketchy Dragon", "Scrawl Spirit");
              Bot.Wait.ForPickup(req.Name);
            }
          }
          Core.CancelRegisteredQuests();
          break;
        case "Lucky Red Envelope":
        case "Super Lucky Red Envelope":
        case "Luckier Red Envelope":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          if (!Core.IsMember) {
            if (!Core.CheckInventory("Emblem of Longevity")) {
              Core.AddDrop("Emblem of Longevity");
              Core.EnsureAccept(954);
              Core.HuntMonster("mountfrost", "Snow Golem", "Icy Amulet", 5);
              Core.HuntMonster("mountfrost", "Frostwyrm Rider", "Water Amulet", 5);
              Core.EnsureComplete(954);
            }
            Core.RegisterQuests(955);
            while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
              Core.HuntMonster("creatures", "Black Tortoise", req.Name, quant);
              Bot.Wait.ForPickup(req.Name);
            }
          } else {
            Core.RegisterQuests(1584);
            while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
              Core.HuntMonster("j6", "Sketchy Dragon", req.Name, quant);
              Bot.Wait.ForPickup(req.Name);
            }
          }
          Core.CancelRegisteredQuests();
          break;
        case "Bunny":
          __self.Adv.BuyItem("ariapet", 12, "Bunny");
          break;
        case "Gold Medallion":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("akibacny", "Hinezumi", req.Name, quant);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Lunar Firecracker":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.RegisterQuests(7923);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("akibacny", "Lu Niu", req.Name, quant);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Fuchsia Dye":
        case "Magenta Dye":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          if (!Core.IsMember) {
            Core.RegisterQuests(1489);
            while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
              Core.HuntMonster("sandsea", "Cactus Creeper", "Fandango Flower", 5);
              Core.KillMonster("wanders", "r2", "Down", "Lotus Spider", "Lotus Flower", 4);
              Bot.Wait.ForPickup(req.Name);
            }
          } else {
            Core.RegisterQuests(1490);
            while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
              Core.HuntMonster("uppercity", "Rhino Beetle", "Carmine Pigment", 4);
              Core.HuntMonster("doomwood", "Doomwood Treeant", "Cerise Flower", 3);
              Core.HuntMonster("voltaire", "Fishbones", "Anthurium Flower");
              Bot.Wait.ForPickup(req.Name);
            }
          }
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new YokaiNewYearMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
