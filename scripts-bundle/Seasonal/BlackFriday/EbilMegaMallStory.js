// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/BlackFriday/EbilMegaMallStory.cs
if (typeof Include === "function") Include("CoreStory.js");

var EbilMegaMall = globalThis.EbilMegaMall = class EbilMegaMall {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.StoryLine();
    Core.SetOptions(false);
  }
  StoryLine() {
    if ((Core.isCompletedBefore(10508) || !Core.isSeasonalMapActive("ebilmegamall"))) {
      return;
    }
    this.Story.PreLoad(this);
    let UseableMonsters = ["Vending Machine", "Mogugu", "Deal Hunter", "Scalper", "Customer Support", "Mogugudra", "Black BOGOdrone Prime"];
    if (!this.Story.QuestProgression(10500)) {
      Core.HuntMonsterQuest(10500, ["ebilmegamall", UseableMonsters[0], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10501)) {
      Core.HuntMonsterQuest(10501, ["ebilmegamall", UseableMonsters[1], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10502)) {
      Core.HuntMonsterQuest(10502, ["ebilmegamall", UseableMonsters[2], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10503)) {
      this.Story.MapItemQuest(10503, "ebilmegamall", 15186, 6);
    }
    if (!this.Story.QuestProgression(10504)) {
      Core.EnsureAccept(10504);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("ebilmegamall", "Mogugu", "Common Mogugu", 10);
      Core.HuntMonster("ebilmegamall", "Deal Hunter", "Deal Scam", 5);
      Core.EnsureComplete(10504);
    }
    if (!this.Story.QuestProgression(10505)) {
      Core.HuntMonsterQuest(10505, ["ebilmegamall", UseableMonsters[3], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10506)) {
      Core.EnsureAccept(10506);
      Core.KillMonster("ebilmegamall", "r6", "Left", "*", Core.QuestRequirements(10506)[0]);
      Core.EnsureComplete(10506);
    }
    if (!this.Story.QuestProgression(10507)) {
      Core.HuntMonsterQuest(10507, ["ebilmegamall", UseableMonsters[4], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10508)) {
      Core.HuntMonsterQuest(10508, ["ebilmegamall", UseableMonsters[5], ClassType.Solo]);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EbilMegaMall();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
