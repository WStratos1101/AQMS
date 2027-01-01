// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/TalkLikeaPirateDay/DoomPirateStory.cs
if (typeof Include === "function") Include("CoreStory.js");

var DoomPirate = globalThis.DoomPirate = class DoomPirate {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Storyline();
    Core.SetOptions(false);
  }
  Storyline() {
    if ((!Core.isSeasonalMapActive("doompirate") || Core.isCompletedBefore(9354))) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(9353)) {
      Core.EquipClass(ClassType.Farm);
      Core.EnsureAccept(9353);
      Core.HuntMonsterMapID("doompirate", 1, "Silver Doubloon", 6);
      Core.EnsureComplete(9353);
    }
    if (!this.Story.QuestProgression(9354)) {
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(9354);
      Core.HuntMonsterMapID("doompirate", 3, "Dented Naval Medal");
      Core.EnsureComplete(9354);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DoomPirate();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
