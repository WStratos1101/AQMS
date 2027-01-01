// Transpiled by AQMS Roslyn AST Transpiler from Story/QueenofMonsters/Extra/BrightOak.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var BrightOak = globalThis.BrightOak = class BrightOak {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.doall();
    Core.SetOptions(false);
  }
  doall(repFarm = false) {
    if (Core.isCompletedBefore(4810)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Ælfred();
    this.AvenGreywhorl(repFarm);
    if (repFarm) {
      return;
    }
    this.FlixSpiderwhisp();
    this.LapisPart1();
    this.RavinosBrightgladePart1();
    this.RavinosBrightgladePart2();
    this.LapisPart2();
    this.RavinosBrightgladePart3();
    this.ExtraREP(true);
  }
  Ælfred() {
    if (Core.isCompletedBefore(4644)) {
      return;
    }
    Core.SendPackets(`%xt%zm%getMapItem%${Bot.Map.RoomID}%3935%`);
    Core.Sleep();
    Core.SendPackets(`%xt%zm%equipItem%${Bot.Map.RoomID}%32057%`);
    this.Story.MapItemQuest(4637, "Rivensylth", 3944);
    this.Story.KillQuest(4638, "Rivensylth", "Cave Creeper");
    this.Story.MapItemQuest(4639, "Rivensylth", 3945, 4);
    this.Story.KillQuest(4640, "Rivensylth", "Mushroom");
    if (!this.Story.QuestProgression(4641)) {
      Core.EnsureAccept(4641);
      Core.GetMapItem(3948, 4, "Rivensylth");
      Core.HuntMonster("pines", "Pine Grizzly", "Straw", 3);
      Core.EnsureComplete(4641);
    }
    this.Story.KillQuest(4642, "Rivensylth", "Cave Creeper");
    this.Story.MapItemQuest(4643, "Rivensylth", 3946);
    this.Story.KillQuest(4644, "Rivensylth", "Avada");
  }
  AvenGreywhorl(repFarm = false) {
    if (Core.isCompletedBefore(4668)) {
      return;
    }
    Core.AddDrop("Restoration of Nature Potion", "Paddylump\u0027s Elixir");
    this.Story.KillQuest(4466, "brightoak", "Bright Treeant");
    if (!this.Story.QuestProgression(4659)) {
      Core.EnsureAccept(4659);
      Core.GetMapItem(3983, 1, "elfhame");
      Core.HuntMonster("elfhame", "Ruin Stalker", "Ruin Stalker Defeated", 6);
      Core.EnsureComplete(4659);
    }
    if (!this.Story.QuestProgression(4660)) {
      Core.AddDrop("Restoration of Nature Potion");
      Core.EnsureAccept(4660);
      Core.BuyItem("sandsea", 245, "Water of Life");
      Core.KillMonster("brightoak", "r2", "Left", "Bright Treeant", "Bright Ore", 3);
      Core.KillMonster("brightoak", "r2", "Left", "Wolfwood", "Herbal Remedy", 4);
      Core.EnsureComplete(4660);
      Bot.Wait.ForPickup("Restoration of Nature Potion");
    }
    if (!this.Story.QuestProgression(4661)) {
      this.NaturePotion(1);
      this.Story.KillQuest(4661, "elfhame", "Blighted Deer ");
    }
    if (!this.Story.QuestProgression(4662)) {
      Core.EnsureAccept(4662);
      if (!Core.CheckInventory("Paddylump\u0027s Elixir")) {
        Core.AddDrop("Paddylump\u0027s Elixir");
        Core.EnsureAccept(820);
        Core.HuntMonster("cloister", "Acornent", "Wiggly Worm", 15);
        Core.HuntMonster("cloister", "Karasu", "MegaMite", 10);
        Core.EnsureComplete(820);
        Bot.Wait.ForPickup("Paddylump\u0027s Elixir");
      }
      Core.HuntMonster("elfhame", "Ruin Dweller", "Ruin Dweller Defeated", 12);
      Core.EnsureComplete(4662);
    }
    if (!this.Story.QuestProgression(4663)) {
      this.NaturePotion(2);
      Core.EnsureAccept(4663);
      Core.HuntMonster("elfhame", "Wolfrider", "Wolfrider Maimed", 4);
      Core.EnsureComplete(4663);
    }
    this.Story.KillQuest(4664, "elfhame", "Ratawampus");
    if (!this.Story.QuestProgression(4665)) {
      this.NaturePotion(3);
      Core.EnsureAccept(4665);
      Core.HuntMonster("elfhame", "Ratawampus", "Ratawampus Cleared", 2);
      Core.HuntMonster("elfhame", "Ruin Dweller", "Ruin Dweller Cleared", 3);
      Core.EnsureComplete(4665);
    }
    if (!this.Story.QuestProgression(4666)) {
      this.NaturePotion(4);
      Core.EnsureAccept(4666);
      Core.KillMonster("elfhame", "r2", "Left", "Ruin Stalker", "Ruin Stalker Contained", 6);
      Core.EnsureComplete(4666);
    }
    if (repFarm) {
      return;
    }
    this.Story.MapItemQuest(4667, "elfhame", 3984);
    if (repFarm) {
      return;
    }
    this.Story.KillQuest(4668, "elfhame", "Guardian Spirit");
  }
  FlixSpiderwhisp() {
    if (Core.isCompletedBefore(4470)) {
      return;
    }
    this.Story.KillQuest(4469, "Brightoak", "Hootbear");
    if (!this.Story.QuestProgression(4470)) {
      Core.EnsureAccept(4470);
      Core.GetMapItem(3667, 5, "Brightoak");
      Core.HuntMonster("brightoak", "Brightpool Guardian", "Brightpool Subdued", 9);
      Core.EnsureComplete(4470);
    }
  }
  LapisPart1() {
    if (Core.isCompletedBefore(4468)) {
      return;
    }
    if (!this.Story.QuestProgression(4467)) {
      Core.EnsureAccept(4467);
      Core.GetMapItem(3666, 10, "Brightoak");
      Core.HuntMonster("brightoak", "Grove Spore", "Herbal Spore", 10);
      Core.EnsureComplete(4467);
    }
    this.Story.KillQuest(4468, "Brightoak", "Twisted Goblin");
  }
  RavinosBrightgladePart1() {
    if (Core.isCompletedBefore(4700)) {
      return;
    }
    if (!this.Story.QuestProgression(4463)) {
      Core.EnsureAccept(4463);
      Core.KillMonster("brightoak", "r2", "Left", "Wolfwood", "Corrupted Fang", 2);
      Core.KillMonster("brightoak", "r3", "Left", "Hootbear", "Shriveled Claw", 4);
      Core.KillMonster("brightoak", "r6", "Left", "Tainted Earth", "Muddy Vial", 2);
      Core.EnsureComplete(4463);
    }
    this.Story.MapItemQuest(4692, "Darkheart", 4052);
    this.Story.KillQuest(4693, "Darkheart", "Mutated Leech");
    this.Story.KillQuest(4694, "Darkheart", "Mutated Leech");
    if (!this.Story.QuestProgression(4695)) {
      Core.EnsureAccept(4695);
      Core.GetMapItem(4053, 6, "Darkheart");
      Core.HuntMonster("darkheart", "Wisterrora", "Wisterrora Defeated", 5);
      Core.EnsureComplete(4695);
    }
    if (!this.Story.QuestProgression(4696)) {
      Core.EnsureAccept(4696);
      Core.GetMapItem(4054, 6, "Darkheart");
      Core.HuntMonster("darkheart", "Toxic Grove Spider", "Toxic Grove Spider Defeated", 7);
      Core.EnsureComplete(4696);
    }
    if (!this.Story.QuestProgression(4697)) {
      Core.EnsureAccept(4697);
      Core.GetMapItem(4055, 7, "Darkheart");
      Core.HuntMonster("brightoak", "Brightpool Guardian", "Brightpool Core Retrieved", 7);
      Core.EnsureComplete(4697);
    }
    if (!this.Story.QuestProgression(4698)) {
      Core.EnsureAccept(4698);
      Core.KillMonster("Darkheart", "Enter", "Spawn", "Tainted Earth", "Tainted Earth Removed", 8);
      Core.KillMonster("Darkheart", "r2", "Left", "Toxic Grove Spider", "Toxic Grove Spider Dispatched", 5);
      Core.KillMonster("Darkheart", "Enter", "Spawn", "Mutated Leech", "Mutated Leech Slain", 6);
      Core.EnsureComplete(4698);
    }
    this.Story.MapItemQuest(4699, "Darkheart", 4056);
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(4700, "Darkheart", "Gaiazor");
  }
  RavinosBrightgladePart2() {
    const __self = this;
    if (Core.isCompletedBefore(4804)) {
      return;
    }
    Core.AddDrop("Ravinos Token I", "Ravinos Token II", "Ravinos Token III", "Ravinos Token IV", "Ravinos Token V");
    Core.EquipClass(ClassType.Farm);
    this.Story.LegacyQuestManager(QuestLogic, Core.FromTo(4799, 4803));
    function QuestLogic() {
      switch (__self.Story.LegacyQuestID) {
        case 4799:
          Core.Join("Gaiazor");
          Core.GetMapItem(4204, 6);
          Bot.Wait.ForPickup("Ravinos Token I");
          break;
        case 4800:
          Core.HuntMonster("Gaiazor", "Wolfwood", "Wolfwood Slain", 4);
          Core.HuntMonster("Gaiazor", "Wisterrora", "Wisterrora Slain", 4);
          Core.HuntMonster("Gaiazor", "Tree Golem", "Tree Golem Slain", 4);
          Bot.Wait.ForPickup("Ravinos Token II");
          break;
        case 4801:
          Core.HuntMonster("Gaiazor", "Tree Golem", "Lapis\u0027 Runestones");
          Core.HuntMonster("Gaiazor", "Wolfwood", "Flix\u0027s Fertilizer");
          Core.HuntMonster("Gaiazor", "Wisterrora", "Zephyr\u0027s Toolkit");
          Bot.Wait.ForPickup("Ravinos Token III");
          break;
        case 4802:
          Core.HuntMonster("Gaiazor", "Tree Golem", "Tree Golem Roots", 5);
          Core.HuntMonster("Gaiazor", "Wisterrora", "Wisterrora Thorns", 5);
          Core.GetMapItem(4205, 5);
          Bot.Wait.ForPickup("Ravinos Token IV");
          break;
        case 4803:
          Core.HuntMonster("Darkheart", "Toxic Grove Spider", "Grove Spider Silk", 6);
          Core.HuntMonster("Bloodtusk", "Trollola Plant", "Trollola Nectar", 5);
          Core.HuntMonster("Firestorm", "Sulfur Imp", "Searbush", 2);
          Bot.Wait.ForPickup("Ravinos Token V");
          break;
      }
    }
    this.Story.MapItemQuest(4804, "Gaiazor", 4206);
  }
  LapisPart2() {
    const __self = this;
    if (Core.isCompletedBefore(4808)) {
      return;
    }
    Core.AddDrop("Lapis Token I", "Lapis Token II", "Lapis Token III");
    Core.EquipClass(ClassType.Farm);
    Core.EnsureAccept(4808);
    this.Story.LegacyQuestManager(QuestLogic, Core.FromTo(4805, 4807));
    function QuestLogic() {
      switch (__self.Story.LegacyQuestID) {
        case 4805:
          Core.HuntMonster("Gaiazor", "Wolfwood", "Wolfwood Twigs", 7);
          Core.HuntMonster("Gaiazor", "Wisterrora", "Drop of Wisterrora Ichor");
          Bot.Wait.ForPickup("Lapis Token I");
          break;
        case 4806:
          __self.Daily.SparrowsBlood(1);
          Bot.Wait.ForPickup("Lapis Token II");
          break;
        case 4807:
          Core.GetMapItem(4207, 1, "Gaiazor");
          Core.GetMapItem(4208, 1, "Gaiazor");
          Core.GetMapItem(4209, 1, "Gaiazor");
          Bot.Wait.ForPickup("Lapis Token III");
          break;
      }
    }
    this.Story.MapItemQuest(4808, "Gaiazor", 4210);
  }
  RavinosBrightgladePart3() {
    if (Core.isCompletedBefore(4810)) {
      return;
    }
    this.LapisPart2();
    this.Story.KillQuest(4809, "Gaiazor", "Nevanna");
    this.Story.KillQuest(4810, "Gaiazor", "Gaiazor");
  }
  ExtraREP(Extra = true) {
    if (!Extra) {
      return;
    }
    if (Core.isCompletedBefore(4472)) {
      return;
    }
    if (this.Daily.CheckDailyv2(4471)) {
      Core.EnsureAccept(4471);
      Core.HuntMonster("Brightoak", "Bright Treeant", "Treeant Trunk", 5);
      Core.KillMonster("Brightoak", "r8", "Spawn", "Wolfwood", "Wolfwood Fur", 7);
      Core.EnsureComplete(4471);
    }
    if (this.Daily.CheckDailyv2(4472)) {
      Core.EnsureAccept(4472);
      Core.HuntMonster("Brightoak", "Brightpool Guardian", "Disciplined Guardian", 7);
      Core.EnsureComplete(4472);
    }
  }
  NaturePotion(quant) {
    if (Core.CheckInventory("Restoration of Nature Potion", quant)) {
      return;
    }
    Core.AddDrop("Restoration of Nature Potion");
    Core.Logger("Resetting so that \u0060Nature potion\u0060 drops work ...properly?");
    Core.Join("Whitemap");
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Restoration of Nature Potion", quant))) {
      Core.EnsureAccept(4660);
      Core.BuyItem("sandsea", 245, "Water of Life");
      Core.KillMonster("brightoak", "r2", "Left", "Bright Treeant", "Bright Ore", 3);
      Core.KillMonster("brightoak", "r2", "Left", "Wolfwood", "Herbal Remedy", 4);
      Core.EnsureComplete(4660);
      Bot.Wait.ForPickup("Restoration of Nature Potion");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BrightOak();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
