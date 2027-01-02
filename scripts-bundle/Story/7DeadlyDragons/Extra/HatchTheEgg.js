// Transpiled by AQMS Roslyn AST Transpiler from Story/7DeadlyDragons/Extra/HatchTheEgg.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/7DeadlyDragons/Core7DD.js");
if (typeof Include === "function") Include("Other/MysteriousEgg.js");

var HatchTheEgg = globalThis.HatchTheEgg = class HatchTheEgg {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Egg() { return __singleton("MysteriousEgg"); }
  set Egg(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Hatch();
    Core.SetOptions(false);
  }
  Hatch() {
    if ((Core.isCompletedBefore(6914) && Core.CheckInventory("Manticore Cub Pet"))) {
      return;
    }
    this.Egg.GetMysteriousEgg();
    this.Story.PreLoad(this);
    this.Story.KillQuest(6901, "volcano", "Lava Golem");
    this.Story.KillQuest(6902, "embersea", "Living Lava");
    this.Story.KillQuest(6903, "ashfallcamp", "Lava Dragoblin");
    this.Story.KillQuest(6904, "gilead", "Water Elemental");
    this.Story.KillQuest(6905, "crossroads", "Koalion");
    this.Story.KillQuest(6906, "mountain", "Giant Scorpion");
    this.Story.MapItemQuest(6907, "void", 6453);
    if (!this.Story.QuestProgression(6908)) {
      Core.EnsureAccept(6908);
      while ((!Bot.ShouldStop() && !Core.CheckInventory(48632, 8))) {
        Core.KillMonster("void", "r11", "Left", "Void Elemental");
      }
      Core.EnsureComplete(6908);
    }
    this.Story.MapItemQuest(6909, "void", 6454);
    this.Story.KillQuest(6910, "void", "Void Bear");
    this.Story.KillQuest(6911, "void", "Void Elemental");
    Bot.Quests.UpdateQuest(904);
    this.Story.KillQuest(6912, "void", "Void Dragon");
    if ((!this.Story.QuestProgression(6913) || !Core.CheckInventory("Mysterious Egg"))) {
      Core.EnsureAccept(6913);
      Core.GetMapItem(6455, 1, "mysteriousegg");
      Core.EnsureComplete(6913);
      Bot.Wait.ForPickup("Mysterious Egg");
    }
    if ((!this.Story.QuestProgression(6914) || !Core.CheckInventory("Manticore Cub Pet"))) {
      Core.ChainComplete(6914);
      Bot.Wait.ForPickup("Manticore Cub Pet");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new HatchTheEgg();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
