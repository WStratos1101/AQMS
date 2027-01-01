// Transpiled by AQMS Roslyn AST Transpiler from Story/LightoviaCave.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/ShadowVoid.js");

var LightoviaCave = globalThis.LightoviaCave = class LightoviaCave {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get ShadowVoid() { return __singleton("ShadowVoid"); }
  set ShadowVoid(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.LightoviaCaveQuests();
    Core.SetOptions(false);
  }
  LightoviaCaveQuests() {
    if (!Bot.Quests.IsUnlocked(7132)) {
      if (Bot.Quests.IsUnlocked(7123)) {
        Core.Logger("Quests are locked Shadowvoid quests should be completed first. Starting Shadowvoid script");
        this.ShadowVoid.ShadowVoidQuests();
      } else {
        Core.Logger("Quests are locked You Should Finish Lords Of Chaos story script first");
        return;
      }
    }
    if (Core.isCompletedBefore(7136)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(7132, "LightoviaCave", "Imbalanced Knight");
    if (!this.Story.QuestProgression(7133)) {
      Core.EnsureAccept(7133);
      Core.GetMapItem(6767, 6, "LightoviaCave");
      Core.HuntMonster("lightoviacave", "Imbalanced Mage", "Enchanted Key", 6);
      Core.EnsureComplete(7133);
    }
    this.Story.MapItemQuest(7134, "LightoviaCave", 6768, 6);
    this.Story.KillQuest(7135, "LightoviaCave", "Imbalanced Knight");
    this.Story.KillQuest(7136, "LightoviaCave", "Evil ArchMage Brentan");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LightoviaCave();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
