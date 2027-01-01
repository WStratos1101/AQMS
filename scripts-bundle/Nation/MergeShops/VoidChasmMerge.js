// Transpiled by AQMS Roslyn AST Transpiler from Nation/MergeShops/VoidChasmMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Nation/VHL/CoreVHL.js");
if (typeof Include === "function") Include("Story/Nation/VoidRefuge.js");
if (typeof Include === "function") Include("Nation/MergeShops/VoidRefugeMerge.js");
if (typeof Include === "function") Include("Nation/AssistingCragAndBamboozle[Mem].js");
if (typeof Include === "function") Include("Story/Nation/Originul.js");
if (typeof Include === "function") Include("Seasonal/StaffBirthdays/Nulgath/TempleDelve.js");
if (typeof Include === "function") Include("Seasonal/StaffBirthdays/Nulgath/TempleSiege.js");
if (typeof Include === "function") Include("Seasonal/StaffBirthdays/Nulgath/TempleDelveMerge.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Good/BLOD/CoreBLOD.js");
if (typeof Include === "function") Include("Nation/Various/TheLeeryContract[Member].js");
if (typeof Include === "function") Include("Nation/Various/JuggernautItems.js");
if (typeof Include === "function") Include("Nation/Various/VoidPaladin.js");
if (typeof Include === "function") Include("Evil/NSoD/CoreNSOD.js");
if (typeof Include === "function") Include("Evil/SDKA/CoreSDKA.js");
if (typeof Include === "function") Include("Other/Classes/Necromancer.js");
if (typeof Include === "function") Include("Nation/MergeShops/NulgathDiamondMerge.js");
if (typeof Include === "function") Include("Nation/Various/DragonBlade[mem].js");
if (typeof Include === "function") Include("Nation/Various/TarosManslayer.js");
if (typeof Include === "function") Include("Nation/Various/PurifiedClaymoreOfDestiny.js");
if (typeof Include === "function") Include("Nation/Various/VoidSpartan.js");
if (typeof Include === "function") Include("Story/Nation/Fiendshard.js");
if (typeof Include === "function") Include("Nation/Various/SwirlingTheAbyss.js");
if (typeof Include === "function") Include("Hollowborn/TradingandStuff(single).js");
if (typeof Include === "function") Include("Hollowborn/CoreHollowborn.js");
if (typeof Include === "function") Include("Nation/EmpoweringItems.js");
if (typeof Include === "function") Include("Other/Weapons/VoidAvengerScythe.js");
if (typeof Include === "function") Include("Nation/AFDL/NulgathDemandsWork.js");
if (typeof Include === "function") Include("Nation/AFDL/WillpowerExtraction.js");
if (typeof Include === "function") Include("Nation/Various/GoldenHanzoVoid.js");
if (typeof Include === "function") Include("Nation/MergeShops/DilligasMerge.js");
if (typeof Include === "function") Include("Nation/MergeShops/DirtlickersMerge.js");
if (typeof Include === "function") Include("Other/Weapons/WrathofNulgath.js");
if (typeof Include === "function") Include("Story/Legion/DarkWarLegionandNation.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");
if (typeof Include === "function") Include("Story/Nation/VoidChasm.js");
if (typeof Include === "function") Include("Nation/Various/ArchfiendDeathLord.js");

var VoidChasmMerge = globalThis.VoidChasmMerge = class VoidChasmMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get VoidChasm() { return __singleton("VoidChasm"); }
  set VoidChasm(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Void Remnant", "Tainted Gem", "Essence of Nulgath"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.VoidChasm.Storyline();
    this.Adv.StartBuyAllMerge("voidchasm", 2410, findIngredients, buyOnlyThis, buyMode);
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
        case "Void Remnant":
          Core.FarmingLogger(req.Name, quant);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.AddDrop("Void Remnant");
            Core.EnsureAccept(9553);
            Core.EquipClass(ClassType.Solo);
            Core.KillMonster("voidchasm", "r10", "Left", "Carcano", "Carcano\u0027s Teratoma");
            Core.KillMonster("voidchasm", "r9", "Left", "Carnage", "Bloodied Chainlink");
            Core.EquipClass(ClassType.Farm);
            Core.KillMonster("voidchasm", "r7", "Left", "The Hushed", "Defunct Seal of Approval", 6);
            Core.EnsureComplete(9553);
            Bot.Wait.ForPickup(req.Name);
          }
          break;
        case "Tainted Gem":
          __self.Nation.FarmTaintedGem(quant);
          break;
        case "Essence of Nulgath":
          __self.Nation.EssenceofNulgath(quant);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new VoidChasmMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
