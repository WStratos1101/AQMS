// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/YokaiPortalMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/DragonsOfYokai/CoreDOY.js");

var YokaiPortalMerge = globalThis.YokaiPortalMerge = class YokaiPortalMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get DOY() { return __singleton("CoreDOY"); }
  set DOY(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Shikigami String", "Zakhvatchik\u0027s Sapphire", "Noble Amethyst Katana", "Admiral Zheng\u0027s Jade", "Kitsune\u0027s Ruby"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.DOY.YokaiPortal();
    this.Adv.StartBuyAllMerge("yokaiportal", 2429, findIngredients, buyOnlyThis, buyMode);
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
        case "Shikigami String":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(9677);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("yokaiportal", "Kitsune Spirits", "Kitsune Spirit Incense", 15, false);
            Core.HuntMonster("yokaiportal", "Puppeted Dragonling", "Draconic Red String", 15, false);
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("yokaiportal", "Kitsune Kukol\u0027nyy", "Lord Kitsune\u0027s Red String", false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Zakhvatchik\u0027s Sapphire":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("hakuwar", "Zakhvatchik", req.Name, quant, false, false);
          break;
        case "Noble Amethyst Katana":
        case "Kitsune\u0027s Ruby":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("yokaiportal", "Kitsune Kukol\u0027nyy", req.Name, quant, false, false);
          break;
        case "Admiral Zheng\u0027s Jade":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("yokaitreasure", "Admiral Zheng", req.Name, quant, false, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new YokaiPortalMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
