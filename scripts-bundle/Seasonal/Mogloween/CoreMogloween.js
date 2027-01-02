// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Mogloween/CoreMogloween.cs
if (typeof Include === "function") Include("CoreStory.js");

var CoreMogloween = globalThis.CoreMogloween = class CoreMogloween {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    Core.RunCore();
    Core.SetOptions(false);
  }
  DoAll() {
    if (!Core.isSeasonalMapActive("mogloween")) {
      return;
    }
    this.Mogloween();
    this.CandyShop();
    this.CandyCorn();
    this.Pie();
    this.Asylum();
    this.PoeHub();
    this.MystcroftForest();
    this.Chromafection();
    this.TwigsArcade();
    this.Masquerade();
    this.That();
    this.NecroCarnival();
    this.TrickTown();
    this.CursedCastle();
    this.Eldritchbattletown();
    this.EldritchWorld();
    this.ElodeaTemple();
    this.BirgittaMogloween();
    this.ShadowSlayerWar();
    this.Walpurgisnacht();
  }
  Mogloween() {
    if (!Core.isSeasonalMapActive("mogloween")) {
      return;
    }
    if (Core.isCompletedBefore(395)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(95, "mogloween", "Pumpkinhead Fred");
    this.Story.KillQuest(96, "mogloween", "Pumpkinhead Fred");
    this.Story.KillQuest(93, "mogloween", "Ghostly Sheet");
    this.Story.KillQuest(94, "mogloween", "Pumpkinhead Fred");
    this.Story.KillQuest(97, "mogloween", "Jack-O-Doom");
    if (!this.Story.QuestProgression(98)) {
      Core.EnsureAccept(98);
      Core.KillMonster("mogloween", "Pit1", "Right", "Blister", "Mystery Candy", 3);
      Core.EnsureComplete(98);
    }
    if (!this.Story.QuestProgression(99)) {
      Core.EnsureAccept(99);
      Core.KillMonster("mogloween", "Pit1", "Right", "Blister", "Mystery Candy", 5);
      Core.EnsureComplete(99);
    }
    this.Story.KillQuest(391, "mogloween", "Great Pumpkin King");
    this.Story.KillQuest(392, "mogloweengrave", "Graveyard Soldier");
    this.Story.KillQuest(393, "mogloweengrave", "Graveyard Werewolf");
    this.Story.KillQuest(394, "mogloweengrave", "Thriller");
    this.Story.MapItemQuest(395, "candyshop", 69);
  }
  CandyShop() {
    if (!Core.isSeasonalMapActive("candyshop")) {
      return;
    }
    this.Mogloween();
    if (Core.isCompletedBefore(401)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(396, "candyshop", "Dark Moglinster");
    this.Story.KillQuest(397, "candyshop", "Sugarrush Ghoul");
    this.Story.KillQuest(398, "candyshop", "Super Moglinster");
    this.Story.KillQuest(399, "candyshop", "Dark Moglinster");
    if (!this.Story.QuestProgression(400)) {
      Core.EnsureAccept(400);
      Core.HuntMonster("voltabolt", "Moglinsterbot", "Fluoride Element");
      Core.HuntMonster("voltabolt", "Moglinsterbot", "Stainless Steel Veneers");
      Core.HuntMonster("voltabolt", "Nightmare Dentist Chair", "Robotic Drill Bit");
      Core.HuntMonster("voltabolt", "Nightmare Dentist Chair", "Fill-up\u0027s Screwdriver");
      Core.EnsureComplete(400);
    }
    this.Story.KillQuest(401, "voltabolt", "Dental Driller");
  }
  CandyCorn() {
    if (!Core.isSeasonalMapActive("candycorn")) {
      return;
    }
    this.CandyShop();
    if (Core.isCompletedBefore(878)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(871, "candycorn", 193);
    this.Story.KillQuest(872, "candycorn", "Candy Kid");
    this.Story.KillQuest(873, "candycorn", "Candy Kid");
    this.Story.MapItemQuest(874, "candycorn", 194);
    this.Story.KillQuest(875, "candycorn", "Malik-EYE");
    this.Story.KillQuest(876, "candycorn", "Field Guardian");
    this.Story.KillQuest(877, "candycorn", "EYE-Sac");
    this.Story.KillQuest(878, "candycorn", "Stalkwalker");
  }
  Pie() {
    if (!Core.isSeasonalMapActive("pie")) {
      return;
    }
    this.CandyShop();
    if (Core.isCompletedBefore(1363)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(1355, "pie", "Gourdo");
    this.Story.MapItemQuest(1356, "pie", 654, 10);
    this.Story.KillQuest(1357, "pie", "Gourdo");
    this.Story.MapItemQuest(1358, "pie", 655);
    if (!this.Story.QuestProgression(1359)) {
      Core.EnsureAccept(1359);
      Core.HuntMonster("pie", "Gourdo", "Pie Defended", 13);
      Core.HuntMonster("pie", "Gourdo", "Friend Avenged", 2);
      Core.EnsureComplete(1359);
    }
    this.Story.MapItemQuest(1360, "pie", 656);
    this.Story.MapItemQuest(1361, "pie", 658);
    this.Story.KillQuest(1362, "pie", "Myst Imp");
    this.Story.MapItemQuest(1363, "willowcreek", 657);
  }
  Asylum() {
    if (Core.isCompletedBefore(2466)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(2454, "mirrormaze", "Insane Ghoul");
    this.Story.MapItemQuest(2455, "mirrormaze", 1522);
    this.Story.MapItemQuest(2456, "mirrormaze", 1523, 6);
    this.Story.KillQuest(2457, "mirrormaze", "Insane Ghoul");
    this.Story.MapItemQuest(2458, "mirrormaze", 1524);
    this.Story.MapItemQuest(2459, "catacombs", [1525, 1526, 1527, 1528, 1529, 1530]);
    this.Story.KillQuest(2460, "catacombs", "Scorpion Cultist");
    this.Story.MapItemQuest(2461, "catacombs", 1531);
    this.Story.KillQuest(2462, "catacombs", "Scorpion Cultist");
    this.Story.MapItemQuest(2463, "catacombs", 1532, 10);
    this.Story.MapItemQuest(2464, "catacombs", 1533);
    if (!this.Story.QuestProgression(2465)) {
      Core.EnsureAccept(2465);
      Core.KillMonster("catacombs", "Frame6", "Left", "Dr. De\u0027Sawed", "Disarmed De\u0027Sawed");
      Core.EnsureComplete(2465);
    }
    if (!this.Story.QuestProgression(2466)) {
      Core.EnsureAccept(2466);
      Core.KillMonster("catacombs", "Boss2", "Left", "Dr. De\u0027Sawed", "De\u0027Sawed Defeated");
      Core.EnsureComplete(2466);
    }
  }
  PoeHub() {
    if (!Core.isSeasonalMapActive("poehub")) {
      return;
    }
    if (Core.isCompletedBefore(4571)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(3833, "poehub", "Bookcase");
    if (!this.Story.QuestProgression(3834)) {
      Core.EnsureAccept(3834);
      Core.HuntMonster("crusher", "Gothic Chest", "Mortar");
      Core.HuntMonster("crusher", "Gothic Chest", "Pestle");
      Core.HuntMonster("crusher", "Gothic Chest", "Syringe");
      Core.HuntMonster("crusher", "Gothic Chest", "Gourd Medicine Vial");
      Core.EnsureComplete(3834);
    }
    if (!this.Story.QuestProgression(3835)) {
      Core.EnsureAccept(3835);
      Core.GetMapItem(2941, 2, "crusher");
      Core.GetMapItem(2942, 3, "crusher");
      Core.GetMapItem(2943, 2, "crusher");
      Core.HuntMonster("crusher", "Bookcase", "Herbology Book", 1);
      Core.EnsureComplete(3835);
    }
    this.Story.KillQuest(3836, "crusher", "Apparition");
    this.Story.MapItemQuest(3837, "crusher", 2944);
    this.Story.KillQuest(3838, "crusher", "Bookcase");
    this.Story.KillQuest(3839, "cask", "Moglinberry Vines");
    this.Story.KillQuest(3840, "cask", "Fire Performer");
    if (!this.Story.QuestProgression(3841)) {
      Core.EnsureAccept(3841);
      Core.GetMapItem(2945, 1, "cask");
      Core.HuntMonster("cask", "Nitre Golem", "Nitre Crystal", 1);
      Core.EnsureComplete(3841);
    }
    this.Story.KillQuest(3842, "cask", "Cellar Spider");
    this.Story.MapItemQuest(3843, "cask", 2952);
    this.Story.MapItemQuest(3844, "cask", 2946);
    this.Story.MapItemQuest(3845, "cask", 2953);
    this.Story.KillQuest(4570, "cask", "Bone Terror");
    this.Story.KillQuest(4571, "wyvern", "Macabre Sepulchure");
  }
  MystcroftForest() {
    if (!Core.isSeasonalMapActive("mystcroftforest")) {
      return;
    }
    if (Core.isCompletedBefore(5427)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(5418, "mystcroftforest", "Eerie Apparition");
    this.Story.KillQuest(5419, "mystcroftforest", "Eerie Apparition");
    this.Story.KillQuest(5420, "mystcroftforest", "Eerie Apparition");
    if (!this.Story.QuestProgression(5421)) {
      Core.EnsureAccept(5421);
      Core.GetMapItem(4801, 8, "mystcroftforest");
      Core.HuntMonster("mystcroftforest", "Grim Goblin", "Gobbled String", 1);
      Core.EnsureComplete(5421);
    }
    if (!this.Story.QuestProgression(5422)) {
      Core.EnsureAccept(5422);
      Core.GetMapItem(4802, 8, "mystcroftforest");
      Core.HuntMonster("mystcroftforest", "Eerie Apparition", "Truffle Puree", 2);
      Core.EnsureComplete(5422);
    }
    this.Story.KillQuest(5423, "mystcroftforest", "Grim Goblin");
    this.Story.KillQuest(5424, "timevoid", "Void Phoenix");
    if (!this.Story.QuestProgression(5425)) {
      Core.EnsureAccept(5425);
      Core.HuntMonster("skytower", "Moonstone", "Moonstone Crystal", 10);
      Core.HuntMonster("skytower", "Sunstone", "Sunstone Crystal", 10);
      Core.HuntMonster("skytower", "Star Sapphire", "Sapphire Crystal", 10);
      Core.EnsureComplete(5425);
    }
    if (!this.Story.QuestProgression(5426)) {
      Core.EnsureAccept(5426);
      Core.GetMapItem(4800, 1, "mystcroftforest");
      Core.HuntMonster("mystcroftforest", "Grim Goblin", "Gilded Bookmark", 1);
      Core.EnsureComplete(5426);
    }
    this.Story.KillQuest(5427, "mystcroftforest", "Barghest");
  }
  Chromafection() {
    if (!Core.isSeasonalMapActive("chromafection")) {
      return;
    }
    if (Core.isCompletedBefore(6537)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(6531, "chromafection", 6004);
    this.Story.KillQuest(6532, "chromafection", "Colorless Drone");
    this.Story.MapItemQuest(6533, "chromafection", 6006, 10);
    this.Story.KillQuest(6534, "chromafection", "Free Samples");
    this.Story.MapItemQuest(6535, "chromafection", 6007, 15);
    this.Story.MapItemQuest(6536, "chromafection", 6005);
    this.Story.KillQuest(6537, "chromafection", "Chromafection");
    this.Story.KillQuest(6538, "chromafection", "Chromafection");
  }
  TwigsArcade() {
    if (!Core.isSeasonalMapActive("twigsarcade")) {
      return;
    }
    if (Core.isCompletedBefore(6579)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(6568)) {
      Core.EnsureAccept(6568);
      Core.HuntMonster("twigsarcade", "SCOTTY SNEEVIL", "Mascots \u0022Stopped\u0022", 8);
      Core.EnsureComplete(6568);
    }
    if (!this.Story.QuestProgression(6569)) {
      if (!this.Story.QuestProgression(6569)) {
        Core.EnsureAccept(6569);
        Core.GetMapItem(6069, 3, "twigsarcade");
        Core.GetMapItem(6070, 3, "twigsarcade");
        Core.HuntMonster("twigsarcade", "SCOTTY SNEEVIL", "Wires", 5);
        Core.HuntMonster("twigsarcade", "SCOTTY SNEEVIL", "Small Screw", 16);
        Core.EnsureComplete(6569);
      }
    }
    this.Story.KillQuest(6570, "twigsarcade", "Scotty Sneevil");
    this.Story.KillQuest(6571, "twigsarcade", "Ectoplasm");
    this.Story.MapItemQuest(6572, "twigsarcade", 6071);
    if (!this.Story.QuestProgression(6573)) {
      Core.EnsureAccept(6573);
      Core.HuntMonster("twigsarcade", "SCOTTY SNEEVIL", "Ghost Caught", 5);
      Core.EnsureComplete(6573);
    }
    this.Story.KillQuest(6574, "twigsarcade", "Cweepy Twig");
    this.Story.KillQuest(6575, "twigsarcade", "Spirit Residue");
    this.Story.KillQuest(6576, "twigsarcade", "Swarmer");
    this.Story.KillQuest(6577, "twigsarcade", "Cweepy Twilly");
    this.Story.MapItemQuest(6578, "twigsarcade", 6072);
    this.Story.KillQuest(6579, "twigsarcade", "Baby");
  }
  Masquerade() {
    if (!Core.isSeasonalMapActive("masquerade")) {
      return;
    }
    if (Core.isCompletedBefore(7154)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(7139, "masquerade", "Harried Waiter");
    this.Story.KillQuest(7140, "masquerade", "Garden Sprite");
    this.Story.KillQuest(7141, "masquerade", "Kitchen Brownie");
    this.Story.MapItemQuest(7142, "masquerade", [6779, 6780, 6781, 6782, 6783]);
    this.Story.MapItemQuest(7143, "masquerade", 6784);
    this.Story.KillQuest(7144, "masquerade", "Glowshroom");
    this.Story.KillQuest(7145, "masquerade", "Garden Sprite");
    this.Story.KillQuest(7146, "masquerade", "Fae Treeant");
    this.Story.MapItemQuest(7147, "masquerade", 6785);
    if (!this.Story.QuestProgression(7148)) {
      Core.EnsureAccept(7148);
      Core.GetMapItem(6786, 6, "masquerade");
      Core.HuntMonster("masquerade", "Glass Spitter", "Gemseeds", 10);
      Core.EnsureComplete(7148);
    }
    this.Story.KillQuest(7149, "masquerade", "Garden Sprite");
    this.Story.KillQuest(7150, "masquerade", "Fae Treeant");
    this.Story.KillQuest(7151, "masquerade", "Wandering Guest");
    if (!this.Story.QuestProgression(7152)) {
      Core.EnsureAccept(7152);
      Core.GetMapItem(6789, 1, "masquerade");
      Core.HuntMonster("masquerade", "Scriptkeeper", "Put Barb to Sleep", 1);
      Core.EnsureComplete(7152);
    }
    this.Story.MapItemQuest(7153, "masquerade", 6787);
    this.Story.KillQuest(7154, "masquerade", "Aermhar");
  }
  That() {
    if (!Core.isSeasonalMapActive("that")) {
      return;
    }
    if (Core.isCompletedBefore(7179)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(7167)) {
      Core.EnsureAccept(7167);
      Core.GetMapItem(6790, 8, "that");
      Core.HuntMonster("that", "Candy Goblin", "Witch Twuffles", 8);
      Core.EnsureComplete(7167);
    }
    this.Story.KillQuest(7168, "that", "Moglinster");
    this.Story.KillQuest(7169, "that", "Mystcroft Ghost");
    this.Story.KillQuest(7170, "that", "Will o\u0027 The Wisp");
    this.Story.MapItemQuest(7171, "that", 6791);
    if (!this.Story.QuestProgression(7172)) {
      Core.EnsureAccept(7172);
      Core.HuntMonster("that", "Well Spider", "Minion Slain", 10);
      Core.EnsureComplete(7172);
    }
    this.Story.KillQuest(7173, "that", "Congealed Fear");
    this.Story.MapItemQuest(7174, "that", 6792, 6);
    this.Story.MapItemQuest(7174, "that", 6793);
    if (!this.Story.QuestProgression(7175)) {
      Core.EnsureAccept(7175);
      Core.GetMapItem(6794, 1, "that");
      Core.HuntMonster("that", "Congealed Fear", "Skeleton Key", 1);
      Core.EnsureComplete(7175);
    }
    this.Story.KillQuest(7176, "that", "Echo of That");
    this.Story.KillQuest(7177, "that", "Shattered Hope");
    this.Story.KillQuest(7178, "that", "Blacklights");
    this.Story.KillQuest(7179, "that", "That");
  }
  NecroCarnival() {
    if (!Core.isSeasonalMapActive("necrocarnival")) {
      return;
    }
    if (Core.isCompletedBefore(8374)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(8363)) {
      Core.EnsureAccept(8363);
      Core.GetMapItem(9249, 9, "necrocarnival");
      Core.HuntMonster("necrocarnival", "Gummy Tapeworm", "Cartilage Gathered", 9);
      Core.EnsureComplete(8363);
    }
    if (!this.Story.QuestProgression(8364)) {
      Core.EnsureAccept(8364);
      Core.GetMapItem(9250, 1, "necrocarnival");
      Core.HuntMonster("necrocarnival", "Skeleclown", "Clowns Disciplined", 10);
      Core.EnsureComplete(8364);
    }
    if (!this.Story.QuestProgression(8365)) {
      Core.EnsureAccept(8365);
      Core.GetMapItem(9251, 2, "necrocarnival");
      Core.HuntMonster("necrocarnival", "Mooch Treeant", "Red Sap Collected", 9);
      Core.HuntMonster("necrocarnival", "Gummy Tapeworm", "Tape Worms Fried", 9);
      Core.EnsureComplete(8365);
    }
    if (!this.Story.QuestProgression(8366)) {
      Core.EnsureAccept(8366);
      Core.GetMapItem(9252, 1, "necrocarnival");
      Core.HuntMonster("necrocarnival", "Skeleclown", "Clown Fired", 10);
      Core.EnsureComplete(8366);
    }
    if (!this.Story.QuestProgression(8367)) {
      Core.EnsureAccept(8367);
      Core.GetMapItem(9253, 4, "necrocarnival");
      Core.HuntMonster("necrocarnival", "Mooch Treeant", "Pet Food", 9);
      Core.EnsureComplete(8367);
    }
    if (!this.Story.QuestProgression(8368)) {
      Core.EnsureAccept(8368);
      Core.GetMapItem(9254, 1, "necrocarnival");
      Core.HuntMonster("necrocarnival", "Cotton Tick", "Cotton Tick Fluff Collected", 10);
      Core.EnsureComplete(8368);
    }
    if (!this.Story.QuestProgression(8369)) {
      Core.EnsureAccept(8369);
      Core.GetMapItem(9255, 1, "necrocarnival");
      Core.HuntMonster("necrocarnival", "Gummy Tapeworm", "Gum Sludge", 10);
      Core.EnsureComplete(8369);
    }
    this.Story.KillQuest(8370, "necrocarnival", "Mooch Treeant");
    if (!this.Story.QuestProgression(8371)) {
      Core.EnsureAccept(8371);
      this.Story.MapItemQuest(8371, "necrocarnival", 9256);
      Core.HuntMonster("necrocarnival", "Mooch Treeant", "Sticky Bark", 10);
      Core.HuntMonster("necrocarnival", "Gummy Tapeworm", "Gum Eye", 10);
      Core.HuntMonster("necrocarnival", "Skeleclown", "Finger Tips", 10);
      Core.EnsureComplete(8371);
    }
    if (!this.Story.QuestProgression(8372)) {
      Core.EnsureAccept(8372);
      Core.GetMapItem(9257, 7, "necrocarnival");
      Core.HuntMonster("necrocarnival", "Cotton Tick", "Red Tick Juice", 10);
      Core.EnsureComplete(8372);
    }
    if (!this.Story.QuestProgression(8373)) {
      Core.EnsureAccept(8373);
      Core.GetMapItem(9258, 1, "necrocarnival");
      Core.HuntMonster("necrocarnival", "Skeleclown", "Skeleclowns Reaped", 10);
      Core.EnsureComplete(8373);
    }
    this.Story.KillQuest(8374, "necrocarnival", "Deva");
  }
  TrickTown() {
    if (!Core.isSeasonalMapActive("tricktown")) {
      return;
    }
    if (Core.isCompletedBefore(8935)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(8926)) {
      Core.EnsureAccept(8926);
      Core.GetMapItem(10813, 1, "tricktown");
      Core.HuntMonster("tricktown", "Playful Ghost", "Specter Sweets", 8);
      Core.EnsureComplete(8926);
    }
    if (!this.Story.QuestProgression(8927)) {
      Core.EnsureAccept(8927);
      Core.GetMapItem(10804, 3, "tricktown");
      Core.HuntMonster("tricktown", "Decay Spirit", "Decay Jelly", 8);
      Core.EnsureComplete(8927);
    }
    if (!this.Story.QuestProgression(8928)) {
      Core.EnsureAccept(8928);
      Core.GetMapItem(10805, 5, "tricktown");
      Core.HuntMonster("tricktown", "Playful Ghost", "Ghosts Told Off", 8);
      Core.EnsureComplete(8928);
    }
    if (!this.Story.QuestProgression(8929)) {
      Core.EnsureAccept(8929);
      while ((!Bot.ShouldStop() && !Core.CheckInventory(73465, 300))) {
        Core.AddDrop("Treats");
        Core.Join("tricktown");
        Core.KillMonster("trickortreat", "Enter", "Spawn", "Trick or Treater");
        Bot.Wait.ForPickup("Treats");
      }
      Core.EnsureComplete(8929);
    }
    if (!this.Story.QuestProgression(8930)) {
      Core.EnsureAccept(8930);
      Core.GetMapItem(10806, 3, "tricktown");
      Core.HuntMonster("tricktown", "Rotting Pumpkin", "Pumpkin Seeds", 10);
      Core.EnsureComplete(8930);
    }
    if (!this.Story.QuestProgression(8931)) {
      Core.EnsureAccept(8931);
      Core.GetMapItem(10807, 4, "tricktown");
      Core.HuntMonster("tricktown", "Decay Spirit", "Decay Spirit Caught", 10);
      Core.EnsureComplete(8931);
    }
    if (!this.Story.QuestProgression(8932)) {
      Core.EnsureAccept(8932);
      Core.HuntMonster("tricktown", "Decay Spirit", "Decay Spirit Calmed", 6);
      Core.HuntMonster("tricktown", "Playful Ghost", "Ghosts Silenced", 6);
      Core.EnsureComplete(8932);
    }
    if (!this.Story.QuestProgression(8933)) {
      Core.EnsureAccept(8933);
      Core.GetMapItem(10808, 1, "tricktown");
      Core.HuntMonster("tricktown", "Rotting Mound", "Rotting Mound Caught", 1);
      Core.EnsureComplete(8933);
    }
    if (!this.Story.QuestProgression(8934)) {
      Core.EnsureAccept(8934);
      Core.GetMapItem(10809, 5, "tricktown");
      Core.HuntMonster("tricktown", "Rotting Mound", "Skin Patches", 8);
      Core.EnsureComplete(8934);
    }
    this.Story.KillQuest(8935, "tricktown", "Madam Ester");
  }
  CursedCastle() {
    if (!Core.isSeasonalMapActive("cursedcastle")) {
      return;
    }
    if (Core.isCompletedBefore(9454)) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    if (!this.Story.QuestProgression(9445)) {
      Core.EnsureAccept(9445);
      Core.GetMapItem(12272, 1, "cursedcastle");
      Core.HuntMonster("cursedcastle", "Luminous Fungus", "Harvested Fungus", 8);
      Core.EnsureComplete(9445);
    }
    if (!this.Story.QuestProgression(9446)) {
      Core.EnsureAccept(9446);
      Core.GetMapItem(12273, 1, "cursedcastle");
      Core.HuntMonster("cursedcastle", "Noble Gargoyle", "Living Rubble", 8);
      Core.EnsureComplete(9446);
    }
    this.Story.MapItemQuest(9447, "cursedcastle", [12274, 12275]);
    if (!this.Story.QuestProgression(9448)) {
      Core.EnsureAccept(9448);
      Core.GetMapItem(12276, 1, "cursedcastle");
      Core.HuntMonster("cursedcastle", "Noble Ghost", "Ghostly Velvet", 4);
      Core.EnsureComplete(9448);
    }
    this.Story.MapItemQuest(9449, "cursedcastle", [12277, 12278, 12279]);
    if (!this.Story.QuestProgression(9450)) {
      Core.EnsureAccept(9450);
      Core.GetMapItem(12280, 1, "cursedcastle");
      Core.HuntMonster("cursedcastle", "Bone Dragonling", "Dragonling Rib", 20);
      Core.EnsureComplete(9450);
    }
    Core.EquipClass(ClassType.Solo);
    if (!this.Story.QuestProgression(9451)) {
      Core.EnsureAccept(9451);
      Core.GetMapItem(12281, 1, "cursedcastle");
      Core.HuntMonster("cursedcastle", "Noble Ghost", "Shredded Invitation", 3);
      Core.EnsureComplete(9451);
    }
    if (!this.Story.QuestProgression(9452)) {
      Core.EnsureAccept(9452);
      Core.GetMapItem(12282, 1, "cursedcastle");
      Core.HuntMonster("cursedcastle", "Dragonlord Coledale", "Dragonlord Defeated", 1);
      Core.EnsureComplete(9452);
    }
    if (!this.Story.QuestProgression(9453)) {
      Core.EnsureAccept(9453);
      Core.GetMapItem(12283, 1, "cursedcastle");
      Core.HuntMonster("cursedcastle", "Noble Gargoyle", "Cursed Stones", 4);
      Core.EnsureComplete(9453);
    }
    this.Story.KillQuest(9454, "cursedcastle", "Unborn Brood");
  }
  Eldritchbattletown() {
    if ((Core.isCompletedBefore(10453) || !Core.isSeasonalMapActive("eldritchbattletown"))) {
      return;
    }
    this.Story.PreLoad(this);
    let UseableMonsters = ["Living Pumpkin", "Dzeza Sapling", "Nudibranch", "Kathool Kultist", "Dzeza Cultist", "Harvest Acromegalia"];
    Core.EquipClass(ClassType.Farm);
    if (!this.Story.QuestProgression(10444)) {
      if (!this.Story.QuestProgression(10444)) {
        Core.EnsureAccept(10444);
        Core.GetMapItem(15040, 1, "eldritchbattletown");
        Core.HuntMonster("eldritchbattletown", "Living Pumpkin", "Pumpkin Seeds", 12);
        Core.EnsureComplete(10444);
      }
    }
    if (!this.Story.QuestProgression(10445)) {
      if (!this.Story.QuestProgression(10445)) {
        Core.EnsureAccept(10445);
        Core.GetMapItem(15041, 1, "eldritchbattletown");
        Core.HuntMonster("eldritchbattletown", "Dzeza Sapling", "Toothy Branch", 12);
        Core.EnsureComplete(10445);
      }
    }
    if (!this.Story.QuestProgression(10446)) {
      if (!this.Story.QuestProgression(10446)) {
        Core.EnsureAccept(10446);
        Core.GetMapItem(15042, 1, "eldritchbattletown");
        Core.HuntMonster("eldritchbattletown", "Nudibranch", "Nudibranch Glands", 3);
        Core.EnsureComplete(10446);
      }
    }
    if (!this.Story.QuestProgression(10447)) {
      this.Story.MapItemQuest(10447, "eldritchbattletown", 15047, 6);
    }
    if (!this.Story.QuestProgression(10448)) {
      this.Story.KillQuest(10448, "eldritchbattletown", [UseableMonsters[2], UseableMonsters[1]]);
    }
    if (!this.Story.QuestProgression(10449)) {
      if (!this.Story.QuestProgression(10449)) {
        Core.EnsureAccept(10449);
        Core.GetMapItem(15043, 1, "eldritchbattletown");
        Core.HuntMonster("eldritchbattletown", "Kathool Kultist", "Kultist Parasites", 6);
        Core.EnsureComplete(10449);
      }
    }
    Core.EquipClass(ClassType.Solo);
    if (!this.Story.QuestProgression(10450)) {
      this.Story.KillQuest(10450, "eldritchbattletown", UseableMonsters[4]);
    }
    if (!this.Story.QuestProgression(10451)) {
      this.Story.MapItemQuest(10451, "eldritchbattletown", [15044, 15045, 15046]);
    }
    if (!this.Story.QuestProgression(10452)) {
      this.Story.KillQuest(10452, "eldritchbattletown", [UseableMonsters[3], UseableMonsters[4]]);
    }
    Core.EquipClass(ClassType.Solo);
    if (!this.Story.QuestProgression(10453)) {
      this.Story.KillQuest(10453, "eldritchbattletown", UseableMonsters[5]);
    }
  }
  EldritchWorld() {
    const __self = this;
    if ((Core.isCompletedBefore(10467) || !Core.isSeasonalMapActive("eldritchworld"))) {
      return;
    }
    this.Eldritchbattletown();
    this.Story.PreLoad(this);
    let UseableMonsters = ["Nudibranch", "Infested Fisherman", "Kathool Cultist", "Dzeza Cultist", "Dzeza Sapling", "Infested Mummy", "Mass of Hair", "Mass of Teeth", "Dzeza the Boundless"];
    if (!this.Story.QuestProgression(10465)) {
      function EnsureItemFromQuest(sourceQuestId, monsterIndex, itemName, qty = 1) {
        if (Core.CheckInventory(itemName, qty)) {
          return;
        }
        Core.AddDrop(itemName);
        Core.HuntMonsterQuest(sourceQuestId, ["eldritchworld", UseableMonsters[monsterIndex], ClassType.Farm]);
      }
      Core.EnsureAccept(10465);
      EnsureItemFromQuest(10458, 0, "Nudibranch Roe");
      EnsureItemFromQuest(10459, 1, "Barnacle Rash");
      EnsureItemFromQuest(10460, 2, "Shrimp Noodle Pack");
      EnsureItemFromQuest(10461, 3, "Dzeza Welcome Pack");
      EnsureItemFromQuest(10462, 4, "Dzeza Coconuts");
      EnsureItemFromQuest(10463, 5, "Desiccated Bulbs");
      EnsureItemFromQuest(10464, 7, "Bucket of Molars");
      EnsureItemFromQuest(10468, 6, "Head of Hair");
      Core.EnsureComplete(10465);
    }
    if (!this.Story.QuestProgression(10466)) {
      Core.EnsureAccept(10466);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("eldritchworld", "Mass of Teeth", "Brittle Enamel", 6);
      Core.HuntMonster("eldritchworld", "Mass of Hair", "Moldy Strands", 6);
      Core.EnsureComplete(10466);
    }
    if (!this.Story.QuestProgression(10467)) {
      Core.HuntMonsterQuest(10467, ["eldritchworld", UseableMonsters[8], ClassType.Solo]);
    }
  }
  ElodeaTemple() {
    if ((Core.isCompletedBefore(10478) || !Core.isSeasonalMapActive("elodeatemple"))) {
      return;
    }
    this.Story.PreLoad(this);
    let UseableMonsters = ["Nudibranch", "Kathool Cultist", "Merdrathoolian", "Riptide Adept", "Sarasa Maiden", "Necroadipocere", "Child of the Depths"];
    if (!this.Story.QuestProgression(10469)) {
      Core.HuntMonsterQuest(10469, ["elodeatemple", UseableMonsters[0], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10470)) {
      Core.EnsureAccept(10470);
      Core.GetMapItem(15090, 1, "elodeatemple");
      Core.HuntMonster("elodeatemple", "Kathool Cultist", "Kultist\u0027s Invitation", 2);
      Core.EnsureComplete(10470);
    }
    if (!this.Story.QuestProgression(10471)) {
      Core.EnsureAccept(10471);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("elodeatemple", "Nudibranch", "Seaslug Entrails", 6);
      Core.HuntMonster("elodeatemple", "Kathool Cultist", "Kultist Entrails", 4);
      Core.EnsureComplete(10471);
    }
    if (!this.Story.QuestProgression(10472)) {
      Core.HuntMonsterQuest(10472, ["elodeatemple", UseableMonsters[2], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10473)) {
      Core.EnsureAccept(10473);
      Core.GetMapItem(15091, 1, "elodeatemple");
      Core.HuntMonster("elodeatemple", "Riptide Adept", "Riptide Song", 12);
      Core.EnsureComplete(10473);
    }
    if (!this.Story.QuestProgression(10474)) {
      Core.EnsureAccept(10474);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("elodeatemple", "Riptide Adept", "Adept\u0027s Aria", 8);
      Core.HuntMonster("elodeatemple", "Merdrathoolian", "Merdrathoolian\u0027s Oratio", 6);
      Core.EnsureComplete(10474);
    }
    this.Story.MapItemQuest(10475, [[15092, 1, "elodeatemple"], [15093, 8, "elodeatemple"]]);
    if (!this.Story.QuestProgression(10476)) {
      Core.HuntMonsterQuest(10476, ["elodeatemple", UseableMonsters[4], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10477)) {
      Core.HuntMonsterQuest(10477, ["elodeatemple", UseableMonsters[5], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10478)) {
      Core.HuntMonsterQuest(10478, ["elodeatemple", UseableMonsters[6], ClassType.Solo]);
    }
  }
  BirgittaMogloween() {
    if ((Core.isCompletedBefore(10905) || !Core.isSeasonalMapActive("birgittamogloween"))) {
      return;
    }
    this.Story.PreLoad(this);
    let UseableMonsters = ["Alpha Grigor", "Champion Ensis", "Lycan Guest", "Nazarene Artist", "ShadowSlayer", "Vampiric Guest"];
    this.Story.KillQuest(10896, "birgittamogloween", UseableMonsters[4]);
    this.Story.MapItemQuest(10897, "birgittamogloween", [16281, 16282]);
    this.Story.KillQuest(10898, "birgittamogloween", UseableMonsters[3]);
    this.Story.MapItemQuest(10899, "birgittamogloween", [16283, 16284]);
    this.Story.MapItemQuest(10899, "birgittamogloween", 16285, 5);
    this.Story.KillQuest(10900, "birgittamogloween", UseableMonsters[2]);
    this.Story.MapItemQuest(10901, "birgittamogloween", [16286, 16287]);
    this.Story.KillQuest(10902, "birgittamogloween", UseableMonsters[5]);
    this.Story.MapItemQuest(10903, "birgittamogloween", 16288);
    this.Story.KillQuest(10903, "birgittamogloween", UseableMonsters[3]);
    Core.EnsureAccept(10904);
    Core.HuntMonster("birgittamogloween", UseableMonsters[2], "Darkovian Fur", 9);
    Core.HuntMonster("birgittamogloween", UseableMonsters[5], "Darkovian Silk", 9);
    Core.EnsureComplete(10904);
    Core.EnsureAccept(10905);
    Core.HuntMonster("birgittamogloween", UseableMonsters[1], "Champion Ensis Defeated", 1);
    Core.HuntMonster("birgittamogloween", UseableMonsters[0], "Alpha Grigor Defeated", 1);
    Core.EnsureComplete(10905);
  }
  ShadowSlayerWar() {
    if ((Core.isCompletedBefore(10916) || !Core.isSeasonalMapActive("shadowslayerwar"))) {
      return;
    }
    this.Story.PreLoad(this);
    let UseableMonsters = ["Awakened Hunter", "Darkovia Hunter", "Forest Cultist", "ShadowSlayer Z", "Sublime Hunter", "Vampiric Ancestor ", "Werepyre Ancestor "];
    this.Story.KillQuest(10908, "shadowslayerwar", UseableMonsters[5]);
    this.Story.KillQuest(10909, "shadowslayerwar", UseableMonsters[5]);
    this.Story.KillQuest(10910, "shadowslayerwar", UseableMonsters[1]);
    this.Story.KillQuest(10911, "shadowslayerwar", UseableMonsters[4]);
    this.Story.KillQuest(10912, "shadowslayerwar", UseableMonsters[5]);
    this.Story.KillQuest(10913, "shadowslayerwar", UseableMonsters[6]);
    this.Story.KillQuest(10914, "shadowslayerwar", UseableMonsters[2]);
    this.Story.KillQuest(10915, "shadowslayerwar", UseableMonsters[0]);
    this.Story.KillQuest(10916, "shadowslayerwar", UseableMonsters[3]);
  }
  Walpurgisnacht() {
    if ((Core.isCompletedBefore(10930) || !Core.isSeasonalMapActive("walpurgisnacht"))) {
      return;
    }
    this.Story.PreLoad(this);
    let UseableMonsters = ["Awakened Hunter", "Beastly Hunger", "Bloodlust", "Druid Revenant", "Forest Cultist", "Moon\u0027s Firstborn", "ShadowSlayer G ", "The Gentleman"];
    this.Story.MapItemQuest(10921, "walpurgisnacht", 16340);
    this.Story.KillQuest(10921, "walpurgisnacht", UseableMonsters[3]);
    this.Story.MapItemQuest(10922, "walpurgisnacht", 16341);
    this.Story.KillQuest(10922, "walpurgisnacht", UseableMonsters[4]);
    if (!this.Story.QuestProgression(10923)) {
      Core.EnsureAccept(10923);
      Core.GetMapItem(16342, 1, "walpurgisnacht");
      Core.HuntMonster("walpurgisnacht", UseableMonsters[4], "Cultist\u0027s Eye", 6);
      Core.HuntMonster("walpurgisnacht", UseableMonsters[3], "Druid\u0027s Eye", 6);
      Core.EnsureComplete(10923);
    }
    this.Story.MapItemQuest(10924, "walpurgisnacht", 16343);
    this.Story.KillQuest(10924, "walpurgisnacht", UseableMonsters[0]);
    this.Story.KillQuest(10925, "walpurgisnacht", UseableMonsters[6]);
    this.Story.MapItemQuest(10926, "walpurgisnacht", 16344, 8);
    this.Story.KillQuest(10927, "walpurgisnacht", UseableMonsters[2]);
    this.Story.KillQuest(10928, "walpurgisnacht", UseableMonsters[1]);
    this.Story.KillQuest(10929, "walpurgisnacht", UseableMonsters[5]);
    this.Story.KillQuest(10930, "walpurgisnacht", UseableMonsters[7]);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreMogloween();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
