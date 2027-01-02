// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/ShadowSlayerKMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Story/7DeadlyDragons/Core7DD.js");
if (typeof Include === "function") Include("Story/GiantTaleStory.js");
if (typeof Include === "function") Include("Story/ShadowSlayerK.js");
if (typeof Include === "function") Include("Farm/BuyScrolls.js");

var ShadowSlayerKMerge = globalThis.ShadowSlayerKMerge = class ShadowSlayerKMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get SSK() { return __singleton("ShadowSlayerK"); }
  set SSK(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get Dailies() { return __singleton("CoreDailies"); }
  set Dailies(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    let result = Bot.ShowMessageBox(("Items containing the word \u0022Shadow\u0022 in this shop cost 1 Elders\u0027 Blood per piece, " + "which is a valuable resource used to get Void Highlord. Are you sure you want to continue?"), "Warning: Elders\u0027 Blood Usage", true);
    if ((result !== true)) {
      return;
    }
    this.Adv.StartBuyAllMerge("safiria", 2044, findIngredients, buyOnlyThis, buyMode);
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
        case "Meat Ration":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(8263);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("cellar", "GreenRat", "Green Mystery Meat", 10, false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Grain Ration":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(8264);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.KillMonster("castletunnels", "r5", "Left", "Blood Maggot", "Bundle of Rice", 3);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Dairy Ration":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.RegisterQuests(8265);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.KillMonster("odokuro", "Boss", "Right", "O-dokuro", "Bone Hurt Juice", 5, false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Shadowslayer Apprentice Badge":
          Core.FarmingLogger(req.Name, quant);
          if (!Core.CheckInventory("Chibi Eldritch Yume")) {
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("chaosbeast", "Kathool", "Chibi Eldritch Yume", false);
          }
          Core.RegisterQuests(8266);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            if (!Core.CheckInventory("Holy Wasabi")) {
              Core.AddDrop("Holy Wasabi");
              Core.EnsureAccept(1075);
              Core.EquipClass(ClassType.Farm);
              Core.HuntMonster("doomwood", "Doomwood Ectomancer", "Dried Wasabi Powder", 4);
              Core.GetMapItem(428, 1, "lightguard");
              Core.Join("lightguard");
              Core.EnsureComplete(1075);
              Bot.Wait.ForPickup("Holy Wasabi");
            }
            __self.Adv.BuyItem("alchemyacademy", 2036, "Sage Tonic", 3);
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("Sloth", "Phlegnn", "Unnatural Ooze", 8);
            Core.HuntMonster("beehive", "Killer Queen Bee", "Sleepy Honey");
            __self.Dailies.EldersBlood();
            if (!Core.CheckInventory("Elders\u0027 Blood")) {
              Core.Logger("You ran out Elders\u0027 Blood, run the bot again at a later date.", true, true);
            }
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ShadowSlayerKMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
