// Transpiled by AQMS Roslyn AST Transpiler from Story/ShadowsOfWar/CoreSoW.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var CoreSoW = globalThis.CoreSoW = class CoreSoW {
  constructor() {
    this.MainyuDrops = ["Mainyu Rune", "Mainyu Tail", "Mainyu Wings"];
    this.MalgorDrops = ["Shadow DragonMaster", "Shadow DragonMaster\u0027s Helm", "Shadow DragonMaster\u0027s Tail \u002B Blades", "Shadow Dragonscale Blade", "Shadowflame Devastation", "ShadowFlame Dragon Blade", "Shadowflame Shroud", "Shadowflame Vanguard Armet", "Shadowflame Vanguard Armet Locks", "Shadowflame Vanguard Spear"];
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
  CompleteCoreSoW() {
    this.ShadowWar();
    this.ShadowlordKeep();
    this.Timestream();
    this.GraniteCove();
    this.BlackseaKeep();
    this.Junkhoard();
    this.Junkheap();
    this.Shadowgrove();
    this.AozoraHills();
    this.GhostNexus();
    this.Shadowsong();
    this.DarkAlly();
    this.DarkAlliance();
    this.InnerShadows();
    this.Tyndarius();
    this.RuinedCrown();
    this.Timekeep();
    this.TimestreamWar();
    this.DeadLines();
    this.ShadowFlame();
    this.ManaCradle();
  }
  ShadowWar() {
    if (Core.isCompletedBefore(6852)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(6846, "shadowwar", "Shadowflame Slasher", false);
    this.Story.KillQuest(6847, "shadowwar", "Seed Spitter", false);
    if (!this.Story.QuestProgression(6848)) {
      Core.EnsureAccept(6848);
      Core.HuntMonster("shadowwar", "Shadowflame Slasher", "Mega Shadow Medal", 3);
      Core.EnsureComplete(6848);
    }
    if (!this.Story.QuestProgression(6849)) {
      Core.EnsureAccept(6849);
      Core.HuntMonster("shadowwar", "Umbral Goo", "Shadow Samples", 5);
      Core.EnsureComplete(6849);
    }
    if (!this.Story.QuestProgression(6850)) {
      Core.EnsureAccept(6850);
      Core.KillMonster("shadowwar", "r2", "Left", "*", "Shadow Medal", 5);
      Core.EnsureComplete(6850);
    }
    if (!this.Story.QuestProgression(6851)) {
      Core.EnsureAccept(6851);
      Core.HuntMonster("shadowwar", "Shadowflame Scout", "Useful Clue", 3);
      Core.EnsureComplete(6851);
      Bot.Wait.ForQuestComplete(6851);
    }
    if (!this.Story.QuestProgression(6852)) {
      Core.JumpWait();
      (Bot.Options.AttackWithoutTarget = true);
      Core.EnsureAccept(6852);
      this.Adv.GearStore(true);
      Core.UseBossClass();
      Core.HuntMonster("malgor", "Malgor", "Defeat Malgor", false);
      this.Adv.GearStore(true, true);
      (Bot.Options.AttackWithoutTarget = false);
      Core.EnsureComplete(6852);
      Bot.Wait.ForMapLoad("shadowwar");
      Core.Join("whitemap-100000");
    }
  }
  ShadowlordKeep() {
    if (Core.isCompletedBefore(6864)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(6856)) {
      Core.EnsureAccept(6856);
      Core.GetMapItem(6390, 1, "shadowlordkeep");
      Core.HuntMonster("shadowlordkeep", "Shadow Gunner", "Shadow Minion Defeated", 10);
      Core.EnsureComplete(6856);
    }
    this.Story.KillQuest(6857, "shadowlordkeep", "Shadow Gunner");
    if (!this.Story.QuestProgression(6858)) {
      Core.EnsureAccept(6858);
      while ((!Bot.ShouldStop() && ((!Core.CheckInventory(48347) || !Core.CheckInventory(48348, 8))))) {
        Core.HuntMonster("shadowlordkeep", "Shadow Mage", false);
      }
      Core.EnsureComplete(6858);
    }
    this.Story.MapItemQuest(6859, "shadowlordkeep", 6391);
    this.Story.KillQuest(6860, "shadowlordkeep", "Shadow Imp");
    this.Story.KillQuest(6861, "shadowlordkeep", "Shadow Mage");
    if (!this.Story.QuestProgression(6862)) {
      Core.EnsureAccept(6862);
      Core.GetMapItem(6392, 1, "shadowlordkeep");
      Core.HuntMonster("shadowlordkeep", "Stray Energy", "Stray Energy", 8);
      Core.EnsureComplete(6862);
    }
    this.Story.KillQuest(6863, "shadowlordkeep", "Portal Guard");
    this.Story.MapItemQuest(6864, "timestream", 6393);
  }
  Timestream() {
    if (Core.isCompletedBefore(6867)) {
      return;
    }
    this.ShadowlordKeep();
    this.Story.PreLoad(this);
    this.Story.KillQuest(6865, "timestream", "Spacetime Energy");
    this.Story.MapItemQuest(6866, "timestream", 6394);
    this.Story.KillQuest(6867, "timestream", "ShadowKnight Gar");
  }
  GraniteCove() {
    if (Core.isCompletedBefore(6883)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(6873, "granitecove", "Blacksea Pirate");
    this.Story.MapItemQuest(6874, "granitecove", 6433);
    this.Story.MapItemQuest(6875, "granitecove", [6434, 6435, 6436]);
    this.Story.KillQuest(6876, "granitecove", "Jungle Treeant");
    this.Story.KillQuest(6877, "granitecove", "Island Monkey");
    this.Story.KillQuest(6878, "granitecove", "Jungle Treeant");
    this.Story.KillQuest(6879, "granitecove", "Blacksea Pirate");
    this.Story.MapItemQuest(6880, "granitecove", 6438, 10);
    this.Story.KillQuest(6881, "granitecove", "Tattersail Pirate");
    this.Story.KillQuest(6882, "granitecove", "Blacktooth Bill");
    this.Story.KillQuest(6883, "granitecove", "Pirate Queen Teja");
  }
  BlackseaKeep() {
    if (Core.isCompletedBefore(6896)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(6886, "blackseakeep", "Blacksea Scallywag");
    if (!this.Story.QuestProgression(6887)) {
      Core.EnsureAccept(6887);
      Core.GetMapItem(6446, 6, "blackseakeep");
      Core.HuntMonster("blackseakeep", "Pure Darkness", "Shadow Slain", 6);
      Core.EnsureComplete(6887);
    }
    this.Story.KillQuest(6888, "blackseakeep", "Blacksea Privateer");
    this.Story.KillQuest(6889, "blackseakeep", "Blacksea Scallywag");
    this.Story.MapItemQuest(6890, "blackseakeep", 6448);
    this.Story.KillQuest(6891, "blackseakeep", "Blacksea Privateer");
    if (!this.Story.QuestProgression(6892)) {
      Core.EnsureAccept(6892);
      Core.HuntMonster("blackseakeep", "BlackSea Pirate Mage", "Spell Reagents", 8);
      Core.HuntMonster("blackseakeep", "BlackSea Pirate Mage", "Compliant Mage", 1);
      Core.EnsureComplete(6892);
    }
    this.Story.MapItemQuest(6893, "blackseakeep", 6449, 7);
    this.Story.KillQuest(6894, "blackseakeep", "Blacksea Privateer");
    this.Story.MapItemQuest(6895, "blackseakeep", 6450, 8);
    this.Story.KillQuest(6896, "blackseakeep", "First Mate Bloodbone");
  }
  Junkhoard() {
    if (Core.isCompletedBefore(6960)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(6949, "junkhoard", "Magpie");
    this.Story.KillQuest(6950, "junkhoard", "Junk Golem");
    this.Story.KillQuest(6951, "junkhoard", "Portal Manifestation");
    this.Story.KillQuest(6952, "junkhoard", "Junk Golem");
    this.Story.KillQuest(6953, "junkhoard", "Portal Manifestation");
    this.Story.MapItemQuest(6954, "junkhoard", 6497);
    this.Story.KillQuest(6955, "junkhoard", "Magpie");
    this.Story.KillQuest(6956, "junkhoard", "Coal Elemental");
    this.Story.KillQuest(6957, "junkhoard", "Magpie");
    this.Story.KillQuest(6958, "junkhoard", "Junk Golem");
    this.Story.MapItemQuest(6959, "junkhoard", 6498);
    this.Story.KillQuest(6960, "junkhoard", "Magpie Junk Heap");
  }
  Junkheap() {
    if (Core.isCompletedBefore(6974)) {
      return;
    }
    this.Junkhoard();
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(6961, "junkheap", 6500, 5);
    this.Story.KillQuest(6962, "junkheap", "Magpie");
    if (!this.Story.QuestProgression(6963)) {
      Core.EnsureAccept(6963);
      Core.GetMapItem(6501, 1, "junkheap");
      Core.HuntMonster("junkheap", "Tiny Manifestation ", "Tiny Energy", 8);
      Core.EnsureComplete(6963);
    }
    this.Story.MapItemQuest(6964, "junkheap", 6502);
    if (!this.Story.QuestProgression(6965)) {
      Core.EnsureAccept(6965);
      Core.GetMapItem(6503, 1, "junkheap");
      Core.HuntMonster("junkheap", "Shadowflame Scout", "Niknak\u0027s Key", 1);
      Core.EnsureComplete(6965);
    }
    this.Story.KillQuest(6966, "junkheap", "Shadow Imp");
    this.Story.KillQuest(6967, "junkheap", "Dark Treeant");
    if (!this.Story.QuestProgression(6968)) {
      Core.EnsureAccept(6968);
      Core.HuntMonster("junkheap", "Shadow Imp", "Salve Weed", 2);
      Core.HuntMonster("junkheap", "Shadow Imp", "Healing Potion", 3);
      Core.EnsureComplete(6968);
    }
    this.Story.MapItemQuest(6969, "junkheap", 6504);
    if (!this.Story.QuestProgression(6970)) {
      Core.EnsureAccept(6970);
      Core.HuntMonster("junkheap", "Dark Treeant", "Questionable Fruit", 5);
      Core.HuntMonster("junkheap", "Shadowflame Scout", "Canteen", 5);
      Core.EnsureComplete(6970);
    }
    this.Story.KillQuest(6971, "junkheap", "Shadow Imp");
    this.Story.KillQuest(6972, "junkheap", "Shadowflame Bruiser");
    this.Story.KillQuest(6973, "junkheap", "Shadowflame Yulgar");
    this.Story.MapItemQuest(6974, "junkhoard", 6505);
  }
  Shadowgrove() {
    if (Core.isCompletedBefore(6999)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(6993, "shadowgrove", "Shadow Dragonlord");
    this.Story.KillQuest(6994, "shadowgrove", "Shadow Wyvern");
    this.Story.KillQuest(6995, "shadowgrove", "Shadow Dragonlord");
    this.Story.KillQuest(6996, "shadowgrove", "Shadow Wyvern");
    this.Story.KillQuest(6997, "shadowgrove", "Mutant Shadow Dragon");
    if (!this.Story.QuestProgression(6998)) {
      Core.EnsureAccept(6998);
      Core.KillMonster("shadowgrove", "r9", "Left", "Mutant Shadow Dragon", "Mutant Dragon Oil", 3);
      Core.EnsureComplete(6998);
    }
    this.Story.KillQuest(6999, "shadowgrove", "Titan Shadow Dragonlord");
  }
  AozoraHills() {
    if (Core.isCompletedBefore(7062)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(7050)) {
      Core.EnsureAccept(7050);
      Core.GetMapItem(6643, 5, "aozorahills");
      Core.GetMapItem(6644, 5, "aozorahills");
      Core.HuntMonster("aozorahills", "Reishi", "Fresh Truffles", 5);
      Core.EnsureComplete(7050);
    }
    this.Story.MapItemQuest(7051, "aozorahills", 6645);
    this.Story.KillQuest(7052, "aozorahills", "Aozora Kijimuna");
    this.Story.KillQuest(7053, "aozorahills", "Osanshouo");
    this.Story.KillQuest(7054, "aozorahills", "Kosenjobi");
    if (!this.Story.QuestProgression(7055)) {
      Core.EnsureAccept(7055);
      Core.GetMapItem(6646, 1, "aozorahills");
      Core.HuntMonster("aozorahills", "Fuyurei", "Fuyurei Ki", 8);
      Core.EnsureComplete(7055);
    }
    this.Story.MapItemQuest(7056, "aozorahills", 6647, 3);
    if (!this.Story.QuestProgression(7057)) {
      Core.EnsureAccept(7057);
      Core.GetMapItem(6648, 1, "aozorahills");
      Core.HuntMonster("aozorahills", "Aozora Kijimuna", "Kijimuna Ki", 8);
      Core.EnsureComplete(7057);
    }
    this.Story.MapItemQuest(7058, "aozorahills", 6649, 3);
    if (!this.Story.QuestProgression(7059)) {
      Core.EnsureAccept(7059);
      Core.GetMapItem(6650, 1, "aozorahills");
      Core.HuntMonster("aozorahills", "Reishi", "Reishi Ki", 8);
      Core.EnsureComplete(7059);
    }
    this.Story.MapItemQuest(7060, "aozorahills", 6651, 3);
    this.Story.KillQuest(7061, "aozorahills", "Kosenjobi");
    this.Story.KillQuest(7062, "aozorahills", "Ghostly Hasu");
  }
  GhostNexus() {
    if (Core.isCompletedBefore(7118)) {
      return;
    }
    this.AozoraHills();
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(7106, "ghostnexus", 6700);
    this.Story.KillQuest(7107, "ghostnexus", "Chaos Goat");
    this.Story.KillQuest(7108, "ghostnexus", "Chaos Sp-eye");
    this.Story.MapItemQuest(7109, "ghostnexus", 6701);
    if (!this.Story.QuestProgression(7110)) {
      Core.EnsureAccept(7110);
      Core.HuntMonster("ghostnexus", "Chaos Goat", "Goat Milk", 5);
      Core.HuntMonster("ghostnexus", "Chaos Wolf", "Wolf Meat", 5);
      Core.EnsureComplete(7110);
    }
    this.Story.KillQuest(7111, "ghostnexus", "Gnarltooth");
    this.Story.KillQuest(7112, "ghostnexus", "Infernal Knight");
    this.Story.KillQuest(7113, "ghostnexus", "Abumi Guchi");
    if (!this.Story.QuestProgression(7114)) {
      Core.EnsureAccept(7114);
      Core.HuntMonster("ghostnexus", "Infernal Knight", "Spare Weapon", 8);
      Core.HuntMonster("ghostnexus", "Abumi Guchi", "Crate of Food", 8);
      Core.EnsureComplete(7114);
    }
    this.Story.KillQuest(7115, "ghostnexus", "Nether Warlock");
    this.Story.KillQuest(7116, "ghostnexus", "Manifestation of Grief");
    this.Story.KillQuest(7117, "ghostnexus", "Manifestation of Rage");
    this.Story.KillQuest(7118, "ghostnexus", "Mahou\u0027s Anguish");
  }
  Shadowsong() {
    if (Core.isCompletedBefore(7348)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!Bot.Quests.IsUnlocked(7341)) {
      Core.EnsureAccept(7340);
      while ((!Bot.ShouldStop() && !Core.CheckInventory(53063, 5))) {
        Core.HuntMonster("shadowsong", "Shadowflame Troll", false);
      }
      Core.EnsureComplete(7340);
    }
    this.Story.KillQuest(7341, "shadowsong", "Tune-A-Fish");
    this.Story.KillQuest(7342, "shadowsong", "Beatle");
    this.Story.KillQuest(7343, "shadowsong", "Shattered Crystal");
    Core.EnsureAccept(7344);
    Core.HuntMonster("shadowsong", "Shadowflame Ur-Troll", "Mega Shadow Medal", 3);
    Core.EnsureComplete(7344);
    this.Story.KillQuest(7345, "shadowsong", "Mozard");
    this.Story.KillQuest(7346, "shadowsong", "Pachelbel\u0027s Cannon");
    this.Story.KillQuest(7347, "shadowsong", "Mozard");
    this.Story.KillQuest(7348, "shadowsong", "Oh\u0027Garr");
  }
  DarkAlly() {
    if (Core.isCompletedBefore(7428)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(7419)) {
      this.Story.MapItemQuest(7419, "darkally", 7179, 6);
      Core.KillMonster("darkally", "r2", "Left", "Shadow", "Shadow Destroyed", 10);
      Core.EnsureComplete(7419);
    }
    if (!this.Story.QuestProgression(7420)) {
      Core.EnsureAccept(7420);
      Core.HuntMonster("darkally", "Underworld Golem", "Underworld Granite", 8);
      Core.HuntMonster("darkally", "Underworld Golem", "Underworld Diamond", 8);
      Core.EnsureComplete(7420);
    }
    this.Story.MapItemQuest(7421, "darkally", 7180, 1);
    this.Story.MapItemQuest(7421, "darkally", 7181, 8);
    if (!this.Story.QuestProgression(7422)) {
      Core.EnsureAccept(7422);
      Core.Join("Darkally", "r2", "Left");
      while ((!Bot.ShouldStop() && !Core.CheckInventory(53855, 10))) {
        Core.KillMonster("Darkally", "r2", "Left", "Dark Makai");
      }
      Core.EnsureComplete(7422);
    }
    if (!this.Story.QuestProgression(7423)) {
      Core.EnsureAccept(7423);
      Core.KillMonster("Darkally", "r2", "Left", 4452, "Shredded Shadow", 9);
      Core.EnsureComplete(7423);
    }
    if (!this.Story.QuestProgression(7424)) {
      Core.EnsureAccept(7424);
      Core.HuntMonster("Darkally", "Legion Defector", "Defectors Slain", 10);
      Core.HuntMonster("Darkally", "Legion Defector", "Legion Soul", 5);
      Core.EnsureComplete(7424);
    }
    this.Story.KillQuest(7425, "darkally", "Frozen Pyromancer");
    this.Story.KillQuest(7426, "darkally", "Underworld Golem");
    this.Story.MapItemQuest(7427, "darkally", 7182, 1);
    this.Story.KillQuest(7428, "darkally", "Underfiend");
  }
  DarkAlliance() {
    if (Core.isCompletedBefore(7460)) {
      return;
    }
    this.DarkAlly();
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(7446)) {
      Core.EnsureAccept(7446);
      Core.GetMapItem(7224, 8, "darkalliance");
      Core.HuntMonster("darkalliance", "Shadow", "Shadow Slain", 8);
      Core.EnsureComplete(7446);
    }
    if (!this.Story.QuestProgression(7447)) {
      Core.EnsureAccept(7447);
      Core.GetMapItem(7225, 1, "darkalliance");
      Core.HuntMonster("darkalliance", "Shadowblade", "Shadow Sword Slain", 7);
      Core.EnsureComplete(7447);
    }
    this.Story.KillQuest(7448, "darkalliance", "Shadow Void");
    this.Story.KillQuest(7449, "darkalliance", "Shadow Makai");
    this.Story.KillQuest(7450, "darkalliance", "Shadow Void");
    this.Story.MapItemQuest(7451, "darkalliance", 7226, 8);
    this.Story.MapItemQuest(7452, "darkalliance", 7227, 1);
    this.Story.KillQuest(7453, "darkalliance", "Underlava");
    this.Story.KillQuest(7454, "darkalliance", "Underworld Imp");
    this.Story.MapItemQuest(7455, "darkalliance", 7228, 6);
    this.Story.KillQuest(7456, "darkalliance", "Underflame Guardian");
    this.Story.MapItemQuest(7457, "darkalliance", 7229, 1);
    this.Story.KillQuest(7458, "darkalliance", "Shadow");
    this.Story.MapItemQuest(7459, "darkalliance", 7230, 1);
    this.Story.KillQuest(7460, "darkalliance", "ShadowFlame Nulgath");
  }
  InnerShadows() {
    if (Core.isCompletedBefore(7472)) {
      return;
    }
    this.DarkAlliance();
    this.Story.PreLoad(this);
    this.Story.KillQuest(7461, "innershadows", "Infected Minion");
    if (!this.Story.QuestProgression(7462)) {
      Core.EnsureAccept(7462);
      Core.GetMapItem(7271, 1, "innershadows");
      Core.HuntMonster("innershadows", "Infected Minion", "Dry Bones", 8);
      Core.EnsureComplete(7462);
    }
    this.Story.KillQuest(7463, "innershadows", "Infected Minion");
    this.Story.MapItemQuest(7464, "innershadows", 7272);
    this.Story.MapItemQuest(7465, "innershadows", 7273, 8);
    this.Story.KillQuest(7466, "innershadows", "Shadowcrow");
    this.Story.KillQuest(7467, "innershadows", "Shadow ShadowScythe");
    this.Story.KillQuest(7468, "innershadows", "Infected Minion");
    this.Story.MapItemQuest(7469, "innershadows", 7274, 5);
    if (!this.Story.QuestProgression(7470)) {
      Core.EnsureAccept(7470);
      Core.HuntMonster("innershadows", "ShadowSpitter", "Blackened Herbs", 7);
      Core.HuntMonster("innershadows", "Shadowcrow", "Shadowy Feathers", 7);
      Core.EnsureComplete(7470);
    }
    this.Story.MapItemQuest(7471, "innershadows", 7275, 5);
    this.Story.KillQuest(7472, "innershadows", "Krahen");
  }
  Tyndarius(WarTrainingMerge = false) {
    if (Core.isCompletedBefore(8243)) {
      return;
    }
    this.InnerShadows();
    this.Story.KillQuest(8125, "fireplanewar", "Shadowflame Soldier");
    this.Story.KillQuest(8126, "fireplanewar", "Shadowflame Soldier");
    this.Story.KillQuest(8127, "fireplanewar", "Shadefire Onslaught");
    this.Story.KillQuest(8128, "fireplanewar", "Shadowflame Soldier");
    if (!this.Story.QuestProgression(8129)) {
      Core.EnsureAccept(8129);
      Core.GetMapItem(8523, 5, "fireplanewar");
      Core.HuntMonster("fireplanewar", "Shadowflame Soldier", "Battles Turned", 5);
      Core.EnsureComplete(8129);
    }
    this.Story.KillQuest(8130, "fireplanewar", "Shadefire Onslaught");
    this.Story.KillQuest(8131, "fireplanewar", "ShadowClaw");
    this.Story.KillQuest(8132, "fireplanewar", "Shadefire Elemental");
    if (!this.Story.QuestProgression(8133)) {
      Core.EnsureAccept(8133);
      Core.GetMapItem(8524, 5, "fireplanewar");
      Core.HuntMonster("fireplanewar", "Living Shadowflame", "Shadowflame Removed", 5);
      Core.EnsureComplete(8133);
    }
    this.Story.KillQuest(8134, "fireplanewar", "Living Shadowflame");
    this.Story.KillQuest(8135, "fireplanewar", "ShadowFlame Phedra");
    this.Story.KillQuest(8136, "shadowfireplane", "Living Shadowflame");
    this.Story.MapItemQuest(8137, "shadowfireplane", 8544, 5);
    this.Story.KillQuest(8138, "shadowfireplane", "Onslaught Knight");
    this.Story.MapItemQuest(8139, "shadowfireplane", 8542);
    Core.Sleep(5000);
    if (!this.Story.QuestProgression(8140)) {
      Core.Join("shadowfireplane", "r6", "Left");
      Core.EnsureAccept(8140);
      Core.GetMapItem(8543);
      Core.KillMonster("shadowfireplane", "r6", "Left", "Shadow Wing", "Shadow Flamewing Defeated", 2);
      Core.KillMonster("shadowfireplane", "r6", "Left", "Shadowfire Summoner", "Shadowfire Summoner Defeated", 1);
      Core.EnsureComplete(8140);
    }
    if (!this.Story.QuestProgression(8141)) {
      Core.EnsureAccept(8141);
      Core.HuntMonster("shadowfireplane", "Shadowfire Corporal", "Shadowfire Corporal Defeated", 5);
      Core.HuntMonster("shadowfireplane", "Onslaught Knight", "Onslaught Knight Defeated", 5);
      Core.EnsureComplete(8141);
    }
    this.Story.KillQuest(8142, "shadowfireplane", "Shadowfire Tiger");
    this.Story.KillQuest(8143, "shadowfireplane", "Shadowfire Corporal");
    this.Story.KillQuest(8144, "shadowfireplane", "Elius");
    this.Story.KillQuest(8179, "fireinvasion", "Onslaught Knight");
    if (!this.Story.QuestProgression(8180)) {
      Core.EnsureAccept(8180);
      Core.GetMapItem(8728, 3, "fireinvasion");
      Core.HuntMonster("fireinvasion", "Shadowfire Tiger", "Tiger Slain", 10);
      Core.EnsureComplete(8180);
    }
    this.Story.KillQuest(8181, "fireinvasion", "Shadefire Cavalry");
    this.Story.KillQuest(8182, "fireinvasion", "Shadowfire Corporal");
    if (!this.Story.QuestProgression(8183)) {
      Core.EnsureAccept(8183);
      Core.GetMapItem(8729, 6, "fireinvasion");
      Core.HuntMonster("fireinvasion", "Shadefire Elemental", "Shadefire Elemental Slain", 7);
      Core.EnsureComplete(8183);
    }
    this.Story.KillQuest(8184, "fireinvasion", "Shadefire Major");
    if (!this.Story.QuestProgression(8185)) {
      Core.EnsureAccept(8185);
      Core.KillMonster("fireinvasion", "r8", "Top", "Shadefire Elemental", "Elemental Slain", 7);
      Core.KillMonster("fireinvasion", "r7", "Top", "Shadowfire Tiger", "Tiger Slain", 7);
      Core.EnsureComplete(8185);
    }
    this.Story.KillQuest(8186, "fireinvasion", "Living Shadowflame");
    this.Story.KillQuest(8187, "fireinvasion", "Shadefire Colonel");
    this.Story.KillQuest(8188, "fireinvasion", "Living Shadowflame");
    this.Story.KillQuest(8189, "fireinvasion", "Onslaught Knight");
    this.Story.KillQuest(8190, "fireinvasion", "Shadefire General");
    this.Story.KillQuest(8191, "fireinvasion", "Shadowflame Kyron");
    if (!this.Story.QuestProgression(8192)) {
      Core.EnsureAccept(8192);
      Core.HuntMonster("fireinvasion", "Living Shadowflame", "ShadowFlame Tag", 15);
      Core.HuntMonster("fireinvasion", "Shadefire Cavalry", "Corrupted Badge", 3);
      Core.EnsureComplete(8192);
    }
    this.Story.KillQuest(8193, "wartraining", "Simulated Shadefire");
    this.Story.MapItemQuest(8194, "wartraining", 8746, 4);
    this.Story.KillQuest(8195, "wartraining", "Simulated Major");
    this.Story.KillQuest(8196, "wartraining", "Simulated Elius");
    this.Story.KillQuest(8197, "wartraining", "Simulated Fire");
    this.Story.KillQuest(8198, "wartraining", "Simulated Elemental");
    this.Story.KillQuest(8199, "wartraining", "Simulated Fire");
    this.Story.KillQuest(8200, "wartraining", "Fire Champion");
    this.Story.KillQuest(8201, "wartraining", "Warfury Soldier");
    this.Story.KillQuest(8202, "wartraining", "Warfury Elite");
    this.Story.KillQuest(8203, "wartraining", "Varga");
    if (WarTrainingMerge) {
      return;
    }
    this.Story.KillQuest(8204, "wartraining", "Warfury Soldier");
    this.Story.KillQuest(8233, "fireavatar", "Shadefire Colonel");
    this.Story.KillQuest(8234, "fireavatar", "Shadefire Major");
    this.Story.MapItemQuest(8235, "fireavatar", 8859, 4);
    this.Story.KillQuest(8236, "fireavatar", "Shadefire Cavalry");
    this.Story.KillQuest(8237, "fireavatar", "Shadefire Colonel");
    this.Story.KillQuest(8238, "fireavatar", "Elius");
    this.Story.KillQuest(8239, "fireavatar", "Living Shadowflame");
    this.Story.KillQuest(8240, "fireavatar", "Shadefire Elemental");
    if (!this.Story.QuestProgression(8241)) {
      Core.EnsureAccept(8241);
      Core.KillMonster("fireavatar", "r8", "Left", "Shadow Lava", "Shadow Lava Defeated", 8);
      Core.EnsureComplete(8241);
    }
    if (!this.Story.QuestProgression(8242)) {
      Core.EnsureAccept(8242);
      Core.KillMonster("fireavatar", "r7", "Left", "Living Shadowflame", "Power Restored", 10);
      Core.EnsureComplete(8242);
    }
    if (!this.Story.QuestProgression(8243)) {
      Core.EnsureAccept(8243);
      Core.HuntMonster("fireavatar", "Fire Orb", "Fire Orb Defeated", 2);
      Core.HuntMonster("fireavatar", "Avatar Tyndarius", "Avatar Tyndarius Defeated", 1);
      Core.EnsureComplete(8243);
    }
  }
  RuinedCrown() {
    if (Core.isCompletedBefore(8787)) {
      return;
    }
    this.Story.MapItemQuest(8778, "ruinedcrown", [10380, 10382, 10383]);
    if (!this.Story.QuestProgression(8779)) {
      Core.EnsureAccept(8779);
      Core.HuntMonster("ruinedcrown", "Mana-Burdened Knight", "Busted Helmet", 7);
      Core.HuntMonster("ruinedcrown", "Mana-Burdened Minion", "Brittle Bone", 7);
      Core.EnsureComplete(8779);
    }
    this.Story.MapItemQuest(8780, "ruinedcrown", 10384, 6);
    this.Story.KillQuest(8781, "ruinedcrown", "Mana-Burdened Mage");
    if (!this.Story.QuestProgression(8782)) {
      Core.EnsureAccept(8782);
      Core.HuntMonster("ruinedcrown", "Mana-Burdened Knight", "Swordhaven Crest", 7);
      Core.HuntMonster("ruinedcrown", "Mana-Burdened Minion", "Shadowscythe Crest", 7);
      Core.EnsureComplete(8782);
    }
    this.Story.MapItemQuest(8784, "ruinedcrown", 10385, 6);
    this.Story.KillQuest(8783, "ruinedcrown", "Frenzied Mana");
    this.Story.KillQuest(8785, "ruinedcrown", "Mana-Burdened Mage");
    if (!this.Story.QuestProgression(8786)) {
      Core.EnsureAccept(8786);
      Core.GetMapItem(10386, 1, "ruinedcrown");
      Core.HuntMonster("ruinedcrown", "Frenzied Mana", "Frienzied Mana Cleared", 6);
      Core.EnsureComplete(8786);
    }
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(8787, "ruinedcrown", "Calamitous Warlic");
    Core.EnsureAccept(8788);
    Core.EquipClass(ClassType.Farm);
    Core.HuntMonster("ruinedcrown", "Frenzied Mana", "Mana Residue", 8);
    Core.HuntMonster(`ruinedcrown`, "Mana-Burdened Mage", "Mage\u0027s Blood Sample", 8);
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster(`ruinedcrown`, "Calamitous Warlic", "Warlic\u0027s Favor");
    Core.EnsureComplete(8788);
  }
  Timekeep() {
    if (Core.isCompletedBefore(8813)) {
      return;
    }
    this.RuinedCrown();
    this.Story.MapItemQuest(8803, "Timekeep", [10455, 10456, 10457]);
    this.Story.KillQuest(8804, "Timekeep", "Decaying Locust");
    this.Story.KillQuest(8805, "Timekeep", "Distorted Imp");
    this.Story.MapItemQuest(8806, "Timekeep", 10458, 6);
    this.Story.KillQuest(8807, "Timekeep", "Mana-Burdened Mage");
    this.Story.MapItemQuest(8808, "Timekeep", [10459, 10460]);
    this.Story.KillQuest(8809, "Timekeep", "Mumbler");
    if (!this.Story.QuestProgression(8810)) {
      Core.EnsureAccept(8810);
      Core.HuntMonster("timekeep", "Distorted Imp", "Imp Bones", 7);
      Core.HuntMonster("timekeep", "Mana-Burdened Mage", "Mage Quelled", 7);
      Core.EnsureComplete(8810);
    }
    if (!this.Story.QuestProgression(8811)) {
      Core.EnsureAccept(8811);
      Core.HuntMonster("timekeep", "Mumbler", "Mumbler Crushed", 7);
      Core.HuntMonster("timekeep", "Decaying Locust", "Locust Smashed", 7);
      Core.EnsureComplete(8811);
    }
    this.Story.KillQuest(8812, "Timekeep", "Mal-formed Gar");
    if (!this.Story.QuestProgression(8813)) {
      Core.EnsureAccept(8813);
      Core.HuntMonster("timekeep", "Mal-formed Gar", "Gar\u0027s Resignation Letter", 1);
      Core.HuntMonster("timekeep", "Mumbler", "Mumbler Drool", 8);
      Core.HuntMonster("timekeep", "Decaying Locust", "Locust Wings", 8);
      Core.EnsureComplete(8813);
    }
  }
  TimestreamWar() {
    if (Core.isCompletedBefore(8819)) {
      return;
    }
    this.Timekeep();
    if (!Bot.Quests.IsUnlocked(8816)) {
      Core.EnsureAccept(8814);
      Core.HuntMonster("Streamwar", "Decaying Locust", "Timestream Medal", 5);
      Core.EnsureComplete(8814);
    }
    this.Story.KillQuest(8816, "Streamwar", "Mumbler");
    this.Story.KillQuest(8817, "Streamwar", "Decaying Locust");
    this.Story.KillQuest(8818, "streamwar", "False Wyvern");
    this.Story.KillQuest(8819, "streamwar", "Second Speaker");
  }
  DeadLines() {
    if (Core.isCompletedBefore(8868)) {
      return;
    }
    this.TimestreamWar();
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(8859, "DeadLines", 10601, 6);
    if (!this.Story.QuestProgression(8860)) {
      Core.EnsureAccept(8860);
      Core.GetMapItem(10602, 1, "DeadLines");
      Core.HuntMonster("deadlines", "Frenzied Mana", "Mana Dispelled", 6);
      Core.EnsureComplete(8860);
    }
    if (!this.Story.QuestProgression(8861)) {
      Core.EnsureAccept(8861);
      Core.GetMapItems([[10603, 1], [10604, 1]], "DeadLines");
      Core.HuntMonster("deadlines", "Shadowfall Warrior", "Shadowfall Helm", 7);
      Core.EnsureComplete(8861);
    }
    if (!this.Story.QuestProgression(8862)) {
      Core.EnsureAccept(8862);
      Core.GetMapItems([[10605, 1], [10606, 1]], "DeadLines");
      Core.HuntMonster("deadlines", "Swordhaven Knight", "Knight\u0027s Crest", 7);
      Core.EnsureComplete(8862);
    }
    if (!this.Story.QuestProgression(8863)) {
      Core.EnsureAccept(8863);
      Core.GetMapItems([[10607, 1], [10608, 1]], "DeadLines");
      Core.HuntMonster("deadlines", "Shadowfall Warrior", "Shadowfall Bones", 7);
      Core.EnsureComplete(8863);
    }
    if (!this.Story.QuestProgression(8864)) {
      Core.EnsureAccept(8864);
      Core.GetMapItems([[10609, 1], [10610, 1]], "DeadLines");
      Core.HuntMonster("deadlines", "Swordhaven Knight", "Knight\u0027s Armaments", 7);
      Core.EnsureComplete(8864);
    }
    if (!this.Story.QuestProgression(8865)) {
      Core.EnsureAccept(8865);
      Core.GetMapItems([[10611, 1], [10612, 1]], "DeadLines");
      Core.HuntMonster("deadlines", "Frenzied Mana", "Mana Dissipated", 6);
      Core.EnsureComplete(8865);
    }
    if (!this.Story.QuestProgression(8866)) {
      Core.EnsureAccept(8866);
      Core.GetMapItem(10613, 1, "DeadLines");
      Core.HuntMonster("deadlines", "Chaos Mage", "Mage Hoods", 6);
      Core.EnsureComplete(8866);
    }
    if (!this.Story.QuestProgression(8867)) {
      Core.EnsureAccept(8867);
      Core.GetMapItem(10614, 1, "DeadLines");
      Core.HuntMonster("deadlines", "Frenzied Mana", "Mana Cleared", 6);
      Core.EnsureComplete(8867);
    }
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(8868, "DeadLines", "Eternal Dragon");
  }
  ShadowFlame() {
    if (Core.isCompletedBefore(8965)) {
      return;
    }
    this.DeadLines();
    this.Story.PreLoad(this);
    Core.EquipClass(ClassType.Solo);
    this.Story.MapItemQuest(8956, "worldscore", 10877);
    this.Story.KillQuest(8956, "worldscore", "False Wyvern");
    if (!this.Story.QuestProgression(8957)) {
      Core.EnsureAccept(8957);
      Core.GetMapItem(10878, 5, "worldscore");
      Core.HuntMonster("worldscore", "Elemental Attempt", "Pulsating Mana Residue", 12);
      Core.EnsureComplete(8957);
    }
    if (!this.Story.QuestProgression(8958)) {
      Core.EnsureAccept(8958);
      Core.GetMapItem(10879, 1, "worldscore");
      Core.HuntMonster("worldscore", "Infernal Mockery", "Waxen Horns", 12);
      Core.EnsureComplete(8958);
    }
    if (!this.Story.QuestProgression(8959)) {
      Core.EnsureAccept(8959);
      Core.GetMapItem(10880, 4, "worldscore");
      Core.HuntMonster("worldscore", "Infernal Mockery", "Infernal Shoved", 10);
      Core.EnsureComplete(8959);
    }
    if (!this.Story.QuestProgression(8960)) {
      Core.EnsureAccept(8960);
      Core.GetMapItem(10881, 1, "worldscore");
      Core.HuntMonster("worldscore", "Elemental Attempt", "Vanquished Elemental", 14);
      Core.EnsureComplete(8960);
    }
    this.Story.MapItemQuest(8961, "worldscore", 10882, 4);
    this.Story.KillQuest(8962, "worldscore", "Crystalized Mana");
    if (!this.Story.QuestProgression(8963)) {
      Core.EnsureAccept(8963);
      Core.GetMapItem(10883, 1, "worldscore");
      Core.HuntMonster("worldscore", "Infernal Mockery", "Rubbery Wings", 14);
      Core.EnsureComplete(8963);
    }
    if (!this.Story.QuestProgression(8964)) {
      Core.EnsureAccept(8964);
      Core.GetMapItem(10884, 1, "worldscore");
      Core.HuntMonster("worldscore", "Elemental Attempt", "Sterile Mana", 16);
      Core.EnsureComplete(8964);
    }
    this.Story.KillQuest(8965, "worldscore", "Mask of Tranquility");
  }
  ManaCradle() {
    if (Core.isCompletedBefore(9126)) {
      return;
    }
    this.ShadowFlame();
    this.Story.PreLoad(this);
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(9116, "manacradle", "Elemental Attempt");
    this.Story.KillQuest(9117, "manacradle", "Crystalized Mana");
    this.Story.MapItemQuest(9118, "manacradle", 11268, 3);
    this.Story.MapItemQuest(9118, "manacradle", 11269, 3);
    if (!this.Story.QuestProgression(9119)) {
      Core.EnsureAccept(9119);
      Core.HuntMonster("manacradle", "Crystalized Mana", "Crystal Shard", 8);
      Core.HuntMonster("manacradle", "Elemental Attempt", "Elemental Drops", 8);
      Core.EnsureComplete(9119);
    }
    this.Story.KillQuest(9120, "manacradle", "Dark Tainted Mana");
    this.Story.KillQuest(9121, "manacradle", "Darkness Elemental");
    this.Story.MapItemQuest(9122, "manacradle", 11270, 5);
    if (!this.Story.QuestProgression(9123)) {
      Core.EnsureAccept(9123);
      Core.GetMapItem(11271, 1, "manacradle");
      Core.HuntMonster("manacradle", "Darkness Elemental", "Dark Shard", 10);
      Core.HuntMonster("manacradle", "Dark Tainted Mana", "Dark Residue", 10);
      Core.EnsureComplete(9123);
    }
    Core.EquipClass(ClassType.Dodge);
    this.Story.KillQuest(9124, "manacradle", "Malgor");
    this.Story.KillQuest(9125, "manacradle", "The Mainyu");
    Core.ToBank(Array.from(this.MainyuDrops.Concat(this.MalgorDrops) || []));
    this.Adv.GearStore(true, true);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreSoW();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
