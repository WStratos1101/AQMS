// Transpiled by AQMS Roslyn AST Transpiler from Story/XansLair.cs
if (typeof Include === "function") Include("CoreStory.js");

var XansLair = globalThis.XansLair = class XansLair {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DoAll();
    Core.SetOptions(false);
  }
  DoAll() {
    this.Volcano();
    this.AndesisQuests();
    this.ScoriasQuestsQuests();
    this.WarlicsQuests();
  }
  Volcano() {
    if (Core.isCompletedBefore(1261)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(1242, "volcano", "Lava Golem");
    if (!this.Story.QuestProgression(1243)) {
      Core.EnsureAccept(1243);
      Core.GetMapItem(526, 3, "volcano");
      Core.HuntMonster("volcano", "Fire Imp", "Broiled Clue", 7);
      Core.EnsureComplete(1243);
    }
    this.Story.KillQuest(1244, "volcano", "Fire Imp");
    if (!this.Story.QuestProgression(1245)) {
      Core.EnsureAccept(1245);
      Core.GetMapItem(527, 8, "volcano");
      Core.HuntMonster("volcano", "Lava Golem", "Blazing Clue", 10);
      Core.EnsureComplete(1245);
    }
    this.Story.KillQuest(1246, "volcano", "Fire Imp");
    this.Story.KillQuest(1247, "volcano", "Fire Imp");
    this.Story.MapItemQuest(1248, "volcano", 528, 12);
    this.Story.KillQuest(1249, "volcano", "Flamethrower Dwakel");
    if (!this.Story.QuestProgression(1250)) {
      Core.EnsureAccept(1250);
      Core.GetMapItem(529, 8, "volcano");
      Core.HuntMonster("volcano", "Fire Imp", "Torched Clue", 10);
      Core.EnsureComplete(1250);
    }
    this.Story.KillQuest(1251, "volcano", "Flamethrower Dwakel");
    if (!this.Story.QuestProgression(1252)) {
      Core.EnsureAccept(1252);
      Core.GetMapItem(530, 10, "volcano");
      Core.HuntMonster("volcano", "Fire Imp", "Melted Clue", 10);
      Core.EnsureComplete(1252);
    }
    this.Story.KillQuest(1253, "volcano", "Flame Elemental");
    this.Story.MapItemQuest(1254, "volcano", 531, 12);
    this.Story.KillQuest(1255, "volcano", "Fire Imp");
    this.Story.KillQuest(1256, "volcano", "Fire Imp");
    this.Story.MapItemQuest(1257, "volcano", 532, 10);
    this.Story.KillQuest(1258, "volcano", "Flamethrower Dwakel");
    if (!this.Story.QuestProgression(1259)) {
      Core.EnsureAccept(1259);
      Core.HuntMonster("volcano", "Fire Imp", "Singed Clue", 15);
      Core.EnsureComplete(1259);
    }
    if (!this.Story.QuestProgression(1260)) {
      Core.EnsureAccept(1260);
      Core.GetMapItem(533, 6, "volcano");
      Core.HuntMonster("volcano", "Fire Imp", "Smoking Clue", 13);
      Core.EnsureComplete(1260);
    }
    this.Story.KillQuest(1261, "volcano", "Magman");
  }
  AndesisQuests() {
    if (Core.isCompletedBefore(1739)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(1733, "xantown", 922);
    this.Story.KillQuest(1734, "xantown", "Fire Imp");
    this.Story.KillQuest(1735, "xantown", "Fire Imp");
    this.Story.KillQuest(1736, "xantown", "Fire Imp");
    this.Story.MapItemQuest(1737, "xantown", 923, 4);
    this.Story.MapItemQuest(1738, "xantown", 924);
    this.Story.MapItemQuest(1739, "xantown", 925);
    if ((Bot.Map.Name() === "xantown")) {
      Core.Jump("r12", "Left");
    }
  }
  ScoriasQuestsQuests() {
    if (Core.isCompletedBefore(1740)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(1740, "xantown", "Xan");
    if ((Bot.Map.Name() === "xantown")) {
      Core.Jump("r12", "Left");
    }
  }
  WarlicsQuests() {
    if (Core.isCompletedBefore(2157)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(2151, "xancave", 1220);
    this.Story.KillQuest(2152, "xancave", "Lava Goblin");
    this.Story.MapItemQuest(2153, "xancave", 1221);
    this.Story.KillQuest(2154, "xancave", "Lava Goblin");
    if (!this.Story.QuestProgression(2155)) {
      Core.EnsureAccept(2155);
      Core.GetMapItem(1223, 8, "xancave");
      Core.HuntMonster("xancave", "Lava Goblin", "Fire Salts", 10);
      Core.HuntMonster("xancave", "Lava Goblin", "Fire Wire", 10);
      Core.EnsureComplete(2155);
    }
    this.Story.KillQuest(2156, "xancave", "Shurpu Ring Guardian");
    this.Story.MapItemQuest(2157, "xancave", 1222);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new XansLair();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
