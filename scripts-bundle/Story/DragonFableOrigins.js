// Transpiled by AQMS Roslyn AST Transpiler from Story/DragonFableOrigins.cs
if (typeof Include === "function") Include("CoreStory.js");

var DragonFableOrigins = globalThis.DragonFableOrigins = class DragonFableOrigins {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.DragonFableOriginsAll();
    Core.SetOptions(false);
  }
  DragonFableOriginsAll() {
    this.GreatFireWar();
    this.NorthMountain();
    this.CharredPlains();
    this.Drakonnan();
  }
  GreatFireWar() {
    if (Core.isCompletedBefore(6299)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(6294, "firewar", "Fire Dragon");
    this.Story.KillQuest(6295, "firewar", "Fire Dragon");
    if (!Core.isCompletedBefore(6296)) {
      Core.EnsureAccept(6296);
      Core.KillMonster("firewar", "r8", "Right", "Inferno Dragon", "Pyritium Shards", 5);
      Core.EnsureComplete(6296);
    }
    if (!Core.isCompletedBefore(6297)) {
      Core.EnsureAccept(6296);
      Core.KillMonster("firewar", "r8", "Right", "Inferno Dragon", "Perfect Pyritium");
      Core.EnsureComplete(6297);
    }
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(6298, "firewar", "Uriax");
    if (!this.Story.QuestProgression(6299)) {
      Core.EnsureAccept(6299);
      Core.EquipClass(ClassType.Solo);
      Core.Join("firewar", "r10", "Left");
      if ((Bot.Player.Cell() !== "r10")) {
        Core.Jump("r10", "Left");
      }
      while ((!Bot.ShouldStop() && !Bot.TempInv.Contains(43572))) {
        Bot.Combat.Attack("*");
        Bot.Sleep(500);
      }
      Core.EnsureComplete(6299);
      Core.JumpWait();
    }
  }
  NorthMountain() {
    if (Core.isCompletedBefore(6307)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(6301)) {
      Core.EnsureAccept(6301);
      Core.HuntMonster("northmountain", "Ice Elemental", "Monsters Defeated", 8);
      Bot.Map.GetMapItem(5812);
      Core.EnsureComplete(6301);
    }
    this.Story.KillQuest(6302, "northmountain", "Ice Elemental");
    this.Story.KillQuest(6303, "northmountain", "Ursice Savage");
    this.Story.KillQuest(6304, "northmountain", "Ice Spitter");
    this.Story.KillQuest(6305, "northmountain", "Ice Elemental");
    this.Story.MapItemQuest(6306, "northmountain", 5813, 4);
    this.Story.MapItemQuest(6306, "northmountain", 5814);
    this.Story.KillQuest(6307, "northmountain", "Izotz");
  }
  CharredPlains() {
    if (Core.isCompletedBefore(6311)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(6308, "charredplains", "Fire Dragon");
    this.Story.MapItemQuest(6309, "charredplains", 5815);
    this.Story.KillQuest(6310, "charredplains", "Akriloth");
    this.Story.KillQuest(6311, "northmountain", "Izotz");
  }
  Drakonnan() {
    if (Core.isCompletedBefore(6325)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(6312, "drakonnan", 5827, 5);
    this.Story.KillQuest(6313, "drakonnan", "Fire Dragon");
    this.Story.KillQuest(6314, "drakonnan", "Living Lava");
    this.Story.KillQuest(6315, "drakonnan", "Fire Dragon");
    this.Story.KillQuest(6316, "northmountain", "Ice Elemental");
    this.Story.MapItemQuest(6317, "northmountain", 5826, 6);
    this.Story.KillQuest(6318, "drakonnan", "Fire Elemental");
    this.Story.KillQuest(6319, "drakonnan", "Living Fire");
    this.Story.KillQuest(6320, "drakonnan", "Fire Dragon");
    this.Story.KillQuest(6321, "drakonnan", "Living Lava");
    this.Story.KillQuest(6322, "drakonnan", "Fire Elemental");
    this.Story.KillQuest(6323, "drakonnan", "Fire Elemental");
    this.Story.KillQuest(6324, "drakonnan", "Drakonnan");
    this.Story.KillQuest(6325, "drakonnan", "Ultra Drakonnan");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DragonFableOrigins();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
