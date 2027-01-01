// Transpiled by AQMS Roslyn AST Transpiler from Story/DragonsOfYokai/CoreDOY.cs
if (typeof Include === "function") Include("CoreStory.js");

var CoreDOY = globalThis.CoreDOY = class CoreDOY {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.RunCore();
  }
  DoAll() {
    this.YokaiPirate();
    this.YokaiTreasure();
    this.HakuVillage();
    this.HakuWar();
    this.YokaiPortal();
    this.YokaiRealm();
    this.NovaShrine();
  }
  YokaiPirate() {
    if (Core.isCompletedBefore(9387)) {
      return;
    }
    this.Story.PreLoad(this);
    Core.EquipClass(ClassType.Farm);
    this.Story.MapItemQuest(9378, "yokaipirate", [12133, 12134, 12135]);
    this.Story.KillQuest(9379, "yokaipirate", "Disguised Pirate");
    if (!this.Story.QuestProgression(9380)) {
      Core.EnsureAccept(9380);
      Core.HuntMonster("yokaipirate", "Serpent Warrior", "Serpent Badge", 7);
      this.Story.MapItemQuest(9380, "yokaipirate", [12136, 12137]);
    }
    this.Story.KillQuest(9381, "yokaipirate", "Disguised Pirate");
    this.Story.KillQuest(9382, "yokaipirate", "Noble Owl");
    this.Story.MapItemQuest(9383, "yokaipirate", 12138, 7);
    Core.EquipClass(ClassType.Farm);
    if (!this.Story.QuestProgression(9384)) {
      Core.EnsureAccept(9384);
      Core.HuntMonster("yokaipirate", "Disguised Pirate", "Pirate Interrogated", 6);
      Core.HuntMonster("yokaipirate", "Serpent Warrior", "Warrior Interrogated", 6);
      this.Story.MapItemQuest(9384, "yokaipirate", 12139);
    }
    this.Story.KillQuest(9385, "yokaipirate", "Noble Owl");
    if (!this.Story.QuestProgression(9386)) {
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(9386);
      Core.HuntMonsterMapID("yokaipirate", 1, "Knight Captured", 8);
      Core.EnsureComplete(9386);
    }
    if (!this.Story.QuestProgression(9387)) {
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(9387);
      Core.HuntMonsterMapID("yokaipirate", 11, "Neverglades Lord Dueled");
      Core.EnsureComplete(9387);
    }
  }
  YokaiTreasure() {
    if (Core.isCompletedBefore(9405)) {
      return;
    }
    this.YokaiPirate();
    this.Story.PreLoad(this);
    Core.EquipClass(ClassType.Farm);
    this.Story.MapItemQuest(9396, "yokaitreasure", [12162, 12163, 12164]);
    this.Story.KillQuest(9397, "yokaitreasure", "Needle Mouth");
    this.Story.KillQuest(9398, "yokaitreasure", "Quicksilver");
    this.Story.MapItemQuest(9399, "yokaitreasure", [12165, 12166]);
    this.Story.KillQuest(9400, "yokaitreasure", "Imperial Warrior");
    this.Story.KillQuest(9401, "yokaitreasure", "Needle Mouth");
    this.Story.KillQuest(9402, "yokaitreasure", "Imperial Warrior");
    this.Story.MapItemQuest(9403, "yokaitreasure", 12167, 4);
    if (!this.Story.QuestProgression(9404)) {
      Core.EnsureAccept(9404);
      Core.HuntMonster("yokaitreasure", "Needle Mouth", "Criminal Marker", 6);
      Core.HuntMonster("yokaitreasure", "Imperial Warrior", "Imperial Scale", 6);
      Core.EnsureComplete(9404);
    }
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(9405, "yokaitreasure", "Admiral Zheng");
    Core.EquipClass(ClassType.Farm);
  }
  HakuVillage() {
    if (Core.isCompletedBefore(9599)) {
      return;
    }
    this.YokaiTreasure();
    this.Story.PreLoad(this);
    Core.EquipClass(ClassType.Farm);
    this.Story.KillQuest(9590, "hakuvillage", "Tsukumogami");
    if (!this.Story.QuestProgression(9591)) {
      Core.EnsureAccept(9591);
      Core.GetMapItem(12706, 1, "hakuvillage");
      Core.HuntMonster("hakuvillage", "Mountain Oni", "Clay Gourd", 10);
      Core.EnsureComplete(9591);
    }
    if (!this.Story.QuestProgression(9592)) {
      Core.EnsureAccept(9592);
      Core.GetMapItem(12707, 1, "hakuvillage");
      Core.HuntMonster("hakuvillage", "Tsukumogami", "Spirit Lights", 10);
      Core.EnsureComplete(9592);
    }
    if (!this.Story.QuestProgression(9593)) {
      Core.EnsureAccept(9593);
      Core.GetMapItems([[12708, 1], [12709, 1]], "hakuvillage");
      Core.HuntMonster("hakuvillage", "Kitsune Spy", "Fried Tofu Skins", 12);
      Core.EnsureComplete(9593);
    }
    if (!this.Story.QuestProgression(9594)) {
      Core.EnsureAccept(9594);
      Core.GetMapItem(12710, 1, "hakuvillage");
      Core.HuntMonster("hakuvillage", "Nagami", "Mermeat", 12);
      Core.EnsureComplete(9594);
    }
    this.Story.KillQuest(9595, "hakuvillage", "Kitsune Spy");
    this.Story.KillQuest(9596, "hakuvillage", "Mountain Oni");
    this.Story.KillQuest(9597, "hakuvillage", "Tsukumogami");
    this.Story.KillQuest(9598, "hakuvillage", "Nagami");
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(9599, "hakuvillage", "Dai Tengu");
  }
  HakuWar() {
    if (Core.isCompletedBefore(9607)) {
      return;
    }
    this.HakuVillage();
    this.Story.PreLoad(this);
    Core.EquipClass(ClassType.Farm);
    this.Story.KillQuest(9601, "hakuwar", "Dark Zmey");
    this.Story.KillQuest(9603, "hakuwar", "Kitsune Spy");
    this.Story.KillQuest(9604, "hakuwar", "Dark Zmey");
    this.Story.KillQuest(9605, "hakuwar", "Mountain Oni");
    this.Story.KillQuest(9606, "hakuwar", "Zmey Warrior");
    if (!Core.isCompletedBefore(9607)) {
      Core.EquipClass(ClassType.Solo);
      this.Story.KillQuest(9607, "hakuwar", "Zakhvatchik");
    }
  }
  YokaiPortal() {
    if (Core.isCompletedBefore(9676)) {
      return;
    }
    this.HakuWar();
    this.Story.PreLoad(this);
    Core.EquipClass(ClassType.Farm);
    if (!this.Story.QuestProgression(9667)) {
      Core.EnsureAccept(9667);
      Core.GetMapItems([[12982, 1], [12983, 1], [12984, 1]], "yokaiportal");
      Core.EnsureComplete(9667);
    }
    this.Story.KillQuest(9668, "yokaiportal", "Oni Spirits");
    this.Story.MapItemQuest(9669, "yokaiportal", [12985, 12986]);
    this.Story.KillQuest(9670, "yokaiportal", "Kitsune Spirits");
    this.Story.MapItemQuest(9671, "yokaiportal", [12987, 12988]);
    if (!this.Story.QuestProgression(9672)) {
      Core.EnsureAccept(9672);
      Core.GetMapItems([[12989, 1], [12995, 1], [12990, 1]], "yokaiportal");
      Core.HuntMonster("yokaiportal", "Snake Shikigami", "Quicksilver Venom", 21);
      Core.EnsureComplete(9672);
    }
    this.Story.KillQuest(9673, "yokaiportal", "Puppeted Dragonling");
    this.Story.MapItemQuest(9674, "yokaiportal", [12991, 12992, 12993]);
    if (!this.Story.QuestProgression(9675)) {
      Core.EnsureAccept(9675);
      Core.GetMapItem(12994, 1, "yokaiportal");
      Core.HuntMonster("yokaiportal", "Kitsune Spirits", "Fox Soul Pearl", 15);
      Core.HuntMonster("yokaiportal", "Puppeted Dragonling", "Seeded Dragon Heart", 15);
      Core.EnsureComplete(9675);
    }
    if (!Core.isCompletedBefore(9676)) {
      Core.EquipClass(ClassType.Solo);
      this.Story.KillQuest(9676, "yokaiportal", "Kitsune Kukol\u0027nyy");
    }
  }
  YokaiRealm() {
    if (Core.isCompletedBefore(9689)) {
      return;
    }
    this.YokaiPortal();
    this.Story.PreLoad(this);
    Core.EquipClass(ClassType.Farm);
    if (!this.Story.QuestProgression(9680)) {
      Core.EnsureAccept(9680);
      Core.GetMapItems([[13036, 1], [13037, 1]], "yokairealm");
      Core.HuntMonster("yokairealm", "Snake Shikigami", "Tame Snake Shikigami", 18);
      Core.EnsureComplete(9680);
    }
    if (!this.Story.QuestProgression(9681)) {
      Core.EnsureAccept(9681);
      Core.GetMapItems([[13038, 1], [13039, 1]], "yokairealm");
      Core.HuntMonster("yokairealm", "Snake Shikigami", "Snake Quicksilver", 18);
      Core.EnsureComplete(9681);
    }
    if (!this.Story.QuestProgression(9682)) {
      Core.EnsureAccept(9682);
      Core.GetMapItems([[13040, 1], [13041, 1]], "yokairealm");
      Core.HuntMonster("yokairealm", "Puppeted Dragonling", "Eggshell Shard", 80);
      Core.EnsureComplete(9682);
    }
    if (!this.Story.QuestProgression(9683)) {
      Core.EnsureAccept(9683);
      Core.GetMapItems([[13042, 1], [13043, 1]], "yokairealm");
      Core.HuntMonster("yokairealm", "Dark Zmey", "Tarnished Gold", 21);
      Core.EnsureComplete(9683);
    }
    if (!this.Story.QuestProgression(9684)) {
      Core.EnsureAccept(9684);
      Core.GetMapItem(13044, 1, "yokairealm");
      Core.HuntMonster("yokairealm", "Puppeted Dragonling", "Dragonling Bone", 15);
      Core.HuntMonster("yokairealm", "Dark Zmey", "Zmey Bone", 15);
      Core.EnsureComplete(9684);
    }
    if (!this.Story.QuestProgression(9685)) {
      Core.EnsureAccept(9685);
      Core.GetMapItems([[13045, 1], [13046, 1]], "yokairealm");
      Core.HuntMonster("yokairealm", "Oni Spirits", "Dried Oni Blood", 1);
      Core.EnsureComplete(9685);
    }
    if (!this.Story.QuestProgression(9686)) {
      Core.EnsureAccept(9686);
      Core.GetMapItem(13047, 1, "yokairealm");
      Core.HuntMonster("yokairealm", "Kitsune Spirits", "Chaotic Kitsunebi", 21);
      Core.EnsureComplete(9686);
    }
    if (!this.Story.QuestProgression(9687)) {
      Core.EnsureAccept(9687);
      Core.HuntMonster("yokairealm", "Oni Spirits", "Oni Pacified", 15);
      Core.HuntMonster("yokairealm", "Kitsune Spirits", "Kitsune Pacified", 15);
      Core.EnsureComplete(9687);
    }
    if (!this.Story.QuestProgression(9688)) {
      Core.EquipClass(ClassType.Solo);
      this.Story.KillQuest(9688, "yokairealm", "Inugami");
    }
    if (!this.Story.QuestProgression(9689)) {
      Core.EquipClass(ClassType.Solo);
      this.Story.KillQuest(9689, "yokairealm", "Mikoto Kukol\u0027nyy");
    }
  }
  NovaShrine() {
    if (Core.isCompletedBefore(9802)) {
      return;
    }
    this.Story.PreLoad(this);
    Core.EquipClass(ClassType.Farm);
    this.Story.KillQuest(9798, "lavarun", "Firestorm Tiger");
    this.Story.KillQuest(9799, "dreampalace", "Flaming Harpy");
    if (!this.Story.QuestProgression(9800)) {
      Core.EnsureAccept(9800);
      Core.KillMonster("yokaitreasure", "r3", "Left", "Quicksilver", "Silver Scales", 15);
      Core.KillMonster("hakuvillage", "r4", "Left", "Nagami", "Nagami Scales", 15);
      Core.EnsureComplete(9800);
    }
    if (!this.Story.QuestProgression(9801)) {
      Bot.Quests.UpdateQuest(9607);
      if (!this.Story.QuestProgression(9801)) {
        Core.EnsureAccept(9801);
        Core.HuntMonster("hakuwar", "Zakhvatchik", "Zakhvatchik Fang", 1);
        Core.HuntMonster("hakuwar", "Zmey Warrior", "Zmey Fang", 15);
        Core.EnsureComplete(9801);
      }
    }
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(9802, "novashrine", "Nova Empyrean");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreDOY();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
