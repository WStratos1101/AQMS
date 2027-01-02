// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/PrimeFiendShard.cs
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
if (typeof Include === "function") Include("Nation/Various/ArchfiendDeathLord.js");
if (typeof Include === "function") Include("Nation/MergeShops/VoidChasmMerge.js");
if (typeof Include === "function") Include("Story/Nation/VoidChasm.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");
if (typeof Include === "function") Include("Nation/MergeShops/NationMerge.js");
if (typeof Include === "function") Include("Nation/NationLoyaltyRewarded.js");
if (typeof Include === "function") Include("Story/Legion/DarkWarLegionandNation.js");

var PrimeFiendShard = globalThis.PrimeFiendShard = class PrimeFiendShard {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Originul() { return __singleton("Originul_Story"); }
  set Originul(_v) {}
  get VHL() { return __singleton("CoreVHL"); }
  set VHL(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get VoidRefugeMerge() { return __singleton("VoidRefugeMerge"); }
  set VoidRefugeMerge(_v) {}
  get TempleDelveMerge() { return __singleton("TempleDelveMerge"); }
  set TempleDelveMerge(_v) {}
  get DirtlickersMerge() { return __singleton("DirtlickersMerge"); }
  set DirtlickersMerge(_v) {}
  get VoidPaladin() { return __singleton("VoidPaladin"); }
  set VoidPaladin(_v) {}
  get NulgathDiamondMerge() { return __singleton("NulgathDiamondMerge"); }
  set NulgathDiamondMerge(_v) {}
  get VoidSpartan() { return __singleton("VoidSpartan"); }
  set VoidSpartan(_v) {}
  get SwirlingTheAbyss() { return __singleton("SwirlingTheAbyss"); }
  set SwirlingTheAbyss(_v) {}
  get TradingandStuffSingle() { return __singleton("TradingandStuffSingle"); }
  set TradingandStuffSingle(_v) {}
  get VoidAvengerScythe() { return __singleton("VoidAvengerScythe"); }
  set VoidAvengerScythe(_v) {}
  get NulgathDemandsWork() { return __singleton("NulgathDemandsWork"); }
  set NulgathDemandsWork(_v) {}
  get ArchfienddDeathLord() { return __singleton("ArchfiendDeathLord"); }
  set ArchfienddDeathLord(_v) {}
  get WrathofNulgath() { return __singleton("WrathofNulgath"); }
  set WrathofNulgath(_v) {}
  get DilligasMerge() { return __singleton("DilligasMerge"); }
  set DilligasMerge(_v) {}
  get VoidChasmMerge() { return __singleton("VoidChasmMerge"); }
  set VoidChasmMerge(_v) {}
  get NationMerge() { return __singleton("NationMerge"); }
  set NationMerge(_v) {}
  ScriptMain(Bot) {
    for (let questId = 9555; (questId <= 9559); questId++) {
      let quest = Core.InitializeWithRetries((() => Core.EnsureLoad(questId)));
      if ((quest != null)) {
        for (const item of __iter(quest.Requirements)) {
          (Core.BankingBlackList.push(item.Name));
        }
      }
    }
    Core.SetOptions();
    this.Storyline();
    Core.SetOptions(false);
  }
  Storyline() {
    if (Core.isCompletedBefore(9559)) {
      return;
    }
    Core.Logger("If you\u0027re going to use insingias for the roents, please do so before starting the script, as it will stop otherwise if dont have them.");
    this.VHL.GetVHL();
    this.VHL.VHLChallenge(10);
    this.VoidChasmMerge.BuyAllMerge("Prime Fiend Shard");
    Core.Unbank("Prime Fiend Shard");
    if (!this.Story.QuestProgression(9555)) {
      Core.EnsureAccept(9555);
      if (!Core.CheckInventory("Dual Dragonbone Axe of Nulgath")) {
        Core.AddDrop("Dual Dragonbone Axe of Nulgath");
        Core.Logger("Farming Dual Dragonbone Axe of Nulgath.");
        Core.EnsureAccept(629);
        this.Nation.FarmUni13(1);
        this.Nation.FarmTaintedGem(13);
        this.Nation.FarmDarkCrystalShard(13);
        this.Nation.FarmDiamondofNulgath(13);
        this.Nation.Supplies(this.Nation.Uni(21));
        Core.HuntMonster("evilmarsh", "Tainted Elemental", "Tainted Rune of Evil", false);
        Core.EnsureComplete(629);
      }
      this.Nation.FarmUni13(13);
      this.Nation.EssenceofNulgath(20);
      this.TempleDelveMerge.BuyAllMerge("Void Nation Caster");
      this.DirtlickersMerge.BuyAllMerge("Iron Dreadsaw");
      this.Nation.FarmDiamondofNulgath(20);
      this.Adv.BuyItem("shadowblast", 1206, "Nation Soulstealer", 1, 3615, 1);
      let quest = Core.InitializeWithRetries((() => Core.EnsureLoad(9555)));
      for (const Item of __iter(quest.Requirements)) {
        while ((!Bot.ShouldStop() && !Core.CheckInventory(Item.ID))) {
          Core.Unbank(Item.ID);
          Core.Sleep();
        }
      }
      Core.EnsureComplete(9555);
    }
    if (!this.Story.QuestProgression(9556)) {
      Core.EnsureAccept(9556);
      this.Nation.EssenceofNulgath(40);
      this.NulgathDiamondMerge.BuyAllMerge("Abyssal Priest of Nulgath");
      this.NulgathDiamondMerge.BuyAllMerge("Storm Knight");
      this.VoidPaladin.DeeperandDeeperintoDarkness();
      this.VoidSpartan.GetSpartan("Void Spartan");
      let quest = Core.InitializeWithRetries((() => Core.EnsureLoad(9556)));
      for (const Item of __iter(quest.Requirements)) {
        while ((!Bot.ShouldStop() && !Core.CheckInventory(Item.ID))) {
          Core.Unbank(Item.ID);
          Core.Sleep();
        }
      }
      Core.EnsureComplete(9556);
    }
    if (!this.Story.QuestProgression(9557)) {
      Core.EnsureAccept(9557);
      this.SwirlingTheAbyss.STA("Void Soul of Nulgath");
      this.TradingandStuffSingle.ArchFiendEnchantedOrbs();
      this.NulgathDiamondMerge.BuyAllMerge("Blood Ranger");
      this.VoidRefugeMerge.BuyAllMerge("Envenomed Edge of Nulgath");
      this.Nation.EssenceofNulgath(60);
      let quest = Core.InitializeWithRetries((() => Core.EnsureLoad(9557)));
      for (const Item of __iter(quest.Requirements)) {
        while ((!Bot.ShouldStop() && !Core.CheckInventory(Item.ID))) {
          Core.Unbank(Item.ID);
          Core.Sleep();
        }
      }
      Core.EnsureComplete(9557);
    }
    if (!this.Story.QuestProgression(9558)) {
      Core.EnsureAccept(9558);
      this.VoidAvengerScythe.SkewsQuests();
      this.NulgathDemandsWork.NDWQuest(["Doomblade of Destruction"]);
      this.ArchfienddDeathLord.GetArm(true, ArchfiendDeathLord.RewardChoice.Archfiend_DeathLord);
      this.WrathofNulgath.GetSword();
      this.DilligasMerge.BuyAllMerge("Ancient Shogun Armor");
      let quest = Core.InitializeWithRetries((() => Core.EnsureLoad(9558)));
      for (const Item of __iter(quest.Requirements)) {
        while ((!Bot.ShouldStop() && !Core.CheckInventory(Item.ID))) {
          Core.Unbank(Item.ID);
          Core.Sleep();
        }
      }
      Core.EnsureComplete(9558);
    }
    if (!this.Story.QuestProgression(9559)) {
      Core.EnsureAccept(9559);
      if (Core.CheckInventory(this.Nation.CragName)) {
        Core.Logger("Prefarming max diamonds for BG and U13 excahnges");
        this.Nation.FarmDiamondofNulgath(1000);
        this.Nation.FarmTotemofNulgath(60);
        this.Nation.FarmBloodGem(100);
        this.Nation.FarmUni13(13);
        this.Nation.FarmDiamondofNulgath(1000);
        this.Nation.FarmTaintedGem(750);
        this.Nation.FarmDarkCrystalShard(400);
        this.Nation.FarmGemofNulgath(300);
      } else {
        this.Nation.FarmUni13(13);
        this.Nation.FarmTaintedGem(750);
        this.Nation.FarmDarkCrystalShard(400);
        this.Nation.FarmDiamondofNulgath(1000);
        this.Nation.FarmTotemofNulgath(60);
        this.Nation.FarmGemofNulgath(300);
        this.Nation.FarmBloodGem(100);
      }
      if (Core.CheckInventory("Roentgenium of Nulgath", 10)) {
        let quest = Core.InitializeWithRetries((() => Core.EnsureLoad(9559)));
        Core.Unbank(Array.from((Core.EnsureLoad(8916).Requirements || []).map((x => x.ID)) || []));
        Core.EnsureComplete(9559);
      } else {
        Core.Logger(`Not enough Roents ${Bot.Inventory.GetQuantity("Roentgenium of Nulgath")} / 10`);
      }
    }
    let filteredReceipts = Array.from((this.Nation.Receipt || []).filter((item => !String(item || "").toLowerCase().startsWith(String("Unidentified" || "").toLowerCase()))) || []);
    Core.ToBank(filteredReceipts);
    Core.ToBank(this.Nation.tercessBags);
    Core.ToBank(this.Nation.bagDrops);
    Core.ToBank(this.Nation.SuppliesRewards);
    Core.ToBank(this.Nation.SwindlesReturnRewards);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new PrimeFiendShard();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
