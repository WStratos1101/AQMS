// Transpiled by AQMS Roslyn AST Transpiler from Story/QueenofMonsters/CoreQOM.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");

var CoreQOM = globalThis.CoreQOM = class CoreQOM {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    Core.RunCore();
  }
  CompleteEverything() {
    this.aTheftofLight();
    this.DoomwoodPaladinsTrial();
    this.DarkoviaDarkDiaspora();
    this.ShadowfallDarknessRising();
    this.SwordhavenTheNewWorld();
    this.TheDestroyer();
    this.TheReshaper();
    this.TheBook();
    this.TheQueensSecrets();
  }
  aTheftofLight() {
    if (Core.isCompletedBefore(5387)) {
      return;
    }
    this.Story.PreLoad(this);
    Core.AddDrop(31052);
    if (!this.Story.QuestProgression(4495)) {
      Core.EnsureAccept(4495);
      Core.GetMapItem(3698, 1, "celestialrealm");
      Core.HuntMonster("celestialrealm", "Celestial Bird of Paradise", "Golden Grain", 1);
      Core.HuntMonster("celestialrealm", "Fallen Knight", "Bright Flower Seed", 10);
      Core.EnsureComplete(4495);
    }
    if (!this.Story.QuestProgression(4496)) {
      Core.BuyItem("embersea", 1100, "Basic Guard Potion", 10);
    }
    this.Story.KillQuest(4496, "celestialrealm", ["Celestial Bird of Paradise", "Fallen Knight"]);
    this.Story.MapItemQuest(4497, "celestialrealm", 3696);
    if (!this.Story.QuestProgression(4498)) {
      Core.AddDrop("Dwakel Decoder");
      Core.GetMapItem(106, 1, "crashsite");
      Core.EnsureAccept(4498);
      Core.HuntMonster("celestialrealm", "Infernal Knight", "Map of Lore", 1);
      Core.EnsureComplete(4498);
    }
    this.Story.MapItemQuest(4499, "celestialrealm", 3693);
    if (!this.Story.QuestProgression(4500)) {
      Core.EnsureAccept(4500);
      Core.GetMapItem(3694, 3, "lostruins");
      Core.HuntMonster("lostruins", "Underworld Hound", "Underworld Hound Defeated", 5);
      Core.EnsureComplete(4500);
    }
    this.Story.KillQuest(4501, "lostruins", "Fallen Knight");
    if (!this.Story.QuestProgression(4502)) {
      Core.EnsureAccept(4502);
      Core.HuntMonster("lostruins", "Underworld Hound", "Clue 1");
      Core.HuntMonster("lostruins", "Infernal Imp", "Clue 2");
      Core.HuntMonster("lostruins", "Fallen Knight", "Clue 3");
      Core.KillMonster("lostruins", "r5", "Left", "Infernal Knight", "Clue 4");
      Core.EnsureComplete(4502);
    }
    if (!this.Story.QuestProgression(4503)) {
      Core.EnsureAccept(4503);
      this.Farm.FishingREP(2);
      if (!Core.CheckInventory("Holy Oil")) {
        Core.BuyItem("fishing", 356, "Holy Oil");
      }
      Core.HuntMonsterMapID("lostruins", 8, "Cage Key");
      Core.EnsureComplete(4503);
      Bot.Wait.ForPickup(31052);
    }
    if (!this.Story.QuestProgression(4504)) {
      Core.EnsureAccept(4504);
      if (!Core.CheckInventory("Potent Guard Potion", 10)) {
        Core.BuyItem("embersea", 1100, "Potent Guard Potion", 10);
      }
      Core.HuntMonster("lostruins", "Fallen Knight", "Infernal Enemy Defeated", 15);
      Core.EnsureComplete(4504);
    }
    if (!this.Story.QuestProgression(4505)) {
      Core.EnsureAccept(4505);
      Core.HuntMonster("lostruins", "Fallen Knight", "Brimstone-Stained Gauntlet", 5);
      Core.HuntMonster("lostruins", "Underworld Hound", "Onyx Spike", 3);
      Core.GetMapItem(3697, 5, "lostruins");
      Core.EnsureComplete(4505);
    }
    if (!Core.CheckInventory(31052)) {
      Core.EnsureAccept(4503);
      this.Farm.FishingREP(2);
      if (!Core.CheckInventory("Holy Oil")) {
        Core.BuyItem("fishing", 356, "Holy Oil");
      }
      Core.HuntMonsterMapID("lostruins", 8, "Cage Key");
      Core.EnsureComplete(4503);
      Bot.Wait.ForPickup(31052);
    }
    this.Story.MapItemQuest(4506, "lostruins", 3695);
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(4507, "lostruins", "Infernal Warlord");
    this.Story.KillQuest(4509, "lostruinswar", "Infernal Imp");
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(4508, "lostruinswar", "Diabolical Warlord");
    if (!this.Story.QuestProgression(5374)) {
      Core.EnsureAccept(5374);
      Core.HuntMonster("infernalspire", "Fallen Knight", "Fallen Knight Slain", 8);
      Core.HuntMonster("infernalspire", "Underworld Hound", "Underworld Hound Slain", 8);
      Core.EnsureComplete(5374);
    }
    if (!this.Story.QuestProgression(5375)) {
      Core.EnsureAccept(5375);
      Core.GetMapItem(4729, 1, "infernalspire");
      Core.GetMapItem(4730, 1, "infernalspire");
      Core.KillMonster("infernalspire", "r2", "Left", "Fallen Knight", "Celestial Silk", 1);
      Core.HuntMonster("infernalspire", "Underworld Hound", "Torn Feathers", 1);
      Core.EnsureComplete(5375);
    }
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(5376, "infernalspire", "Helzekiel");
    if (!this.Story.QuestProgression(5377)) {
      Core.EnsureAccept(5377);
      Core.KillMonster("infernalspire", "r7", "Left", "Dungeon Fiend", "Infernal Key", 6);
      Core.KillMonster("infernalspire", "r7", "Left", "Dungeon Fiend", "Dungeon Fiend Slain", 6);
      Core.KillMonster("infernalspire", "r7", "Left", "Infernal Hound", "Infernal Hound Slain", 6);
      Core.EnsureComplete(5377);
    }
    this.Story.MapItemQuest(5378, "infernalspire", 4731, 6);
    if (!this.Story.QuestProgression(5379)) {
      Core.EnsureAccept(5379);
      Core.GetMapItem(4732, 6, "infernalspire");
      Core.HuntMonster("infernalspire", "Dungeon Fiend", "Celestial Energy", 6);
      Core.EnsureComplete(5379);
    }
    this.Story.KillQuest(5380, "infernalspire", "Garvodeus");
    if (!this.Story.QuestProgression(5381)) {
      Core.EnsureAccept(5381);
      Core.KillMonster("infernalspire", "r13", "Left", "Fallen Knight", "Override Code");
      Core.KillMonster("infernalspire", "r13", "Left", "Fallen Knight", "Fallen Knight Slain", 6);
      Core.HuntMonster("infernalspire", "Infernal Imp", "Infernal Imp Slain", 6);
      Core.EnsureComplete(5381);
    }
    this.Story.MapItemQuest(5382, "infernalspire", 4733);
    this.Story.MapItemQuest(5383, "infernalspire", 4734, 4);
    this.Story.KillQuest(5384, "infernalspire", "Azkorath");
    if (!this.Story.QuestProgression(5385)) {
      Core.EnsureAccept(5385);
      Core.HuntMonster("infernalspire", "Infernal Knight", "Infernal Knight Slain", 8);
      Core.HuntMonster("infernalspire", "Grievous Fiend", "Grievous Fiend Slain", 8);
      Core.EnsureComplete(5385);
    }
    this.Story.MapItemQuest(5386, "infernalspire", 4735);
    this.Story.KillQuest(5387, "infernalspire", "Malxas");
  }
  DoomwoodPaladinsTrial() {
    if (Core.isCompletedBefore(5416)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(5404)) {
      Core.EnsureAccept(5404);
      if (!Core.CheckInventory("Blessed Coffee of the Lightguard")) {
        Core.AddDrop("Blessed Coffee of the Lightguard");
        Core.EnsureAccept(5405);
        Core.HuntMonster("sandsea", "Oasis Monkey", "Pally Luwak Beans");
        Core.EnsureComplete(5405);
      }
      Core.EnsureComplete(5404);
    }
    this.Story.KillQuest(5406, "doompally", "Doomwood Ectomancer");
    this.Story.KillQuest(5407, "doompally", "Doomwood Soldier");
    this.Story.KillQuest(5408, "doompally", "Doomwood Ectomancer");
    this.Story.MapItemQuest(5409, "doompally", 4758);
    if (!this.Story.QuestProgression(5410)) {
      Core.EnsureAccept(5410);
      Core.GetMapItem(4759, 5, "doompally");
      Core.HuntMonster("doompally", "Doomwood Bonemuncher", "Thicket Monsters Slain", 8);
      Core.EnsureComplete(5410);
    }
    this.Story.MapItemQuest(5411, "doompally", 4761);
    this.Story.MapItemQuest(5411, "doompally", 4760, 6);
    this.Story.KillQuest(5412, "doompally", "Doomwood Treeant");
    this.Story.KillQuest(5413, "doompally", "Doomwood Ectomancer");
    this.Story.KillQuest(5414, "doompally", "Doomwood Bonemuncher");
    this.Story.MapItemQuest(5415, "doompally", 4762);
    this.Story.KillQuest(5416, "doompally", "Skeletal Subjugator");
  }
  DarkoviaDarkDiaspora() {
    if (Core.isCompletedBefore(5503)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(5487)) {
      Core.EnsureAccept(5487);
      Core.HuntMonster("darkoviainvasion", "Underworld Hound", "Underworld Hound Slain", 5);
      Core.HuntMonster("darkoviainvasion", "Infernal Imp", "Infernal Imp Slain", 5);
      Core.EnsureComplete(5487);
    }
    this.Story.MapItemQuest(5488, "DarkoviaInvasion", 4905, 6);
    this.Story.KillQuest(5489, "DarkoviaInvasion", "Grievous Fiend");
    this.Story.MapItemQuest(5490, "SafiriaInvasion", 4904);
    if (!this.Story.QuestProgression(5491)) {
      Core.EnsureAccept(5491);
      Core.HuntMonster("safiriainvasion", "Fallen Knight", "Fallen Knights Slain", 5);
      Core.HuntMonster("safiriainvasion", "Infernal Knight", "Infernal Knights Slain", 5);
      Core.EnsureComplete(5491);
    }
    this.Story.MapItemQuest(5492, "SafiriaInvasion", 4895, 6);
    this.Story.MapItemQuest(5492, "SafiriaInvasion", 4896);
    this.Story.MapItemQuest(5493, "SafiriaInvasion", 4897, 9);
    if (!this.Story.QuestProgression(5494)) {
      Core.EnsureAccept(5494);
      Core.GetMapItems([[4898, 1], [4899, 1]], "SafiriaInvasion");
      Core.HuntMonster("safiriainvasion", "Blood Maggot", "Maggot Blood", 6);
      Core.EnsureComplete(5494);
    }
    this.Story.KillQuest(5495, "SafiriaInvasion", "Ma\u0027alech");
    this.Story.MapItemQuest(5496, "LycanInvasion", 4900);
    if (!this.Story.QuestProgression(5497)) {
      Core.EnsureAccept(5497);
      Core.HuntMonster("lycaninvasion", "Infernal Knight", "Celestial Spear", 6);
      Core.HuntMonster("lycaninvasion", "Fallen Knight", "Celestial Lightblade", 6);
      Core.EnsureComplete(5497);
    }
    this.Story.KillQuest(5498, "LycanInvasion", "Dire Wolf");
    this.Story.MapItemQuest(5499, "LycanInvasion", 4901);
    this.Story.MapItemQuest(5499, "LycanInvasion", 4903, 6);
    this.Story.KillQuest(5500, "LycanInvasion", "Lord Balax\u0027el");
    if (!this.Story.QuestProgression(5501)) {
      Core.EnsureAccept(5501);
      Core.GetMapItem(4902, 1, "SafiriaInvasion");
      Core.HuntMonster("safiriainvasion", "Fallen Knight", "Infernals Slain", 5);
      Core.EnsureComplete(5501);
    }
    if (!this.Story.QuestProgression(5502)) {
      Core.EnsureAccept(5502);
      Core.HuntMonster("safiriainvasion", "Shadow Imp", "Shadow Imp Slain", 8);
      Core.HuntMonster("safiriainvasion", "Revenant", "Revenant Slain", 8);
      Core.EnsureComplete(5502);
    }
    this.Story.KillQuest(5503, "SafiriaInvasion", "Noddharath");
  }
  ShadowfallDarknessRising() {
    if (Core.isCompletedBefore(5557)) {
      return;
    }
    this.DarkoviaDarkDiaspora();
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(5543, "shadowfallinvasion", 5024);
    if (!this.Story.QuestProgression(5544)) {
      Core.EnsureAccept(5544);
      Core.HuntMonster("shadowfallinvasion", "Infernal Imp", "Infernal Imp Slain", 6);
      Core.HuntMonster("shadowfallinvasion", "Infernal Knight", "Infernal Knight Slain", 6);
      Core.EnsureComplete(5544);
    }
    this.Story.MapItemQuest(5545, "shadowfallinvasion", 5025, 4);
    this.Story.MapItemQuest(5545, "shadowfallinvasion", 5026, 4);
    this.Story.KillQuest(5546, "shadowfallinvasion", "Infernal Imp");
    this.Story.MapItemQuest(5547, "shadowfallinvasion", 5027, 5);
    this.Story.MapItemQuest(5548, "shadowfallinvasion", 5028);
    this.Story.KillQuest(5549, "shadowfallinvasion", "Bone Creeper");
    this.Story.MapItemQuest(5550, "shadowfallinvasion", 5029);
    if (!this.Story.QuestProgression(5551)) {
      Core.EnsureAccept(5551);
      Core.HuntMonster("shadowfallinvasion", "Bone Guardian", "Bone Guardian Slain");
      Core.HuntMonster("shadowfallinvasion", "Bone Guardian", "Soul Fragment Retrievement");
      Core.EnsureComplete(5551);
    }
    if (!this.Story.QuestProgression(5552)) {
      Core.EnsureAccept(5552);
      Core.HuntMonster("shadowfallinvasion", "Nethermage", "Nethermage Slain", 4);
      Core.HuntMonster("shadowfallinvasion", "Diabolical Scryer", "Diabolical Scryer Slain", 4);
      Core.HuntMonster("shadowfallinvasion", "Fallen Knight", "Fallen Knight Slain", 4);
      Core.EnsureComplete(5552);
    }
    this.Story.MapItemQuest(5553, "shadowfallinvasion", 5030, 9);
    this.Story.MapItemQuest(5554, "shadowfallinvasion", 5031);
    if (!this.Story.QuestProgression(5555)) {
      Core.EnsureAccept(5555);
      Core.GetMapItem(5032, 1, "shadowfallinvasion");
      Core.HuntMonster("shadowfallinvasion", "Diabolical Scryer", "Infernal Soul", 12);
      Core.EnsureComplete(5555);
    }
    this.Story.MapItemQuest(5556, "shadowfallinvasion", 5033);
    this.Story.KillQuest(5557, "shadowfallinvasion", "Lord Balax\u0027el");
  }
  SwordhavenTheNewWorld() {
    if (Core.isCompletedBefore(5586)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(5575)) {
      Core.EnsureAccept(5575);
      Core.KillMonster("safiriainvasion", "r4", "Left", "Fallen Knight", "Fallen Knight\u0027s Armor", 5);
      Core.KillMonster("safiriainvasion", "r4", "Left", "Infernal Knight", "Infernal Knight\u0027s Armor", 5);
      Core.EnsureComplete(5575);
    }
    this.Story.KillQuest(5576, "shadowfallinvasion", "Nethermage");
    this.Story.KillQuest(5577, "shadowfallinvasion", "Diabolical Scryer");
    if (!this.Story.QuestProgression(5578)) {
      Core.EnsureAccept(5578);
      Core.KillMonster("DoomPally", "r3", "Right", "*", "Doomwood Invaders Fought", 4);
      Core.KillMonster("DarkoviaInvasion", "Enter", "Spawn", "*", "Darkovia Invaders Fought", 4);
      Core.KillMonster("shadowfallinvasion", "r4", "Left", "*", "Shadowfall Invaders Fought", 4);
      Core.EnsureComplete(5578);
    }
    this.Story.MapItemQuest(5579, "castleinvasion", 5055, 5);
    this.Story.MapItemQuest(5579, "castleinvasion", 5056);
    this.Story.MapItemQuest(5580, "castleinvasion", 5058, 5);
    if (!this.Story.QuestProgression(5581)) {
      Core.EnsureAccept(5581);
      Core.HuntMonster("castleinvasion", "Infernal Knight", "Infernal Knights Slain", 3);
      Core.HuntMonster("castleinvasion", "Fallen Knight", "Fallen Knights Slain", 3);
      Core.HuntMonster("castleinvasion", "Nethermage", "Nethermages Slain", 3);
      Core.EnsureComplete(5581);
    }
    if (!this.Story.QuestProgression(5582)) {
      Core.EnsureAccept(5582);
      Core.KillMonster("castleinvasion", "r2a", "Left", "*");
      Bot.Wait.ForPickup("Giant Worm of Teeth Defeated");
      Core.EnsureComplete(5582);
    }
    this.Story.MapItemQuest(5583, "castleinvasion", 5057, 4);
    if (!this.Story.QuestProgression(5584)) {
      Core.EnsureAccept(5584);
      Core.HuntMonster("castleinvasion", "Infernal Imp", "Infernal Imps Slain", 4);
      Core.HuntMonster("castleinvasion", "Underworld Hound", "Underworld Hounds Slain", 4);
      Core.EnsureComplete(5584);
    }
    Core.Logger("Relaoding the map for the worm");
    Bot.Map.Reload();
    Bot.Sleep(2500);
    Bot.Wait.ForMapLoad("castleinvasion");
    if (!this.Story.QuestProgression(5585)) {
      Core.EnsureAccept(5585);
      Core.KillMonster("castleinvasion", "r6a", "Left", "*");
      Bot.Wait.ForPickup("Giant Worm of Teeth Defeated... Again!");
      Core.EnsureComplete(5585);
    }
    this.Story.KillQuest(5586, "castleinvasion", "Lord Balax\u0027el");
  }
  TheDestroyer() {
    if (Core.isCompletedBefore(5847)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(5791, "therift", 5228);
    (Core.AcceptandCompleteTries = 3);
    this.Story.MapItemQuest(5803, "charredpath", 5248);
    if (!this.Story.QuestProgression(5804)) {
      Core.EnsureAccept(5804);
      Core.GetMapItem(5249, 1, "crashsite");
      Core.HuntMonster("crashsite", "Dwakel Warrior", "Purified Xenon", 6);
      Core.EnsureComplete(5804);
    }
    if (!this.Story.QuestProgression(5805)) {
      Core.EnsureAccept(5805);
      Core.GetMapItem(5256, 1, "charredpath");
      Core.KillMonster("charredpath", "r3", "Left", "Noxious Fumes", "Noxious Fumes Eradicated", 5);
      Core.KillMonster("charredpath", "r3", "Left", "Toxic Bile", "Toxic Bile Eradicated", 5);
      Core.EnsureComplete(5805);
    }
    if (!this.Story.QuestProgression(5806)) {
      Core.EnsureAccept(5806);
      Core.GetMapItem(5250, 6, "charredpath");
      Core.HuntMonster("charredpath", "Ragewing", "Monster Stilled", 7);
      Core.EnsureComplete(5806);
    }
    if (!this.Story.QuestProgression(5807)) {
      Core.EnsureAccept(5807);
      Core.GetMapItem(5251, 3, "charredpath");
      Core.HuntMonster("charredpath", "Toxic Treeant", "Treeant Felled", 6);
      Core.EnsureComplete(5807);
    }
    this.Story.KillQuest(5808, "charredpath", "Infected Hare");
    if (!this.Story.QuestProgression(5809)) {
      Core.EnsureAccept(5809);
      Core.GetMapItem(5252, 6, "charredpath");
      Core.HuntMonster("charredpath", "Plague Spreader", "Plague Spreaders Slain", 7);
      Core.EnsureComplete(5809);
    }
    this.Story.MapItemQuest(5810, "charredpath", 5255);
    if (!this.Story.QuestProgression(5811)) {
      Core.EnsureAccept(5811);
      Core.GetMapItem(5253, 4, "therift");
      Core.HuntMonster("therift", "Mana Chest", "Mana Bomb", 8);
      Core.EnsureComplete(5811);
    }
    this.Story.KillQuest(5812, "charredpath", "Toxic Wisteria");
    this.Story.MapItemQuest(5813, "charredpath", 5254);
    if (!this.Story.QuestProgression(5819)) {
      Core.EnsureAccept(5819);
      Core.HuntMonster("charredpath", "Noxious Fumes", "Toxin Destroyed", 10);
      Core.EnsureComplete(5819);
    }
    this.Story.KillQuest(5820, "charredpath", "Plague Spreader");
    this.Story.KillQuest(5821, "charredpath", "Infected Hare");
    this.Story.KillQuest(5822, "farm", "Treeant");
    if (!this.Story.QuestProgression(5823)) {
      Core.EnsureAccept(5823);
      while ((!Bot.ShouldStop() && !Core.CheckInventory(39194, 8))) {
        Core.KillMonster("baconcat", "r8", "Left", "Litter Elemental", false);
      }
      Core.EnsureComplete(5823);
    }
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(5824, "charredpath", "Zognax");
    this.Story.KillQuest(5830, "charredpath", "Ravenous Parasite");
    if (!this.Story.QuestProgression(5831)) {
      Core.EnsureAccept(5831);
      Core.KillMonster("skytower", "r3", "Bottom", "Sunstone", "Sunstone", 3);
      Core.KillMonster("skytower", "r3", "Bottom", "Moonstone", "Moonstone", 3);
      Core.KillMonster("skytower", "r3", "Bottom", "Star Sapphire", "Star Sapphire", 3);
      Core.EnsureComplete(5831);
    }
    this.Story.KillQuest(5832, "sewerpink", "Cutie Grumbley");
    if (!this.Story.QuestProgression(5833)) {
      Core.EnsureAccept(5833);
      if (!Core.CheckInventory("Black Metal Cold Brew")) {
        Core.AddDrop("Black Metal Cold Brew");
        Core.EnsureAccept(5834);
        Core.HuntMonster("therift", "Mana Chest", "Liquid Mana", 4);
        Core.HuntMonster("therift", "Ravenous Parasite", "Parasite \u0022Spice\u0022", 4);
        Core.EnsureComplete(5834);
      }
      Core.EnsureComplete(5833);
    }
    this.Story.MapItemQuest(5835, "charredpath", 5270);
    this.Story.KillQuest(5836, "charredpath", "Pustulisk");
    this.Story.MapItemQuest(5837, "underglade", 5271);
    if (!this.Story.QuestProgression(5838)) {
      Core.EnsureAccept(5838);
      Core.HuntMonster("underglade", "Tree Nymph", "Tree Nymph", 5);
      Core.HuntMonster("underglade", "Forest Spirit", "Forest Spirit", 5);
      Core.EnsureComplete(5838);
    }
    this.Story.KillQuest(5839, "underglade", "Slime Spore");
    if (!this.Story.QuestProgression(5840)) {
      Core.EnsureAccept(5840);
      Core.GetMapItem(5272, 8, "underglade");
      Core.HuntMonster("underglade", "Forest Spirit", "Essence of Nature", 8);
      Core.EnsureComplete(5840);
    }
    this.Story.KillQuest(5841, "underglade", "Blackened Earth");
    this.Story.KillQuest(5842, "underglade", "Luminous Fungus");
    if (!this.Story.QuestProgression(5843)) {
      Core.EnsureAccept(5843);
      Core.GetMapItem(5273, 6, "underglade");
      Core.HuntMonster("underglade", "Forest Spirit", "Elemental Earth", 6);
      Core.EnsureComplete(5843);
    }
    this.Story.KillQuest(5844, "underglade", "Twisted Goblin");
    this.Story.KillQuest(5845, "underglade", "Gemstone Elemental");
    this.Story.KillQuest(5846, "underglade", "Lunamoss");
    this.Story.KillQuest(5847, "extriki", "Extriki");
  }
  TheReshaper(TerraneMerge = false) {
    if (Core.isCompletedBefore(5877)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(5849)) {
      Core.EnsureAccept(5849);
      Core.HuntMonster("pilgrimage", "SpiderWing", "Spiderwing Captured", 4);
      Core.HuntMonster("pilgrimage", "Urstrix", "Urstrix Captured", 4);
      Core.EnsureComplete(5849);
    }
    this.Story.KillQuest(5850, "Pilgrimage", "Ravenous Parasite");
    this.Story.KillQuest(5851, "Pilgrimage", "Extrikiti");
    if (!this.Story.QuestProgression(5852)) {
      Core.EnsureAccept(5852);
      Core.GetMapItem(5289, 1, "Pilgrimage");
      Core.GetMapItem(5288, 3, "Pilgrimage");
      Core.HuntMonster("pilgrimage", "Extrikiti", "Tuft of Fur", 3);
      Core.HuntMonster("pilgrimage", "Extrikiti", "Lucky\u0027s Collar", 1);
      Core.EnsureComplete(5852);
    }
    if (!this.Story.QuestProgression(5853)) {
      Core.EnsureAccept(5853);
      Core.GetMapItem(5290, 6, "pilgrimage");
      Core.GetMapItem(5291, "pilgrimage");
      Core.EnsureComplete(5853);
    }
    if (!this.Story.QuestProgression(5854)) {
      Core.EnsureAccept(5854);
      Core.GetMapItem(5292, 1, "Pilgrimage");
      Core.HuntMonster("pilgrimage", "Ravenous Parasite", "Monsters Slain", 10);
      Core.EnsureComplete(5854);
    }
    this.Story.KillQuest(5855, "Pilgrimage", "Lucky");
    if (!this.Story.QuestProgression(6276)) {
      Core.EnsureAccept(6276);
      Core.GetMapItem(5769, 5, "guardiantree");
      Core.HuntMonster("guardiantree", "Blossoming Treeant", "Treeant Cuttings", 5);
      Core.EnsureComplete(6276);
    }
    this.Story.MapItemQuest(6277, "guardiantree", 5776, 5);
    this.Story.MapItemQuest(6277, "guardiantree", 5770, 5);
    this.Story.KillQuest(6278, "guardiantree", "Corrupted Zard");
    if (!this.Story.QuestProgression(6279)) {
      Core.EnsureAccept(6279);
      Core.KillMonster("guardiantree", "r2a", "Bottom", "Seed Spitter", "Perfect Seed");
      Core.GetMapItem(5771, "guardiantree");
      Core.EnsureComplete(6279);
    }
    this.Story.MapItemQuest(6280, "guardiantree", 5772);
    this.Story.KillQuest(6281, "guardiantree", "Blossoming Treeant");
    if (!this.Story.QuestProgression(6282)) {
      Core.EnsureAccept(6282);
      Core.GetMapItem(5773, 1, "guardiantree");
      Core.HuntMonster("guardiantree", "Pollen Cloud", "Pollen Clouds Destroyed", 5);
      Core.EnsureComplete(6282);
    }
    if (!this.Story.QuestProgression(6283)) {
      Core.EnsureAccept(6283);
      Core.KillMonster("guardiantree", "r8", "Left", "Seed Spitter", "Life Energy", 8);
      Core.EnsureComplete(6283);
    }
    this.Story.MapItemQuest(6284, "guardiantree", 5774);
    if (!this.Story.QuestProgression(6285)) {
      Core.EnsureAccept(6285);
      Core.GetMapItem(5775, 2, "guardiantree");
      Core.HuntMonster("guardiantree", "Myconid", "Fungal Spores", 6);
      Core.EnsureComplete(6285);
    }
    if (!this.Story.QuestProgression(6286)) {
      Core.EnsureAccept(6286);
      Core.KillMonster("guardiantree", "r12", "Left", "Terrane");
      Core.EnsureComplete(6286);
    }
    if (TerraneMerge) {
      return;
    }
    if (!this.Story.QuestProgression(5856)) {
      Core.EnsureAccept(5856);
      Core.GetMapItem(5293, 1, "TwistedCavern");
      Core.HuntMonster("twistedcavern", "Extrikiti", "Extrikitis Slain", 8);
      Core.EnsureComplete(5856);
    }
    this.Story.KillQuest(5857, "TwistedCavern", "Infesting Swarm");
    if (!this.Story.QuestProgression(5858)) {
      Core.EnsureAccept(5858);
      Core.HuntMonster("TwistedCavern", "Fungal Lord", "Fungal Lord Slain", 6);
      Core.HuntMonster("TwistedCavern", "Seed Stalker", "Seed Stalker Slain", 6);
      Core.HuntMonster("TwistedCavern", "Seed Stalker", "Scrap of Brown Cloth");
      Core.EnsureComplete(5858);
    }
    this.Story.KillQuest(5859, "TwistedCavern", "Seed Stalker");
    if (!this.Story.QuestProgression(5860)) {
      Core.EnsureAccept(5860);
      Core.GetMapItem(5294, 1, "TwistedCavern");
      Core.HuntMonster("twistedcavern", "SpiderWing", "Spiderwings Slain", 8);
      Core.EnsureComplete(5860);
    }
    this.Story.MapItemQuest(5861, "TwistedCavern", 5295, 6);
    if (!this.Story.QuestProgression(5862)) {
      Core.EnsureAccept(5862);
      Core.HuntMonster("TwistedCavern", "Urstrix", "Urstrix Slain", 6);
      Core.HuntMonster("TwistedCavern", "Fungal Lord", "Fungal Lord Slain", 4);
      Core.EnsureComplete(5862);
    }
    this.Story.KillQuest(5863, "TwistedCavern", "Wall of Vines");
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(5864, "TwistedCavern", "Lore Golem");
    if (!this.Story.QuestProgression(5866)) {
      Core.EnsureAccept(5866);
      Core.HuntMonster("brokenwoods", "Urstrix", "Urstrix Dosed", 3);
      Core.HuntMonster("brokenwoods", "SpiderWing", "Spiderwing Dosed", 3);
      Core.EnsureComplete(5866);
    }
    if (!this.Story.QuestProgression(5867)) {
      Core.EnsureAccept(5867);
      Core.HuntMonster("brightoak", "Hootbear", "Hootbear Feathers", 2);
      Core.HuntMonster("BrokenWoods", "Urstrix", "Urstrix Feathers", 2);
      Core.HuntMonster("pines", "LeatherWing", "LeatherWing Claws", 2);
      Core.HuntMonster("BrokenWoods", "SpiderWing", "SpiderWing Claws", 2);
      Core.EnsureComplete(5867);
    }
    if (!this.Story.QuestProgression(5868)) {
      Core.EnsureAccept(5868);
      Core.GetMapItem(5296, 4, "BrokenWoods");
      Core.GetMapItem(5297, 4, "BrokenWoods");
      Core.HuntMonster("brokenwoods", "Fungal Lord", "Fungal Lord Slime", 4);
      Core.EnsureComplete(5868);
    }
    this.Story.KillQuest(5869, "BrokenWoods", "Extrikiti");
    if (!this.Story.QuestProgression(5870)) {
      Core.EnsureAccept(5870);
      Core.HuntMonster("brokenwoods", "Urstrix", "Urstrix Dosed", 3);
      Core.HuntMonster("brokenwoods", "SpiderWing", "Spiderwing Dosed", 3);
      Core.EnsureComplete(5870);
    }
    if (!this.Story.QuestProgression(5871)) {
      Core.EnsureAccept(5871);
      Core.HuntMonster("charredpath", "Ravenous Parasite", "Captured Parasite", 3);
      Core.HuntMonster("charredpath", "Plague Spreader", "Captured Plague Spreader", 3);
      Core.EnsureComplete(5871);
    }
    if (!this.Story.QuestProgression(5872)) {
      Core.EnsureAccept(5872);
      Core.BuyItem("embersea", 1100, 1749, 25);
      Core.HuntMonster("Arcangrove", "Seed Spitter", "Uncorrupted Spitter Seeds", 3);
      Core.HuntMonster("poisonforest", "Treeant", "Treeant Berries", 4);
      Core.EnsureComplete(5872);
    }
    this.Story.KillQuest(5873, "brokenwoods", "Hive");
    if (!this.Story.QuestProgression(5874)) {
      Core.EnsureAccept(5874);
      Core.HuntMonster("Kolyaban", "Poisonous Darkblood", "Acolyte\u0027s Medallion", 4);
      Core.EnsureComplete(5874);
    }
    this.Story.KillQuest(5876, "Kolyaban", "Twisted Aria");
    this.Story.KillQuest(5877, "Kolyaban", "Kolyaban");
  }
  TheBook() {
    if (Core.isCompletedBefore(8080)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(8048)) {
      Core.EnsureAccept(8048);
      Core.HuntMonster("forestreach", "Monstrous Imp", "Monstrous Imp Captured", 8);
      Core.HuntMonster("forestreach", "Eldritch Parasite", "Eldritch Parasite Captured", 8);
      Core.EnsureComplete(8048);
    }
    this.Story.KillQuest(8049, "forestreach", "Chaos Spitter");
    if (!this.Story.QuestProgression(8050)) {
      Core.EnsureAccept(8050);
      Core.GetMapItem(8362, 5, "forestreach");
      Core.HuntMonster("forestreach", "Chaos Sp-eye", "Chaos Ichor", 6);
      Core.EnsureComplete(8050);
    }
    if (!this.Story.QuestProgression(8051)) {
      Core.EnsureAccept(8051);
      Core.GetMapItem(8363, 5, "forestreach");
      Core.HuntMonster("forestreach", "Chaos Spitter", "Chaos Spitter Cutting", 7);
      Core.EnsureComplete(8051);
    }
    if (!this.Story.QuestProgression(8052)) {
      Core.EnsureAccept(8052);
      Core.HuntMonster("forestreach", "EldritchWing", "EldritchWing Captured", 8);
      Core.HuntMonster("forestreach", "Chaos Sp-eye", "Chaos Sp-Eye Captured", 8);
      Core.EnsureComplete(8052);
    }
    if (!this.Story.QuestProgression(8053)) {
      Core.EnsureAccept(8053);
      Core.HuntMonster("forestreach", "Eldritch Parasite", "Eldritch Parasite Slain", 8);
      Core.HuntMonster("forestreach", "Monstrous Imp", "Monstrous Imp Slain", 8);
      Core.EnsureComplete(8053);
    }
    if (!this.Story.QuestProgression(8054)) {
      Core.EnsureAccept(8054);
      Core.HuntMonster("forestreach", "Chaos Spitter", "Acidic Pollen", 6);
      Core.HuntMonster("forestreach", "Chaos Sp-eye", "Eye Gunk", 4);
      Core.EnsureComplete(8054);
    }
    this.Story.MapItemQuest(8055, "forestreach", 8364, 5);
    this.Story.KillQuest(8056, "backroom", "Chaos Rat");
    this.Story.MapItemQuest(8057, "backroom", 8365);
    this.Story.KillQuest(8058, "backroom", "Chaos Rat");
    this.Story.MapItemQuest(8059, "backroom", 8366);
    this.Story.KillQuest(8060, "backroom", "Book Wyrm");
    this.Story.KillQuest(8067, "deepforest", "Creeping Gaze");
    this.Story.KillQuest(8068, "deepforest", "Eldritch Stalker");
    this.Story.KillQuest(8069, "deepforest", "Terrarsite");
    this.Story.MapItemQuest(8070, "deepforest", 8415);
    this.Story.KillQuest(8071, "deepforest", "Deep Truffle");
    this.Story.MapItemQuest(8072, "deepforest", 8416, 8);
    this.Story.KillQuest(8073, "deepforest", "Creeping Gaze");
    this.Story.KillQuest(8074, "deepforest", "Terrarsite");
    this.Story.MapItemQuest(8075, "deepforest", 8418, 8);
    this.Story.KillQuest(8076, "deepforest", "Deep Truffle");
    this.Story.KillQuest(8077, "deepforest", "Deep Truffle");
    this.Story.KillQuest(8078, "deepforest", "Cthulhoid");
    this.Story.MapItemQuest(8079, "deepforest", 8419, 4);
    this.Story.MapItemQuest(8079, "deepforest", 8420, 1);
    this.Story.KillQuest(8080, "deepforest", "Aberrant Horror");
  }
  TheQueensSecrets(DeepTunnelMerge = false) {
    if (Core.isCompletedBefore(8107)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(8083, "transformation", "Monstrite");
    this.Story.KillQuest(8084, "transformation", "Chaos Spitter");
    this.Story.KillQuest(8085, "transformation", "Tentastrike");
    this.Story.KillQuest(8086, "transformation", "Tentaflame");
    this.Story.KillQuest(8087, "transformation", "Chaos Spitter");
    if (!this.Story.QuestProgression(8088)) {
      Core.EnsureAccept(8088);
      Core.HuntMonster("transformation", "Monstrite", "Mortar Stone");
      Core.HuntMonster("transformation", "Monstrite", "Pestle Stone");
      Core.EnsureComplete(8088);
    }
    this.Story.MapItemQuest(8089, "transformation", 8435);
    this.Story.MapItemQuest(8089, "transformation", 8436);
    this.Story.MapItemQuest(8089, "transformation", 8437);
    this.Story.KillQuest(8090, "transformation", "Deep Tunneler");
    this.Story.KillQuest(8091, "transformation", "Monstrite");
    if (!this.Story.QuestProgression(8092)) {
      Core.EnsureAccept(8092);
      Core.HuntMonster("transformation", "Tentastrike", "Acid Venom", 5);
      Core.HuntMonster("transformation", "Deep Tunneler", "Sharpest Fang", 1);
      Core.EnsureComplete(8092);
    }
    this.Story.KillQuest(8093, "transformation", "Eldritch Abomination");
    this.Story.KillQuest(8094, "transformation", "Queen of Monsters");
    if (DeepTunnelMerge) {
      return;
    }
    this.Story.KillQuest(8096, "downbelow", "Earthwyrm");
    this.Story.KillQuest(8097, "downbelow", "Rumbling Rubble");
    if (!this.Story.QuestProgression(8098)) {
      Core.EnsureAccept(8098);
      Core.GetMapItem(8491, 1, "downbelow");
      Core.HuntMonster("downbelow", "Monstrous Flame", "Monstrous Flame", 5);
      Core.EnsureComplete(8098);
    }
    if (!this.Story.QuestProgression(8099)) {
      Core.EnsureAccept(8099);
      Core.GetMapItem(8492, 1, "downbelow");
      Core.HuntMonster("downbelow", "Earthwyrm", "Monster Slain", 8);
      Core.EnsureComplete(8099);
    }
    this.Story.KillQuest(8100, "downbelow", "Tentarachnid");
    this.Story.KillQuest(8101, "downbelow", "Creeping Shadow");
    if (!this.Story.QuestProgression(8102)) {
      Core.EnsureAccept(8102);
      Core.GetMapItem(8493, 1, "downbelow");
      Core.HuntMonster("downbelow", "Creeping Shadow", "Monster Slain", 6);
      Core.EnsureComplete(8102);
    }
    this.Story.KillQuest(8103, "downbelow", "Guardian Golem");
    if (!this.Story.QuestProgression(8104)) {
      Core.EnsureAccept(8104);
      Core.GetMapItem(8494, 1, "downbelow");
      Core.HuntMonster("downbelow", "Living Rage", "Hidden Hope", 5);
      Core.EnsureComplete(8104);
    }
    if (!this.Story.QuestProgression(8105)) {
      Core.EnsureAccept(8105);
      Core.GetMapItem(8495, 1, "downbelow");
      Core.HuntMonster("downbelow", "Living Rage", "Monsters Slain", 9);
      Core.EnsureComplete(8105);
    }
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(8106, "downbelow", "Anka");
    if (!this.Story.QuestProgression(8107)) {
      Core.EnsureAccept(8107);
      Core.EquipClass(ClassType.Farm);
      Core.KillMonster("downbelow", "Enter", "Spawn", "Earthwyrm", "Anka\u0027s Followers Slain", 1000, false);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("downbelow", "Anka", "Soul of Vengeance", 25, false);
      Core.EnsureComplete(8107);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreQOM();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
