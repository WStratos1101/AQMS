// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/AkibaNewYear/YearoftheSerpentBlessingsMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/AkibaNewYear/YokaiHunt.js");

var YearoftheSerpentBlessingsMerge = globalThis.YearoftheSerpentBlessingsMerge = class YearoftheSerpentBlessingsMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get YH() { return __singleton("YokaiHunt"); }
  set YH(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Miko\u0027s Blessing", "Pearlescent Scale", "Urban Serpent Cap \u002B Glasses", "Urban Serpent Hat \u002B Glasses", "Urban Serpent Locks \u002B Glasses", "Urban Serpent Hair \u002B Glasses"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.YH.AiNoMiko2();
    this.Adv.StartBuyAllMerge("yokaihunt", 2559, findIngredients, buyOnlyThis, buyMode);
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
        case "Miko\u0027s Blessing":
          Core.FarmingLogger(req.Name, quant);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonsterQuest(10059, ["shogunwar", "Shadow Samurai", ClassType.Farm]);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Pearlescent Scale":
          Core.FarmingLogger(req.Name, quant);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonsterQuest(10060, ["yokaihunt", "Zhenzhu Sh\u00E9", ClassType.Solo]);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Urban Serpent Cap \u002B Glasses":
        case "Urban Serpent Hat \u002B Glasses":
        case "Urban Serpent Locks \u002B Glasses":
        case "Urban Serpent Hair \u002B Glasses":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("yokaihunt", "Zhenzhu Sh\u00E9", req.Name, quant, req.Temp, false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new YearoftheSerpentBlessingsMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
