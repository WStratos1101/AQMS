// Transpiled by AQMS Roslyn AST Transpiler from Story/Guru.cs
if (typeof Include === "function") Include("CoreStory.js");

var Guru = globalThis.Guru = class Guru {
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
    if ((((Core.IsMember && Core.isCompletedBefore(53))) || ((!Core.IsMember && Core.isCompletedBefore(52))))) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(47, "Guru", 20, 10);
    this.Story.KillQuest(48, "Guru", "Trobble");
    this.Story.KillQuest(49, "Guru", "LeatherWing");
    if (!this.Story.QuestProgression(50)) {
      Core.Join("guru");
      Core.EnsureAccept(50);
      Core.Logger("Buggy quest \u003E\u003E this will kill all 3 guru chests until it gets the \u0060Cauldron\u0060");
      while ((!Bot.ShouldStop() && !Core.CheckInventory(356))) {
        for (const cell of __iter(["Field2", "Field3", "Field4"])) {
          Core.Jump(cell);
          Bot.Combat.Kill("Guru Chest");
          if (Bot.TempInv.Contains(356)) {
            break;
          }
        }
      }
      Core.EnsureComplete(50);
    }
    this.Story.KillQuest(51, "River", "River Fishman");
    this.Story.KillQuest(52, "Guru", "Wisteria");
    if (Core.IsMember) {
      this.Story.KillQuest(53, "Guru", "Wisteria");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Guru();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
