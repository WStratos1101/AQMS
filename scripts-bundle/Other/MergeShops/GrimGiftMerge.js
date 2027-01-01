// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/GrimGiftMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/DoomVault.js");
if (typeof Include === "function") Include("Story/DoomVaultB.js");

var GrimGiftMerge = globalThis.GrimGiftMerge = class GrimGiftMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get DVB() { return __singleton("DoomVaultB"); }
  set DVB(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Hero\u0027s Hilt Fragment", "Hero\u0027s Blade Fragment", "Grime Token", "Binky\u0027s Uni-horn", "Grimskull\u0027s Face", "GrimBlade"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("doomvault", 655, findIngredients, buyOnlyThis, buyMode);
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
        case "Hero\u0027s Hilt Fragment":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(3002);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("doomvaultb", "Grim Shelleton", "Relic of Strength", 3);
            Core.HuntMonster("doomvaultb", "Grim Fire Mage", "Relic of Heart ", 3);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Hero\u0027s Blade Fragment":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(3001);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("doomvaultb", "Grim Lich", "Relic of Courage", 3);
            Core.HuntMonster("doomvaultb", "Grim Ectomancer", "Relic of Will", 3);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Grime Token":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("doomvault", "Grim Shelleton", req.Name, quant);
          break;
        case "Binky\u0027s Uni-horn":
          Core.EquipClass(ClassType.Solo);
          Core.KillMonster("doomvault", "r5", "Left", "Binky", req.Name, quant, req.Temp, true);
          break;
        case "Grimskull\u0027s Face":
          Core.HuntMonsterMapID("doomvaultb", 48, req.Name, req.Temp);
          break;
        case "GrimBlade":
          if (!Core.isCompletedBefore(3004)) {
            __self.DVB.StoryLine();
          }
          if (!Core.CheckInventory("GrimBlade")) {
            Core.EnsureAccept(3004);
            Core.HuntMonsterMapID("doomvaultb", 48, "Raxgore Slain");
            Core.EnsureComplete(3004);
            Bot.Wait.ForPickup("GrimBlade");
          }
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GrimGiftMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
