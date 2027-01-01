// Transpiled by AQMS Roslyn AST Transpiler from Story/DragonRoad[Upholder].cs
if (typeof Include === "function") Include("CoreStory.js");

var DragonRoad = globalThis.DragonRoad = class DragonRoad {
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
    if ((!Core.IsUpholder() || Core.isCompletedBefore(4547))) {
      Core.Logger((!Core.IsUpholder() ? "Not an upholder." : "Quest Already complete"));
      return;
    }
    this.Story.PreLoad(this);
    if (((!this.Story.QuestProgression(4534) || !Core.CheckInventory("Dragon Star Radar")) || !Core.CheckInventory("DragonStar Map"))) {
      Core.AddDrop("Dragon Star Radar", "DragonStar Map");
      Core.EnsureAccept(4534);
      Core.GetMapItem(3750, 1, "BattleonTown");
      Core.GetMapItem(3751, 1, "Arcangrove");
      Core.GetMapItem(3752, 1, "Dragonrune");
      Core.EnsureComplete(4534);
    }
    if (!this.Story.QuestProgression(4535)) {
      Core.EnsureAccept(4535);
      Core.GetMapItem(3761, 1, "DragonRoad");
      Core.HuntMonster("Natatorium", "Anglerfish", "First DragonStar Found");
      Core.EnsureComplete(4535);
    }
    if (!this.Story.QuestProgression(4536)) {
      Core.EnsureAccept(4536);
      Core.GetMapItem(3754, 1, "OnslaughtTower");
      Core.GetMapItem(3762, 1, "DragonRoad");
      Core.EnsureComplete(4536);
    }
    if (!this.Story.QuestProgression(4537)) {
      Core.EnsureAccept(4537);
      Core.Join("XanTown");
      Core.Jump("r12");
      Core.GetMapItem(3756, 1, "XanTown");
      if ((Bot.Map.Name() === "xantown")) {
        Core.Jump("r12", "Left");
      }
      Core.GetMapItem(3763, 1, "DragonRoad");
      Core.EnsureComplete(4537);
    }
    if (!this.Story.QuestProgression(4538)) {
      Core.EnsureAccept(4538);
      Core.HuntMonster("lair", "Onyx Lava Dragon", "Fourth DragonStar Found", 1);
      Core.HuntMonster("lair", "Onyx Lava Dragon", "Radar Recharged", 1);
      Core.EnsureComplete(4538);
    }
    if (!this.Story.QuestProgression(4539)) {
      Core.EnsureAccept(4539);
      Core.GetMapItem(3765, 1, "DragonRoad");
      Core.HuntMonster("EarthStorm", "Diamond Golem", "Fifth DragonStar Found");
      Core.EnsureComplete(4539);
    }
    if (!this.Story.QuestProgression(4540)) {
      Core.EnsureAccept(4540);
      Core.GetMapItem(3758, 1, "Bamboo");
      Core.GetMapItem(3766, 1, "DragonRoad");
      Core.EnsureComplete(4540);
    }
    this.Story.KillQuest(4541, "DragonRoad", "Desert Wolf Bandit");
    this.Story.KillQuest(4542, "DragonRoad", "Oinklong");
    this.Story.KillQuest(4543, "DragonRoad", "Horccolo");
    if (!this.Story.QuestProgression(4544)) {
      Core.EnsureAccept(4544);
      Core.HuntMonster("dragonroad", "Cyborg 81", "Cyborg 81 Defeated");
      Core.HuntMonster("dragonroad", "Cyborg 71", "Cyborg 71 Defeated");
      Core.EnsureComplete(4544);
    }
    this.Story.KillQuest(4545, "DragonRoad", "Majic Guu");
    this.Story.MapItemQuest(4546, "DragonRoad", 3759, 10);
    this.Story.KillQuest(4547, "DragonRoad", "Super Dragon Twig");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DragonRoad();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
