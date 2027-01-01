// Transpiled by AQMS Roslyn AST Transpiler from Story/DreadForest.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");

var DreadForest = globalThis.DreadForest = class DreadForest {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Storyline();
    Core.SetOptions(false);
  }
  Storyline() {
    if (Core.isCompletedBefore(8722)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(8711, "dreadforest", "Treacherous Bandit");
    if (!this.Story.QuestProgression(8712)) {
      Core.EnsureAccept(8712);
      Core.GetMapItem(10267, 1, "dreadforest");
      Core.HuntMonster("dreadforest", "Noble\u2019s Servant", "Stolen Amenities", 7);
      Core.EnsureComplete(8712);
    }
    this.Story.KillQuest(8713, "dreadforest", "Noble\u0027s Knight");
    this.Story.KillQuest(8714, "dreadforest", "Treacherous Bandit");
    if (!this.Story.QuestProgression(8715)) {
      Core.EnsureAccept(8715);
      Core.GetMapItem(10268, 1, "dreadforest");
      Core.HuntMonster("dreadforest", "Noble\u0027s Knight", "Knight\u0027s Emblem", 7);
      Core.EnsureComplete(8715);
    }
    this.Story.KillQuest(8716, "dreadforest", "Reignolds\u0027 Knight");
    this.Story.MapItemQuest(8717, "dreadforest", [10269, 10270, 10271]);
    this.Story.KillQuest(8718, "dreadforest", "Taxidermied Servant");
    if (!this.Story.QuestProgression(8719)) {
      Core.EnsureAccept(8719);
      Core.HuntMonster("dreadforest", "Taxidermied Servant", "Servants Eliminated", 7);
      Core.HuntMonster("dreadforest", "Reignolds\u0027 Knight", "Knights Eliminated", 7);
      Core.EnsureComplete(8719);
    }
    this.Story.KillQuest(8720, "dreadforest", "Lord Reignolds");
    this.Story.MapItemQuest(8721, "dreadforest", 10272);
    if (!this.Story.QuestProgression(8722)) {
      Core.EnsureAccept(8722);
      Core.HuntMonster("dreadforest", "Reignolds\u0027 Knight", "Valuable Metals", 8);
      Core.HuntMonster("dreadforest", "Taxidermied Servant", "Gold Pouches", 8);
      Core.HuntMonster("dreadforest", "Lord Reignolds", "Reignolds\u0027 Brooch", 1);
      Core.EnsureComplete(8722);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DreadForest();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
