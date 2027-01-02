// Transpiled by AQMS Roslyn AST Transpiler from Story/VasalkarLairWar.cs
if (typeof Include === "function") Include("CoreStory.js");

var LairWar = globalThis.LairWar = class LairWar {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.doAll();
    Core.SetOptions(false);
  }
  doAll() {
    if ((Core.isCompletedBefore(6689) && Core.isCompletedBefore(6694))) {
      return;
    }
    this.Defend();
    this.Attack();
  }
  Defend() {
    if (Core.isCompletedBefore(6689)) {
      return;
    }
    this.Story.PreLoad(this);
    Core.RegisterQuests(6685, 6686);
    if (!this.Story.QuestProgression(6685, false)) {
      Core.KillMonster("lairdefend", "Bridge", "LeftUp", "*", "Flamefang Medal", 3);
      Bot.Wait.ForQuestComplete(6685);
    }
    Core.CancelRegisteredQuests();
    this.Story.KillQuest(6687, "lairdefend", "Soul Wyvern", false);
    if (!this.Story.QuestProgression(6688, false)) {
      Core.EnsureAccept(6688);
      Core.HuntMonster("lairdefend", "Dragon Summoner", "Dragon Claw", 3, true);
      Core.EnsureComplete(6688);
    }
    this.Story.KillQuest(6689, "lairdefend", "Flame Dragon General", false);
    Core.CancelRegisteredQuests();
  }
  Attack() {
    if (Core.isCompletedBefore(6694)) {
      return;
    }
    this.Story.PreLoad(this);
    Core.RegisterQuests(6690, 6691);
    if (!this.Story.QuestProgression(6690, false)) {
      Core.KillMonster("lairattack", "Bridge", "LeftUp", "*", "Defender Medal", 3);
      Bot.Wait.ForQuestComplete(6690);
    }
    Core.CancelRegisteredQuests();
    this.Story.KillQuest(6692, "lairattack", "Dracomancer", false);
    this.Story.KillQuest(6693, "lairattack", "Dragon Defender", false);
    this.Story.KillQuest(6694, "lairattack", "Flame Dragon General", false);
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LairWar();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
