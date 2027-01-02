// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/Adam1a1Merge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Story/Banished.js");
if (typeof Include === "function") Include("Story/Adam1a1Quests.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/CoreQOM.js");

var Adam1a1Merge = globalThis.Adam1a1Merge = class Adam1a1Merge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get Banished() { return __singleton("Banished"); }
  set Banished(_v) {}
  get Adam1a1Quest() { return __singleton("Adam1a1Quest"); }
  set Adam1a1Quest(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Diabolical Ectomancer", "Fresh Ectoplasm", "IOU Slip", "EctoBlade", "Ectoplasmic Chains", "Bongo Cart Pet", "Reho\u0027s Golden Sword Hilt"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Banished.HikarisQuests();
    this.Adam1a1Quest.Storyline();
    this.Farm.BladeofAweREP(10, false);
    this.Adv.StartBuyAllMerge("battleunderb", 1990, findIngredients, buyOnlyThis, buyMode);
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
        case "DoomKitten\u0027s Hairball":
          Core.KillDoomKitten(req.Name, req.Quantity, req.Temp);
          break;
        case "Shard of Chaos":
          Core.KillMonster("blindingsnow", "r5", "Spawn", "*", "Shard of Chaos", 100, false);
          break;
        case "Diabolical Ectomancer":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(7880);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("banished", "Desterrat Moya", "Infected Tentacle");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Fresh Ectoplasm":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(8009);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("vendorbooths", "Caffeine Imp", "Coffee Beans", 10);
            Core.HuntMonster("djinn", "Lamia", "Tasty Poison", 10);
            Core.HuntMonster("charredpath", "Toxic Wisteria", "Necessary Antidote");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "IOU Slip":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(8009);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("vendorbooths", "Caffeine Imp", "Coffee Beans", 10);
            Core.HuntMonster("djinn", "Lamia", "Tasty Poison", 10);
            Core.HuntMonster("charredpath", "Toxic Wisteria", "Necessary Antidote");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "EctoBlade":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("shadowfallwar", "Skeletal Fire Mage", "EctoBlade", false);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Ectoplasmic Chains":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(8010);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("temple", "Doomwood Ectomancer", "Refined Ectoplasm", 10);
            Core.HuntMonster("ectocave", "Ektorax", "Ektorax\u0027s Ectoplasm");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Bongo Cart Pet":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop("Love Token", "Magenta Dye", "Fresh Ectoplasm");
          Core.AddDrop(21567);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.EnsureAccept(8013);
            if (!Core.CheckInventory("Red Rose", false)) {
              while ((!Bot.ShouldStop() && !Core.CheckInventory(21567, 10))) {
                Core.HuntMonster("battlewedding", "Silver Knight", false);
              }
              __self.Adv.BuyItem("battlewedding", 788, "Red Rose");
            }
            if (!Core.CheckInventory("Bangin\u0027 Bongo Cat Hair")) {
              __self.Adv.BuyItem("battleontown", 907, "Bangin\u0027 Bongo Cat Hair");
            }
            if (!Core.CheckInventory("Pink Rose")) {
              Core.RegisterQuests(1489);
              while ((!Bot.ShouldStop() && !Core.CheckInventory("Magenta Dye", 35))) {
                Core.HuntMonster("Sandsea", "Cactus Creeper", "Fandango Flower", 5);
                Core.KillMonster("wanders", "r5", "Left", "Lotus Spider", "Lotus Flower", 4);
              }
              __self.Adv.BuyItem("tower", 347, "Pink Rose");
              while ((!Bot.ShouldStop() && !Core.CheckInventory(21567, 10))) {
                Core.HuntMonster("battlewedding", "Silver Knight", false);
              }
              __self.Adv.BuyItem("battlewedding", 788, "Red Rose");
            }
            if (!Core.CheckInventory("Stray Ectoplasm")) {
              while ((!Bot.ShouldStop() && !Core.CheckInventory("Fresh Ectoplasm", 15))) {
                Core.EnsureAccept(8009);
                Core.HuntMonster("vendorbooths", "Caffeine Imp", "Coffee Beans", 10);
                Core.HuntMonster("djinn", "Lamia", "Tasty Poison", 10);
                Core.HuntMonster("charredpath", "Toxic Wisteria", "Necessary Antidote");
                Core.EnsureComplete(8009);
                Bot.Wait.ForPickup("Fresh Ectoplasm");
              }
              __self.Adv.BuyItem("battleunderb", 1990, "Stray Ectoplasm");
            }
            Core.EnsureComplete(8013);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Reho\u0027s Golden Sword Hilt":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(8011);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("extinction", "Slimed Drone", "Iron II.0", 4, false);
            Core.HuntMonster("doomwood", "Doomwood Treeant", "Wood", 10);
            Core.HuntMonster("crashsite", "Dwakel Blaster", "Big Iron Bolts", 10);
            Core.HuntMonster("portalmaze", "Time Wraith", "Piece of Cake", 5);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Awethur\u0027s Accoutrements":
          __self.Adv.BuyItem("museum", 631, "Awethur\u0027s Accoutrements");
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Adam1a1Merge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
