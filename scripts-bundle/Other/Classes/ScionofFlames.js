// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/ScionofFlames.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Story/AgeOfRuin/CoreAOR.js");
if (typeof Include === "function") Include("Other/MergeShops/MagnumOpusMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/CarcossaCanteenMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/ForgeMalenoMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/FortLumaForgeMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/WarwickForestMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/RemnantsofachampionMerge.js");

var ScionofFlames = globalThis.ScionofFlames = class ScionofFlames {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get AOR() { return __singleton("CoreAOR"); }
  set AOR(_v) {}
  get MOM() { return __singleton("MagnumOpusMerge"); }
  set MOM(_v) {}
  get RoaCM() { return __singleton("RemnantsofachampionMerge"); }
  set RoaCM(_v) {}
  get WFM() { return __singleton("WarwickForestMerge"); }
  set WFM(_v) {}
  get FLF() { return __singleton("FortLumaForgeMerge"); }
  set FLF(_v) {}
  get CCM() { return __singleton("CarcossaCanteenMerge"); }
  set CCM(_v) {}
  get FMM() { return __singleton("ForgeMalenoMerge"); }
  set FMM(_v) {}
  get Dailies() { return __singleton("CoreDailies"); }
  set Dailies(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetScionofFlames();
    Core.SetOptions(false);
  }
  GetScionofFlames(rankUpClass = true) {
    let ClassName = "Scion of Flames";
    Core.Logger(`[${ClassName}] Start sequence`);
    if (Core.CheckInventory(ClassName)) {
      Core.Logger(`[Scion of Flames] Already owned`);
      if (rankUpClass) {
        this.Adv.RankUpClass(ClassName);
      }
      return;
    }
    Core.AddDrop(ClassName);
    Core.EnsureAccept(10716);
    Core.Logger("[P1] Story progression (AOR)");
    this.AOR.DoAll();
    Core.Logger("[P2] Leveling to 80");
    this.Farm.Experience(80);
    Core.Logger("[P3] YewMountains REP to Rank 10");
    this.Farm.YewMountainsREP();
    Core.Logger("[P4] Pyromancer \u0026 Flame Sigil");
    this.Dailies.Pyromancer();
    this.Adv.BuyItem("fireforge", 1142, "Flame Sigil");
    Core.Logger("[P5] mering Aleister the Dawnseeker Via MagnumOpusMerge");
    this.MOM.BuyAllMerge("Aleister the Dawnseeker");
    this.WFM.BuyAllMerge("Flame of Rubedo");
    this.FLF.BuyAllMerge("Flame of Citrinitas");
    this.CCM.BuyAllMerge("Flame of Albedo");
    this.FMM.BuyAllMerge("Flame of Maleno");
    Core.EnsureComplete(10716);
    Bot.Wait.ForDrop(ClassName);
    Bot.Wait.ForPickup(ClassName);
    if (rankUpClass) {
      this.Adv.RankUpClass(ClassName);
    }
  }
  Materials(item, quant) {
    if (Core.CheckInventory(item, quant)) {
      Core.Logger(`[MATS] Skipping ${item} (already have ${quant})`);
      return;
    }
    Core.FarmingLogger(item, quant);
    Core.AddDrop(item);
    switch (item) {
      case "Red Flame of Rubedo":
        Core.EquipClass(ClassType.Solo);
        Core.RegisterQuests((Core.IsMember ? 10689 : 10688));
        while ((!Bot.ShouldStop() && !Core.CheckInventory(item, quant))) {
          Core.KillMonster("warwickforest", "r10", "Bottom", "*", "Rubedo Flicker");
          Core.HuntMonster("warwickforest", "Idea of a Champion", "Kolr\u0027s Needle");
          Core.HuntMonster("warwickforest", "Rubedo Match", "Alkahest", 100);
          Bot.Wait.ForPickup(item);
        }
        Core.CancelRegisteredQuests();
        break;
      case "Yew Ember":
        Core.EquipClass(ClassType.Farm);
        Core.HuntMonster("warwickforest", "Rubedo Elemental", item, quant, false);
        break;
      case "Yellow Flame of Citrinitas":
        Core.EquipClass(ClassType.Solo);
        Core.RegisterQuests((Core.IsMember ? 10620 : 10619));
        while ((!Bot.ShouldStop() && !Core.CheckInventory(item, quant))) {
          Core.HuntMonster("fortluma", "Flame of Citrinitas", "Citrinitas Flicker");
          Core.HuntMonster("fortluma", "Luma Dragon Twins", "Draconic Contrasoul");
          Core.HuntMonsterMapID("fortluma", 10, "King\u0027s Yellow");
          Bot.Wait.ForPickup(item);
        }
        Core.CancelRegisteredQuests();
        break;
      case "White Flame of Albedo":
        Core.RegisterQuests((Core.IsMember ? 10424 : 10423));
        while ((!Bot.ShouldStop() && !Core.CheckInventory(item, quant))) {
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("forgealbedo", "Defensive Turret", "Corrosive Sublimate", 9);
          Core.HuntMonster("forgealbedo", "Defense Droid", "Calx", 6);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("forgealbedo", "Flame of Albedo", "Albedo Flicker");
          Bot.Wait.ForPickup(item);
        }
        Core.CancelRegisteredQuests();
        break;
      case "Black Flame of Maleno":
        Core.RegisterQuests((Core.IsMember ? 10370 : 10369));
        while ((!Bot.ShouldStop() && !Core.CheckInventory(item, quant))) {
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("mountmaleno", "Draconian Bandit", "Lapis Infernalis", 9);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("mountmaleno", "Maleno Elemental", "Plumbago", 3);
          Core.HuntMonster("mountmaleno", "Idalion", "Powder of Algaroth");
          Bot.Wait.ForPickup(item);
        }
        Core.CancelRegisteredQuests();
        break;
      case "Steel Ingot":
        Core.RegisterQuests((Core.IsMember ? 10358 : 10357));
        while ((!Bot.ShouldStop() && !Core.CheckInventory(item, quant))) {
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("thelimacity", "Flame of Maleno", "Melano Flicker");
          Core.HuntMonster("thelimacity", "Maleno Elemental", "Elemental Ferrum", 3);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("thelimacity", "Maleno Match", "Ferrum Blood", 12);
          Bot.Wait.ForPickup(item);
        }
        Core.CancelRegisteredQuests();
        break;
      case "Aiwass Diamond":
        Core.EquipClass(ClassType.Farm);
        Core.RegisterQuests((Core.IsMember ? 10387 : 10385));
        while ((!Bot.ShouldStop() && !Core.CheckInventory(item, quant))) {
          Core.KillMonster("sanctuaryaiwass", "r9", "Top", "*", "Sal Alembroth");
          Core.KillMonster("sanctuaryaiwass", "r9", "Top", "*", "Milk of Sulfur");
          Core.HuntMonster("sanctuaryaiwass", "Anima Animus Aiwass", "Aeon Dream");
        }
        Core.CancelRegisteredQuests();
        break;
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ScionofFlames();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
