// Transpiled by AQMS Roslyn AST Transpiler from Story/LordsofChaos/Core13LoC.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreFarms.js");

var Core13LoC = globalThis.Core13LoC = class Core13LoC {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.RunCore();
  }
  Complete13LOC(withExtras = false) {
    this.Prologue();
    this.Escherion();
    this.Vath();
    this.Kitsune();
    this.Wolfwing();
    this.Kimberly();
    this.Ledgermayne();
    this.Tibicenas();
    this.KhasaandaHorc();
    this.Iadoa();
    this.Lionfang();
    this.Xiang();
    this.Alteon();
    this.Hero();
    if (withExtras) {
      this.KhasaandaTroll();
      this.Extra();
    }
  }
  Prologue() {
    if (Core.isCompletedBefore(6219)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(183, "battleundera", "Skeletal Fire Mage");
    if (!this.Story.QuestProgression(176)) {
      Core.EnsureAccept(176);
      Core.HuntMonster("swordhavenundead", "Skeletal Soldier", "Slain Skeletal Soldier", 5);
      Core.EnsureComplete(176);
    }
    this.Story.KillQuest(177, "swordhavenundead", "Skeletal Ice Mage");
    this.Story.KillQuest(178, "swordhavenundead", "Undead Giant");
    this.Story.MapItemQuest(179, "castleundead", 38, 5);
    this.Story.KillQuest(180, "castleundead", "Skeletal Viking");
    if (!Bot.Quests.IsUnlocked(196)) {
      Core.Join("castleundead", "King2", "Center");
      Core.Join("Shadowfall");
      Core.SendPackets("%xt%zm%updateQuest%73922%43%1%");
      Bot.Send.Packet(`%xt%zm%updateQuest%188220%41%${(((Core.HeroAlignment > 1) ? 1 : Core.HeroAlignment))}%`);
      Core.Sleep(2000);
      Core.Join("shadowfall");
      Core.Sleep(2000);
      this.Story.ChainQuest(195);
    }
    this.Story.KillQuest(196, "chaoscrypt", "Chaorrupted Armor");
    if (!this.Story.QuestProgression(6216)) {
      Core.EnsureAccept(6216);
      Core.GetMapItem(39, 5, "prison");
      Core.BuyItem("prison", 1559, 42993);
      Core.EnsureComplete(6216);
    }
    this.Story.MapItemQuest(6217, "chaoscrypt", 5662);
    this.Story.KillQuest(6218, "chaoscrypt", "Chaorrupted Knight");
    if (!this.Story.QuestProgression(6219)) {
      Core.EnsureAccept(6219);
      Core.HuntMonster("forestchaos", "Chaorrupted Bear", "Chaorrupted Bear Defeated", 1);
      Core.HuntMonster("forestchaos", "Chaorrupted Wolf", "Chaorrupted Wolf Defeated", 7);
      Core.EnsureComplete(6219);
    }
  }
  Escherion() {
    if (Core.isCompletedBefore(272)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(245, "mobius", "Chaos Sp-Eye");
    this.Story.MapItemQuest(246, "mobius", 42, 5);
    this.Story.KillQuest(247, "mobius", "Fire Imp");
    this.Story.MapItemQuest(260, "mobius", 44);
    this.Story.KillQuest(248, "mobius", "Cyclops Raider");
    this.Story.KillQuest(249, "mobius", "Slugfit");
    this.Story.KillQuest(250, "faerie", "Chainsaw Sneevil");
    this.Story.MapItemQuest(251, "faerie", 43, 7);
    this.Story.KillQuest(252, "faerie", "Chainsaw Sneevil");
    this.Story.KillQuest(255, "faerie", "Cyclops Warlord");
    this.Story.KillQuest(256, "faerie", "Aracara");
    this.Story.KillQuest(257, "cornelis", "Gargoyle");
    this.Story.MapItemQuest(261, "cornelis", 45);
    this.Story.KillQuest(258, "cornelis", "Gargoyle");
    this.Story.MapItemQuest(262, "cornelis", 46);
    this.Story.KillQuest(259, "cornelis", "Stone Golem");
    this.Story.MapItemQuest(263, "cornelis", 47);
    this.Story.MapItemQuest(266, "mobius", 48);
    this.Story.MapItemQuest(267, "mobius", 49);
    this.Story.KillQuest(264, "mobius", "Cyclops Raider");
    if (!this.Story.QuestProgression(265)) {
      Core.EnsureAccept(265);
      Core.HuntMonster("faerie", "Chainsaw Sneevil", "Cardboard Box", 4);
      Core.EnsureComplete(265);
    }
    this.Story.KillQuest(268, "relativity", "Cyclops Raider");
    this.Story.KillQuest(269, "relativity", "Fire Imp");
    this.Story.KillQuest(270, "relativity", "Head Gargoyle");
    this.Story.MapItemQuest(271, "hydra", [50, 51, 52]);
    if (!this.Story.QuestProgression(272)) {
      Core.EnsureAccept(272);
      Core.KillEscherion("Defeated Escherion", true);
      Core.EnsureComplete(272);
    }
  }
  Vath() {
    if (Core.isCompletedBefore(363)) {
      return;
    }
    this.Story.PreLoad(this);
    Core.AddDrop("Snowbeard\u0027s Gold");
    this.Story.MapItemQuest(319, "tavern", 56, 7);
    this.Story.KillQuest(320, "pines", "Pine Grizzly");
    this.Story.KillQuest(321, "pines", "Red Shell Turtle");
    this.Story.KillQuest(322, "pines", "Twistedtooth");
    this.Story.KillQuest(324, "pines", "Red Shell Turtle");
    this.Story.KillQuest(325, "pines", "Pine Grizzly");
    this.Story.KillQuest(326, "pines", "LeatherWing");
    if ((!this.Story.QuestProgression(327) || !Core.isCompletedBefore(323))) {
      Core.EnsureAccept(327);
      Core.HuntMonster("pines", "Pine Troll", "Pine Air Freshener");
      Core.EnsureComplete(327);
      Bot.Wait.ForPickup("Snowbeard\u0027s Gold");
      Core.ChainComplete(323);
    }
    this.Story.MapItemQuest(344, "dwarfhold", 60);
    this.Story.KillQuest(331, "mountainpath", "Ore Balboa");
    this.Story.KillQuest(332, "mountainpath", "Vultragon");
    this.Story.KillQuest(333, "dwarfhold", "Chaos Drow");
    this.Story.KillQuest(334, "dwarfhold", "Glow Worm");
    this.Story.KillQuest(335, "dwarfhold", "Albino Bat");
    this.Story.KillQuest(336, "dwarfhold", "Chaotic Draconian");
    this.Story.MapItemQuest(337, "dwarfhold", 59, 7);
    this.Story.KillQuest(338, "dwarfhold", "Chaos Drow");
    this.Story.KillQuest(339, "dwarfhold", "Chaotic Draconian");
    if (!Bot.TempInv.Contains("Upper City Key")) {
      Core.AddDrop("Upper City Key");
      Core.EnsureAccept(340);
      Core.HuntMonster("dwarfhold", "Albino Bat", "Block of Talc");
      Core.EnsureComplete(340);
      Bot.Wait.ForTrue((() => Bot.TempInv.Contains("Upper City Key")), 20);
    }
    if (!Bot.TempInv.Contains("Upper City Key")) {
      /* [skipped: GotoStatement] */
    }
    Core.ChainComplete(343);
    Core.EnsureAccept(341);
    Core.HuntMonster("dwarfhold", "Amadeus", "Key Mold");
    Core.EnsureComplete(341);
    this.Story.MapItemQuest(346, "uppercity", 61);
    this.Story.KillQuest(347, "uppercity", "Drow Assassin");
    this.Story.KillQuest(348, "uppercity", "Chaotic Draconian");
    this.Story.KillQuest(349, "uppercity", "Chaos Egg");
    this.Story.KillQuest(350, "uppercity", "Terradactyl");
    this.Story.KillQuest(351, "uppercity", "Rhino Beetle");
    this.Story.KillQuest(352, "uppercity", "Cave Lizard");
    if (!Bot.Quests.IsUnlocked(354)) {
      Core.AddDrop("Thermite");
      Core.EnsureAccept(353);
      Core.HuntMonster("dwarfprison", "Balboa", "Balboa Core", 4);
      Core.HuntMonster("dwarfprison", "Chaos Drow", "Magnesium Flare");
      Core.HuntMonster("dwarfprison", "Albino Bat", "Rusted Claw", 3);
      Core.EnsureComplete(353);
    }
    if (!this.Story.QuestProgression(354)) {
      Core.AddDrop("Thermite");
      Core.Join("vath");
      Core.Jump("CutCap", "Left");
      Core.Sleep(2500);
      Bot.Quests.UpdateQuest(354);
      if (!Core.CheckInventory("Thermite")) {
        Core.EnsureAccept(353);
        Core.HuntMonster("dwarfprison", "Balboa", "Balboa Core", 4);
        Core.HuntMonster("dwarfprison", "Albino Bat", "Rusted Claw", 3);
        Core.HuntMonster("dwarfprison", "Chaos Drow", "Magnesium Flare");
        Core.EnsureComplete(353);
      }
      Core.Join("dwarfprison", "Enter", "Right");
      Core.EnsureComplete(354);
    }
    this.Story.KillQuest(355, "dwarfprison", "Warden Elfis");
    if (!this.Story.QuestProgression(356)) {
      Core.EnsureAccept(356);
      Core.HuntMonster("dwarfprison", "Albino Bat", "Nitrate Elements", 3);
      Core.HuntMonster("dwarfprison", "Chaos Drow", "Drow Shoelaces", 3);
      Core.HuntMonster("dwarfprison", "Balboa", "Flint Stone", 2);
      Core.EnsureComplete(356);
    }
    if (!this.Story.QuestProgression(357)) {
      if (!Core.CheckInventory("Tee-En-Tee")) {
        Core.EnsureAccept(356);
        Core.HuntMonster("dwarfprison", "Albino Bat", "Nitrate Elements", 3);
        Core.HuntMonster("dwarfprison", "Chaos Drow", "Drow Shoelaces", 3);
        Core.HuntMonster("dwarfprison", "Balboa", "Flint Stone", 2);
        Core.EnsureComplete(356);
      }
      Core.Join("dwarfprison");
      this.Story.ChainQuest(357);
    }
    this.Story.MapItemQuest(362, "roc", 62);
    this.Story.MapItemQuest(363, "stalagbite", 63);
  }
  Kitsune() {
    if (Core.isCompletedBefore(488)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(380)) {
      this.Story.MapItemQuest(380, "yokaiboat", 64);
      Core.HuntMonster("yokaiboat", "Kappa Ninja", "Kappa Ninja Slain", 7);
      Core.EnsureComplete(380);
    }
    if (!this.Story.QuestProgression(381)) {
      Core.EnsureAccept(381);
      Core.KillMonster("yokaiboat", "r4", "Spawn", "*", "Sail Permit");
      Core.EnsureComplete(381);
    }
    this.Story.KillQuest(382, "dragonkoi", "Ryoku");
    if (!this.Story.QuestProgression(402)) {
      Core.EnsureAccept(402);
      Core.HuntMonster("hachiko", "Samurai Nopperabo", "Samurai Questioned", 5);
      Core.HuntMonster("hachiko", "Ninja Nopperabo", "Ninja Questioned", 5);
      Core.EnsureComplete(402);
    }
    if (!this.Story.QuestProgression(403)) {
      Core.EnsureAccept(403);
      Core.KillMonster("hachiko", "Ox", "Center", "Samurai Nopperabo", "Note from DT");
      Core.EnsureComplete(403);
    }
    if (!this.Story.QuestProgression(405)) {
      Core.EnsureAccept(405);
      Core.KillMonster("hachiko", "Tiger", "Center", "Samurai Nopperabo", "Rat-Ox-Tiger Piece");
      Core.KillMonster("hachiko", "Snake", "Center", "Ninja Nopperabo", "Rabbit-Dragon-Snake piece");
      Core.KillMonster("hachiko", "Horse", "Center", "Samurai Nopperabo", "Horse-Sheep-Monkey piece");
      Core.KillMonster("hachiko", "Pig", "Center", "Ninja Nopperabo", "Rooster-Dog-Pig Piece");
      Core.EnsureComplete(405);
    }
    this.Story.KillQuest(406, "hachiko", "Dai Tengu");
    this.Story.MapItemQuest(466, "bamboo", 90);
    if (!this.Story.QuestProgression(467)) {
      Core.EnsureAccept(467);
      Core.HuntMonster("bamboo", "Tanuki", "Jinmenju Fruit Core", 5);
      Core.HuntMonster("bamboo", "Tanuki", "Charred Paper Talisman", 1);
      Core.EnsureComplete(467);
    }
    this.Story.KillQuest(468, "bamboo", "SoulTaker");
    this.Story.MapItemQuest(469, "junkyard", 91);
    if (!this.Story.QuestProgression(470)) {
      Core.EnsureAccept(470);
      Core.KillMonster("junkyard", "Enter", "Left", 1, "Wild Kara-Kasa", 5);
      Core.KillMonster("junkyard", "r2", "Left", 4, "Wild Bura-Bura", 4);
      Core.KillMonster("junkyard", "r2", "Left", 3, "Wild Biwa-Bokuboku", 3);
      Core.KillMonster("junkyard", "r3", "Left", 6, "Wild Koto-Furunushi", 2);
      Core.KillMonster("junkyard", "Enter", "Left", 2, "Wild Bakezouri", 1);
      Core.EnsureComplete(470);
    }
    this.Story.KillQuest(471, "junkyard", "Onibaba");
    if (!this.Story.QuestProgression(473)) {
      Core.EnsureAccept(473);
      Core.HuntMonster("yokairiver", "Funa-yurei", "Nori Recipe", 1);
      Core.HuntMonster("yokairiver", "Funa-yurei", "Cucumber Recipe", 1);
      Core.HuntMonster("yokairiver", "Funa-yurei", "Sumeshi Recipe", 1);
      Core.EnsureComplete(473);
    }
    if (!this.Story.QuestProgression(474)) {
      Core.EnsureAccept(474);
      Core.KillMonster("yokairiver", "r4", "Left", "Kappa Ninja", "Dried Nori Leaf", 6);
      Core.KillMonster("yokairiver", "r4", "Left", "Kappa Ninja", "Sumeshi Bundle", 3);
      Core.KillMonster("yokairiver", "r4", "Left", "Kappa Ninja", "Fresh Cucumber", 1);
      Core.GetMapItem(92, 1, "yokairiver");
      Core.EnsureComplete(474);
    }
    this.Story.KillQuest(476, "yokairiver", "Nure Onna");
    this.Story.KillQuest(477, "yokaigrave", "Skello Kitty");
    if (!this.Story.QuestProgression(478)) {
      Core.EnsureAccept(478);
      Core.HuntMonster("yokaigrave", "Ninja Nopperabo", "Ninja Face Mask", 4);
      Core.HuntMonster("yokaigrave", "Samurai Nopperabo", "Samurai Face Mask", 4);
      Core.EnsureComplete(478);
    }
    this.Story.KillQuest(479, "yokaigrave", "Neko Mata");
    this.Story.KillQuest(481, "odokuro", "O-dokuro");
    this.Story.KillQuest(484, "yokaiwar", "O-Dokuro\u0027s Head");
    this.Story.KillQuest(488, "kitsune", "kitsune");
  }
  Wolfwing() {
    if ((Core.isCompletedBefore(597) || Core.isCompletedBefore(598))) {
      return;
    }
    this.Story.PreLoad(this);
    Core.AddDrop("Red\u0027s Big Wolf Slaying Axe");
    this.Story.MapItemQuest(494, "darkoviagrave", 97);
    this.Story.KillQuest(495, "darkoviagrave", "Skeletal Fire Mage");
    this.Story.KillQuest(496, "darkoviagrave", "Rattlebones");
    this.Story.KillQuest(497, "darkoviagrave", "Albino Bat");
    this.Story.KillQuest(498, "darkoviagrave", "Blightfang");
    this.Story.KillQuest(308, "greenguardeast", "Wolf");
    this.Story.KillQuest(309, "greenguardwest", "Slime");
    this.Story.KillQuest(310, "greenguardwest", "Frogzard");
    this.Story.KillQuest(311, "greenguardeast", "Spider");
    if (!Core.isCompletedBefore(516)) {
      Core.AddDrop("Red\u0027s Big Wolf Slaying Axe");
      Core.EnsureAccept(514);
      Core.EnsureAccept(515);
      Core.HuntMonster("greenguardeast", "Spider", "Spider Documentation");
      Core.HuntMonster("greenguardeast", "Wolf", "Wolf Documentation");
      Core.HuntMonster("greenguardwest", "Slime", "Slime Documentation");
      Core.HuntMonster("greenguardwest", "Frogzard", "Frogzard Documentation");
      Core.KillMonster("greenguardwest", "West12", "Up", "Big Bad Boar", "Wereboar Documentation");
      Core.EnsureComplete(515);
      Bot.Wait.ForPickup("Red\u0027s Big Wolf Slaying Axe");
      Core.EnsureComplete(514);
    }
    this.Story.KillQuest(516, "darkoviaforest", "Dire Wolf");
    if (!this.Story.QuestProgression(517)) {
      Core.EnsureAccept(517);
      Core.HuntMonster("darkoviaforest", "Blood Maggot", "Vial of Blood", 3);
      Core.HuntMonster("darkoviaforest", "Blood Maggot", "Vial of Sweat", 2);
      Core.HuntMonster("darkoviaforest", "Blood Maggot", "Vial of Tears");
      Core.EnsureComplete(517);
    }
    this.Story.KillQuest(518, "darkoviaforest", "Lich of the Stone");
    this.Story.KillQuest(519, "safiria", "Blood Maggot");
    this.Story.KillQuest(520, "safiria", "Albino Bat");
    this.Story.KillQuest(521, "safiria", "Chaos Lycan");
    this.Story.KillQuest(522, "safiria", "Twisted Paw");
    this.Story.KillQuest(534, "lycan", "Dire Wolf");
    if (!this.Story.QuestProgression(535)) {
      Core.EnsureAccept(535);
      Core.HuntMonster("lycan", "Lycan Knight", "Lycan Knight Defeated", 2);
      Core.HuntMonster("lycan", "Lycan", "Lycan Defeated", 5);
      Core.EnsureComplete(535);
    }
    this.Story.KillQuest(536, "lycan", "Chaos Vampire Knight");
    if (!this.Story.QuestProgression(537)) {
      Core.EnsureAccept(537);
      Core.HuntMonster("lycan", "Sanguine", "Sanguine Mask");
      Core.EnsureComplete(537);
    }
    this.Story.ChainQuest(552);
    if (!this.Story.QuestProgression(564)) {
      Core.EnsureAccept(564);
      Core.KillMonster("lycanwar", "Boss", "Left", "Edvard");
      Core.Sleep(5000);
      this.Story.MapItemQuest(564, "chaoscave", 107);
    }
    this.Story.KillQuest(565, "chaoscave", "Werepyre");
    if (!this.Story.QuestProgression(566)) {
      Core.EnsureAccept(566);
      Core.KillMonster("chaoscave", "r3", "Left", "Werepyre", "Secret Words");
      Core.EnsureComplete(566);
    }
    if (!this.Story.QuestProgression(567)) {
      Bot.Quests.UpdateQuest(567);
      Core.EnsureAccept(567);
      Core.KillMonster("chaoscave", "r5", "Left", "DracoWerePyre", "DracoWerePyre Defeated");
      Core.EnsureComplete(567);
      Bot.Quests.UpdateQuest(597);
    }
    if (!this.Story.QuestProgression(597)) {
      if ((Core.HeroAlignment !== 1)) {
        Core.ChangeAlignment(Alignment.Good);
      }
      this.Story.ChainQuest(597);
    }
  }
  Kimberly() {
    if (Core.isCompletedBefore(710)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(648)) {
      Core.EnsureAccept(648);
      Core.HuntMonster("stairway", "Grateful Undead", "Grateful Undead Shirt", 4);
      Core.HuntMonster("stairway", "Rock Lobster", "Rock Lobster Tail", 4);
      Core.EnsureComplete(648);
    }
    this.Story.KillQuest(649, "stairway", "Rock Lobster");
    this.Story.KillQuest(650, "stairway", "Grateful Undead");
    if (!this.Story.QuestProgression(651)) {
      Core.EnsureAccept(651);
      Core.HuntMonster("stairway", "Elwood Bruise", "Defeated Elwood", 1);
      Core.HuntMonster("stairway", "Jake Bruise", "Defeated Jake", 1);
      Core.EnsureComplete(651);
    }
    this.Story.KillQuest(658, "beehive", "Stinger");
    this.Story.KillQuest(659, "beehive", "Killer Queen Bee");
    if (!this.Story.QuestProgression(660)) {
      Core.EnsureAccept(660);
      Core.KillMonster("beehive", "r6", "Right", "*", "No Shoes!");
      Core.EnsureComplete(660);
    }
    if (!this.Story.QuestProgression(661)) {
      Core.Join("beehive");
      this.Story.ChainQuest(661);
    }
    if (!this.Story.QuestProgression(675)) {
      Core.EnsureAccept(675);
      Core.KillMonster("orchestra", "R7", "Down", "Mozard", "Fire Flea", 15);
      Core.EnsureComplete(675);
    }
    if (!this.Story.QuestProgression(676)) {
      Core.EnsureAccept(676);
      Core.KillMonster("orchestra", "R4", "Down", "Pachelbel\u0027s Cannon ", "Cannon Powder");
      Core.EnsureComplete(676);
    }
    this.Story.KillQuest(677, "orchestra", "Mozard");
    this.Story.KillQuest(678, "orchestra", "Faust");
    if (!this.Story.QuestProgression(4827)) {
      Core.EnsureAccept(4827);
      Core.HuntMonster("stairway", "Rock Lobster", "Lobster Rocked", 5);
      Core.HuntMonster("stairway", "Grateful Undead", "Ungrateful Undead", 5);
      Core.EnsureComplete(4827);
    }
    this.Story.ChainQuest(707);
    if (!this.Story.QuestProgression(709)) {
      Core.EnsureAccept(709);
      Core.HuntMonster("palooza", "Pony Gary Yellow", "Pony Gary Yellow Defeated");
      Core.EnsureComplete(709);
    }
    if (!this.Story.QuestProgression(710)) {
      Core.EnsureAccept(710);
      Core.HuntMonster("palooza", "Kimberly", "Kimberly Defeated");
      Core.EnsureComplete(710);
    }
  }
  Ledgermayne() {
    if (Core.isCompletedBefore(847)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(805, "arcangrove", 139);
    this.Story.MapItemQuest(806, "cloister", 142);
    this.Story.MapItemQuest(807, "cloister", 140);
    this.Story.KillQuest(808, "cloister", "Acornent");
    this.Story.KillQuest(809, "cloister", "Karasu");
    if (!this.Story.QuestProgression(810)) {
      Core.EnsureAccept(810);
      Bot.Shops.SellItem(43280);
      Bot.Wait.ForItemSell();
      this.Adv.BuyItem("embersea", 1100, 5572, 17967);
      Core.GetMapItem(141, 3, "cloister");
      Core.EnsureComplete(810);
    }
    this.Story.KillQuest(811, "cloister", "Wendigo");
    this.Story.MapItemQuest(813, "mudluk", 143);
    this.Story.KillQuest(814, "mudluk", "Swamp Lurker");
    this.Story.KillQuest(815, "mudluk", "Swamp Lurker");
    this.Story.KillQuest(816, "arcangrove", "Gorillaphant");
    this.Story.KillQuest(817, "mudluk", "Swamp Frogdrake");
    this.Story.KillQuest(818, "mudluk", "Tiger Leech");
    this.Story.MapItemQuest(825, "natatorium", 144);
    this.Story.MapItemQuest(826, "natatorium", 145, 12);
    this.Story.KillQuest(827, "natatorium", "Anglerfish");
    this.Story.KillQuest(828, "natatorium", "Merdraconian");
    if (!this.Story.QuestProgression(829)) {
      Core.EnsureAccept(829);
      Core.HuntMonster("arcangrove", "Seed Spitter", "Brain Coral", 5);
      Core.HuntMonster("cloister", "Acornent", "Staghorns", 4);
      Core.HuntMonster("cloister", "Karasu", "Sea Fan", 3);
      Core.HuntMonster("cloister", "Wendigo", "Sea Whip");
      Core.HuntMonster("mudluk", "Swamp Frogdrake", "Anemones", 6);
      Core.EnsureComplete(829);
    }
    this.Story.KillQuest(830, "natatorium", "Nessie");
    this.Story.MapItemQuest(831, "gilead", 146);
    if (!this.Story.QuestProgression(832)) {
      Core.EnsureAccept(832);
      Core.HuntMonster("gilead", "Earth Elemental", "Dregs Essence", 5);
      Core.HuntMonster("arcangrove", "Seed Spitter", "Spitter Spirit", 4);
      Core.EnsureComplete(832);
    }
    if (!this.Story.QuestProgression(833)) {
      Core.EnsureAccept(833);
      Core.HuntMonster("gilead", "Water Elemental", "Aqueous Essence", 5);
      Core.HuntMonster("natatorium", "Merdraconian", "MerCore", 6);
      Core.EnsureComplete(833);
    }
    if (!this.Story.QuestProgression(834)) {
      Core.EnsureAccept(834);
      Core.HuntMonster("gilead", "Wind Elemental", "Welkin Essence", 5);
      Core.HuntMonster("cloister", "Karasu", "Karasu Soul", 8);
      Core.EnsureComplete(834);
    }
    if (!this.Story.QuestProgression(835)) {
      Core.EnsureAccept(835);
      Core.HuntMonster("gilead", "Fire Elemental", "Pyre Essence", 5);
      Core.HuntMonster("mudluk", "Swamp Frogdrake", "Fire Salamander", 5);
      Core.EnsureComplete(835);
    }
    this.Story.KillQuest(836, "gilead", "Mana Elemental");
    this.Story.MapItemQuest(838, "mafic", 147);
    this.Story.KillQuest(839, "mafic", "Volcanic Maggot");
    this.Story.KillQuest(840, "mafic", "Scoria Serpent");
    this.Story.KillQuest(841, "mafic", "Living Fire");
    this.Story.KillQuest(842, "mafic", "Mafic Dragon");
    this.Story.KillQuest(843, "elemental", "Mana Imp");
    this.Story.KillQuest(844, "elemental", "Mana Falcon");
    if (!this.Story.QuestProgression(845)) {
      Core.EnsureAccept(845);
      Core.HuntMonster("mafic", "Mafic Dragon", "Astral Orb of Mafic");
      Core.HuntMonster("cloister", "Wendigo", "Astral Orb of the Cloister");
      Core.HuntMonster("mudluk", "Tiger Leech", "Astral Orb of Mudluk");
      Core.HuntMonster("natatorium", "Nessie", "Astral Orb of Natatorium");
      Core.HuntMonster("gilead", "Mana Elemental", "Astral Orb of Gilead");
      Core.EnsureComplete(845);
    }
    if (!this.Story.QuestProgression(846)) {
      Core.EnsureAccept(846);
      Bot.Quests.UpdateQuest(847);
      Core.HuntMonster("elemental", "Mana Golem", "Mana Golem Defeated");
      Core.EnsureComplete(846);
    }
    this.KillLedgermayne();
  }
  KillLedgermayne() {
    if ((this.Story.QuestProgression(847) || !Core.EnsureAccept(847))) {
      return;
    }
    (Bot.Events.ExtensionPacketReceived -= this.LedgermayneZoneListener);
    (Bot.Events.ExtensionPacketReceived += this.LedgermayneZoneListener);
    try {
      Core.HuntMonster("ledgermayne", "Ledgermayne", "Ledgermayne Defeated");
    } finally {
      (Bot.Events.ExtensionPacketReceived -= this.LedgermayneZoneListener);
    }
    Core.EnsureComplete(847);
  }
  LedgermayneZoneListener(packet) {
    if ((((Bot.ShouldStop() || ((Bot.Player?.Alive) !== true)) || !(String((Bot.Map?.Name) || "").toLowerCase() === String("ledgermayne" || "").toLowerCase())) || (((__c => __c == null ? null : ((__c => __c == null ? null : ((__c => __c == null ? null : String(__c))(__c.type)))(__c["params"])))(packet)) !== "json"))) {
      return;
    }
    let data = packet["params"].dataObj;
    if ((((__c => __c == null ? null : ((__c => __c == null ? null : String(__c))(__c.cmd)))(data)) !== "event")) {
      return;
    }
    let zoneSet = ((__c => __c == null ? null : ((__c => __c == null ? null : ((__c => __c == null ? null : String(__c))(__c.zoneSet)))(__c.args)))(data));
    if ((zoneSet == null)) {
      return;
    }
    let x = 0;
    let y = 0;
    if (zoneSet.Equals("A", StringComparison.OrdinalIgnoreCase)) {
      ([x, y] = [292, 355]);
    } else {
      if (zoneSet.Equals("B", StringComparison.OrdinalIgnoreCase)) {
        ([x, y] = [750, 350]);
      } else {
        if ((zoneSet.length === 0)) {
          ([x, y] = [592, 250]);
        } else {
          return;
        }
      }
    }
    Task.Run((() => Bot.Player.WalkTo(x, y, 9)));
  }
  Tibicenas() {
    if (Core.isCompletedBefore(1005)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(930, "sandport", 251);
    this.Story.KillQuest(931, "sandport", "Sandshark");
    this.Story.KillQuest(932, "sandport", "Tomb Robber");
    this.Story.KillQuest(933, "sandport", "Tomb Robber");
    if (!this.Story.QuestProgression(934)) {
      Core.EnsureAccept(934);
      Core.KillMonster("sandport", "r6", "Left", "Sell-Sword Leader", "Sell-Sword Leader Defeated");
      Core.KillMonster("sandport", "r5", "Left", "Horc Sell-Sword", "Horc Sell-Swords Defeated", 3);
      Core.EnsureComplete(934);
    }
    Bot.Quests.UpdateQuest(4614);
    this.Story.KillQuest(967, "pyramid", "Golden Scarab");
    this.Story.KillQuest(968, "pyramid", "Anubis Deathguard");
    this.Story.KillQuest(969, "pyramid", "Mummy");
    this.Story.KillQuest(970, "pyramid", "Golden Scarab");
    this.Story.MapItemQuest(971, "pyramid", 304);
    if (!this.Story.QuestProgression(972)) {
      Core.EnsureAccept(972);
      Core.KillMonster("wanders", "r2", "Right", "Kalestri Worshiper", "Dark Medallion", 8);
      Core.EnsureComplete(972);
    }
    if (!this.Story.QuestProgression(973)) {
      Core.EnsureAccept(973);
      Core.KillMonster("wanders", "r3", "Right", "Kalestri Hound", "Hound Defeated", 10);
      Core.EnsureComplete(973);
    }
    if (!this.Story.QuestProgression(974)) {
      Core.EnsureAccept(974);
      Core.KillMonster("wanders", "r3", "Right", "Kalestri Hound", "Evil Essence", 10);
      Core.EnsureComplete(974);
    }
    if (!this.Story.QuestProgression(975)) {
      Core.EnsureAccept(975);
      Core.KillMonster("wanders", "r5", "Right", "Lotus Spider", "Spider Defeated", 10);
      Core.EnsureComplete(975);
    }
    if (!this.Story.QuestProgression(976)) {
      Core.EnsureAccept(976);
      Core.GetMapItem(306, 1, "wanders");
      Core.EnsureComplete(976);
    }
    if (!this.Story.QuestProgression(977)) {
      Core.EnsureAccept(977);
      Core.KillMonster("wanders", "r5", "Right", "Lotus Spider", "Dreamsand");
      Core.EnsureComplete(977);
    }
    if (!this.Story.QuestProgression(978)) {
      Core.EnsureAccept(978);
      Core.KillMonster("wanders", "Boss", "Left", "Sek-Duat", "Sek-Duat Defeated");
      Core.EnsureComplete(978);
    }
    this.Story.MapItemQuest(995, "sandcastle", 361);
    this.Story.KillQuest(996, "sandcastle", "War Hyena");
    this.Story.KillQuest(997, "sandcastle", "War Mummy");
    this.Story.KillQuest(998, "sandcastle", "War Hyena");
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(999, "sandcastle", "Chaos Sphinx");
    Core.EquipClass(ClassType.Farm);
    this.Story.KillQuest(1000, "djinn", "Lamia");
    this.Story.KillQuest(1001, "sandsea", "Desert Vase");
    this.Story.KillQuest(1002, "sandsea", "Bupers Camel");
    this.Story.KillQuest(1003, "djinn", "Harpy");
    this.Story.MapItemQuest(1004, "djinn", 370, 5);
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(1005, "djinn", "Tibicenas");
  }
  KhasaandaHorc() {
    if (Core.isCompletedBefore(1473)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(1232)) {
      Core.EquipClass(ClassType.Farm);
      Core.EnsureAccept(1232);
      Core.HuntMonster("crossroads", "Chinchilizard", "Scaly Skin Scrub", 7);
      Core.HuntMonster("bloodtusk", "Trollola Plant", "Perfumed Trollola Flower", 5);
      this.Story.MapItemQuest(1232, "bloodtusk", 523);
    }
    if (!this.Story.QuestProgression(1233)) {
      Core.EquipClass(ClassType.Farm);
      Core.EnsureAccept(1233);
      Core.HuntMonster("crossroads", "Lemurphant", "Lemurphant Stones", 5);
      Core.HuntMonster("crossroads", "Koalion", "Golden Down-fur", 5);
      Core.EnsureComplete(1233);
    }
    if (!this.Story.QuestProgression(1234)) {
      Core.EquipClass(ClassType.Farm);
      Core.EnsureAccept(1234);
      Core.KillMonster("bloodtusk", "r8", "Left", "Crystal-Rock", "Polished Rocks", 3);
      Core.HuntMonster("crossroads", "Lemurphant", "Lemurphant Ivory", 5);
      Core.HuntMonster("crossroads", "Chinchilizard", "Liz-Leather Thongs", 5);
      this.Story.MapItemQuest(1234, "crossroads", 525);
    }
    if (!this.Story.QuestProgression(1235)) {
      Core.EquipClass(ClassType.Farm);
      Core.EnsureAccept(1235);
      Core.HuntMonster("bloodtusk", "Trollola Plant", "Trollola Plant Resin", 4);
      Core.HuntMonster("crossroads", "Lemurphant", "Lemurphant Musk", 5);
      Core.HuntMonster("crossroads", "Koalion", "Fur for Firestarting", 5);
      this.Story.MapItemQuest(1235, "crossroads", 521, 10);
    }
    this.Story.ChainQuest(1236);
    if (!this.Story.QuestProgression(1237)) {
      Core.EquipClass(ClassType.Farm);
      Core.EnsureAccept(1237);
      Core.HuntMonster("bloodtusk", "Rock", "Skin of the Mountain", 3);
      Core.HuntMonster("crossroads", "Koalion", "Koalion Claw", 5);
      Core.HuntMonster("crossroads", "Lemurphant", "Lemurphant Tusks", 5);
      this.Story.MapItemQuest(1237, "crossroads", 524, 5);
      this.Story.MapItemQuest(1237, "crossroads", 522, 5);
      Core.EnsureComplete(1237);
    }
    this.Story.ChainQuest(1241);
    this.Story.ChainQuest(1273);
    this.Story.MapItemQuest(1280, "ravinetemple", 553);
    this.Story.MapItemQuest(1281, "ravinetemple", 554, 5);
    this.Story.MapItemQuest(1281, "ravinetemple", [555, 556], 10);
    this.Story.KillQuest(1282, "ravinetemple", "Temple Guardian");
    if (!this.Story.QuestProgression(1283)) {
      Core.EnsureAccept(1283);
      Core.GetMapItem(557, 10, "ravinetemple");
      Core.HuntMonster("ravinetemple", "Temple Guardian", "Sharpened Bone Stake", 5);
      Core.EnsureComplete(1283);
    }
    this.Story.KillQuest(1284, "ravinetemple", "Temple Guardian");
    this.Story.MapItemQuest(1375, "alliance", [679, 680]);
    if (!this.Story.QuestProgression(1376)) {
      Core.EquipClass(ClassType.Farm);
      Core.EnsureAccept(1376);
      Core.HuntMonster("alliance", "Good Soldier", "Good Soldier Vanquished", 10);
      Core.HuntMonster("alliance", "Evil Soldier", "Evil Soldier Vanquished", 10);
      Core.EnsureComplete(1376);
    }
    this.Story.MapItemQuest(1377, "alliance", 675, 10);
    this.Story.MapItemQuest(1378, "alliance", 676);
    this.Story.KillQuest(1379, "alliance", "Chaorrupted Evil Soldier");
    if (!this.Story.QuestProgression(1380)) {
      Core.EnsureAccept(1380);
      Core.HuntMonster("alliance", "General Cynari", "Cynari Defeated!");
      Core.HuntMonster("alliance", "General Tibias", "Tibias Defeated!");
      Core.EnsureComplete(1380);
    }
    this.Story.KillQuest(1424, "ancienttemple", "Chaotic Vulture");
    if (!this.Story.QuestProgression(1425)) {
      Core.EnsureAccept(1425);
      Core.GetMapItem(706, 7, "ancienttemple");
      Core.HuntMonster("ancienttemple", "Chaotic Vulture", "Stolen Urn", 7);
      Core.EnsureComplete(1425);
    }
    this.Story.KillQuest(1426, "ancienttemple", "Chaos Troll Spirit");
    this.Story.KillQuest(1427, "ancienttemple", "Serpentress");
    this.Story.MapItemQuest(1428, "ancienttemple", 707);
    this.Story.MapItemQuest(1456, "orecavern", 717);
    if (!this.Story.QuestProgression(1457)) {
      Core.EnsureAccept(1457);
      Core.GetMapItem(719, 5, "orecavern");
      Core.HuntMonster("orecavern", "Crashroom", "Light Orb Recovered", 10);
      Core.EnsureComplete(1457);
    }
    this.Story.MapItemQuest(1458, "orecavern", 718, 5);
    this.Story.KillQuest(1459, "orecavern", "Chaorrupted Evil Soldier");
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(1460, "orecavern", "Naga Baas");
    this.Story.MapItemQuest(1469, "dreamnexus", [734, 735, 736, 737]);
    if (!this.Story.QuestProgression(1470)) {
      Core.EquipClass(ClassType.Farm);
      Core.EnsureAccept(1470);
      Core.HuntMonster("dreamnexus", "Dark Wyvern", "Wyvern Scales", 2);
      Core.HuntMonster("dreamnexus", "Dark Wyvern", "Wyvern Claws", 2);
      Core.HuntMonster("dreamnexus", "Aether Serpent", "Serpent Fangs", 2);
      Core.HuntMonster("dreamnexus", "Aether Serpent", "Serpent Hair", 2);
      Core.EnsureComplete(1470);
    }
    this.Story.MapItemQuest(1471, "dreamnexus", 738, 10);
    this.Story.MapItemQuest(1471, "dreamnexus", 739, 11);
    if (!this.Story.QuestProgression(1472)) {
      Core.EquipClass(ClassType.Farm);
      Core.EnsureAccept(1472);
      Core.HuntMonster("dreamnexus", "Solar Phoenix", "Phoenix Tear", 10);
      Core.HuntMonster("dreamnexus", "Solar Phoenix", "Phoenix Blood", 5);
      Core.EnsureComplete(1472);
    }
    if (!this.Story.QuestProgression(1473)) {
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(1473);
      Core.KillMonster("dreamnexus", "r17a", "Up", "Khasaanda", "Khasaanda Defeated!", false);
      Core.EnsureComplete(1473);
      Bot.Wait.ForQuestComplete(1473);
    }
  }
  CutSceneFixer(map, cell, pad) {
    if (((map === "icewindwar") && (cell !== "r17a"))) {
      while ((!Bot.ShouldStop() && (Bot.Player.Cell() !== "r17a"))) {
        Core.Sleep(2500);
        Core.Jump("r17a");
        Core.Sleep(2500);
      }
    }
    if (((map === "finalbattle") && !Core.isCompletedBefore(3878))) {
      if (!Bot.Quests.IsUnlocked(3877)) {
        while ((!Bot.ShouldStop() && (Bot.Player.Cell() !== "r1"))) {
          Core.Sleep(2500);
          Core.Jump("r1");
          Core.Sleep(2500);
        }
      } else {
        if (!Core.isCompletedBefore(3878)) {
          while ((!Bot.ShouldStop() && (Bot.Player.Cell() !== "r4"))) {
            Core.Sleep(2500);
            Core.Jump("r4");
            Core.Sleep(2500);
          }
        } else {
          if (Core.isCompletedBefore(3878)) {
            while ((!Bot.ShouldStop() && (Bot.Player.Cell() !== "r9"))) {
              Core.Sleep(2500);
              Core.Jump("r9");
              Core.Sleep(2500);
            }
          }
        }
      }
    }
    (Bot.Events.CellChanged -= this.CutSceneFixer);
  }
  KhasaandaTroll() {
    if (Core.isCompletedBefore(1468)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(1226)) {
      Core.EnsureAccept(1226);
      Core.HuntMonster("crossroads", "Chinchilizard", "Scaly Skin Scrub", 7);
      Core.HuntMonster("bloodtusk", "Trollola Plant", "Perfumed Trollola Flower", 5);
      this.Story.MapItemQuest(1226, "bloodtusk", 523);
    }
    if (!this.Story.QuestProgression(1227)) {
      Core.EnsureAccept(1227);
      Core.HuntMonster("crossroads", "Lemurphant", "Lemurphant Stones", 5);
      Core.HuntMonster("crossroads", "Koalion", "Golden Down-Fur", 5);
      Core.EnsureComplete(1227);
    }
    if (!this.Story.QuestProgression(1228)) {
      Core.EnsureAccept(1228);
      Core.HuntMonster("bloodtusk", "Crystal-Rock", "Mountain Crystal", 3);
      Core.HuntMonster("crossroads", "Chinchilizard", "Liz-Leather Thongs", 5);
      Core.HuntMonster("crossroads", "Lemurphant", "Lemurphant Ivory", 5);
      this.Story.MapItemQuest(1228, "crossroads", 525);
    }
    if (!this.Story.QuestProgression(1229)) {
      Core.EnsureAccept(1229);
      Core.HuntMonster("crossroads", "Lemurphant", "Lemurphant Musk", 5);
      Core.HuntMonster("bloodtusk", "Trollola Plant", "Trollola Plant Resin", 4);
      Core.HuntMonster("crossroads", "Koalion", "Fur for Firestarting", 5);
      this.Story.MapItemQuest(1229, "crossroads", 521, 10);
    }
    if (!this.Story.QuestProgression(1230)) {
      this.Story.ChainQuest(1230);
    }
    if (!this.Story.QuestProgression(1231)) {
      Core.EnsureAccept(1231);
      Core.HuntMonster("crossroads", "Lemurphant", "Lemurphant Tusks", 5);
      Core.HuntMonster("crossroads", "Koalion", "Koalion Claw", 5);
      Core.HuntMonster("bloodtusk", "Crystal-Rock", "Singing Crystals", 3);
      this.Story.MapItemQuest(1231, "crossroads", 522, 5);
      this.Story.MapItemQuest(1231, "crossroads", 524, 10);
    }
    if (!this.Story.QuestProgression(1240)) {
      Core.EnsureAccept(1240);
      Core.Join("crossroads");
      Core.Sleep(2000);
      Core.Join("crossroads");
      Core.Jump("CutE", "Left");
      Core.Sleep(2000);
      Core.EnsureComplete(1240);
    }
    this.Story.ChainQuest(1272);
    this.Story.MapItemQuest(1274, "ravinetemple", 553);
    this.Story.MapItemQuest(1275, "ravinetemple", 554, 5);
    this.Story.MapItemQuest(1275, "ravinetemple", [555, 556], 10);
    this.Story.KillQuest(1276, "ravinetemple", "Temple Guardian");
    if (!this.Story.QuestProgression(1277)) {
      Core.EnsureAccept(1277);
      Core.GetMapItem(557, 10, "ravinetemple");
      Core.HuntMonster("ravinetemple", "Temple Guardian", "Sharpened Bone Stake", 5);
      Core.EnsureComplete(1277);
    }
    this.Story.KillQuest(1278, "ravinetemple", "Temple Guardian");
    this.Story.MapItemQuest(1369, "alliance", [679, 680]);
    if (!this.Story.QuestProgression(1370)) {
      Core.EnsureAccept(1370);
      Core.HuntMonster("alliance", "Good Soldier", "Good Soldier Vanquished", 6);
      Core.HuntMonster("alliance", "Evil Soldier", "Evil Soldier Vanquished", 6);
      Core.EnsureComplete(1370);
    }
    this.Story.MapItemQuest(1371, "alliance", 675, 10);
    this.Story.MapItemQuest(1372, "alliance", 676);
    this.Story.KillQuest(1373, "alliance", "Chaorrupted Evil Soldier");
    if (!this.Story.QuestProgression(1374)) {
      Core.EnsureAccept(1374);
      Core.HuntMonster("alliance", "General Cynari", "Cynari Defeated!", 1);
      Core.HuntMonster("alliance", "General Tibias", "Tibias Defeated!", 1);
      Core.EnsureComplete(1374);
    }
    this.Story.KillQuest(1419, "ancienttemple", "Chaotic Vulture");
    if (!this.Story.QuestProgression(1420)) {
      Core.EnsureAccept(1420);
      Core.GetMapItem(706, 7, "ancienttemple");
      Core.HuntMonster("ancienttemple", "Chaotic Vulture", "Stolen Urn", 7);
      Core.EnsureComplete(1420);
    }
    this.Story.KillQuest(1421, "ancienttemple", "Chaos Troll Spirit");
    this.Story.KillQuest(1422, "ancienttemple", "Serpentress");
    this.Story.MapItemQuest(1423, "ancienttemple", 707);
    this.Story.MapItemQuest(1451, "orecavern", 717);
    if (!this.Story.QuestProgression(1452)) {
      Core.EnsureAccept(1452);
      Core.GetMapItem(719, 5, "orecavern");
      Core.HuntMonster("orecavern", "Crashroom", "Light Orb Recovered", 10);
      Core.EnsureComplete(1452);
    }
    this.Story.MapItemQuest(1453, "orecavern", 718, 5);
    this.Story.KillQuest(1454, "orecavern", "Chaorrupted Evil Soldier");
    this.Story.KillQuest(1455, "orecavern", "Naga Baas");
    this.Story.MapItemQuest(1464, "dreamnexus", [734, 735, 736, 737]);
    if (!this.Story.QuestProgression(1465)) {
      Core.EnsureAccept(1465);
      Core.HuntMonster("dreamnexus", "Dark Wyvern", "Wyvern Scales", 2);
      Core.HuntMonster("dreamnexus", "Dark Wyvern", "Wyvern Claws", 2);
      Core.HuntMonster("dreamnexus", "Aether Serpent", "Serpent Fangs", 2);
      Core.HuntMonster("dreamnexus", "Aether Serpent", "Serpent Hair", 2);
      Core.EnsureComplete(1465);
    }
    this.Story.MapItemQuest(1466, "dreamnexus", 738, 10);
    this.Story.MapItemQuest(1466, "dreamnexus", 739, 11);
    if (!this.Story.QuestProgression(1467)) {
      Core.EnsureAccept(1467);
      Core.HuntMonster("dreamnexus", "Solar Phoenix", "Phoenix Tear", 10);
      Core.HuntMonster("dreamnexus", "Solar Phoenix", "Phoenix Blood", 5);
      Core.EnsureComplete(1467);
    }
    this.Story.KillQuest(1468, "dreamnexus", "Khasaanda");
  }
  Iadoa() {
    if (Core.isCompletedBefore(2519)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(2239, "thespan", [1358, 1359, 1360, 1361, 1362, 1363]);
    if (!this.Story.QuestProgression(2240)) {
      Core.EnsureAccept(2240);
      Core.HuntMonster("timelibrary", "Sneak", "AQ Dimension Key", 1);
      Core.HuntMonster("timelibrary", "Tog", "DF Dimension Key", 1);
      Core.HuntMonster("timelibrary", "Shadowscythe", "MQ Dimension Key", 1);
      Core.EnsureComplete(2240);
    }
    if (!this.Story.QuestProgression(2241)) {
      Core.EnsureAccept(2241);
      Core.HuntMonster("timelibrary", "Moglin Ghost", "Necromancy in AQ Knowledge");
      Core.HuntMonster("timelibrary", "Undead Knight", "Tales of Planet-Peril Page", 6);
      this.Story.MapItemQuest(2241, "timelibrary", 1365, 3);
    }
    if (!this.Story.QuestProgression(2242)) {
      Core.EnsureAccept(2242);
      Core.HuntMonster("timelibrary", "Tog", "Elemental Orb Knowledge", 8);
      Core.HuntMonster("timelibrary", "Tog", "\u0022Draconic Prophecy\u0022 Page", 6);
      this.Story.MapItemQuest(2242, "timelibrary", 1366, 2);
    }
    if (!this.Story.QuestProgression(2243)) {
      Core.EnsureAccept(2243);
      Core.HuntMonster("timelibrary", "Shadowscythe", "Shadowscythe Combat Strategy", 7);
      Core.HuntMonster("timelibrary", "Training Globe", "Galactic Hypertron Engines: A Primer");
      this.Story.MapItemQuest(2243, "timelibrary", 1367);
    }
    if (!this.Story.QuestProgression(2244)) {
      Core.EnsureAccept(2244);
      Core.HuntMonster("timelibrary", "Queen\u0027s Recruit", "The Future is Now", 3);
      Core.HuntMonster("timelibrary", "Queen\u0027s Recruit", "Past Failures Brought Us Here", 2);
      Core.HuntMonster("timelibrary", "Queen\u0027s Knight", "Princess Freed... but for what?", 2);
      this.Story.MapItemQuest(2244, "timelibrary", 1368);
    }
    this.Story.KillQuest(2253, "timevoid", "Ephemerite");
    if (!this.Story.QuestProgression(2254)) {
      Core.EnsureAccept(2254);
      Core.HuntMonster("timevoid", "Time-Travel Fairy", "Exaglass", 4);
      Core.HuntMonster("timevoid", "Time-Travel Fairy", "Fairy Plasma", 8);
      this.Story.MapItemQuest(2254, "timevoid", 1438, 16);
    }
    if (!this.Story.QuestProgression(2255)) {
      Core.EnsureAccept(2255);
      Core.GetMapItem(1439, 12, "timevoid");
      Core.HuntMonster("timevoid", "Ephemerite", "Ephemeral Dust", 4);
      Core.HuntMonster("timevoid", "Time-Travel Fairy", "Fairy Plasma", 4);
      Core.EnsureComplete(2255);
    }
    if (!this.Story.QuestProgression(2256)) {
      Core.EnsureAccept(2256);
      Core.HuntMonster("timevoid", "Time-Travel Fairy", "Powdered Fairy Wings", 6);
      Core.HuntMonster("timevoid", "Void Phoenix", "Dried Phoenix Tears", 6);
      Core.EnsureComplete(2256);
    }
    this.Story.MapItemQuest(2257, "timevoid", [1440, 1441, 1442, 1443]);
    this.Story.KillQuest(2258, "timevoid", "Unending Avatar", false);
    this.Story.MapItemQuest(2376, "aqlesson", 1467);
    this.Story.KillQuest(2377, "aqlesson", "Ninja");
    this.Story.MapItemQuest(2378, "aqlesson", 1468, 8);
    this.Story.MapItemQuest(2378, "aqlesson", 1469);
    if (!this.Story.QuestProgression(2379)) {
      Core.EnsureAccept(2379);
      Core.GetMapItems([[1470, 3], [1471, 3]], "aqlesson");
      Core.HuntMonster("aqlesson", "Eternite Ore", "TimeSpark Acquired", 3);
      Core.HuntMonster("aqlesson", "Water Elemental", "Tears of Joy Acquired", 3);
      Core.EnsureComplete(2379);
    }
    if (!this.Story.QuestProgression(2380)) {
      Core.EnsureAccept(2380);
      Core.GetMapItems([[1473, 3], [1472, 3]], "aqlesson");
      Core.HuntMonster("aqlesson", "Ice Elemental", "Frigid Liquid Acquired", 3);
      Core.HuntMonster("aqlesson", "Fire Elemental", "Heart of Lava Acquired", 3);
      Core.EnsureComplete(2380);
    }
    this.Story.KillQuest(2381, "aqlesson", "Void Dragon");
    this.Story.KillQuest(2382, "aqlesson", "Firezard");
    this.Story.KillQuest(2383, "aqlesson", "Ice Elemental");
    this.Story.MapItemQuest(2384, "thespan", 1474);
    this.Story.KillQuest(2385, "aqlesson", "Akriloth");
    this.Story.KillQuest(2386, "aqlesson", "Carnax");
    this.Story.MapItemQuest(2470, "dflesson", 1549, 8);
    if (!this.Story.QuestProgression(2471)) {
      Core.EnsureAccept(2471);
      Core.HuntMonster("dflesson", "Fire Elemental", "Slain Flame Elemental", 8);
      Core.HuntMonster("dflesson", "Fire Elemental", "Chaos Gemerald", 4);
      Core.EnsureComplete(2471);
    }
    if (!this.Story.QuestProgression(2472)) {
      Core.EnsureAccept(2472);
      Core.HuntMonster("dflesson", "Lava Slime", "Slain Slime", 5);
      Core.HuntMonster("dflesson", "Fire Elemental", "Slain Elemental", 6);
      Core.HuntMonster("dflesson", "Fire Elemental", "Blue Clue");
      Core.EnsureComplete(2472);
    }
    if (!this.Story.QuestProgression(2473)) {
      Core.EnsureAccept(2473);
      Core.HuntMonster("dflesson", "Tog", "Life AND the Universe", 4);
      Core.HuntMonster("dflesson", "Agitated Orb", "Everything", 5);
      Core.HuntMonster("dflesson", "Agitated Orb", "Hoopy Frood\u0027s Towel", 3);
      Core.EnsureComplete(2473);
    }
    this.Story.KillQuest(2474, "dflesson", "Vultragon");
    this.Story.KillQuest(2475, "dflesson", "Chaos Sp-Eye");
    this.Story.KillQuest(2476, "dflesson", "Chaorrupted Evil Soldier");
    if (!this.Story.QuestProgression(2477)) {
      Core.EnsureAccept(2477);
      Core.HuntMonster("dflesson", "Lava Golem", "Golem Crushed", 6);
      Core.HuntMonster("dflesson", "Fire Elemental", "Elemental Eliminated", 3);
      Core.EnsureComplete(2477);
    }
    if (!this.Story.QuestProgression(2478)) {
      Core.EnsureAccept(2478);
      Core.HuntMonster("dflesson", "Chaotic Horcboar", "Hero Protein", 1);
      Core.HuntMonster("dflesson", "Chaotic Chicken", "Spell Rune", 5);
      Core.EnsureComplete(2478);
    }
    this.Story.KillQuest(2479, "dflesson", "Fluffy the Dracolich");
    this.Story.MapItemQuest(2504, "mqlesson", 1580, false);
    this.Story.KillQuest(2505, "mqlesson", "Asteroid");
    this.Story.MapItemQuest(2506, "mqlesson", 1581, 5);
    this.Story.KillQuest(2507, "mqlesson", "MystRaven Student");
    this.Story.KillQuest(2508, "mqlesson", "Training Globe");
    this.Story.KillQuest(2509, "mqlesson", "MystRaven Student");
    this.Story.KillQuest(2510, "mqlesson", "Chaos Shadowscythe");
    if (!this.Story.QuestProgression(2511)) {
      Core.EnsureAccept(2511);
      Core.HuntMonster("mqlesson", "Chaos Shadowscythe", "Truth Glasses");
      Core.HuntMonster("mqlesson", "Chaos Shadowscythe", "Darkness Destroyed", 13);
      Core.EnsureComplete(2511);
    }
    this.Story.KillQuest(2512, "mqlesson", "Dragonoid");
    this.Story.KillQuest(2513, "deepchaos", "Chaotic Merdrac");
    this.Story.KillQuest(2515, "deepchaos", "Chaos Angler");
    this.Story.MapItemQuest(2516, "deepchaos", 1582, 3);
    this.Story.KillQuest(2517, "deepchaos", "Kathool");
    Core.Sleep(2500);
    if (!this.Story.QuestProgression(2518)) {
      Core.EnsureAccept(2518);
      Core.HuntMonster("timespace", "Astral Ephemerite", "Star Death", 6);
      Core.EnsureComplete(2518);
    }
    if (!this.Story.QuestProgression(2519)) {
      Core.EnsureAccept(2519);
      Core.EquipClass(ClassType.Solo);
      if (!Core.CheckInventory("Dragonoid of Hours")) {
        Core.Logger("Getting \u0022Dragonoid of Hours\u0022 from \u0022Dragonoid\u0022 in \u0022mqlesson\u0022 to make Iadoa easier.");
        Core.HuntMonster("mqlesson", "Dragonoid", "Dragonoid of Hours", false);
      }
      Core.HuntMonster("timespace", "Chaos Lord Iadoa", "Iadoa Defeated");
      Core.EnsureComplete(2519);
    }
    if (Core.IsMember) {
      this.Story.KillQuest(2520, "ultravoid", "Ultra Kathool");
      this.Story.KillQuest(2521, "ultravoid", "Ultra Iadoa");
      this.Story.KillQuest(2388, "ultracarnax", "Ultra-Carnax");
    }
  }
  Lionfang() {
    if (Core.isCompletedBefore(2814)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(2612, "blackhorn", "Restless Undead");
    this.Story.MapItemQuest(2613, "blackhorn", 1615, 10);
    this.Story.KillQuest(2614, "blackhorn", "Tomb Spider");
    if (!this.Story.QuestProgression(2615)) {
      Core.EnsureAccept(2615);
      Core.GetMapItem(1616, 1, "blackhorn");
      Core.HuntMonster("blackhorn", "Restless Undead", "Scrap Of Cloth", 3);
      Core.HuntMonster("blackhorn", "Tomb Spider", "Gas Bladder", 3);
      Core.EnsureComplete(2615);
    }
    this.Story.MapItemQuest(2616, "blackhorn", 1617);
    this.Story.KillQuest(2617, "blackhorn", "Bonefeeder Spider");
    this.Story.MapItemQuest(2618, "blackhorn", 1618);
    this.Story.KillQuest(2619, "blackhorn", "Tomb Spider");
    this.Story.KillQuest(2620, "blackhorn", "Restless Undead");
    this.Story.MapItemQuest(2621, "blackhorn", 1619);
    this.Story.MapItemQuest(2622, "onslaughttower", [1620, 1621, 1622, 1623]);
    this.Story.KillQuest(2623, "onslaughttower", "Golden Caster");
    this.Story.KillQuest(2624, "onslaughttower", "Golden Caster");
    this.Story.MapItemQuest(2625, "onslaughttower", 1624, 8);
    this.Story.MapItemQuest(2626, "onslaughttower", 1625);
    this.Story.MapItemQuest(2627, "onslaughttower", 1626, 4);
    this.Story.KillQuest(2628, "onslaughttower", "Golden Caster");
    this.Story.MapItemQuest(2629, "onslaughttower", 1627);
    this.Story.KillQuest(2630, "onslaughttower", "Maximillian Lionfang");
    this.Story.KillQuest(2666, "falguard", "Chaonslaught Caster");
    this.Story.MapItemQuest(2667, "falguard", 1628, 6);
    if (!this.Story.QuestProgression(2668)) {
      Core.EnsureAccept(2668);
      Core.HuntMonster("falguard", "Chaonslaught Warrior", "Chaonslaught Shield", 2);
      Core.HuntMonster("falguard", "Chaonslaught Cavalry", "Chaonslaught Sword", 3);
      Core.EnsureComplete(2668);
    }
    this.Story.MapItemQuest(2669, "falguard", 1629);
    this.Story.KillQuest(2670, "falguard", "Chaonslaught Warrior");
    this.Story.MapItemQuest(2671, "falguard", 1630);
    this.Story.MapItemQuest(2672, "falguard", 1631);
    this.Story.KillQuest(2673, "falguard", "Chaonslaught Caster");
    this.Story.MapItemQuest(2674, "falguard", 1632);
    this.Story.KillQuest(2675, "falguard", "Primarch");
    this.Story.KillQuest(2720, "deathpits", "Rotting Darkblood");
    this.Story.MapItemQuest(2721, "deathpits", 1691, 5);
    this.Story.KillQuest(2722, "deathpits", "Rotting Darkblood");
    this.Story.KillQuest(2723, "deathpits", "Rotting Darkblood");
    this.Story.KillQuest(2724, "deathpits", "Ghastly Darkblood");
    this.Story.KillQuest(2725, "deathpits", "Ghastly Darkblood");
    this.Story.MapItemQuest(2726, "deathpits", 1692, 6);
    this.Story.KillQuest(2727, "deathpits", "Rotting Darkblood");
    this.Story.KillQuest(2728, "deathpits", "Ghastly Darkblood");
    this.Story.KillQuest(2729, "deathpits", "Sundered Darkblood");
    this.Story.MapItemQuest(2730, "deathpits", 1693, 9);
    if (!this.Story.QuestProgression(2731)) {
      Core.EnsureAccept(2731);
      Core.HuntMonster("deathpits", "Sundered Darkblood", "Primarch Mace");
      Core.HuntMonster("deathpits", "Rotting Darkblood", "Primarch Trident");
      Core.HuntMonster("deathpits", "Ghastly Darkblood", "Primarch Spear");
      Core.EnsureComplete(2731);
    }
    this.Story.MapItemQuest(2732, "deathpits", 1694, 12);
    if (!this.Story.QuestProgression(2740)) {
      Core.EnsureAccept(2740);
      Core.GetMapItem(1695, 1, "deathpits");
      Core.HuntMonster("deathpits", "Wrathful Vestis", "Vestis Defeated", 1);
      Core.EnsureComplete(2740);
    }
    this.Story.MapItemQuest(2792, "venomvaults", 1724);
    this.Story.KillQuest(2793, "venomvaults", "Chaonslaught Warrior");
    this.Story.MapItemQuest(2794, "venomvaults", 1725);
    this.Story.MapItemQuest(2796, "venomvaults", 1726);
    if (!this.Story.QuestProgression(2798)) {
      this.Story.KillQuest(2797, "venomvaults", "Chaonslaught Caster");
      this.Story.MapItemQuest(2798, "venomvaults", 1727, 5);
    }
    this.Story.KillQuest(2799, "venomvaults", "Chaonslaught Caster");
    this.Story.KillQuest(2800, "venomvaults", "Chaonslaught Warrior");
    this.Story.KillQuest(2801, "venomvaults", "Chaonslaught Caster");
    this.Story.MapItemQuest(2802, "venomvaults", 1728, 3);
    this.Story.KillQuest(2803, "venomvaults", "Chaonslaught Caster");
    this.Story.KillQuest(2804, "venomvaults", "Manticore");
    if (!this.Story.QuestProgression(2805)) {
      Core.EnsureAccept(2805);
      Core.GetMapItem(1729, 4, "stormtemple");
      Core.EnsureComplete(2805);
    }
    if (!this.Story.QuestProgression(2806)) {
      Core.EnsureAccept(2806);
      Core.KillMonster("stormtemple", "r1", "Left", "*", "Lightning Boots");
      Core.EnsureComplete(2806);
    }
    this.Story.KillQuest(2807, "stormtemple", "Chaonslaught Caster");
    this.Story.KillQuest(2808, "stormtemple", "Chaonslaught Caster");
    this.Story.MapItemQuest(2809, "stormtemple", 1730, 3);
    this.Story.KillQuest(2810, "stormtemple", "Chaonslaught Caster");
    this.Story.MapItemQuest(2811, "stormtemple", 1731);
    this.Story.KillQuest(2812, "stormtemple", "Chaonslaught Cavalry");
    this.Story.MapItemQuest(2813, "stormtemple", 1732);
    this.Story.KillQuest(2814, "stormtemple", "Chaos Lord Lionfang");
  }
  Xiang() {
    if (Core.isCompletedBefore(3189)) {
      return;
    }
    this.Story.PreLoad(this);
    Core.AddDrop("Perfect Prism", "Unchaorrupted Sample", "Harpy Feather");
    this.Story.MapItemQuest(2909, "battleoff", 1779);
    this.Story.MapItemQuest(2910, "battleoff", 1780, 8);
    this.Story.KillQuest(2911, "battleoff", "Evil Moglin");
    this.Story.KillQuest(2912, "battleoff", "Evil Moglin");
    this.Story.KillQuest(2913, "brightfall", "Undead Minion");
    this.Story.KillQuest(2914, "brightfall", "Undead Mage");
    this.Story.MapItemQuest(2915, "brightfall", 1781, 6);
    this.Story.MapItemQuest(2916, "brightfall", 1782, 8);
    this.Story.KillQuest(2917, "brightfall", "Painadin Overlord");
    Core.Join("overworld");
    this.Story.ChainQuest(2918);
    this.Story.KillQuest(2919, "overworld", "Undead Minion");
    this.Story.KillQuest(2920, "overworld", "Undead Minion");
    this.Story.KillQuest(2921, "overworld", "Undead Minion");
    this.Story.KillQuest(2922, "overworld", "Undead Mage");
    this.Story.MapItemQuest(2923, "overworld", 1800, 6);
    this.Story.KillQuest(2924, "overworld", "Undead Bruiser");
    this.Story.KillQuest(2925, "overworld", "Undead Bruiser");
    this.Story.KillQuest(2926, "overworld", "Undead Minion");
    this.Story.MapItemQuest(2927, "overworld", 1801, 8);
    this.Story.KillQuest(2928, "overworld", "Undead Minion");
    this.Story.KillQuest(2929, "overworld", "Undead Minion");
    this.Story.KillQuest(2930, "overworld", "Undead Minion");
    this.Story.MapItemQuest(2931, "overworld", 1802, 10);
    this.Story.KillQuest(2932, "overworld", "Undead Artix");
    this.Story.KillQuest(3166, "reddeath", "Fire Leech");
    if (!this.Story.QuestProgression(3167)) {
      Core.EnsureAccept(3167);
      Core.GetMapItems([[2178, 1], [2179, 1]], "reddeath");
      Core.HuntMonster("reddeath", "RedDeath Moglin", "Boneweed", 5);
      Core.EnsureComplete(3167);
    }
    this.Story.MapItemQuest(3168, "reddeath", 2180);
    this.Story.KillQuest(3169, "reddeath", "Fire Leech");
    this.Story.KillQuest(3170, "reddeath", "Grim Widow");
    this.Story.KillQuest(3171, "reddeath", "Swamp Wraith");
    this.Story.KillQuest(3172, "reddeath", "Swamp Wraith");
    this.Story.MapItemQuest(3183, "battleontown", 2203);
    if (!Core.isCompletedBefore(3188)) {
      Core.EnsureAccept(3187);
      Core.EquipClass(ClassType.Farm);
      Core.AddDrop("Harpy Feather", "Perfect Prism", "Unchaorrupted Sample", "Shriekward Potion");
      Core.RegisterQuests(3184);
      while ((!Core.CheckInventory("Perfect Prism"))) {
        Core.HuntMonster("earthstorm", "Shard Spinner", "Reflective Fragment", 5);
      }
      Core.CancelRegisteredQuests();
      Bot.Wait.ForPickup("Perfect Prism");
      Core.RegisterQuests(3185);
      while (!Core.CheckInventory("Unchaorrupted Sample")) {
        Core.HuntMonster("bloodtuskwar", "Chaotic Horcboar", "Vials of Blood", 5);
      }
      Core.CancelRegisteredQuests();
      Bot.Wait.ForPickup("Unchaorrupted Sample");
      Core.RegisterQuests(3186);
      while (!Core.CheckInventory("Harpy Feather")) {
        Core.HuntMonster("bloodtuskwar", "Chaos Tigriff", "Feathers", 5);
      }
      Core.CancelRegisteredQuests();
      Bot.Wait.ForPickup("Harpy Feather");
      Core.Join("mirrorportal");
      Bot.Wait.ForMapLoad("mirrorportal");
      Core.EnsureComplete(3187);
      Bot.Wait.ForPickup("Shriekward Potion");
      Core.SellItem("Shriekward Potion", true);
      Core.Logger("Fixing soemthing with teh chaos harpy, one moment");
      Core.Join("whitemap");
      Core.Join("mirrorportal");
    }
    if (!this.Story.QuestProgression(3188)) {
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(3188);
      Core.BuyItem("mirrorportal", 774, "Shriekward Potion", 99);
      Core.KillMonster("mirrorportal", "r3", "Left", "Chaos Harpy", "Chaos Harpy Defeated");
      Core.EnsureComplete(3188);
      if (Core.CheckInventory("Shriekward Potion")) {
        Core.JumpWait();
        if (Bot.Inventory.IsEquipped(20771)) {
          Core.SendPackets(`%xt%zm%unequipItem%${Bot.Map.RoomID}%${20771}%`);
          Core.Sleep();
        }
        Core.SellItem("Shriekward Potion", true);
      }
    }
    if (!this.Story.QuestProgression(3189)) {
      this.Adv.GearStore(true);
      Core.EnsureAccept(3189);
      Core.KillXiang("Chaos Lord Xiang Defeated", true);
      Core.EnsureComplete(3189);
      this.Adv.GearStore(true, true);
    }
  }
  Alteon() {
    if (Core.isCompletedBefore(3160)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(3077, "archives", "Chaos Bandit");
    this.Story.KillQuest(3078, "archives", "Camouflaged Sp-eye");
    if (!this.Story.QuestProgression(3079)) {
      Core.EnsureAccept(3079);
      Core.HuntMonster("archives", "Chaos Bandit", "Clump of Tentacles", 3);
      Core.HuntMonster("archives", "Camouflaged Sp-eye", "Chaorrupted Humor", 3);
      Core.EnsureComplete(3079);
    }
    if (!this.Story.QuestProgression(3080)) {
      Core.EnsureAccept(3080);
      Core.GetMapItem(1937, 1, "archives");
      Core.HuntMonster("archives", "Chaos Bandit", "Reeking Clue", 6);
      Core.EnsureComplete(3080);
    }
    this.Story.KillQuest(3081, "archives", "Chaos Rat");
    this.Story.KillQuest(3082, "archives", "Chaos Spider");
    if (!this.Story.QuestProgression(3083)) {
      Core.EnsureAccept(3083);
      Core.HuntMonster("archives", "Chaos Rat", "Intact Rat Brain", 5);
      Core.HuntMonster("archives", "Chaos Spider", "Vial of Ichor", 5);
      Core.EnsureComplete(3083);
    }
    this.Story.KillQuest(3084, "archives", "Sludgelord");
    this.Story.KillQuest(3094, "armory", "Chaorrupted Prisoner");
    if (!this.Story.QuestProgression(3095)) {
      Core.EnsureAccept(3095);
      Core.GetMapItem(1956, 4, "armory");
      Core.HuntMonster("armory", "Chaorrupted Prisoner", "Weapon Recovered", 4);
      Core.EnsureComplete(3095);
    }
    this.Story.KillQuest(3096, "armory", "Chaos Drifter");
    this.Story.KillQuest(3089, "armory", "Chaorrupted Prisoner");
    this.Story.KillQuest(3090, "armory", "Chaos Mage");
    this.Story.KillQuest(3091, "armory", "Chaos Mage");
    this.Story.MapItemQuest(3092, "armory", 1957);
    this.Story.KillQuest(3093, "armory", "Chaos General");
    this.Story.KillQuest(3120, "ceremony", "Chaos Invader");
    if (!this.Story.QuestProgression(3121)) {
      Core.EnsureAccept(3121);
      Core.GetMapItem(2108, 1, "yulgar");
      Core.GetMapItem(2109, 1, "yulgar");
      Core.GetMapItem(2110, 1, "yulgar");
      Core.GetMapItem(2111, 1, "archives");
      Core.GetMapItem(2112, 1, "swordhaven");
      Core.GetMapItem(2113, 1, "swordhaven");
      Core.GetMapItem(2114, 1, "swordhaven");
      Core.GetMapItem(2115, 1, "swordhaven");
      Core.EnsureComplete(3121);
    }
    this.Story.MapItemQuest(3122, "swordhaven", 2116, 8);
    this.Story.KillQuest(3123, "mafic", "Living Fire");
    this.Story.KillQuest(3124, "ceremony", "Chaos Invader");
    this.Story.MapItemQuest(3125, "ceremony", 2118, 6);
    if (!this.Story.QuestProgression(3126)) {
      Core.EnsureAccept(3126);
      Core.GetMapItem(2119, 1, "ceremony");
      Core.HuntMonster("ceremony", "Chaos Invader", "Invaders Defeated", 8);
      Core.EnsureComplete(3126);
    }
    this.Story.KillQuest(3127, "ceremony", "Chaos Justicar");
    this.Story.MapItemQuest(3133, "chaosaltar", 2127, 12);
    this.Story.KillQuest(3134, "chaosaltar", "Princess Thrall");
    this.Story.KillQuest(3158, "castleroof", "Chaos Dragon");
    this.Story.MapItemQuest(3159, "swordhavenfalls", 2158);
    this.Story.KillQuest(3160, "swordhavenfalls", "Chaos Lord Alteon");
  }
  Hero() {
    const __self = this;
    if ((Core.isCompletedBefore(3799) && Core.isCompletedBefore(3881))) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.ChainQuest(3578);
    this.Story.ChainQuest(3579);
    this.Story.ChainQuest(3580);
    this.Story.ChainQuest(3581);
    this.Story.ChainQuest(3582);
    this.Story.ChainQuest(3583);
    this.Story.ChainQuest(3584);
    this.Story.ChainQuest(3585);
    this.Story.ChainQuest(3586);
    this.Story.ChainQuest(3587);
    this.Story.ChainQuest(3588);
    this.Story.ChainQuest(3589);
    this.Story.ChainQuest(3590);
    this.Story.ChainQuest(3591);
    this.Story.ChainQuest(3764);
    this.Story.MapItemQuest(3765, "mountdoomskull", 2726);
    this.Story.ChainQuest(3766);
    this.Story.ChainQuest(3779);
    this.Story.KillQuest(3781, "newfinale", "Alliance Virago");
    this.Story.KillQuest(3788, "newfinale", "Chaos Challenger");
    this.Story.KillQuest(3783, "newfinale", "Alliance Virago");
    if (!this.Story.QuestProgression(3789)) {
      Core.EnsureAccept(3789);
      Core.HuntMonster("newfinale", "Chaorrupted Lycan Hunter", "Chaorrupted Lycan Hunter Defeated");
      Core.EnsureAccept(3789);
    }
    this.Story.KillQuest(3785, "newfinale", "Alliance Virago");
    this.Story.KillQuest(3790, "newfinale", "Memory of Vampires");
    this.Story.KillQuest(3787, "newfinale", "Alliance Virago");
    this.Story.ChainQuest(3608);
    this.Story.ChainQuest(3618);
    this.Story.ChainQuest(3609);
    this.Story.ChainQuest(3610);
    this.Story.ChainQuest(3611);
    this.Story.ChainQuest(3612);
    this.Story.ChainQuest(3613);
    this.Story.ChainQuest(3614);
    this.Story.ChainQuest(3615);
    this.Story.ChainQuest(3616);
    this.Story.ChainQuest(3617);
    this.Story.ChainQuest(3619);
    this.Story.ChainQuest(3791);
    this.Story.ChainQuest(3792);
    this.Story.KillQuest(3794, "newfinale", "Alliance Soldier");
    Core.Join("newfinale", "NPC2", "Left");
    Core.SendPackets("%xt%zm%setAchievement%15075%ia1%20%1%");
    this.Story.MapItemQuest(3795, "drakathfight", 2894);
    this.Story.KillQuest(3620, "shadowrise", "Darkness Elemental");
    this.Story.MapItemQuest(3796, "shadowrise", 2895);
    this.Story.ChainQuest(3797);
    if (!this.Story.QuestProgression(3798)) {
      ResetShadowAttack();
      Core.EnsureAccept(3798);
      Core.GetMapItem(2896, 1, "shadowattack");
      Bot.Wait.ForTrue((() => (Bot.TempInv.Contains(25903) || Bot.TempInv.Contains("Hunt for Death"))), 20);
      Core.EnsureComplete(3798);
      Bot.Wait.ForQuestComplete(3798);
    }
    Core.EquipClass(ClassType.Solo);
    if (!this.Story.QuestProgression(3799)) {
      ResetShadowAttack();
      Core.EnsureAccept(3799);
      Core.HuntMonster("shadowattack", "Death", "You Beat Death?!");
      Core.EnsureComplete(3799);
    }
    function ResetShadowAttack() {
      Core.Logger("Resetting shadowAttack Map");
      Core.JumpWait();
      Core.Sleep(2500);
      Core.Join("whitemap-100000");
      Core.Sleep(2500);
      Bot.Map.Join((`shadowattack-` + Core.PrivateRoomNumber), false);
      Bot.Wait.ForMapLoad("shadowattack");
      Core.Sleep(2500);
    }
    if (!Core.isCompletedBefore(3876)) {
      Core.EnsureAccept(3875);
      Core.Join("confrontation");
      Core.EnsureComplete(3875);
    }
    Core.EquipClass(ClassType.Solo);
    if (!this.Story.QuestProgression(3876)) {
      Core.EnsureAccept(3876);
      Core.KillMonster("finalbattle", "r1", "Left", 1, 26875);
      Core.EnsureComplete(3876);
    }
    if (!this.Story.QuestProgression(3877)) {
      Core.EnsureAccept(3877);
      Core.KillMonster("finalbattle", "r4", "Left", 14, 26876);
      Core.EnsureComplete(3877);
    }
    if (!this.Story.QuestProgression(3878)) {
      Core.EnsureAccept(3878);
      Core.KillMonster("finalbattle", "r9", "Left", 23, 26877);
      Core.EnsureComplete(3878);
      Core.Join("whitemap");
    }
    if (!this.Story.QuestProgression(3879)) {
      Core.EnsureAccept(3879);
      Core.KillMonster("chaosrealm", "r24", "Left", "Alteon", "Chaos Lord Alteon Defeated");
      Core.EnsureComplete(3879);
      Core.Join("whitemap");
    }
    if (!Core.isCompletedBefore(3880)) {
      Core.EnsureAccept(3880);
      Core.Join("chaoslord");
      if ((Bot.Player.Cell() !== "r2")) {
        Core.Jump("r2", "Left");
      }
      Core.EquipClass(ClassType.Solo);
      while (!Bot.ShouldStop()) {
        Bot.Combat.Attack("*");
        Core.Sleep();
        if (Bot.TempInv.Contains("13th Lord of Chaos Defeated")) {
          Core.JumpWait();
          break;
        }
      }
      if (Bot.Quests.CanCompleteFullCheck(3880)) {
        Core.Sleep();
        Bot.Quests.EnsureComplete(3880);
        Core.Sleep();
      }
      Core.Join("whitemap");
    }
    if (!Core.isCompletedBefore(3881)) {
      Core.EnsureAccept(3881);
      Core.Join("finalshowdown");
      if ((Bot.Player.Cell() !== "r2")) {
        Core.Jump("r2", "Left");
      }
      while (!Bot.ShouldStop()) {
        Bot.Combat.Attack("*");
        Core.Sleep();
        if (Bot.TempInv.Contains(26881)) {
          Core.JumpWait();
          break;
        }
      }
      if (Bot.Quests.CanCompleteFullCheck(3881)) {
        Core.Sleep();
        Bot.Quests.EnsureComplete(3881);
        Core.Sleep();
      }
      Core.Join("whitemap");
    }
  }
  Extra() {
    if (Core.isCompletedBefore(3824)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.ChainQuest(3812);
    this.Story.ChainQuest(3813);
    this.Story.ChainQuest(3814);
    Core.EquipClass(ClassType.Farm);
    if (!this.Story.QuestProgression(3815)) {
      Core.EnsureAccept(3815);
      Core.HuntMonster("falcontower", "Sir Knight", "Enemy Defeated", 3);
      Core.EnsureComplete(3815);
    }
    if (!this.Story.QuestProgression(3816)) {
      Core.EnsureAccept(3816);
      Core.HuntMonster("falcontower", "Sir Knight", "Enemy Defeated", 3);
      Core.EnsureComplete(3816);
    }
    if (!this.Story.QuestProgression(3817)) {
      Core.EnsureAccept(3817);
      Core.HuntMonster("falcontower", "Sir Knight", "Enemy Defeated", 3);
      Core.EnsureComplete(3817);
    }
    if (!this.Story.QuestProgression(3818)) {
      Core.EnsureAccept(3818);
      Core.HuntMonster("falcontower", "Sir Knight", "Enemy Defeated", 3);
      Core.EnsureComplete(3818);
    }
    if (!this.Story.QuestProgression(3819)) {
      Core.EnsureAccept(3819);
      Core.HuntMonster("falcontower", "Sir Knight", "Enemy Defeated", 2);
      Core.EnsureComplete(3819);
    }
    if (!this.Story.QuestProgression(3820)) {
      Core.EnsureAccept(3820);
      Core.HuntMonster("falcontower", "Sir Knight", "Enemy Defeated", 5);
      Core.EnsureComplete(3820);
    }
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(3821, "falcontower", "DragonLord");
    this.Story.KillQuest(3822, "falcontower", "Dragon Drakath");
    this.Story.KillQuest(3823, "falcontower", "Sepulchure");
    this.Story.KillQuest(3824, "falcontower", "Alteon");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Core13LoC();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
