// Transpiled by AQMS Roslyn AST Transpiler from Story/Legion/SevenCircles(War).cs
if (typeof Include === "function") Include("CoreStory.js");

var SevenCircles = globalThis.SevenCircles = class SevenCircles {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.CirclesWar();
    Core.SetOptions(false);
  }
  Circles() {
    if (Core.isCompletedBefore(7977)) {
      return;
    }
    this.Story.PreLoad(this);
    Core.AddDrop("Indulgence");
    this.Story.KillQuest(7968, "sevencircles", "Limbo Guard");
    this.Story.KillQuest(7969, "sevencircles", "Luxuria Guard");
    if (!this.Story.QuestProgression(7970)) {
      Core.EnsureAccept(7970);
      Core.KillMonster("sevencircles", "r2", "Left", "Limbo Guard", "Aura of Happiness", 4);
      Core.KillMonster("sevencircles", "r2", "Left", "Limbo Guard", "Aura of Power");
      Core.KillMonster("sevencircles", "r3", "Left", "Luxuria Guard", "Aura of Pleasure");
      Core.EnsureComplete(7970);
    }
    this.Story.KillQuest(7971, "sevencircles", "Luxuria");
    this.Story.MapItemQuest(7972, "sevencircles", 8206, 3);
    this.Story.KillQuest(7973, "sevencircles", "Gluttony Guard");
    this.Story.KillQuest(7974, "sevencircles", "Gluttony");
    this.Story.KillQuest(7975, "sevencircles", "Avarice Guard");
    if (!this.Story.QuestProgression(7976)) {
      Core.EnsureAccept(7976);
      Core.HuntMonster("sevencircles", "Limbo Guard", "Limbo Guards Defeated", 2);
      Core.HuntMonster("sevencircles", "Luxuria Guard", "Lust Guards Defeated", 2);
      Core.HuntMonster("sevencircles", "Gluttony Guard", "Gluttony Guard Defeated");
      Core.HuntMonster("sevencircles", "Avarice Guard", "Avarice Guards Defeated", 2);
      Core.EnsureComplete(7976);
    }
    this.Story.KillQuest(7977, "sevencircles", "Avarice");
  }
  CirclesWar(excludeBoss = false, StopForGoldFarm = false) {
    if ((excludeBoss ? Core.isCompletedBefore(7989) : Core.isCompletedBefore(7990))) {
      return;
    }
    this.Circles();
    Core.AddDrop("Essence of Treachery", "Essence of Violence", "Souls of Heresy", "Essence of Wrath");
    Core.EquipClass(ClassType.Farm);
    this.Story.KillQuest(7979, "sevencircleswar", "Wrath Guard");
    this.Story.KillQuest(7980, "sevencircleswar", "Wrath Guard");
    this.Story.KillQuest(7981, "sevencircleswar", "Wrath Guard");
    if (StopForGoldFarm) {
      return;
    }
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(7982, "sevencircleswar", "Wrath");
    Core.EquipClass(ClassType.Farm);
    this.Story.KillQuest(7983, "sevencircleswar", "Heresy Guard");
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(7984, "sevencircleswar", "Violence\u0027s Gatekeeper");
    Core.EquipClass(ClassType.Farm);
    this.Story.KillQuest(7985, "sevencircleswar", "Violence Guard");
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(7986, "sevencircleswar", "Geryon");
    this.Story.KillQuest(7987, "sevencircleswar", "Violence");
    Core.EquipClass(ClassType.Farm);
    this.Story.KillQuest(7988, "sevencircleswar", "Treachery Guard");
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(7989, "sevencircleswar", "Treachery");
    if (excludeBoss) {
      return;
    }
    if (!this.Story.QuestProgression(7990)) {
      if (Core.CheckInventory("ArchPaladin")) {
        Core.Equip("ArchPaladin");
      } else {
        Core.EquipClass(ClassType.Solo);
      }
      Core.EnsureAccept(7990);
      Core.KillMonster("sevencircleswar", "r17", "Left", "The Beast", "The Beast Defeated");
      Core.EnsureComplete(7990);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SevenCircles();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
