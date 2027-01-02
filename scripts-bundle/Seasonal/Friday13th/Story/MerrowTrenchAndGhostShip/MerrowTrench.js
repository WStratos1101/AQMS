// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Friday13th/Story/MerrowTrenchAndGhostShip/MerrowTrench.cs
if (typeof Include === "function") Include("CoreStory.js");

var MerrowTrench = globalThis.MerrowTrench = class MerrowTrench {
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
    if (Core.isCompletedBefore(7084)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(7074, "merrowtrench", "Waterlogged Zombie");
    this.Story.KillQuest(7075, "merrowtrench", "Fishwing");
    if (!this.Story.QuestProgression(7076)) {
      Core.EnsureAccept(7076);
      Core.Join("merrowtrench");
      Core.Jump("r4", "Left");
      Bot.Wait.ForPickup("Meet Voltaire");
      Core.EnsureComplete(7076);
    }
    this.Story.KillQuest(7077, "merrowtrench", "Merdraconian Squatter");
    this.Story.KillQuest(7078, "merrowtrench", "Electric Eel");
    this.Story.KillQuest(7079, "merrowtrench", "Waterlogged Zombie");
    this.Story.KillQuest(7080, "merrowtrench", "Moaney McBoney");
    this.Story.KillQuest(7081, "merrowtrench", "Merdraconian Squatter");
    this.Story.MapItemQuest(7082, "merrowtrench", 6691);
    if (!this.Story.QuestProgression(7083)) {
      Core.EnsureAccept(7083);
      Core.GetMapItem(6692, 1, "merrowtrench");
      Core.HuntMonster("merrowtrench", "Electric Eel", "Explosive Electricity", 10);
      Core.EnsureComplete(7083);
    }
    this.Story.KillQuest(7084, "merrowtrench", "Cecaelia");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MerrowTrench();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
