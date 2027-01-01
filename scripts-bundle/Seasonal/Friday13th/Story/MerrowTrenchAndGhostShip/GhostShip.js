// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Friday13th/Story/MerrowTrenchAndGhostShip/GhostShip.cs
if (typeof Include === "function") Include("CoreStory.js");

var GhostShip = globalThis.GhostShip = class GhostShip {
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
    if (Core.isCompletedBefore(7101)) {
      return;
    }
    if (!Core.isCompletedBefore(7084)) {
      Core.Logger("Complete the Merrow Trench storyline first.", true, true);
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(7089, "ghostship", "Spectro-Plasm");
    this.Story.KillQuest(7090, "ghostship", "Spooky Sailor");
    this.Story.KillQuest(7091, "ghostship", "Spectro-Plasm");
    this.Story.KillQuest(7092, "ghostship", "Ghostly Fishwing");
    this.Story.MapItemQuest(7093, "ghostship", 6695);
    this.Story.KillQuest(7094, "ghostship", "Ghostly Fishwing");
    this.Story.MapItemQuest(7095, "ghostship", 6696);
    this.Story.KillQuest(7096, "ghostship", "Ghostly Fishwing");
    this.Story.MapItemQuest(7097, "ghostship", 6697);
    this.Story.KillQuest(7098, "ghostship", "Sea Wraith");
    if (!this.Story.QuestProgression(7099)) {
      Core.EnsureAccept(7099);
      Core.HuntMonster("ghostship", "Ghostly Eel", "Monster Slain", 9);
      Core.Jump("r9", "Left");
      Bot.Wait.ForPickup("Reach the Door");
      Core.EnsureComplete(7099);
    }
    if (!this.Story.QuestProgression(7100)) {
      Core.EnsureAccept(7100);
      Core.GetMapItem(6698, 1, "ghostship");
      Core.HuntMonster("ghostship", "Ghostly Eel", "Ghostly Electricity", 8);
      Core.EnsureComplete(7100);
    }
    this.Story.KillQuest(7101, "ghostship", "Cursed Cecaelia");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GhostShip();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
