// Transpiled by AQMS Roslyn AST Transpiler from Story/J6Saga.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");

var J6Saga = globalThis.J6Saga = class J6Saga {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.J6();
    Core.SetOptions(false);
  }
  J6(ReTurnWithHammer = false) {
    if (Core.isCompletedBefore(2858)) {
      Core.Logger("StoryLine Complete:  J6 Saga");
      return;
    }
    this.Story.PreLoad(this);
    if (ReTurnWithHammer) {
      Core.AddDrop(5194);
    }
    this.Story.ChainQuest(674);
    this.Story.ChainQuest(693);
    if (!this.Story.QuestProgression(694)) {
      Core.Jump("R10");
      Core.Join("zephyrus");
      this.Story.MapItemQuest(694, "zephyrus", [116, 117]);
    }
    this.Story.KillQuest(698, "forest", "Zardman Grunt");
    if (ReTurnWithHammer) {
      return;
    }
    this.Story.KillQuest(699, "boxes", "Sneeviltron");
    if (!Core.isCompletedBefore(1172)) {
      Core.Jump("R10");
      Core.Join("moonyard");
    }
    this.Story.KillQuest(1171, "moonyard", "Junkyard Wall");
    this.Story.MapItemQuest(1172, "moonyard", 495);
    this.Story.KillQuest(1173, "moonyardb", "Robo Guard", false);
    this.Story.KillQuest(1177, "marsh2", "Lesser Shadow Serpent");
    this.Story.KillQuest(1178, "marsh2", "Lesser Groglurk");
    this.Story.ChainQuest(2168);
    this.Story.ChainQuest(2169);
    this.Story.ChainQuest(2170);
    this.Story.ChainQuest(2171);
    this.Story.KillQuest(2173, "djinn", "Harpy");
    if (!this.Story.QuestProgression(2830)) {
      Core.EnsureAccept(2830);
      Core.KillMonster("xantown", "Enter", "Spawn", "*", "Flare Artifact");
      Core.EnsureComplete(2830);
      if ((Bot.Map.Name() === "xantown")) {
        Core.Jump("r12", "Left");
      }
      Core.SellItem("Auxiliary Clue 3");
    }
    if (!this.Story.QuestProgression(2831)) {
      Core.EnsureAccept(2831);
      Core.HuntMonster("sandsea", "Cactus Creeper", "Cactus Creeper Oil", 3);
      Core.KillMonster("cloister", "r2", "Right", "*", "Acornent Oil", 3);
      Core.KillMonster("moonyardb", "r4", "Left", "*", "Robo Dog Oil", 3);
      Core.KillMonster("farm", "Crop1", "Left", "*", "Scarecrow Canola Oil", 3);
      Core.EnsureComplete(2831);
    }
    if (!this.Story.QuestProgression(2832)) {
      Core.EnsureAccept(2832);
      Core.KillMonster("arcangrove", "LeftBack", "Left", "Gorillaphant", "Bag of Peanuts", 4);
      Core.KillMonster("earthstorm", "r9", "Left", "Amethite", "Stick of Rock Candy", 3);
      Core.KillMonster("palooza", "Act1", "Left", "Tune-a-Fish", "Tune-A-Fish Tuna Can", 2);
      Core.KillMonster("giant", "r1", "Left", "*", "Bag of Pretzels", 4);
      Core.EnsureComplete(2832);
    }
    if (!this.Story.QuestProgression(2833)) {
      Core.EnsureAccept(2833);
      Core.KillMonster("bamboo", "r3", "Left", "Tanuki", "Umeboshi Plum", 4);
      Core.KillMonster("yokaigrave", "Enter2", "Right", "*", "Ginger");
      Core.KillMonster("guru", "Field2", "Left", "*", "Peppermint Leaf", 3);
      this.Story.BuyQuest(2833, "yulgar", 16, "Absorbent Mop");
      Core.EnsureComplete(2833);
    }
    this.Farm.ChronoSpanREP(2);
    if (!this.Story.QuestProgression(2834)) {
      Core.EnsureAccept(2834);
      Core.BuyItem("thespan", 439, "Comfy Pillow");
      Core.EnsureComplete(2834);
    }
    this.Story.MapItemQuest(2837, "hyperspace", 1742);
    this.Story.MapItemQuest(2838, "hyperspace", 1743);
    this.Story.MapItemQuest(2839, "hyperspace", 1744);
    this.Story.ChainQuest(2856);
    this.Story.MapItemQuest(2840, "hyperspace", 1745);
    if (!Core.isCompletedBefore(2846)) {
      Core.Jump("R10");
      Core.Join("alley");
    }
    this.Story.KillQuest(2841, "alley", "Trash Can");
    this.Story.KillQuest(2842, "alley", "Thug Bully");
    this.Story.KillQuest(2843, "alley", "Thug Bully");
    this.Story.KillQuest(2849, "alley", "Thug Boss");
    if (!this.Story.QuestProgression(2844)) {
      Core.EnsureAccept(2844);
      Core.HuntMonster("alley", "Security Cam", "Security Cam Destroyed", 5);
      Core.HuntMonster("alley", "Guard Robot", "Destroyed Robo Guard", 7);
      Core.EnsureComplete(2844);
    }
    this.Story.KillQuest(2845, "alley", "Guard Dog Robot");
    this.Story.KillQuest(2846, "alley", "Guard Dog Robot");
    this.Story.MapItemQuest(2850, "hyperspace", 1751);
    if (!Core.isCompletedBefore(2851)) {
      Core.Jump("R10");
      Core.Join("alley");
      Core.Sleep(2000);
    }
    this.Story.KillQuest(2851, "alley", "Thug Minion");
    this.Story.MapItemQuest(2852, "hyperspace", 1749);
    this.Story.ChainQuest(2858);
    Core.SellItem("Hyperium Spaceship Key");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new J6Saga();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
