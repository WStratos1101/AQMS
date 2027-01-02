// Transpiled by AQMS Roslyn AST Transpiler from Story/Tavern.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");

var Tavern = globalThis.Tavern = class Tavern {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.TavernStory();
    Core.SetOptions(false);
  }
  TavernStory() {
    if (Core.isCompletedBefore(3181)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(3176)) {
      Core.HuntMonsterQuest(3176, ["sandport", "Tomb Robber", ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(3177)) {
      Core.HuntMonsterQuest(3177, ["mythsong", "French Horned Toadragon", ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(3178)) {
      Core.HuntMonsterQuest(3178, ["crashsite", "Barrier Bot", ClassType.Solo]);
    }
    if (!this.Story.QuestProgression(3179)) {
      Core.HuntMonsterQuest(3179, ["natatorium", "Anglerfish", ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(3180)) {
      Core.HuntMonsterQuest(3180, ["battleundera", "Bone Terror", ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(3181)) {
      Core.HuntMonsterQuest(3181, ["kingcoal", "Frost King", ClassType.Solo]);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Tavern();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
