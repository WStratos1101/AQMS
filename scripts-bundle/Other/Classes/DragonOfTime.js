// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/DragonOfTime.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Good/BLoD/CoreBLOD.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Darkon/CoreDarkon.js");
if (typeof Include === "function") Include("Other/Weapons/GoldenBladeOfFate.js");
if (typeof Include === "function") Include("Other/Weapons/PinkBladeofDestruction.js");
if (typeof Include === "function") Include("Story/Doomwood/CoreDoomwood.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/CoreQoM.js");
if (typeof Include === "function") Include("Story/ThroneofDarkness/CoreToD.js");
if (typeof Include === "function") Include("Story/7DeadlyDragons/Core7DD.js");
if (typeof Include === "function") Include("Other/MysteriousEgg.js");
if (typeof Include === "function") Include("Story/Summer2015AdventureMap/CoreSummer.js");
if (typeof Include === "function") Include("Story/Borgars.js");
if (typeof Include === "function") Include("Story/ElegyofMadness(Darkon)/CoreAstravia.js");

var DragonOfTime = globalThis.DragonOfTime = class DragonOfTime {
  constructor() {
    this.Extras = ["Dragon of Time Horns", "Dragon of Time Horns \u002B Ponytail", "Dragon of Time Wings \u002B Tail"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Darkon() { return __singleton("CoreDarkon"); }
  set Darkon(_v) {}
  get GBoF() { return __singleton("GoldenBladeOfFate"); }
  set GBoF(_v) {}
  get PBoD() { return __singleton("PinkBladeOfDestruciton"); }
  set PBoD(_v) {}
  get QOM() { return __singleton("CoreQOM"); }
  set QOM(_v) {}
  get TOD() { return __singleton("CoreToD"); }
  set TOD(_v) {}
  get Egg() { return __singleton("MysteriousEgg"); }
  set Egg(_v) {}
  get Coll() { return __singleton("CoreSummer"); }
  set Coll(_v) {}
  get Borgars() { return __singleton("Borgars"); }
  set Borgars(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetDoT();
    Core.SetOptions(false);
  }
  GetDoT(rankUpClass = true, doExtra = true, DotArmorOnly = false) {
    if ((doExtra ? Core.CheckInventory(this.Extras) : Core.CheckInventory("Dragon of Time"))) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(7716)) {
      Core.EnsureAccept(7716);
      Core.EquipClass(ClassType.Farm);
      Bot.Quests.UpdateQuest(4614);
      Core.KillMonster("mummies", "Enter", "Spawn", "Mummy", "Lost Hieroglyphic", 30, false);
      this.Farm.LoremasterREP(4);
      this.Adv.BuyItem("librarium", 651, "Myths of Lore");
      Core.KillMonster("timelibrary", "FrameAQ", "Left", "*", "Historia Page", 100, false);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("kingcoal", "Frost King", "Frost King\u0027s Story", false);
      Core.KillMonster("baconcatyou", "Enter", "Spawn", "*", "Your Own Memories", false, true);
      this.Story.ChainQuest(7716);
      Bot.Wait.ForPickup("*");
      Core.ToBank("Dragon of Time Helm", "Dragon of Time Ponytail");
    }
    if (!this.Story.QuestProgression(7717)) {
      Core.EnsureAccept(7717);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("dragonchallenge", "Desoloth the Final", "Desoloth\u0027s Destructive Aura", false, true);
      Bot.Quests.UpdateQuest(899);
      Core.HuntMonster("blindingsnow", "Nythera", "Nythera\u0027s Patience", false);
      Core.AddDrop("Key of Greed");
      Core.HuntMonster("greed", "Goregold", "Goregold\u0027s Luck", false, true);
      Core.HuntMonster("darkplane", "Victorious", "Victorious\u0027s Dignity", false);
      Core.KillTrigoras("Trigoras\u0027s Tenacity", 3, 2);
      this.Story.ChainQuest(7717);
      Bot.Wait.ForPickup("*");
      Core.ToBank("Dragon of Time Runes", "Dragon of Time Wings", "Dragon of Time Tail");
    }
    if (!this.Story.QuestProgression(7718)) {
      this.Farm.Experience(31);
      Core.EnsureAccept(7718);
      this.GBoF.GetGBoF();
      this.PBoD.GetPBoD();
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("underworld", "Laken", "Cross-Era Stabilizer", false);
      if (!Core.CheckInventory("Chronomancer\u0027s Codex")) {
        Core.HuntMonster("mqlesson", "Dragonoid", "Dragonoid of Hours", false);
        Core.HuntMonster("timespace", "Chaos Lord Iadoa", "Chronomancer\u0027s Codex", false);
      }
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("arena", "Timestream Rider", "Timestream String", 100, false);
      this.Story.ChainQuest(7718);
      Bot.Wait.ForPickup("*");
      Core.ToBank("Dragon of Time FangBlade", "Dual Dragon of Time FangBlades");
    }
    if (!this.Story.QuestProgression(7719)) {
      this.Farm.Experience(40);
      Core.EnsureAccept(7719);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("cathedral", "Incarnation of Time", "Time Loop Broken", false, true);
      Core.EquipClass(ClassType.Farm);
      Core.KillMonster("portalwar", "r4", "Right", "*", "Anomaly Silenced", 100, false);
      Core.HuntMonster("portalmaze", "ChronoLord", "Chronolord Stopped", 50, false);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("ubear", "Cornholio", "Is This a Wormhole?", false);
      Core.EnsureComplete(7719);
    }
    if (DotArmorOnly) {
      return;
    }
    if (!this.Story.QuestProgression(7720)) {
      this.Farm.Experience(60);
      Core.EnsureAccept(7720);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("lairdefend", "Dragon Summoner", "Dimensional Dragon Portal", 2, false);
      Core.HuntMonster("bosschallenge", "Grievous Inbunche", "Brutal Slash Studied", 10, false, true);
      Core.KillMonster("hydrachallenge", "h90", "Left", "*", "Epic Hydra Fang", 125, false);
      this.Story.ChainQuest(7720);
      Bot.Wait.ForPickup("*");
      Core.ToBank("Dragon of Time Daggers", "Dragon of Time Cleaver");
    }
    if (!this.Story.QuestProgression(7721)) {
      this.Farm.Experience(60);
      Core.EnsureAccept(7721);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("ivoliss", "Ivoliss", "Sword of Voids", false);
      Bot.Wait.ForPickup("Sword of Voids");
      this.Darkon.FarmReceipt(100);
      this.QOM.TheReshaper();
      if (!Core.CheckInventory("Semiramis Feather")) {
        Core.AddDrop("Semiramis Feather");
        Core.EquipClass(ClassType.Solo);
        Core.EnsureAccept(6286);
        Core.KillMonster("guardiantree", "r12", "Left", "Terrane");
        Core.EnsureComplete(6286);
        Bot.Wait.ForPickup("Semiramis Feather");
      }
      Core.EquipClass(ClassType.Farm);
      Core.KillMonster("aqw3d", "r13", "Bottom", "*", "Cross-Dimensional Weapons", 300, false, true);
      this.TOD.ShiftingPyramid();
      if (!Core.CheckInventory("Starlight Singularity")) {
        Core.AddDrop("Starlight Singularity");
        Core.EnsureAccept(5186);
        Core.EquipClass(ClassType.Solo);
        Core.HuntMonster("whitehole", "Mehensi Serpent", "Mehen Slain");
        Core.EnsureComplete(5186);
        Bot.Wait.ForPickup("Starlight Singularity");
      }
      this.Coll.Collector();
      this.Adv.BuyItem("collection", 325, 56815, 6448);
      this.Story.ChainQuest(7721);
      Bot.Wait.ForPickup("*");
      Core.ToBank("Ascended Dragon of Time Runes", "Runes Of Time");
    }
    if (!this.Story.QuestProgression(7722)) {
      this.Farm.Experience(65);
      Core.EnsureAccept(7722);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("moonlab", "Slime Mold", "Unyielding Slime", 300, false);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("bosschallenge", "Mutated Void Dragon", "Omnipotent Cells", 20, false, true);
      if (!Core.CheckInventory("Dragon\u0027s Plasma", 20)) {
        Core.KillArchFiendDragonLord("Dragon\u0027s Plasma", 20, false);
      }
      Core.JumpWait();
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("chaoskraken", "Chaos Kraken", "Chaotic Invertebrae", 20, false, true);
      Bot.Quests.UpdateQuest(9, 159);
      Core.HuntMonster("towerofdoom9", "Dread Fang", "Cryostatic Essence", 20, false, true);
      Core.HuntMonster("castleroof", "Ultra Chaos Dragon", "Salvaged Chaos Dragon Biomass", 20, false, true);
      this.Story.ChainQuest(7722);
      Bot.Wait.ForPickup("*");
      Core.ToBank("Dragon of Time Reaper", "Dragon of Time WingBlade");
    }
    if (!this.Story.QuestProgression(7723)) {
      this.Farm.Experience(70);
      Core.EnsureAccept(7723);
      Core.EquipClass(ClassType.Farm);
      Core.KillMonster("volcano", "r10", "Left", "Fire Imp", "Fire Essence", 3000, false);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("charredplains", "Akriloth", "Akriloth\u0027s Flametongue", 100, false, true);
      Core.HuntMonster("ultraphedra", "Ultra Phedra", "Immortal Embers", 50, false, true);
      Core.HuntMonster("thevoid", "Reaper", "Ashes from the Void Realm", 50, false, true);
      this.Story.ChainQuest(7723);
      Bot.Wait.ForPickup("*");
      Core.ToBank("Ascended Dragon of Time");
    }
    if ((!this.Story.QuestProgression(7724) || !Core.CheckInventory("Dragon of Time"))) {
      this.Farm.Experience(75);
      if (!Core.CheckInventory("Blade of Awe")) {
        this.Farm.BladeofAweREP(6, true);
      }
      Core.EnsureAccept(7724);
      this.Egg.GetMysteriousEgg();
      Core.EquipClass(ClassType.Solo);
      let chaosProgress = Bot.Flash.CallGameFunction("world.getQuestValue", 182);
      try {
        Bot.Quests.UpdateQuest(3880);
        Core.KillMonster("chaoslord", "r2", "Left", "*", "Conquered Past", false, true);
      } finally {
        Bot.Quests.UpdateQuest(chaosProgress, 182);
      }
      Bot.Quests.UpdateQuest(10, 159);
      Core.HuntMonster("towerofdoom10", "Slugbutter", "Slugbutter Trophy", 100, false, true);
      Core.EquipClass(ClassType.Dodge);
      Core.HuntMonster("icewing", "Warlord Icewing", "Icewing\u0027s Laurel", 30, false, true);
      this.Story.ChainQuest(7724);
      Bot.Wait.ForPickup("Dragon of Time");
      Bot.Wait.ForPickup("*");
      Core.ToBank("Ascended Dragon of Time Morph", "Ascended Dragon of Time Wings");
    }
    if (rankUpClass) {
      this.Adv.RankUpClass("Dragon of Time");
    }
    if (doExtra) {
      this.Borgars.StoryLine();
      this.Farm.Experience(75);
      Core.AddDrop("Burger Buns");
      Core.EquipClass(ClassType.Solo);
      Bot.Drops.Add(Array.from(((this.Extras || []).filter((x => Core.CheckInventory(x, false))) || []).map((x => x)) || []));
      for (const Item of __iter(Array.from(((Core.QuestRewards(7725) || []).filter((x => !Core.CheckInventory(x, false))) || []).map((x => x)) || []))) {
        Core.EnsureAccept(7725);
        if (!Core.CheckInventory("Borgar")) {
          while ((!Bot.ShouldStop() && !Core.CheckInventory("Burger Buns", 5))) {
            Core.EnsureAccept(7522);
            Core.HuntMonster("borgars", "Burglinster", "Burglinster Cured");
            Core.EnsureComplete(7522);
            Bot.Wait.ForPickup("Burger Buns");
          }
          Core.BuyItem("borgars", 1884, 54650, 7387);
        }
        Core.EnsureCompleteChoose(7725, this.Extras);
        Bot.Wait.ForPickup("*");
      }
      Core.ToBank("Dragon of Time Horns", "Dragon of Time Horns \u002B Ponytail", "Dragon of Time Wings \u002B Tail");
    }
  }
  DotArmor() {
    if (Core.CheckInventory("Dragon of Time Armor")) {
      return;
    }
    if (!Core.isCompletedBefore(7719)) {
      this.GetDoT(false, false, true);
    }
    this.Farm.Experience(40);
    Core.EnsureAccept(7719);
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("cathedral", "Incarnation of Time", "Time Loop Broken", false, true);
    Core.EquipClass(ClassType.Farm);
    Core.KillMonster("portalwar", "r4", "Right", "*", "Anomaly Silenced", 100, false);
    Core.HuntMonster("portalmaze", "ChronoLord", "Chronolord Stopped", 50, false);
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("ubear", "Cornholio", "Is This a Wormhole?", false);
    Core.EnsureComplete(7719);
    Bot.Wait.ForDrop("Dragon of Time Armor");
    Bot.Wait.ForPickup("Dragon of Time Armor");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DragonOfTime();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
