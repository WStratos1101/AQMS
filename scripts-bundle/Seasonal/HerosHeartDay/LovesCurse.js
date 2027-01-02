// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/HerosHeartDay/LovesCurse.cs
if (typeof Include === "function") Include("CoreStory.js");

var LovesCurse = globalThis.LovesCurse = class LovesCurse {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Storyline();
    Core.SetOptions(false);
  }
  Storyline() {
    if ((!Core.isSeasonalMapActive("lovescurse") || Core.isCompletedBefore(1671))) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.ChainQuest(1665);
    if (!this.Story.QuestProgression(1656)) {
      Core.EnsureAccept(1656);
      Core.HuntMonster("curseshore", "Escaped Ghostly Zardman", "Cyborg Arm", 2);
      Core.HuntMonster("curseshore", "Escaped Ghostly Zardman", "Cyborg Leg", 2);
      Core.HuntMonster("curseshore", "Escaped Ghostly Zardman", "Cyborg Chassis", 1);
      Core.EnsureComplete(1656);
    }
    this.Story.MapItemQuest(1657, "curseshore", 865);
    this.Story.ChainQuest(1666);
    this.Story.MapItemQuest(1658, "curseblue", 866);
    this.Story.ChainQuest(1667);
    this.Story.KillQuest(1659, "curseblue", "Ghostly Aracara");
    this.Story.MapItemQuest(1660, "cursered", 868);
    this.Story.ChainQuest(1668);
    if (!this.Story.QuestProgression(1661)) {
      Core.EnsureAccept(1661);
      Core.HuntMonster("cursered", "Cyclops Warlord Ghost", "Key of True Love", 1);
      Core.HuntMonster("cursered", "Cyclops Warlord Ghost", "Key of Eternity", 1);
      Core.EnsureComplete(1661);
    }
    this.Story.KillQuest(1662, "mercutio", "*");
    this.Story.ChainQuest(1669);
    this.Story.MapItemQuest(1663, "cursered", 869);
    this.Story.ChainQuest(1670);
    this.Story.MapItemQuest(1664, "curseblue", 867);
    this.Story.ChainQuest(1671);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LovesCurse();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
