// Transpiled by AQMS Roslyn AST Transpiler from Story/Borgars.cs
if (typeof Include === "function") Include("CoreStory.js");

var Borgars = globalThis.Borgars = class Borgars {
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
    if (Core.isCompletedBefore(7522)) {
      return;
    }
    this.Story.PreLoad(this);
    Core.AddDrop("Slice of Cake");
    if (!this.Story.QuestProgression(7510)) {
      Core.EnsureAccept(7510);
      Core.HuntMonster("extinction", "Lard", "Lard", 2);
      Core.HuntMonster("extinction", "Freezer Drone", "Ground Beef", 4);
      Core.EnsureComplete(7510);
    }
    this.Story.KillQuest(7511, "battlefowl", "Chickencow", false);
    this.Story.KillQuest(7512, "freakitiki", "Sugar Imp", false);
    this.Story.KillQuest(7513, "stalagbite", "Balboa");
    this.Story.KillQuest(7514, "pirates", "Fishwing", false);
    this.Story.MapItemQuest(7515, "arcangrove", 7370);
    this.Story.MapItemQuest(7516, "thespan", 7371);
    if (!this.Story.QuestProgression(7517)) {
      if (!Core.CheckInventory(54728)) {
        Core.EnsureAccept(7518);
        Core.HuntMonster("portalmaze", "Time Wraith", "Time Fragment", 10);
        Bot.Wait.ForDrop(54728);
        Core.EnsureComplete(7518);
      }
      this.Story.ChainQuest(7517);
    }
    this.Story.MapItemQuest(7519, "brightfortress", 7372);
    if (!this.Story.QuestProgression(7520)) {
      Core.EnsureAccept(7520);
      Core.HuntMonster("brightfortress", "Brightscythe Reaver", "Kale", 4);
      Core.HuntMonster("brightfortress", "Brightscythe Reaver", "Quinoa", 4);
      Core.EnsureComplete(7520);
    }
    this.Story.MapItemQuest(7521, "borgars", 7373);
    this.Story.KillQuest(7522, "borgars", "Burglinster", false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Borgars();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
