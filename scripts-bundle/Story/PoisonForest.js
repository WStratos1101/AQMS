// Transpiled by AQMS Roslyn AST Transpiler from Story/PoisonForest.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Manor.js");

var PoisonForest = globalThis.PoisonForest = class PoisonForest {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Manor() { return __singleton("Manor"); }
  set Manor(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.StoryLine();
    Core.SetOptions(false);
  }
  StoryLine() {
    this.Manor.StoryLine();
    if (Core.isCompletedBefore(1955)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(1948)) {
      Core.EnsureAccept(1948);
      Core.GetMapItem(964, 3, "PoisonForest");
      Core.GetMapItem(965, 3, "PoisonForest");
      Core.HuntMonster("poisonforest", "Marsh Lurker", "Toxic Gallstones", 3);
      Core.HuntMonster("poisonforest", "Traitor Knight", "Traitor\u0027s Sweat", 8);
      Core.EnsureComplete(1948);
    }
    if ((!this.Story.QuestProgression(1949) || ((!Core.CheckInventory("Combustible Krialo Moss") && !Core.isCompletedBefore(1954))))) {
      Core.EnsureAccept(1949);
      let Q = Core.InitializeWithRetries((() => Core.EnsureLoad(1949)));
      if ((((__c => __c == null ? null : ((__c => __c == null ? null : (((__c || []).find((x => ((x != null) && (x.ID === 11803)))) ?? null)?.Quantity))(__c.Requirements)))(Q)) !== 9)) {
        Core.Logger("This Quest is literaly impossible until AE fixes the quest ( when fixed will autoprogress and this message wont appear anymopre)", "PosionForest - AE Broke it");
        return;
      } else {
        Core.GetMapItem(963, 9, "PoisonForest");
      }
      Core.GetMapItem(971, 1, "PoisonForest");
      Core.HuntMonster("PoisonForest", "Marsh Lurker", "Toxic Gallstones");
      Core.EnsureComplete(1949);
    }
    if ((!this.Story.QuestProgression(1950) || ((!Core.CheckInventory("Sour Sap") && !Core.isCompletedBefore(1954))))) {
      Core.EnsureAccept(1950);
      Core.GetMapItem(966, 1, "PoisonForest");
      Core.HuntMonster("PoisonForest", "Traitor Knight", "Unbent Nail", 6);
      Core.HuntMonster("PoisonForest", "Treeant", "Sturdy Vine", 6);
      Core.EnsureComplete(1950);
    }
    if ((!this.Story.QuestProgression(1951) || ((!Core.CheckInventory("Burning Ember") && !Core.isCompletedBefore(1954))))) {
      Core.EnsureAccept(1951);
      Core.GetMapItem(967, 5, "PoisonForest");
      Core.HuntMonster("PoisonForest", "Burning Loyalist", "Burning Loyalist Ember", 15);
      Core.EnsureComplete(1951);
    }
    this.Story.KillQuest(1952, "PoisonForest", "Burning Loyalist");
    if ((!this.Story.QuestProgression(1953) || ((!Core.CheckInventory("Flakes of Rust") && !Core.isCompletedBefore(1954))))) {
      Core.EnsureAccept(1953);
      Core.GetMapItem(968, 1, "PoisonForest");
      Core.HuntMonster("PoisonForest", "Traitor Knight", "Guard Slain", 8);
      Core.EnsureComplete(1953);
    }
    if (!this.Story.QuestProgression(1954)) {
      Core.EnsureAccept(1954);
      Core.GetMapItem(970, 1, "PoisonForest");
      Core.HuntMonster("poisonforest", "Traitor Knight", "Enraged Blood", 11);
      Core.EnsureComplete(1954);
    }
    if (!this.Story.QuestProgression(1955)) {
      Core.EnsureAccept(1955);
      Core.GetMapItem(969, 11, "PoisonForest");
      Core.HuntMonster("poisonforest", "Xavier Lionfang", "Xavier Lionfang Slain", 1);
      Core.EnsureComplete(1955);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new PoisonForest();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
