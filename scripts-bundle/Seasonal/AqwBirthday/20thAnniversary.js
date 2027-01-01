// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/AqwBirthday/20thAnniversary.cs
if (typeof Include === "function") Include("CoreStory.js");

var AnniversaryofDoom = globalThis.AnniversaryofDoom = class AnniversaryofDoom {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Anniversary();
    Core.SetOptions(false);
  }
  Anniversary() {
    if ((Core.isCompletedBefore(8898) && !Core.isSeasonalMapActive("yulgarparty"))) {
      return;
    }
    this.Story.PreLoad(this);
    this.Yulgarparty();
    this.Zombae();
    this.Mermaidsushi();
    this.FREE500ACSPLEASE();
    this.Spacepwny();
    this.Deathofgames();
  }
  Yulgarparty() {
    if (Core.isCompletedBefore(8876)) {
      return;
    }
    this.Story.MapItemQuest(8874, "yulgarparty", [10675, 10676, 10677, 10678, 10679, 10680, 10681, 10682, 10683]);
    this.Story.MapItemQuest(8875, "yulgarparty", [10684, 10685, 10686, 10687, 10688, 10689, 10690]);
    this.Story.MapItemQuest(8876, "yulgarparty", [10691, 10692, 10693, 10694, 10695, 10696, 10697, 10698, 10699]);
  }
  Zombae() {
    if (Core.isCompletedBefore(8883)) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    this.Story.KillQuest(8877, "zombae", "Bachelor");
    this.Story.KillQuest(8878, "zombae", "Bachelorette");
    if (!this.Story.QuestProgression(8879)) {
      Core.EnsureAccept(8879);
      Core.GetMapItem(10700, 1, "zombae");
      Core.HuntMonster("zombae", "Zombette", "Girl With Brains", 1);
      Core.EnsureComplete(8879);
    }
    if (!this.Story.QuestProgression(8880)) {
      Core.EnsureAccept(8880);
      Core.GetMapItem(10701, 1, "zombae");
      Core.HuntMonster("zombae", "Zombro", "Richest Zombie", 1);
      Core.EnsureComplete(8880);
    }
    if (!this.Story.QuestProgression(8881)) {
      Core.EnsureAccept(8881);
      Core.GetMapItem(10702, 1, "zombae");
      Core.HuntMonster("zombae", "Zombroski", "GRAAAAAINS", 1);
      Core.EnsureComplete(8881);
    }
    if (!this.Story.QuestProgression(8882)) {
      Core.EnsureAccept(8882);
      Core.GetMapItem(10703, 1, "zombae");
      Core.HuntMonster("zombae", "Zombetter", "Fiend With Benefits", 1);
      Core.EnsureComplete(8882);
    }
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(8883, "zombae", "Ghoul Fiend");
  }
  Mermaidsushi() {
    if (Core.isCompletedBefore(8892)) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    this.Story.KillQuest(8884, "mermaidsushi", "Undead Moglin");
    this.Story.KillQuest(8885, "mermaidsushi", "Haunted Hamster");
    this.Story.KillQuest(8886, "mermaidsushi", "SkeleKitten");
    this.Story.KillQuest(8887, "mermaidsushi", "Undead Turkey");
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(8888, "mermaidsushi", "Dedbull");
    this.Story.MapItemQuest(8889, "mermaidsushi", 10719);
    this.Story.KillQuest(8890, "mermaidsushi", "Necro Minion");
    this.Story.KillQuest(8891, "mermaidsushi", "Customer S\u0027karin");
    this.Story.KillQuest(8892, "mermaidsushi", "Die Fieri");
  }
  FREE500ACSPLEASE() {
    if (Core.isCompletedBefore(8893)) {
      return;
    }
    Bot.Handlers.Remove("AFK Handler");
    if (!this.Story.QuestProgression(8893)) {
      Core.Join("afkquest");
      Bot.Send.Packet("%xt%zm%afk%0%false%");
      Core.Logger(`**DO NOT CLICK THE GAME SCREEN** this Will Take ~5minutes, Go touch some grass 👍`);
      Core.Sleep(360000);
      Core.Logger("Game Complete. You\u0027re Welcome for the Acs");
    }
  }
  Spacepwny() {
    if (Core.isCompletedBefore(8898)) {
      return;
    }
    (Bot.Options.RestPackets = true);
    Core.EquipClass(ClassType.Farm);
    if (!this.Story.QuestProgression(8894)) {
      Core.EnsureAccept(8894);
      Core.KillMonster("spacepwny", "Enter", "Spawn", "Zom-Bay", "Zom-Bay Defeated", 10);
      Core.EnsureComplete(8894);
    }
    if (!this.Story.QuestProgression(8895)) {
      Core.EnsureAccept(8895);
      Core.KillMonster("spacepwny", "r2", "Left", "Thoroughdred", "Thoroughdred Defeated", 10);
      Core.EnsureComplete(8895);
    }
    if (!this.Story.QuestProgression(8896)) {
      Core.EnsureAccept(8896);
      Core.KillMonster("spacepwny", "r2", "Left", "NecroPrancer", "NecroPrancer Defeated", 10);
      Core.EnsureComplete(8896);
    }
    if (!this.Story.QuestProgression(8897)) {
      Core.EnsureAccept(8897);
      Core.KillMonster("spacepwny", "r3", "Left", "*", "Mare Carnage", 100);
      Core.EnsureComplete(8897);
    }
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(8898, "spacepwny", "Mr DED");
  }
  Deathofgames() {
    if (Core.isCompletedBefore(8924)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(8899)) {
      Core.EnsureAccept(8899);
      Core.HuntMonster("deathofgames", "8-Bit Skelly", "8-Bit Skeletons Destroyed", 8);
      Core.HuntMonster("deathofgames", "8-Bit Sepulchure", "8-bit Sepulchure Deboned", 1);
      Core.EnsureComplete(8899);
    }
    if (!this.Story.QuestProgression(8900)) {
      Core.EnsureAccept(8900);
      Core.HuntMonster("deathofgames", "3D Flying Eye", "Flying Eye De-Sighted", 5);
      Core.HuntMonster("deathofgames", "Trolluk", "Trolluk Destroyed", 1);
      Core.HuntMonster("deathofgames", "Clawg", "Clawg De-clawed", 3);
      Core.EnsureComplete(8900);
    }
    if (!this.Story.QuestProgression(8901)) {
      Core.EnsureAccept(8901);
      Core.HuntMonster("deathofgames", "Vampire Knight", "Vampire Knight Defeated", 6);
      Core.HuntMonster("deathofgames", "Black Dragon", "Black Dragon Defeated", 1);
      Core.EnsureComplete(8901);
    }
    if (!this.Story.QuestProgression(8902)) {
      Core.EnsureAccept(8902);
      Core.HuntMonster("deathofgames", "Rider", "Riders Run Off", 5);
      Core.HuntMonster("deathofgames", "Blaster Master", "Blaster Master Blasted", 1);
      Core.HuntMonster("deathofgames", "Super Death", "Super Death... Deaded", 1);
      Core.EnsureComplete(8902);
    }
    if (!this.Story.QuestProgression(8907)) {
      Core.EnsureAccept(8907);
      Core.HuntMonster("deathofgames", "God of War", "God of War Defeated", 1);
      Core.HuntMonster("deathofgames", "Cyber Hunter", "Cyber Hunters Defeated", 6);
      Core.EnsureComplete(8907);
    }
    if (!this.Story.QuestProgression(8920)) {
      Core.EnsureAccept(8920);
      Core.HuntMonster("deathofgames", "Skeletal Fire Mage", "Skeletal Enemies Defeated", 8);
      Core.HuntMonster("deathofgames", "Drakath", "Drakath Defeated", 1);
      Core.EnsureComplete(8920);
    }
    if (!this.Story.QuestProgression(8921)) {
      Core.EnsureAccept(8921);
      Core.HuntMonster("deathofgames", "Newbatron Prime", "Newbatron Primes Defeated", 5);
      Core.HuntMonster("deathofgames", "ShadowScythe Mecha", "ShadowScythe Mecha Defeated", 3);
      Core.HuntMonster("deathofgames", "SkullCrusher Mecha", "Skull Crusher Mecha Defeated", 1);
      Core.EnsureComplete(8921);
    }
    if (!this.Story.QuestProgression(8922)) {
      Core.EnsureAccept(8922);
      Core.HuntMonster("deathofgames", "Titan Fluffy", "Titan Fluffy Defeated", 1);
      Core.HuntMonster("deathofgames", "Fire Elemental", "Fire Elementals Snuffed", 5);
      Core.HuntMonster("deathofgames", "Xan", "Xan Defeated", 1);
      Core.EnsureComplete(8922);
    }
    if (!this.Story.QuestProgression(8923)) {
      Core.EnsureAccept(8923);
      Core.HuntMonster("deathofgames", "Halenro the Paladin", "Halenro Run Off", 1);
      Core.HuntMonster("deathofgames", "Moglin Ghost", "Moglin Ghosts Banished", 5);
      Core.HuntMonster("deathofgames", "Mysterious Stranger", "Mysterious Stranger Defeated", 1);
      Core.EnsureComplete(8923);
    }
    this.Story.KillQuest(8924, "deathofgames", "Death of Games");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AnniversaryofDoom();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
