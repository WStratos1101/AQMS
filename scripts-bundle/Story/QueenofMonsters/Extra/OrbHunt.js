// Transpiled by AQMS Roslyn AST Transpiler from Story/QueenofMonsters/Extra/OrbHunt.cs
if (typeof Include === "function") Include("CoreStory.js");

var OrbHunt = globalThis.OrbHunt = class OrbHunt {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.OrbHuntSaga();
    Core.SetOptions(false);
  }
  OrbHuntSaga() {
    if (Core.isCompletedBefore(8349)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(8302, "queenreign", "Samurai Nopperabo");
    this.Story.KillQuest(8303, "queenreign", "Shadow Samurai");
    if (!this.Story.QuestProgression(8304)) {
      Core.EnsureAccept(8304);
      Core.HuntMonster("queenreign", "Samurai Nopperabo", "Yokai Energy", 3);
      Core.HuntMonster("queenreign", "Shadow Samurai", "Shadow Energy", 3);
      this.Story.MapItemQuest(8304, "queenreign", 9120);
    }
    this.Story.KillQuest(8305, "queenreign", "Tsukumo-Gami");
    this.Story.KillQuest(8306, "queenreign", "Jaaku\u0027s Shadow");
    this.Story.KillQuest(8307, "queenreign", "Tsukumo-Gami");
    this.Story.KillQuest(8308, "queenreign", "Jaaku");
    this.Story.KillQuest(8309, "queenreign", "Plague Spreader");
    this.Story.MapItemQuest(8310, "queenreign", 9121, 4);
    this.Story.KillQuest(8311, "queenreign", "Plaguemoss");
    if (!this.Story.QuestProgression(8312)) {
      Core.EnsureAccept(8312);
      Core.GetMapItem(9122, 4, "queenreign");
      Core.HuntMonster("queenreign", "Plaguemoss", "Cure Tested", 4);
      Core.EnsureComplete(8312);
    }
    this.Story.KillQuest(8313, "queenreign", "Plaguemoss");
    this.Story.KillQuest(8314, "queenreign", "Extriki");
    this.Story.KillQuest(8315, "queenreign", "Calcified Amethite");
    this.Story.MapItemQuest(8316, "queenreign", 9123, 4);
    this.Story.KillQuest(8317, "queenreign", "Calcified Wyrm");
    if (!this.Story.QuestProgression(8318)) {
      Core.EnsureAccept(8318);
      Core.GetMapItem(9124, 1, "queenreign");
      Core.HuntMonster("queenreign", "Calcified Remains", "Calcified Remains Defeated", 6);
      Core.EnsureComplete(8318);
    }
    this.Story.KillQuest(8319, "queenreign", "Grou\u0027luu");
    this.Story.KillQuest(8320, "queenreign", "Water Goblin");
    this.Story.KillQuest(8321, "queenreign", "Sa-Laatan Spawn");
    this.Story.KillQuest(8322, "queenreign", "Water Goblin");
    this.Story.MapItemQuest(8323, "queenreign", 9125, 5);
    this.Story.KillQuest(8324, "queenreign", "Water Goblin");
    this.Story.KillQuest(8325, "queenreign", "Sa-Laatan");
    if (!this.Story.QuestProgression(8326)) {
      Core.EnsureAccept(8326);
      Core.HuntMonster("queenreign", "Sa-Laatan", "Sa-Lataan Defeated", 1);
      Core.HuntMonster("queenreign", "Grou\u0027luu", "Grou\u0027luu Defeated", 1);
      Core.HuntMonster("queenreign", "Extriki", "Extriki Defeated", 1);
      Core.HuntMonster("queenreign", "Jaaku", "Jaaku Defeated", 1);
      Core.EnsureComplete(8326);
    }
    this.Story.KillQuest(8328, "orbhunt", "Seed Stalker");
    this.Story.KillQuest(8329, "orbhunt", "Ragewing");
    this.Story.MapItemQuest(8330, "orbhunt", 9156, 4);
    this.Story.MapItemQuest(8330, "orbhunt", 9157, 4);
    this.Story.KillQuest(8331, "orbhunt", "Seed Stalker");
    this.Story.KillQuest(8332, "orbhunt", "Chamat");
    this.Story.KillQuest(8333, "orbhunt", "Lotus Spider");
    this.Story.KillQuest(8334, "orbhunt", "Suffocated Light");
    this.Story.MapItemQuest(8335, "orbhunt", 9158, 4);
    if (!this.Story.QuestProgression(8336)) {
      Core.EnsureAccept(8336);
      Core.GetMapItem(9159, 1, "orbhunt");
      Core.HuntMonster("orbhunt", "Lotus Spider", "Djinn Energy Restored", 10);
      Core.EnsureComplete(8336);
    }
    this.Story.KillQuest(8337, "orbhunt", "Sek Duat I");
    this.Story.KillQuest(8338, "orbhunt", "Horothotep");
    this.Story.KillQuest(8339, "orbhunt", "Nax Beast");
    if (!this.Story.QuestProgression(8340)) {
      Core.EnsureAccept(8340);
      Core.GetMapItem(9160, 4, "orbhunt");
      Core.HuntMonster("orbhunt", "Hive", "Battles Overturned", 8);
      Core.EnsureComplete(8340);
    }
    this.Story.KillQuest(8341, "orbhunt", "Hive");
    if (!this.Story.QuestProgression(8342)) {
      Core.EnsureAccept(8342);
      Core.GetMapItem(9161, 4, "orbhunt");
      Core.GetMapItem(9162, 1, "orbhunt");
      Core.HuntMonster("orbhunt", "Hive", "Minion Defeated", 10);
      Core.EnsureComplete(8342);
    }
    this.Story.KillQuest(8343, "orbhunt", "Kolyaban");
    this.Story.KillQuest(8344, "orbhunt", "Ice Infernal");
    this.Story.MapItemQuest(8345, "orbhunt", 9163, 4);
    this.Story.KillQuest(8346, "orbhunt", "Animus of Ice");
    if (!this.Story.QuestProgression(8347)) {
      Core.EnsureAccept(8347);
      Core.HuntMonster("orbhunt", "Lotus Spider", "Bones of Light", 4);
      Core.HuntMonster("orbhunt", "Hive", "Bones of Monster", 4);
      Core.HuntMonster("orbhunt", "Ice Infernal", "Bones of Ice", 4);
      Core.HuntMonster("orbhunt", "Seed Stalker", "Bones of Mana", 4);
      Core.EnsureComplete(8347);
    }
    this.Story.KillQuest(8348, "orbhunt", "Quetzal");
    if (!this.Story.QuestProgression(8349)) {
      Core.EnsureAccept(8349);
      Core.HuntMonster("orbhunt", "Chamat", "Chamat Defeated", 1);
      Core.HuntMonster("orbhunt", "Horothotep", "Horothotep Defeated", 1);
      Core.HuntMonster("orbhunt", "Kolyaban", "Kolyaban Defeated", 1);
      Core.HuntMonster("orbhunt", "Quetzal", "Quetzal Defeated", 1);
      Core.EnsureComplete(8349);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new OrbHunt();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
