// Transpiled by AQMS Roslyn AST Transpiler from Story/AgeOfRuin/CoreAOR.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");

var CoreAOR = globalThis.CoreAOR = class CoreAOR {
  constructor() {
    this._voiceChargeDetected = false;
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get SoW() { return __singleton("CoreSoW"); }
  set SoW(_v) {}
  ScriptMain(bot) {
    Core.RunCore();
  }
  DoAll() {
    this.TerminaTemple(true, true);
    this.AshrayVillage(false, false);
    this.SunlightZone(false, false);
    this.TwilightZone(false, false);
    this.YulgarAria(false, false);
    this.MidnightZone(false, false);
    this.AbyssalZone(false, false);
    this.DeepWater(false, false);
    this.SeaVoice();
    this.Balemorale(false, false);
    this.Castleeblana(false, false);
    this.Loughshine(false, false);
    this.NaoiseGrave(false, false);
    this.LiaTaraHill(false, false);
    this.CastleGaheris(false, false);
    this.ColdThunder();
    this.ThelimaCity(false, false);
    this.MountMaleno(false, false);
    this.SanctuaryAiwass(false, false);
    this.ForgeAlbedo(false, false);
    this.FortLuma(false, false);
    this.WarWickForest(false, false);
    this.MagnumOpus(false, false);
    this.RubedoPeak(false, false);
    this.ForgeCitrinitas(false, false);
  }
  TerminaTemple(seaVoice = false, coldThunder = false) {
    if (Core.isCompletedBefore((coldThunder ? 9851 : (seaVoice ? 9351 : 10438)))) {
      return;
    }
    this.SoW.ManaCradle();
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(9213)) {
      Core.EnsureAccept(9213);
      Core.GetMapItems([[11625, 1], [11626, 1], [11627, 1]], "terminatemple");
      Core.Logger("resetting map data ( mobs can bug out and become unattackable)");
      Core.Join("whitemap-100000");
      Core.Join("terminatemple");
      Core.HuntMonster("terminatemple", "Termina Defender", "Defender Trained", 7);
      Core.EnsureComplete(9213);
    }
    if (!this.Story.QuestProgression(9214)) {
      Core.EnsureAccept(9214);
      Core.GetMapItems([[11628, 1], [11629, 1], [11630, 1]], "terminatemple");
      Core.HuntMonster("terminatemple", "Clandestine Guard", "Guard Fought", 7);
      Core.EnsureComplete(9214);
    }
    if ((!seaVoice && !coldThunder)) {
      return;
    }
    if ((seaVoice || (coldThunder && !Core.isCompletedBefore(9348)))) {
      this.SeaVoice();
    }
    this.Story.MapItemQuest(9351, "terminatemple", [12050, 12051]);
    if ((seaVoice && !coldThunder)) {
      return;
    }
    if (coldThunder) {
      this.ColdThunder();
    }
    this.Story.MapItemQuest(9851, "terminatemple", [13541, 13542]);
  }
  AshrayVillage(seaVoice = false, coldThunder = false) {
    if (Core.isCompletedBefore(9234)) {
      return;
    }
    this.TerminaTemple(seaVoice, coldThunder);
    this.Story.KillQuest(9225, "ashray", "Kitefin Shark Bait");
    if (!this.Story.QuestProgression(9226)) {
      Core.EnsureAccept(9226);
      Core.GetMapItems([[11663, 1], [11664, 1]], "ashray");
      Core.HuntMonster("ashray", "Ashray Fisherman", "Fisherman\u0027s Trident", 4);
      Core.EnsureComplete(9226);
    }
    this.Story.KillQuest(9227, "ashray", "Ghostly Eel");
    if (!this.Story.QuestProgression(9228)) {
      Core.EnsureAccept(9228);
      Core.GetMapItem(11665, 1, "ashray");
      Core.HuntMonster("ashray", "Stagnant Water", "Elemental Cleared", 8);
      Core.EnsureComplete(9228);
    }
    if (!this.Story.QuestProgression(9229)) {
      Core.EnsureAccept(9229);
      Core.GetMapItem(11666, 1, "ashray");
      Core.HuntMonster("ashray", "Ashray Fisherman", "Fisherman Repelled", 8);
      Core.EnsureComplete(9229);
    }
    this.Story.KillQuest(9230, "ashray", "Kitefin Shark Bait");
    if (!this.Story.QuestProgression(9231)) {
      Core.EnsureAccept(9231);
      Core.GetMapItem(11667, 1, "ashray");
      Core.HuntMonster("ashray", "Ghostly Eel", "Excorsized Eel", 8);
      Core.EnsureComplete(9231);
    }
    if (!this.Story.QuestProgression(9232)) {
      Core.EnsureAccept(9232);
      Core.GetMapItem(11668, 1, "ashray");
      Core.HuntMonster("ashray", "Stagnant Water", "Water Samples", 3);
      Core.EnsureComplete(9232);
    }
    this.Story.MapItemQuest(9233, "ashray", [11669, 11670]);
    this.Story.KillQuest(9234, "ashray", "Seafoam Elemental");
  }
  SunlightZone(seaVoice = false, coldThunder = false) {
    if (Core.isCompletedBefore(9251)) {
      return;
    }
    this.AshrayVillage(seaVoice, coldThunder);
    this.Story.KillQuest(9242, "sunlightzone", "Blighted Water");
    this.Story.KillQuest(9243, "sunlightzone", "Spectral Jellyfish");
    if (!this.Story.QuestProgression(9244)) {
      Core.EnsureAccept(9244);
      Core.GetMapItems([[11705, 1], [11706, 1]], "sunlightzone");
      Core.HuntMonster("sunlightzone", "Blighted Water", "Mopped Water", 6);
      Core.EnsureComplete(9244);
    }
    if (!this.Story.QuestProgression(9245)) {
      Core.EnsureAccept(9245);
      Core.GetMapItem(11707, 3, "sunlightzone");
      Core.HuntMonster("sunlightzone", "Spectral Jellyfish", "Jelly Filling", 6);
      Core.EnsureComplete(9245);
    }
    if (!this.Story.QuestProgression(9246)) {
      Core.EnsureAccept(9246);
      Core.HuntMonster("sunlightzone", "Spectral Jellyfish", "Stinging Tentacles", 6);
      Core.HuntMonster("sunlightzone", "Blighted Water", "Grainy Water", 6);
      Core.EnsureComplete(9246);
    }
    this.Story.MapItemQuest(9247, "sunlightzone", [11708, 11709, 11710]);
    if (!this.Story.QuestProgression(9248)) {
      Core.EnsureAccept(9248);
      Core.GetMapItem(11711, 1, "sunlightzone");
      Core.HuntMonster("sunlightzone", "Astravian Illusion", "Astravian Dispelled", 10);
      Core.EnsureComplete(9248);
    }
    if (!this.Story.QuestProgression(9249)) {
      Core.EnsureAccept(9249);
      Core.GetMapItem(11712, 5, "sunlightzone");
      Core.HuntMonster("sunlightzone", "Infernal Illusion", "Infernal Dispelled", 10);
      Core.EnsureComplete(9249);
    }
    if (!this.Story.QuestProgression(9250)) {
      Core.EnsureAccept(9250);
      Core.GetMapItem(11713, 1, "sunlightzone");
      Core.HuntMonster("sunlightzone", "Seraphic Illusion", "Seraph Dispelled", 10);
      Core.EnsureComplete(9250);
    }
    this.Story.KillQuest(9251, "sunlightzone", "Marine Snow");
  }
  TwilightZone(seaVoice = false, coldThunder = false) {
    if (Core.isCompletedBefore(9268)) {
      return;
    }
    this.SunlightZone(seaVoice, coldThunder);
    this.Story.KillQuest(9258, "twilightzone", "Whale Louse");
    this.Story.KillQuest(9259, "twilightzone", "Polymelia Lamprey");
    this.Story.MapItemQuest(9260, "twilightzone", 11749);
    this.Story.MapItemQuest(9260, "twilightzone", 11750, 4);
    if (!this.Story.QuestProgression(9261)) {
      Core.EnsureAccept(9261);
      Core.HuntMonster("twilightzone", "Whale Louse", "Louse Antennae", 6);
      Core.HuntMonster("twilightzone", "Polymelia Lamprey", "Lamprey Tooth", 6);
      Core.EnsureComplete(9261);
    }
    this.Story.MapItemQuest(9262, "twilightzone", [11751, 11752]);
    this.Story.KillQuest(9263, "twilightzone", "Decay Spirit");
    this.Story.KillQuest(9264, "twilightzone", "Ice Guardian");
    this.Story.MapItemQuest(9265, "twilightzone", [11753, 11754, 11755]);
    if (!this.Story.QuestProgression(9266)) {
      Core.EnsureAccept(9266);
      Core.HuntMonster("twilightzone", "Decay Spirit", "Spirit Restrained", 7);
      Core.HuntMonster("twilightzone", "Ice Guardian", "Guardian Restrained", 7);
      Core.EnsureComplete(9266);
    }
    if (!this.Story.QuestProgression(9267)) {
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(9267);
      Core.HuntMonster("twilightzone", "Leviathan", "Leviathan Fought");
      Core.EnsureComplete(9267);
    }
    this.Story.MapItemQuest(9268, "twilightzone", 11756);
  }
  YulgarAria(seaVoice = false, coldThunder = false) {
    if (Core.isCompletedBefore(9274)) {
      return;
    }
    this.TwilightZone(seaVoice, coldThunder);
    this.Story.KillQuest(9270, "twilightzone", "Polymelia Lamprey");
    this.Story.KillQuest(9271, "sunlightzone", "Blighted Water");
    if (!this.Story.QuestProgression(9272)) {
      Core.EnsureAccept(9272);
      Core.HuntMonster("sunlightzone", "Infernal Illusion", "Infernal Dispersed", 4);
      Core.HuntMonster("sunlightzone", "Astravian Illusion", "Astravian Dispersed", 4);
      Core.EnsureComplete(9272);
    }
    this.Story.KillQuest(9273, "sunlightzone", "Marine Snow");
    if (!this.Story.QuestProgression(9274)) {
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(9274);
      Core.HuntMonster("twilightzone", "Leviathan", "Leviathan\u0027s Tendril", 3);
      Core.EnsureComplete(9274);
    }
  }
  MidnightZone(seaVoice = false, coldThunder = false) {
    if (Core.isCompletedBefore(9301)) {
      return;
    }
    this.TwilightZone(seaVoice, coldThunder);
    this.Story.MapItemQuest(9292, "midnightzone", [11842, 11843, 11844]);
    if (!this.Story.QuestProgression(9293)) {
      Core.EnsureAccept(9293);
      Core.GetMapItem(11845, 1, "midnightzone");
      Core.HuntMonster("midnightzone", "Polymelia Lamprey", "Lamprey Limb", 8);
      Core.EnsureComplete(9293);
    }
    if (!this.Story.QuestProgression(9294)) {
      Core.EnsureAccept(9294);
      Core.HuntMonster("midnightzone", "Vowed Shadowslayer", "Slayer Subdued", 8);
      Core.HuntMonster("midnightzone", "Vowed Shadowslayer", "Key Card", 1);
      Core.EnsureComplete(9294);
    }
    if (!this.Story.QuestProgression(9295)) {
      Core.EnsureAccept(9295);
      Core.GetMapItem(11846, 1, "midnightzone");
      Core.HuntMonster("midnightzone", "Undead Prisoner", "Prisoner Subdued", 10);
      Core.EnsureComplete(9295);
    }
    if (!this.Story.QuestProgression(9296)) {
      Core.EnsureAccept(9296);
      Core.GetMapItem(11847, 1, "midnightzone");
      Core.HuntMonster("midnightzone", "Undead Prisoner", "Bone Sample", 6);
      Core.HuntMonster("midnightzone", "Vowed Shadowslayer", "Slayer\u0027s Written Vow", 6);
      Core.EnsureComplete(9296);
    }
    if (!this.Story.QuestProgression(9297)) {
      Core.EnsureAccept(9297);
      Core.GetMapItem(11848, 3, "midnightzone");
      Core.HuntMonster("midnightzone", "Shadow Viscera", "Viscera Sample", 6);
      Core.EnsureComplete(9297);
    }
    this.Story.KillQuest(9298, "midnightzone", "Venerated Wraith");
    if (!this.Story.QuestProgression(9299)) {
      Core.EnsureAccept(9299);
      Core.HuntMonster("midnightzone", "Shadow Viscera", "Shadow Captured", 7);
      Core.HuntMonster("midnightzone", "Venerated Wraith", "Wraith Appeased", 7);
      Core.EnsureComplete(9299);
    }
    this.Story.MapItemQuest(9300, "midnightzone", 11849, 4);
    this.Story.MapItemQuest(9300, "midnightzone", 11850);
    if (!this.Story.QuestProgression(9301)) {
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(9301);
      Core.HuntMonster("midnightzone", "Sparagmos", "Sparagmos A.I. Defeated");
      Core.EnsureComplete(9301);
    }
  }
  AbyssalZone(seaVoice = false, coldThunder = false) {
    if (Core.isCompletedBefore(9315)) {
      return;
    }
    this.MidnightZone(seaVoice, coldThunder);
    if (!this.Story.QuestProgression(9306)) {
      Core.EnsureAccept(9306);
      Core.GetMapItem(11914, 1, "abyssalzone");
      Core.HuntMonster("abyssalzone", "Kitefin Shark Bait", "Shark Fin", 8);
      Core.EnsureComplete(9306);
    }
    this.Story.MapItemQuest(9307, "abyssalzone", 11893, 6);
    this.Story.MapItemQuest(9307, "abyssalzone", 11894);
    this.Story.KillQuest(9308, "abyssalzone", "Blighted Water");
    if (!this.Story.QuestProgression(9309)) {
      Core.EnsureAccept(9309);
      Core.GetMapItem(11895, 3, "abyssalzone");
      Core.HuntMonster("abyssalzone", "Shadow Viscera", "Shadow Sample", 7);
      Core.EnsureComplete(9309);
    }
    if (!this.Story.QuestProgression(9310)) {
      Core.EnsureAccept(9310);
      Core.HuntMonster("abyssalzone", "Shadow Viscera", "Shadow Organs", 6);
      Core.HuntMonster("abyssalzone", "Blighted Water", "Decayed Elemental Gem", 6);
      Core.EnsureComplete(9310);
    }
    if (!this.Story.QuestProgression(9311)) {
      Core.EnsureAccept(9311);
      Core.GetMapItem(11896, 1, "abyssalzone");
      Core.HuntMonster("abyssalzone", "Foam Scavenger", "Foamy Residue", 10);
      Core.EnsureComplete(9311);
    }
    this.Story.MapItemQuest(9312, "abyssalzone", 11897, 6);
    this.Story.MapItemQuest(9312, "abyssalzone", 11898);
    this.Story.KillQuest(9313, "abyssalzone", "Necro Adipocere");
    if (!this.Story.QuestProgression(9314)) {
      Core.EnsureAccept(9314);
      Core.GetMapItem(11899, 1, "abyssalzone");
      Core.HuntMonster("abyssalzone", "Necro Adipocere", "Necro Wax", 3);
      Core.HuntMonster("abyssalzone", "Foam Scavenger", "Scavenger Tentacle", 7);
      Core.EnsureComplete(9314);
    }
    if (!this.Story.QuestProgression(9315)) {
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(9315);
      Core.HuntMonster("abyssalzone", "The Ashray", "The Ashray Vanquished");
      Core.EnsureComplete(9315);
    }
  }
  DeepWater(panopticonMerge = false, seaVoice = false, coldThunder = false) {
    if (Core.isCompletedBefore(9338)) {
      return;
    }
    this.AbyssalZone(seaVoice, coldThunder);
    if (!this.Story.QuestProgression(9329)) {
      Core.EnsureAccept(9329);
      Core.GetMapItem(11975, 1, "trenchobserve");
      Core.HuntMonster("trenchobserve", "Venerated Wraith", "Wraith I.D Card", 8);
      Core.EnsureComplete(9329);
    }
    if (!this.Story.QuestProgression(9330)) {
      Core.EnsureAccept(9330);
      Core.GetMapItem(11976, "trenchobserve");
      Core.HuntMonster("trenchobserve", "Seabase Turret", "Turret Screws", 8);
      Core.EnsureComplete(9330);
    }
    this.Story.MapItemQuest(9331, "trenchobserve", 11977, 4);
    this.Story.KillQuest(9332, "trenchobserve", "Venerated Wraith");
    if (panopticonMerge) {
      return;
    }
    if (!this.Story.QuestProgression(9333)) {
      Core.EnsureAccept(9333);
      Core.GetMapItem(11978, 4, "trenchobserve");
      Core.HuntMonster("trenchobserve", "Seabase Turret", "Turret Disarmed", 6);
      Core.EnsureComplete(9333);
    }
    this.Story.MapItemQuest(9334, "trenchobserve", [11979, 11981]);
    this.Story.MapItemQuest(9334, "trenchobserve", 11980, 2);
    this.Story.KillQuest(9335, "trenchobserve", "Sea Spirit");
    this.Story.KillQuest(9336, "trenchobserve", "Necro Adipocere");
    if (!this.Story.QuestProgression(9337)) {
      Core.EnsureAccept(9337);
      Core.GetMapItem(11982, 1, "trenchobserve");
      Core.HuntMonster("trenchobserve", "Necro Adipocere", "Waxen Limb", 3);
      Core.HuntMonster("trenchobserve", "Sea Spirit", "Spirit Stinger", 7);
      Core.EnsureComplete(9337);
    }
    if (!this.Story.QuestProgression(9338)) {
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(9338);
      Core.HuntMonster("trenchobserve", "Lady Noelle", "Lady Noelle Defeated");
      Core.EnsureComplete(9338);
    }
  }
  SeaVoice() {
    if (Core.isCompletedBefore(9348)) {
      return;
    }
    this.SoW.ManaCradle();
    this.DeepWater(false, false, false);
    this.Story.PreLoad(this);
    Core.EnsureAccept(9348);
    this.FightVoiceInTheSea("Voice in the Sea Defeated", true);
    this.Adv.GearStore(true, true);
    Core.EnsureComplete(9348);
    Core.SellItem("Vigil", true);
  }
  Balemorale(seaVoice = false, coldThunder = false) {
    if (Core.isCompletedBefore(9729)) {
      return;
    }
    this.TerminaTemple(seaVoice, coldThunder);
    Core.EquipClass(ClassType.Farm);
    this.Story.MapItemQuest(9719, "balemorale", 12933);
    this.Story.KillQuest(9720, "balemorale", "Lightguard Paladin");
    this.Story.KillQuest(9721, "balemorale", "Noble\u0027s Knight");
    this.Story.MapItemQuest(9722, "balemorale", [13177, 13178]);
    if (!this.Story.QuestProgression(9723)) {
      Core.EnsureAccept(9723);
      Core.GetMapItems([[13179, 1], [13180, 1]], "balemorale");
      Core.HuntMonster("balemorale", "Chaos Spider", "Spider Legs", 128);
      Core.EnsureComplete(9723);
    }
    if (!this.Story.QuestProgression(9724)) {
      Core.EnsureAccept(9724);
      Core.KillMonster("balemorale", "r13", "Left", "*", "Chaotic Shard", 50);
      Core.EnsureComplete(9724);
    }
    this.Story.MapItemQuest(9725, "balemorale", 13181, 5);
    this.Story.MapItemQuest(9725, "balemorale", 13182);
    if (!this.Story.QuestProgression(9726)) {
      Core.EnsureAccept(9726);
      Core.GetMapItem(13183, 1, "balemorale");
      Core.HuntMonster("balemorale", "Chaos Spider", "Chaotic Venom", 9);
      Core.HuntMonster("balemorale", "Chaos Crystal", "Violet Core", 9);
      Core.EnsureComplete(9726);
    }
    this.Story.KillQuest(9727, "balemorale", "Skye Warrior");
    this.Story.MapItemQuest(9728, "balemorale", 13184, 7);
    this.Story.MapItemQuest(9728, "balemorale", 13185);
    if (!this.Story.QuestProgression(9729)) {
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(9729);
      Core.HuntMonster("balemorale", "Queen Victoria", "Queen Victoria Defeated");
      Core.EnsureComplete(9729);
      Core.EquipClass(ClassType.Farm);
    }
  }
  Castleeblana(seaVoice = false, coldThunder = false) {
    if (Core.isCompletedBefore(9741)) {
      return;
    }
    this.Balemorale(seaVoice, coldThunder);
    Core.EquipClass(ClassType.Farm);
    this.Story.KillQuest(9732, "castleeblana", "Skye Warrior");
    this.Story.MapItemQuest(9733, "castleeblana", 13202, 5);
    this.Story.MapItemQuest(9733, "castleeblana", 13203);
    this.Story.KillQuest(9734, "castleeblana", "Skye Executor");
    if (!this.Story.QuestProgression(9735)) {
      Core.EnsureAccept(9735);
      Core.GetMapItem(13204, 1, "castleeblana");
      Core.HuntMonster("castleeblana", "Skye Warrior", "Warrior\u0027s Shockstone", 6);
      Core.HuntMonster("castleeblana", "Skye Executor", "Executor\u0027s Shockstone", 9);
      Core.EnsureComplete(9735);
    }
    this.Story.KillQuest(9736, "castleeblana", "Bananach Raven");
    if (!this.Story.QuestProgression(9737)) {
      Core.EnsureAccept(9737);
      Core.GetMapItem(13205, 1, "castleeblana");
      Core.HuntMonster("castleeblana", "Fear Gorta", "Gorta Rag", 10);
      Core.EnsureComplete(9737);
    }
    if (!this.Story.QuestProgression(9738)) {
      Core.EnsureAccept(9738);
      this.Story.MapItemQuest(9738, "castleeblana", 13206);
      Core.HuntMonster("castleeblana", "Fear Gorta", "Hunger Leaves", 9);
      Core.HuntMonster("castleeblana", "Bananach Raven", "Electrified Feather", 9);
      Core.EnsureComplete(9738);
    }
    this.Story.MapItemQuest(9739, "castleeblana", [13207, 13208]);
    this.Story.KillQuest(9740, "castleeblana", "Skye Warrior");
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(9741, "castleeblana", "Warden Indradeep");
  }
  Loughshine(seaVoice = false, coldThunder = false) {
    if (Core.isCompletedBefore(9764)) {
      return;
    }
    this.Castleeblana(seaVoice, coldThunder);
    if (!this.Story.QuestProgression(9755)) {
      Core.EnsureAccept(9755);
      Core.GetMapItem(13273, 1, "loughshine");
      Core.HuntMonster("loughshine", "Skye Cailleach", "Cailleach\u0027s Shockstone", 5);
      Core.EnsureComplete(9755);
    }
    this.Story.KillQuest(9756, "loughshine", "Scorched Elder Yew");
    this.Story.MapItemQuest(9757, "loughshine", 13274, 5);
    this.Story.MapItemQuest(9757, "loughshine", 13275);
    if (!this.Story.QuestProgression(9758)) {
      Core.EnsureAccept(9758);
      Core.HuntMonster("loughshine", "Skye Cailleach", "Cailleach\u0027s Twine", 3);
      Core.HuntMonster("loughshine", "Scorched Elder Yew", "Yew Aril", 3);
      Core.EnsureComplete(9758);
    }
    this.Story.MapItemQuest(9759, "loughshine", 13276);
    this.Story.KillQuest(9760, "loughshine", "Skye Executor");
    if (!this.Story.QuestProgression(9761)) {
      Core.EnsureAccept(9761);
      Core.GetMapItem(13277, 1, "loughshine");
      Core.HuntMonster("loughshine", "Energy Elemental", "Electric Plasma", 12);
      Core.EnsureComplete(9761);
    }
    this.Story.MapItemQuest(9762, "loughshine", 13278, 5);
    this.Story.MapItemQuest(9762, "loughshine", 13279);
    if (!this.Story.QuestProgression(9763)) {
      Core.EnsureAccept(9763);
      Core.GetMapItem(13280, 1, "loughshine");
      Core.HuntMonster("loughshine", "Skye Executor", "Executor\u0027s Initials", 8);
      Core.HuntMonster("loughshine", "Energy Elemental", "Energy Core", 8);
      Core.EnsureComplete(9763);
    }
    if (!this.Story.QuestProgression(9764)) {
      Core.EquipClass(ClassType.Solo);
      this.Story.KillQuest(9764, "loughshine", "Warden Iseul");
      Core.EquipClass(ClassType.Farm);
    }
  }
  NaoiseGrave(seaVoice = false, coldThunder = false) {
    if (Core.isCompletedBefore(9777)) {
      return;
    }
    this.Loughshine(seaVoice, coldThunder);
    if (!this.Story.QuestProgression(9768)) {
      Core.EnsureAccept(9768);
      Core.GetMapItem(13296, 1, "naoisegrave");
      Core.HuntMonster("naoisegrave", "Bananach Raven", "Corvus Feather", 10);
      Core.EnsureComplete(9768);
    }
    if (!this.Story.QuestProgression(9769)) {
      Core.EnsureAccept(9769);
      Core.GetMapItem(13297, 1, "naoisegrave");
      Core.HuntMonster("naoisegrave", "Energy Elemental", "Overdriven Electron", 10);
      Core.EnsureComplete(9769);
    }
    this.Story.MapItemQuest(9774, "naoisegrave", [13298, 13299]);
    if (!this.Story.QuestProgression(9770)) {
      Core.EnsureAccept(9770);
      Core.GetMapItem(13300, 1, "naoisegrave");
      Core.HuntMonster("naoisegrave", "Energy Elemental", "Frozen Lightning", 6);
      Core.HuntMonster("naoisegrave", "Bananach Raven", "Warm Raven Tear", 10);
      Core.EnsureComplete(9770);
    }
    this.Story.KillQuest(9771, "naoisegrave", "Ice Guardian");
    this.Story.KillQuest(9772, "naoisegrave", "Bone Dragonling");
    Core.EquipClass(ClassType.Solo);
    if (!this.Story.QuestProgression(9773)) {
      Core.EnsureAccept(9773);
      Core.GetMapItem(13301, 1, "naoisegrave");
      Core.HuntMonster("naoisegrave", "Warden Iseul ", "Iseul\u0027s Mask", 1);
      Core.EnsureComplete(9773);
    }
    this.Story.KillQuest(9775, "naoisegrave", "Ice Guardian");
    this.Story.KillQuest(9776, "naoisegrave", "Bone Dragonling");
    if (!this.Story.QuestProgression(9777)) {
      this.Story.KillQuest(9777, "naoisegrave", "Volgritian");
    }
  }
  LiaTaraHill(seaVoice = false, coldThunder = false) {
    if (Core.isCompletedBefore(9814)) {
      return;
    }
    this.NaoiseGrave(seaVoice, coldThunder);
    this.Story.KillQuest(9805, "liatarahill", "Undead Garde");
    this.Story.KillQuest(9806, "liatarahill", "Garde Wraith");
    if (!this.Story.QuestProgression(9807)) {
      Core.EnsureAccept(9807);
      Core.HuntMonster("liatarahill", "Undead Garde ", "Garde\u0027s Sprouts", 6);
      Core.HuntMonster("liatarahill", "Garde Wraith", "Wraith\u0027s Breath", 12);
      Core.EnsureComplete(9807);
    }
    this.Story.MapItemQuest(9808, "liatarahill", [13364, 13365]);
    if (!this.Story.QuestProgression(9809)) {
      Core.EquipClass(ClassType.Solo);
      this.Story.KillQuest(9809, "liatarahill", "King Duncan");
      Core.EquipClass(ClassType.Farm);
    }
    if (!this.Story.QuestProgression(9810)) {
      Core.EnsureAccept(9810);
      Core.GetMapItem(13368, 1, "liatarahill");
      Core.HuntMonster("liatarahill", "Undead Garde ", "Garde\u0027s Bones", 50);
      Core.HuntMonster("liatarahill", "Garde Wraith", "Wraith\u0027s Soul", 3);
      Core.EnsureComplete(9810);
    }
    if (!this.Story.QuestProgression(9811)) {
      Core.EnsureAccept(9811);
      Core.GetMapItem(13366, 1, "liatarahill");
      Core.HuntMonster("liatarahill", "Ice Guardian", "Icy Fractal", 3);
      Core.EnsureComplete(9811);
    }
    this.Story.KillQuest(9812, "liatarahill", "Skye Cailleach");
    if (!this.Story.QuestProgression(9813)) {
      Core.EnsureAccept(9813);
      Core.GetMapItem(13367, 1, "liatarahill");
      Core.HuntMonster("liatarahill", "Ice Guardian", "Frozen Blessing", 12);
      Core.HuntMonster("liatarahill", "Skye Cailleach", "Cailleach\u0027s Mask", 9);
      Core.EnsureComplete(9813);
    }
    if (!this.Story.QuestProgression(9814)) {
      Core.EquipClass(ClassType.Solo);
      this.Story.KillQuest(9814, "liatarahill", "Warden Illaria");
      Core.EquipClass(ClassType.Farm);
    }
  }
  CastleGaheris(seaVoice = false, coldThunder = false) {
    if (Core.isCompletedBefore(9828)) {
      return;
    }
    this.LiaTaraHill(seaVoice, coldThunder);
    if (!this.Story.QuestProgression(9819)) {
      Core.EnsureAccept(9819);
      Core.GetMapItem(13378, 1, "castlegaheris");
      Core.HuntMonster("castlegaheris", "Energy Elemental ", "Electronic Gem", 18);
      Core.EnsureComplete(9819);
    }
    this.Story.KillQuest(9820, "castlegaheris", "Ice Guardian");
    this.Story.MapItemQuest(9821, "castlegaheris", [13379, 13380, 13381]);
    if (!this.Story.QuestProgression(9822)) {
      Core.EnsureAccept(9822);
      Core.HuntMonster("castlegaheris", "Energy Elemental ", "Shock Enhancer", 9);
      Core.HuntMonster("castlegaheris", "Ice Guardian", "Frozen Eye", 9);
      Core.EnsureComplete(9822);
    }
    this.Story.KillQuest(9823, "castlegaheris", "Dark Cage");
    this.Story.KillQuest(9824, "castlegaheris", "Glacial Crystal");
    this.Story.KillQuest(9825, "castlegaheris", "Elemental Hybrid");
    this.Story.MapItemQuest(9826, "castlegaheris", [13382, 13383]);
    if (!this.Story.QuestProgression(9827)) {
      Core.EnsureAccept(9827);
      Core.HuntMonster("castlegaheris", "Glacial Crystal", "Glaceran Ice", 32);
      Core.HuntMonster("castlegaheris", "Elemental Hybrid", "Hybrid Remnants", 32);
      Core.EnsureComplete(9827);
    }
    if (!this.Story.QuestProgression(9828)) {
      Core.EquipClass(ClassType.Solo);
      this.Story.KillQuest(9828, "castlegaheris", "Thundersnow Storm");
      Core.EquipClass(ClassType.Farm);
    }
  }
  ColdThunder() {
    if (Core.isCompletedBefore(9851)) {
      return;
    }
    this.CastleGaheris(false, false);
    this.Story.MapItemQuest(9832, "coldthunder", 13403);
    if (!this.Story.QuestProgression(9833)) {
      Core.Logger(`Doing 9833 | The Storm Queen`);
      Core.EnsureAccept(9833);
      this.ColdThunderBoss("Cold Thunder Defeated");
      Core.EnsureComplete(9833);
    }
  }
  ThelimaCity(seaVoice = false, coldThunder = false) {
    if (Core.isCompletedBefore(10356)) {
      return;
    }
    this.TerminaTemple(seaVoice, coldThunder);
    this.Story.PreLoad(this);
    let UseableMonsters = ["Noelle Knight", "Drow Soldier", "Dwarven Aegis", "Maleno Elemental", "Maleno Match", "Flame of Maleno", "Eternal Flames"];
    this.Story.MapItemQuest(10347, "thelimacity", [14770, 14771]);
    if (!this.Story.QuestProgression(10348)) {
      Core.HuntMonsterQuest(10348, "thelimacity", UseableMonsters[0]);
    }
    this.Story.MapItemQuest(10349, "thelimacity", [14772, 14773]);
    if (!this.Story.QuestProgression(10350)) {
      Core.EnsureAccept(10350);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("thelimacity", UseableMonsters[1], "Black Glass Pendant", 9);
      Core.HuntMonster("thelimacity", UseableMonsters[2], "Golden Ram Horn", 9);
      Core.EnsureComplete(10350);
    }
    if (!this.Story.QuestProgression(10351)) {
      Core.EnsureAccept(10351);
      this.Story.MapItemQuest(10351, "thelimacity", 14774);
      Core.KillMonster("thelimacity", "r9", "Left", UseableMonsters[4], "Ashen Key");
      Core.EnsureComplete(10351);
    }
    this.Story.MapItemQuest(10352, "thelimacity", 14775, 4);
    if (!this.Story.QuestProgression(10353)) {
      Core.HuntMonsterQuest(10353, ["thelimacity", UseableMonsters[3], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10354)) {
      Core.HuntMonsterQuest(10354, ["thelimacity", UseableMonsters[4], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10355)) {
      Core.EnsureAccept(10355);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("thelimacity", UseableMonsters[3], "Black Flame", 3);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("thelimacity", UseableMonsters[4], "Burnt Hair", 12);
      Core.EnsureComplete(10355);
    }
    if (!this.Story.QuestProgression(10356)) {
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonsterQuest(10356, ["thelimacity", UseableMonsters[5], ClassType.Solo]);
    }
  }
  MountMaleno(seaVoice = false, coldThunder = false) {
    if (Core.isCompletedBefore(10368)) {
      return;
    }
    this.ThelimaCity(seaVoice, true);
    let UseableMonsters = ["Soul Raven", "Maleno Match", "Maleno Elemental", "Draconian Bandit", "Idalion"];
    if (!this.Story.QuestProgression(10359)) {
      Core.EnsureAccept(10359);
      Core.GetMapItem(14805, 1, "mountmaleno");
      Core.HuntMonster("mountmaleno", "Soul Raven", "Soul Song", 15);
      Core.EnsureComplete(10359);
    }
    if (!this.Story.QuestProgression(10360)) {
      Core.HuntMonsterQuest(10360, ["mountmaleno", UseableMonsters[1], ClassType.Farm]);
    }
    this.Story.MapItemQuest(10361, [[14806, 1, "mountmaleno"], [14807, 5, "mountmaleno"]]);
    if (!this.Story.QuestProgression(10362)) {
      Core.EnsureAccept(10362);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("mountmaleno", "Soul Raven", "Soul Feather", 6);
      Core.HuntMonster("mountmaleno", "Maleno Match", "Burnt Letters", 9);
      Core.EnsureComplete(10362);
    }
    this.Story.MapItemQuest(10363, "mountmaleno", [14808, 14809]);
    if (!this.Story.QuestProgression(10364)) {
      Core.EnsureAccept(10364);
      Core.GetMapItem(14810, 1, "mountmaleno");
      Core.HuntMonster("mountmaleno", "Maleno Elemental", "Maleno Steel", 6);
      Core.EnsureComplete(10364);
    }
    if (!this.Story.QuestProgression(10365)) {
      Core.EnsureAccept(10365);
      Core.GetMapItem(14811, 1, "mountmaleno");
      Core.HuntMonster("mountmaleno", "Draconian Bandit", "Putrefied Scale", 15);
      Core.EnsureComplete(10365);
    }
    this.Story.MapItemQuest(10366, "mountmaleno", 14812);
    if (!this.Story.QuestProgression(10367)) {
      Core.EnsureAccept(10367);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("mountmaleno", "Draconian Bandit", "Fused Hoard Coins", 9);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("mountmaleno", "Maleno Elemental", "Black Lead", 3);
      Core.EnsureComplete(10367);
    }
    if (!this.Story.QuestProgression(10368)) {
      Core.HuntMonsterQuest(10368, ["mountmaleno", UseableMonsters[4], ClassType.Solo]);
    }
  }
  SanctuaryAiwass(seaVoice = false, coldThunder = false) {
    if (Core.isCompletedBefore(10384)) {
      return;
    }
    this.MountMaleno(seaVoice, coldThunder);
    this.Story.KillQuest(10375, "sanctuaryaiwass", "Dove");
    this.Story.KillQuest(10376, "sanctuaryaiwass", "Albedo Elemental");
    this.Story.KillQuest(10377, "sanctuaryaiwass", "Albedo Match");
    if (!this.Story.QuestProgression(10378)) {
      Core.EnsureAccept(10378);
      Core.GetMapItem(14865, "sanctuaryaiwass");
      Core.GetMapItem(14866, "sanctuaryaiwass");
      Core.HuntMonster("sanctuaryaiwass", "Leonal", "Leonal\u0027s Dream", 15);
      Core.EnsureComplete(10378);
    }
    if (!this.Story.QuestProgression(10379)) {
      Core.EnsureAccept(10379);
      Core.GetMapItem(14867, "sanctuaryaiwass");
      Core.HuntMonster("sanctuaryaiwass", "Crystal Prima", "Salt Sigil", 1);
      Core.EnsureComplete(10379);
    }
    if (!this.Story.QuestProgression(10380)) {
      Core.EnsureAccept(10380);
      Core.HuntMonster("sanctuaryaiwass", "Albedo Elemental", "Albedo Materia", 1);
      Core.GetMapItem(14868, "sanctuaryaiwass");
      Core.EnsureComplete(10380);
    }
    this.Story.KillQuest(10381, "sanctuaryaiwass", "Albedo Match");
    if (!this.Story.QuestProgression(10382)) {
      Core.EnsureAccept(10382);
      Core.HuntMonster("sanctuaryaiwass", "Mercury Prima", "Mercury Sigil", 1);
      Core.KillMonster("sanctuaryaiwass", "r9", "Top", "*", "Sulfur Sigil", 1);
      Core.EnsureComplete(10382);
    }
    if (!this.Story.QuestProgression(10383)) {
      Core.EnsureAccept(10383);
      for (let i = 0; (i < 8); i++) {
        Core.GetMapItem(14869, "sanctuaryaiwass");
      }
      Core.GetMapItem(14870, "sanctuaryaiwass");
      Core.EnsureComplete(10383);
    }
    this.Story.KillQuest(10384, "sanctuaryaiwass", "Anima Animus Aiwass");
  }
  ForgeAlbedo(seaVoice = false, coldThunder = false) {
    if (Core.isCompletedBefore(10422)) {
      return;
    }
    this.SanctuaryAiwass(seaVoice, coldThunder);
    let UseableMonsters = ["Albedo Elemental", "Defensive Turret", "Runehawk Husk", "Collapsed Husk", "Albedo Match", "Defense Droid", "Flame of Albedo"];
    if (!this.Story.QuestProgression(10413)) {
      Core.HuntMonsterQuest(10413, ["forgealbedo", UseableMonsters[0], ClassType.Farm]);
    }
    this.Story.MapItemQuest(10414, "forgealbedo", [14959, 14960, 14961]);
    if (!this.Story.QuestProgression(10415)) {
      Core.EnsureAccept(10415);
      Core.GetMapItem(14962, 1, "forgealbedo");
      Core.HuntMonster("forgealbedo", "Defensive Turret", "Turret Logic Module", 18);
      Core.EnsureComplete(10415);
    }
    if (!this.Story.QuestProgression(10416)) {
      Core.EnsureAccept(10416);
      Core.GetMapItem(14963, 4, "forgealbedo");
      Core.HuntMonster("forgealbedo", "Runehawk Husk", "Runehawk Student ID", 12);
      Core.EnsureComplete(10416);
    }
    if (!this.Story.QuestProgression(10417)) {
      Core.EnsureAccept(10417);
      Core.GetMapItem(14964, 4, "forgealbedo");
      Core.HuntMonster("forgealbedo", "Collapsed Husk", "Husk\u0027s Stained ID", 3);
      Core.EnsureComplete(10417);
    }
    if (!this.Story.QuestProgression(10418)) {
      Core.HuntMonsterQuest(10418, ["forgealbedo", UseableMonsters[4], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10419)) {
      Core.HuntMonsterQuest(10419, ["forgealbedo", UseableMonsters[5], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10420)) {
      Core.EnsureAccept(10420);
      Core.GetMapItem(14965, 6, "forgealbedo");
      Core.HuntMonster("forgealbedo", "Defensive Turret", "Blastproof Shell", 12);
      Core.EnsureComplete(10420);
    }
    if (!this.Story.QuestProgression(10421)) {
      Core.EnsureAccept(10421);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("forgealbedo", "Defensive Turret", "Active Fuel Cell", 6);
      Core.HuntMonster("forgealbedo", "Defense Droid", "Rapid Cooling Fluid", 9);
      Core.EnsureComplete(10421);
    }
    if (!this.Story.QuestProgression(10422)) {
      Core.HuntMonsterQuest(10422, ["forgealbedo", UseableMonsters[6], ClassType.Solo]);
    }
  }
  FortLuma(seaVoice = false, coldThunder = false) {
    if (Core.isCompletedBefore(10618)) {
      return;
    }
    this.ForgeAlbedo(seaVoice, coldThunder);
    this.Story.PreLoad(this);
    let UseableMonsters = ["Citrinitas Elemental", "Luma Lifeform", "Lightguard Elite", "Rigaud \u0026amp; Cassie", "Citrinitas Match", "Luma Dragon Twins", "Flame of Citrinitas"];
    if (!this.Story.QuestProgression(10609)) {
      this.Story.MapItemQuest(10609, "fortluma", 15542);
      Core.HuntMonsterQuest(10609, ["fortluma", UseableMonsters[0], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10610)) {
      this.Story.MapItemQuest(10610, "fortluma", 15543);
      Core.HuntMonsterQuest(10610, ["fortluma", UseableMonsters[1], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10611)) {
      this.Story.MapItemQuest(10611, "fortluma", [15544, 15545]);
    }
    if (!this.Story.QuestProgression(10612)) {
      Core.HuntMonsterQuest(10612, ["fortluma", UseableMonsters[2], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10613)) {
      Core.EnsureAccept(10613);
      Core.HuntMonsterMapID("fortluma", 10, "Astero\u0027s Aurum");
      Core.EnsureComplete(10613);
    }
    if (!this.Story.QuestProgression(10614)) {
      Core.EnsureAccept(10614);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("fortluma", UseableMonsters[2], "Elite Promotion Notice", 6);
      Core.HuntMonster("fortluma", UseableMonsters[0], "Cloudy Citrine", 2);
      this.Story.MapItemQuest(10614, "fortluma", 15546);
      Bot.Wait.ForQuestComplete(10614);
    }
    Bot.Sleep(2500);
    if ((Bot.Player.Cell() || []).includes("Cut")) {
      Core.JumpWait();
    }
    if (!this.Story.QuestProgression(10615)) {
      Core.EnsureAccept(10615);
      Core.HuntMonster("fortluma", UseableMonsters[4], "Calcified Eyes", 18);
      this.Story.MapItemQuest(10615, "fortluma", 15547);
    }
    if (!this.Story.QuestProgression(10616)) {
      Core.HuntMonsterQuest(10616, ["fortluma", UseableMonsters[5], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10617)) {
      Core.EnsureAccept(10617);
      Core.KillMonster("fortluma", "r10", "Left", "*", "Dark Azoth", 6);
      this.Story.MapItemQuest(10617, "fortluma", 15548);
    }
    if (!this.Story.QuestProgression(10618)) {
      Bot.Log(("**Boss Gear Suggestion**\nSuggested Class and Enh for this boss if your stuck, swap your Solo class to: Dragon of time(or any decent HoT class)\n--With these enhancements--\n" + "Class: Healer\nHelm: Healer\nWeapon: Elysium/Healer\nCape: Absolution/Healer"));
      Core.HuntMonsterQuest(10618, ["fortluma", UseableMonsters[6], ClassType.Solo]);
      Bot.Wait.ForQuestComplete(10618);
      Bot.Sleep(2500);
      Core.JumpWait();
    }
  }
  WarWickForest(seaVoice = false, coldThunder = false) {
    if (Core.isCompletedBefore(10687)) {
      return;
    }
    this.FortLuma(seaVoice, coldThunder);
    this.Story.PreLoad(this);
    let UseableMonsters = ["Black Phoenix", "Rubedo Elemental", "Rubedo Match", "Charred Remnant", "Idea of a Champion", "Flame of Rubedo"];
    if (!this.Story.QuestProgression(10678)) {
      this.Story.MapItemQuest(10678, "warwickforest", 15656);
      Core.HuntMonsterQuest(10678, ["warwickforest", UseableMonsters[0], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10679)) {
      this.Story.MapItemQuest(10679, "warwickforest", 15657);
      Core.HuntMonsterQuest(10679, ["warwickforest", UseableMonsters[1], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10680)) {
      Core.HuntMonsterQuest(10680, ["warwickforest", UseableMonsters[3], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10681)) {
      this.Story.MapItemQuest(10681, "warwickforest", 15658);
      Core.HuntMonsterQuest(10681, ["warwickforest", UseableMonsters[1], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10682)) {
      Core.EnsureAccept(10682);
      this.Story.MapItemQuest(10682, "warwickforest", 15659);
      Core.KillMonster("warwickforest", "r8", "Left", "*", "Smoldering Ashes", 6);
      Core.EnsureComplete(10682);
    }
    if (!this.Story.QuestProgression(10683)) {
      this.Story.MapItemQuest(10683, "warwickforest", 15660);
      Core.HuntMonsterQuest(10683, ["warwickforest", UseableMonsters[2], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10684)) {
      Core.EnsureAccept(10684);
      this.Story.MapItemQuest(10684, "warwickforest", 15661);
      Core.KillMonster("warwickforest", "r2", "Left", "*", "Philosopher\u0027s Eye", 15);
      Core.EnsureComplete(10684);
    }
    if (!this.Story.QuestProgression(10685)) {
      this.Story.MapItemQuest(10685, "warwickforest", 15662, 5);
    }
    if (!this.Story.QuestProgression(10686)) {
      Core.HuntMonsterQuest(10686, ["warwickforest", UseableMonsters[4], ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(10687)) {
      Core.HuntMonsterQuest(10687, ["warwickforest", UseableMonsters[5], ClassType.Solo]);
    }
  }
  MagnumOpus(seaVoice = false, coldThunder = false) {
    const __self = this;
    if (Core.isCompletedBefore(10705)) {
      return;
    }
    this.WarWickForest(true, true);
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(10703)) {
      Core.EnsureAccept(10703);
      Core.GetMapItem(15703, 1, "magnumopus");
      Core.EnsureComplete(10703);
    }
    if (!this.Story.QuestProgression(10704)) {
      Core.EnsureAccept(10704);
      if (!(!(Core.BossClass) || String(Core.BossClass).trim().length === 0)) {
        Core.EquipClass(ClassType.Boss);
      } else {
        Bot.Log("BossClass is empty/unselected in CBO, we\u0027ll use the Solo class or if thats empty, the currently equipped class.");
        Core.EquipClass(ClassType.Solo);
      }
      (Bot.Events.ExtensionPacketReceived += FlameoftheBeyond);
      while ((!Bot.ShouldStop() && !Bot.TempInv.Contains("Flame of the Beyond Defeated"))) {
        if ((Bot.Map.Name() !== "magnumopus")) {
          Core.Join("magnumopus");
        }
        if ((Bot.Player.Cell() !== "r2")) {
          Core.Jump("r2", "bottom");
        }
        Bot.Combat.Attack("*");
        Bot.Sleep(200);
        if (Bot.TempInv.Contains("Flame of the Beyond Defeated")) {
          break;
        }
      }
      (Bot.Events.ExtensionPacketReceived -= FlameoftheBeyond);
      Core.EnsureComplete(10704);
    }
    function FlameoftheBeyond(packet) {
      if ((((__c => __c == null ? null : ((__c => __c == null ? null : ((__c => __c == null ? null : String(__c))(__c.type)))(__c["params"])))(packet)) !== "json")) {
        return;
      }
      if (!Bot.Player.Alive()) {
        return;
      }
      let data = packet["params"].dataObj;
      if ((((__c => __c == null ? null : ((__c => __c == null ? null : String(__c))(__c.cmd)))(data)) !== "event")) {
        return;
      }
      let zoneSet = ((__c => __c == null ? null : ((__c => __c == null ? null : ((__c => __c == null ? null : String(__c))(__c.zoneSet)))(__c.args)))(data));
      if ((!(zoneSet) || String(zoneSet).trim().length === 0)) {
        return;
      }
      let px = Bot.Player.X;
      let py = Bot.Player.Y;
      if ((String(zoneSet || "").toLowerCase() === String("A" || "").toLowerCase())) {
        if (((((px >= 550) && (px <= 678)) && (py >= 339)) && (py <= 465))) {
          return;
        }
        let randX = Random.Shared.Next(550, 678);
        let randY = Random.Shared.Next(339, 465);
        void (Task.Run((() => Bot.Player.WalkTo(randX, randY))));
        return;
      }
      if ((String(zoneSet || "").toLowerCase() === String("B" || "").toLowerCase())) {
        if (((((px >= 211) && (px <= 426)) && (py >= 359)) && (py <= 445))) {
          return;
        }
        let randX = Random.Shared.Next(211, 426);
        let randY = Random.Shared.Next(359, 445);
        void (Task.Run((() => Bot.Player.WalkTo(randX, randY))));
        return;
      }
    }
  }
  RubedoPeak(seaVoice = false, coldThunder = false) {
    if (Core.isCompletedBefore(10714)) {
      return;
    }
    this.MagnumOpus(seaVoice, coldThunder);
    this.Story.PreLoad(this);
    this.Story.KillQuest(10714, "rubedopeak", "Rubedo Match");
  }
  ForgeCitrinitas(seaVoice = false, coldThunder = false) {
    if (Core.isCompletedBefore(10736)) {
      return;
    }
    this.RubedoPeak(seaVoice, coldThunder);
    this.Story.PreLoad(this);
    let UseableMonsters = ["Citrinitas Elemental", "Defensive Turret", "Citrinitas Match", "Luma Lifeform", "Defense Droid", "Clematis"];
    if (!this.Story.QuestProgression(10725)) {
      Core.HuntMonsterQuest(10725, ["forgecitrinitas", UseableMonsters[0], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10726)) {
      this.Story.MapItemQuest(10726, "forgecitrinitas", [15820, 15821]);
    }
    if (!this.Story.QuestProgression(10727)) {
      Core.HuntMonsterQuest(10727, ["forgecitrinitas", UseableMonsters[1], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10728)) {
      Core.HuntMonsterQuest(10728, ["forgecitrinitas", UseableMonsters[3], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10729)) {
      this.Story.MapItemQuest(10729, "forgecitrinitas", 15822);
    }
    if (!this.Story.QuestProgression(10730)) {
      Core.HuntMonsterQuest(10730, ["forgecitrinitas", UseableMonsters[4], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10731)) {
      Core.HuntMonsterQuest(10731, ["forgecitrinitas", "Citrinitas Match", ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10732)) {
      Core.HuntMonsterQuest(10732, ["forgecitrinitas", UseableMonsters[3], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10733)) {
      this.Story.MapItemQuest(10733, "forgecitrinitas", [15823, 15824, 15825]);
    }
    if (!this.Story.QuestProgression(10734)) {
      Core.HuntMonsterQuest(10734, ["forgecitrinitas", UseableMonsters[5], ClassType.Solo]);
    }
    if (Core.IsMember) {
      if (!this.Story.QuestProgression(10735)) {
        Core.EnsureAccept(10735);
        Core.EquipClass(ClassType.Solo);
        Core.HuntMonster("forgecitrinitas", "Clematis", "Clematis\u0027 Blood Sample");
        Core.EquipClass(ClassType.Farm);
        Core.HuntMonster("forgecitrinitas", "Luma Lifeform", "Lifeform\u0027s Hope", 12);
        Core.HuntMonster("forgecitrinitas", "Defense Droid", "Droid\u0027s Battery Acid", 9);
        Core.EnsureComplete(10735);
      }
    } else {
      if (!this.Story.QuestProgression(10736)) {
        Core.EnsureAccept(10736);
        Core.EquipClass(ClassType.Solo);
        Core.HuntMonster("forgecitrinitas", "Clematis", "Clematis\u0027 Blood Sample");
        Core.EquipClass(ClassType.Farm);
        Core.HuntMonster("forgecitrinitas", "Luma Lifeform", "Lifeform\u0027s Hope", 12);
        Core.HuntMonster("forgecitrinitas", "Defense Droid", "Droid\u0027s Battery Acid", 9);
        Core.EnsureComplete(10736);
      }
    }
  }
  ColdThunderBoss(item = null, quant = 1, isTemp = true) {
    const __self = this;
    if (((item != null) && ((isTemp ? Bot.TempInv.Contains(item, quant) : Core.CheckInventory(item, quant))))) {
      (Bot.Events.ExtensionPacketReceived -= Listener);
      Core.JumpWait();
      return;
    }
    Core.EquipClass(ClassType.Solo);
    let needsPotion = false;
    let potionApplied = false;
    (Bot.Events.ExtensionPacketReceived += Listener);
    if ((!isTemp && (item != null))) {
      Core.AddDrop(item);
    }
    Core.BuyItem("mirrorportal", 774, "Shriekward Potion", 99);
    Core.Equip("Shriekward Potion");
    Bot.Wait.ForItemEquip("Shriekward Potion");
    Bot.Wait.ForActionCooldown(GameActions.EquipItem);
    Core.Sleep();
    Core.UsePotion();
    Core.BuyItem("coldthunder", 2467, "Bananach\u0027s Last Will", 1000);
    Core.Equip("Bananach\u0027s Last Will");
    Bot.Wait.ForItemEquip("Bananach\u0027s Last Will");
    Bot.Wait.ForActionCooldown(GameActions.EquipItem);
    Core.Sleep();
    Core.Logger("About to attack Cold Thunder boss. It\u0027s very unstable; recommended to do it with more accounts.");
    while (((!Bot.ShouldStop() && (item != null)) && ((isTemp ? !Bot.TempInv.Contains(item, quant) : !Core.CheckInventory(item, quant))))) {
      if ((Bot.Map.Name() !== "coldthunder")) {
        Core.Join("coldthunder");
      }
      if ((Bot.Player.Cell() !== "r3")) {
        Core.Jump("r3");
      }
      if ((needsPotion && !potionApplied)) {
        Core.Logger("Detected \u0027The skies rumble. Prepare yourself!\u0027 - applying Bananach\u0027s Last Will potion...");
        while (((!Bot.ShouldStop() && needsPotion) && !potionApplied)) {
          Bot.Combat.CancelAutoAttack();
          Bot.Combat.CancelTarget();
          Core.UsePotion();
          Core.Sleep(200);
          if ((Bot.Self.Auras || []).some((a => ((a != null) && (a.Name === "Bananach\u0027s Last Will"))))) {
            (potionApplied = true);
            (needsPotion = false);
            Core.Logger("Bananach\u0027s Last Will potion successfully applied!");
          } else {
            Core.Sleep(100);
          }
        }
      }
      if ((!needsPotion || potionApplied)) {
        Bot.Combat.Attack("*");
      }
      if (((item != null) && ((isTemp ? Bot.TempInv.Contains(item, quant) : Core.CheckInventory(item, quant))))) {
        Core.JumpWait();
        break;
      }
      Core.Sleep();
    }
    (Bot.Events.ExtensionPacketReceived -= Listener);
    (needsPotion = false);
    (potionApplied = false);
    Core.JumpWait();
    this.Adv.GearStore(true, true);
    function Listener(packet) {
      let type = packet["params"].type;
      let data = packet["params"].dataObj;
      if (((!(type == null)) && (type === "json"))) {
        let cmd = String(data.cmd);
        switch (cmd) {
          case "ct":
            if ((!(data.anims == null))) {
              for (const a of __iter(data.anims)) {
                if ((a == null)) {
                  continue;
                }
                if (((!(a.msg == null)) && (a.msg === "The skies rumble. Prepare yourself!"))) {
                  (needsPotion = true);
                  (potionApplied = false);
                  Core.Logger("Event detected: The skies rumble. Prepare yourself! - Potion needed.");
                }
              }
            }
            break;
        }
      }
    }
  }
  FightVoiceInTheSea(item, quant = 1, isTemp = false) {
    const __self = this;
    if (!isTemp) {
      Core.Unbank(item);
    }
    if (Finished()) {
      return;
    }
    if (!isTemp) {
      Core.AddDrop(item);
    }
    let cape = Bot.Inventory.Items.Find((i => ((i.Equipped && (i.Category === ItemCategory.Cape)) && (i.EnhancementPatternID === CapeSpecial.Vainglory))));
    if ((cape != null)) {
      this.Adv.EnhanceItem(cape.Name, EnhancementType.Lucky, CapeSpecial.None, HelmSpecial.None, WeaponSpecial.None, false, true);
    }
    Core.Join("seavoice");
    this.Adv.BuyItem("seavoice", 2320, "Vigil", 1000, 12023);
    Core.Equip("Vigil");
    if (!Bot.Inventory.IsEquipped("Vigil")) {
      Core.Logger("Vigil could not be equipped.");
      return;
    }
    (this._voiceChargeDetected = false);
    (Bot.Flash.FlashCall += this.SeaVoiceFlashListener);
    try {
      Core.Jump("r2", "Left");
      Bot.Player.SetSpawnPoint();
      while ((!Bot.ShouldStop() && !Finished())) {
        if (!Bot.Player.Alive()) {
          (this._voiceChargeDetected = false);
          Bot.Skills.Resume();
          Bot.Sleep(500);
          continue;
        }
        if ((Bot.Player.Cell() !== "r2")) {
          Core.Jump("r2", "Left");
        }
        if (this._voiceChargeDetected) {
          while ((((!Bot.ShouldStop() && Bot.Player.Alive()) && Bot.Player.HasTarget) && !Bot.Self.HasActiveAura("Vigil"))) {
            if (Bot.Skills.CanUseSkill(5)) {
              Bot.Skills.UseSkill(5);
            }
            Bot.Sleep(50);
          }
          (this._voiceChargeDetected = false);
          Bot.Skills.Resume();
          if ((!Bot.ShouldStop() && Bot.Self.HasActiveAura("Vigil"))) {
            Core.Logger("Vigil active. Class skills resumed.");
          }
          continue;
        }
        let target = Bot.Player.Target;
        if ((((target == null) || (target.MapID !== 1)) || (target.HP <= 0))) {
          Bot.Combat.Attack(1);
        }
        Bot.Sleep(500);
      }
    } finally {
      (Bot.Flash.FlashCall -= this.SeaVoiceFlashListener);
      (this._voiceChargeDetected = false);
      Bot.Skills.Resume();
      Core.JumpWait();
    }
    function Finished() {
      if (isTemp) {
        return Bot.TempInv.Contains(item, quant);
      }
      return Bot.Inventory.Contains(item, quant);
    }
  }
  SeaVoiceFlashListener(name, args) {
    try {
      if ((((name !== "pext") || (args.length === 0)) || this._voiceChargeDetected)) {
        return;
      }
      let rawPacket = (((__c => __c == null ? null : String(__c))(args[0])) ?? "");
      if ((rawPacket.IndexOf("You will not resist!", StringComparison.OrdinalIgnoreCase) < 0)) {
        return;
      }
      Bot.Skills.Pause();
      (this._voiceChargeDetected = true);
      Core.Logger("Charge detected. Class skills paused for Vigil.");
    } catch (_err) {
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreAOR();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
