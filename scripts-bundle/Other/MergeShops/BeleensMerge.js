// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/BeleensMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("Legion/LegionExcercise/LegionExercise3.js");
if (typeof Include === "function") Include("Legion/LegionExcercise/LegionExercise4.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Nation/Various/TarosManslayer.js");
if (typeof Include === "function") Include("Nation/Various/PurifiedClaymoreOfDestiny.js");
if (typeof Include === "function") Include("Story/ArtixWedding.js");

var BeleensMerge = globalThis.BeleensMerge = class BeleensMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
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
  get CoreLegion() { return __singleton("CoreLegion"); }
  set CoreLegion(_v) {}
  get LegionExercise3() { return __singleton("LegionExercise3"); }
  set LegionExercise3(_v) {}
  get LegionExercise4() { return __singleton("LegionExercise4"); }
  set LegionExercise4(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get TarosManslayer() { return __singleton("TarosManslayer"); }
  set TarosManslayer(_v) {}
  get ArtixWedding() { return __singleton("ArtixWedding"); }
  set ArtixWedding(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Platinum Wings", "Fuchsia Dye", "Plague Strike Scythe", "Baby Red Dragon", "Zealith Reavers", "Great Astral Wings", "Wave Cutter", "Star Caster Staff", "Scarlet\u0027s Costume", "Infernal Dark Blade of Cruelty", "Chaos Dragonlord Helm", "Rose Aura of the Ascended", "Prismatic Dye", "Iron Dreadsaw", "Taro\u0027s Manslayer", "Dual Manslayer of Taro", "Demonhuntress Horns", "Demonhunter Horns", "DOOMFire Warrior", "Fire Imp Tail", "Unarmed", "Scarbucks Latte", "Valor High Halo", "Doge the Evil", "Shimmering Flakes", "Red Rose", "Scarbucks Espresso Cup", "Shadowslayer Armor", "ShadowSlayer Hat", "Shadow Z Hat", "Slayer\u0027s Neophyte Broadsword", "Reavers Of Good", "Slithering ShadowSlayer", "Slithering Hunter\u0027s Hat", "Slithering Hunter\u0027s Hat \u002B Locks", "Slithering Hunter\u0027s Knife", "Slayer\u0027s Wooden Pistol", "Slayer\u0027s Wooden Rifle "] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.ArtixWedding.ArtixWeddingComplete();
    this.Adv.StartBuyAllMerge("tower", 347, findIngredients, buyOnlyThis, buyMode);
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
        case "Platinum Wings":
          __self.Adv.BuyItem("Castle", 88, req.Name);
          break;
        case "Fuchsia Dye":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop("Magenta Dye");
          if (Core.IsMember) {
            Core.RegisterQuests(1491);
            while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
              Core.HuntMonster("DarkoviaForest", "Lich Of The Stone", "Garnet Gem", 2);
              Core.HuntMonster("Cornelis", "Gargoyle", "Spinel Gem", 6);
            }
            Core.CancelRegisteredQuests();
          } else {
            Core.RegisterQuests(1489);
            while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
              Core.HuntMonster("Sandsea", "Cactus Creeper", "Fandango Flower", 5);
              Core.KillMonster("wanders", "r5", "Left", "Lotus Spider", "Lotus Flower", 4);
            }
            Core.CancelRegisteredQuests();
          }
          break;
        case "Plague Strike Scythe":
          __self.Adv.BuyItem("ShadowFall", 89, req.Name);
          break;
        case "Baby Red Dragon":
          __self.Adv.BuyItem("AriaPet", 12, req.Name);
          break;
        case "Zealith Reavers":
          Core.FarmingLogger(req.Name, quant);
          __self.LegionExercise3.Exercise(["Judgement Hammer", "Legion Token"]);
          __self.LegionExercise4.Exercise(["Judgement Scythe", "Legion Token"]);
          __self.CoreLegion.FarmLegionToken(50);
          __self.Adv.BuyItem("Underworld", 238, req.Name);
          break;
        case "Great Astral Wings":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("Elemental", "Mana Falcon", req.Name, false);
          break;
        case "Wave Cutter":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("Pirates", "Shark Bait", req.Name, false);
          break;
        case "Star Caster Staff":
          __self.Adv.BuyItem("Castle", 48, req.Name);
          break;
        case "Scarlet\u0027s Costume":
          __self.Adv.BuyItem("Sleuthhound", 65, req.Name);
          break;
        case "Infernal Dark Blade of Cruelty":
          __self.Adv.BuyItem("Battleon", 10, req.Name);
          break;
        case "Chaos Dragonlord Helm":
          Core.EquipClass(ClassType.Solo);
          Core.KillVath(req.Name, false);
          break;
        case "Rose Aura of the Ascended":
          Core.Logger(`${req.Name} is seasonal AC item and only available Beleen's Birthday event.`);
          __self.Adv.BuyItem(Bot.Map.Name(), 1966, req.Name);
          break;
        case "Prismatic Dye":
          __self.Adv.BuyItem("Tower", 1966, req.Name);
          break;
        case "Iron Dreadsaw":
          Core.FarmingLogger(req.Name, quant);
          if (!Core.CheckInventory("Raw Dreadsaw")) {
            __self.Nation.ApprovalAndFavor(10, 0);
            __self.Nation.FarmDiamondofNulgath(5);
            __self.Nation.FarmTaintedGem(10);
            __self.Adv.BuyItem("ArchPortal", 1211, "Raw Dreadsaw");
          }
          __self.Nation.ApprovalAndFavor(40, 20);
          __self.Nation.FarmGemofNulgath(10);
          __self.Adv.BuyItem("ArchPortal", 1211, req.Name);
          break;
        case "Taro\u0027s Manslayer":
          __self.TarosManslayer.GuardianTaro(true);
          break;
        case "Dual Manslayer of Taro":
          if (Core.IsMember) {
            Core.FarmingLogger(req.Name, quant);
            Core.EquipClass(ClassType.Farm);
            Core.RegisterQuests(625);
            while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
              __self.TarosManslayer.GuardianTaro(true);
              __self.Nation.FarmDiamondofNulgath(7);
              __self.Nation.FarmDarkCrystalShard(13);
              __self.Nation.FarmTaintedGem(13);
              __self.Nation.FarmUni13(1);
              __self.Nation.FarmVoucher(true);
              Core.HuntMonster("Underworld", "Undead Bruiser", "Undead Bruiser Rune");
              Bot.Wait.ForPickup(req.Name);
            }
            Core.CancelRegisteredQuests();
          } else {
            Core.Logger(`"${req.Name}" requires Membership to obtain`);
          }
          break;
        case "Demonhuntress Horns":
          if ((!Core.CheckInventory("Blindfolded Pink Demonhuntress Horns") || !Core.CheckInventory("Pink Demonhuntress Horns"))) {
            Core.Logger(`${req.Name} is pseudo-Rare, you don't have the Rare item to merge this material`);
            return;
          }
          __self.Adv.BuyItem("Curio", 1070, req.Name);
          break;
        case "Demonhunter Horns":
          if ((!Core.CheckInventory("Blindfolded Pink Demonhunter Horns") || !Core.CheckInventory("Pink Demonhunter Horns"))) {
            Core.Logger(`${req.Name} is pseudo-Rare, you don't have the Rare item to merge this material`);
            return;
          }
          if (Core.CheckInventory("Blindfolded Pink Demonhunter Horns")) {
            __self.Adv.BuyItem("Curio", 1214, req.Name);
          } else {
            __self.Adv.BuyItem("Curio", 52, req.Name);
          }
          break;
        case "DOOMFire Warrior":
          if (!Core.HasAchievement(19, "ip6")) {
            Core.Logger(`"${req.Name}" is Special Offer item, You need to have 200k Acs achievment badge`);
          } else {
            __self.Adv.BuyItem("Battleon", 1306, req.Name);
          }
          break;
        case "Fire Imp Tail":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("Mobius", "Fire Imp", req.Name, false);
          break;
        case "Unarmed":
          __self.Adv.BuyItem(Bot.Map.Name(), 1536, req.Name);
          break;
        case "Scarbucks Latte":
          Core.Logger(`"${req.Name}" is Member & Seasonal item`);
          __self.Adv.BuyItem("FearFeast", 1190, req.Name);
          break;
        case "Valor High Halo":
          if ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.Logger(`${req.Name} is acquired from 'Open Treasure Chests! quest from Twilly`);
            return;
          }
          break;
        case "Doge the Evil":
          if (Core.IsMember) {
            Core.FarmingLogger(req.Name, quant);
            Core.EquipClass(ClassType.Farm);
            while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
              Core.EnsureAccept(2951);
              Core.HuntMonster("Ruins", "Dark Elemental", "Souls of the Destroyed", 15);
              Core.HuntMonster("bludrut4", "Shadow Serpent", "Shadow Essence", 4);
              Core.HuntMonster("GreenguardWest", "Black Knight", "Black Metal Armor");
              Core.EnsureComplete(2951, req.ID);
            }
          } else {
            Core.Logger(`"${req.Name}" requires Membership to obtain`);
          }
          break;
        case "Shimmering Flakes":
          __self.Adv.BuyItem("BlindingSnow", 236, req.Name);
          break;
        case "Red Rose":
          Core.FarmingLogger(req.Name, quant);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("BattleWedding", "EbilCorp Ninja", "Love Token", 10, false);
          }
          __self.Adv.BuyItem("ArtixWedding", 788, req.Name);
          break;
        case "Scarbucks Espresso Cup":
          Core.Logger(`"${req.Name}" is Member & Seasonal item`);
          __self.Adv.BuyItem("FearFeast", 1190, req.Name);
          break;
        case "Shadowslayer Armor":
          __self.Adv.BuyItem("DarkoviaForest ", 138, req.Name);
          break;
        case "ShadowSlayer Hat":
        case "Shadow Z Hat":
          __self.Adv.BuyItem("DarkoviaForest ", 138, req.Name);
          break;
        case "Reavers Of Good":
          Core.FarmingLogger(req.Name, quant);
          Core.KillMonster("BrightFortress", "Fortress2", "Bottom", "*", "Mirror Token", 35, false);
          __self.Adv.BuyItem("BrightFortress", 795, req.Name);
          break;
        case "Slayer\u0027s Neophyte Broadsword":
        case "Slithering ShadowSlayer":
        case "Slithering Hunter\u0027s Hat":
        case "Slithering Hunter\u0027s Hat \u002B Locks":
        case "Slayer\u0027s Wooden Pistol":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("DarkoviaForest", "Lich of the Stone", req.Name, false);
          break;
        case "Slithering Hunter\u0027s Knife":
        case "Slayer\u0027s Wooden Rifle":
          if (Core.IsMember) {
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("DarkoviaForest", "Lich of the Stone", req.Name, false);
          } else {
            Core.Logger(`"${req.Name}" requires Membership to obtain`);
          }
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BeleensMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
