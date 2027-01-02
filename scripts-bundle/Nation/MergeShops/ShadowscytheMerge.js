// Transpiled by AQMS Roslyn AST Transpiler from Nation/MergeShops/ShadowscytheMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Story/Nation/ShadowBlastArena.js");

var ShadowscytheMerge = globalThis.ShadowscytheMerge = class ShadowscytheMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get SBA() { return __singleton("ShadowBlastArena"); }
  set SBA(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Diamond Token of Gravelyn", "Emblem of Gravelyn"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.SBA.Doall();
    this.Adv.StartBuyAllMerge("shadowblast", 1208, findIngredients, buyOnlyThis, buyMode);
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
        case "Diamond Token of Gravelyn":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests(4737);
          Core.AddDrop("Diamond Token of Dage", "Legion Token");
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            if (!Core.CheckInventory("Defeated Makai", 25)) {
              Core.EquipClass(ClassType.Farm);
              Core.KillMonster("tercessuinotlim", "m2", "Left", "*", "Defeated Makai", 25, false);
              Core.JumpWait();
              Core.Join("aqlesson");
            }
            Core.EquipClass(ClassType.Solo);
            Core.KillMonster("aqlesson", "Frame9", "Right", "Carnax", "Carnax Eye", true);
            Core.HuntMonster("deepchaos", "Kathool", "Kathool Tentacle", true);
            Core.KillMonster("dflesson", "r12", "Right", 29, 33257, true, true);
            Core.HuntMonster("lair", "Red Dragon", "Red Dragon\u0027s Fang");
            Core.HuntMonster("bloodtitan", "Blood Titan", "Blood Titan\u0027s Blade", true);
            Bot.Wait.ForQuestComplete(4737);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Emblem of Gravelyn":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(4750);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("shadowblast", "Carnage", "Shadow Seal", 25, false);
            Core.HuntMonster("shadowblast", "Legion Fenrir", "Gem of Superiority", false);
            Bot.Wait.ForQuestComplete(4750);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ShadowscytheMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
