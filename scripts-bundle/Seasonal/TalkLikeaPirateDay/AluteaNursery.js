// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/TalkLikeaPirateDay/AluteaNursery.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/TalkLikeaPirateDay/LowTideStory.js");

var AluteaNursery = globalThis.AluteaNursery = class AluteaNursery {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get LowTideStory() { return __singleton("LowTideStory"); }
  set LowTideStory(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DoAll();
    Core.SetOptions(false);
  }
  DoAll() {
    if (!Core.isSeasonalMapActive("AluteaNursery")) {
      return;
    }
    this.AluteaNurseryStory();
    this.AluteaNurseryRewards();
  }
  AluteaNurseryStory() {
    this.LowTideStory.Storyline();
    if (Core.isCompletedBefore(8857)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(8848, "AluteaNursery", "Spectral Jellyfish");
    this.Story.KillQuest(8849, "AluteaNursery", "Bone Crustacean");
    if (!this.Story.QuestProgression(8850)) {
      Core.EnsureAccept(8850);
      Core.GetMapItem(10557, 5, "AluteaNursery");
      Core.HuntMonster("aluteanursery", "Bone Crustacean", "Crustacean Caught", 8);
      Core.EnsureComplete(8850);
    }
    if (!this.Story.QuestProgression(8851)) {
      Core.EnsureAccept(8851);
      Core.GetMapItem(10558, 1, "AluteaNursery");
      Core.HuntMonster("aluteanursery", "Spectral Jellyfish", "Cold Stingers", 8);
      Core.EnsureComplete(8851);
    }
    if (!this.Story.QuestProgression(8852)) {
      Core.EnsureAccept(8852);
      Core.GetMapItem(10559, 2, "AluteaNursery");
      Core.HuntMonster("aluteanursery", "Spectral Jellyfish", "Jelly Tormentors", 8);
      Core.EnsureComplete(8852);
    }
    this.Story.MapItemQuest(8853, "AluteaNursery", 10563, 5);
    if (!this.Story.QuestProgression(8854)) {
      Core.EnsureAccept(8854);
      Core.GetMapItems([[10560, 1], [10561, 1]], "AluteaNursery");
      Core.HuntMonster("aluteanursery", "Stagnant Water", "Stagnant Water Cleared", 8);
      Core.EnsureComplete(8854);
    }
    if (!this.Story.QuestProgression(8855)) {
      Core.EnsureAccept(8855);
      Core.GetMapItem(10562, 2, "AluteaNursery");
      Core.HuntMonster("aluteanursery", "Bone Crustacean", "Shellfish Meat", 8);
      Core.HuntMonster("aluteanursery", "Spectral Jellyfish", "Jelly Filling", 8);
      Core.EnsureComplete(8855);
    }
    if (!this.Story.QuestProgression(8856)) {
      Core.EnsureAccept(8856);
      Core.GetMapItem(10564, 1, "AluteaNursery");
      Core.HuntMonster("aluteanursery", "Stagnant Water", "Elemental Defeated", 8);
      Core.EnsureComplete(8856);
    }
    this.Story.KillQuest(8857, "AluteaNursery", "Last Alutian");
  }
  AluteaNurseryRewards() {
    let RewardOptions = Core.EnsureLoad(8858).Rewards;
    let RewardsList = [];
    let RewardList = Array.from((RewardOptions || []).map((x => x.Name)) || []);
    let Rewards = Array.from(RewardsList || []);
    if (Core.CheckInventory(Rewards, false)) {
      return;
    }
    let count = 0;
    Core.CheckSpaces(count, Rewards);
    Core.AddDrop(Rewards);
    Core.RegisterQuests(8858);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(Rewards, false))) {
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("aluteanursery", "Last Alutian", "Angler Antena", 1, false);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("aluteanursery", "Stagnant Water", "Stale Seawater", 6, false);
      Core.HuntMonster("aluteanursery", "Bone Crustacean", "Pale Shell", 6, false);
    }
    Core.CancelRegisteredQuests();
    Core.ToBank(Rewards);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AluteaNursery();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
