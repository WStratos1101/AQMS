// Transpiled by AQMS Roslyn AST Transpiler from Story/MustyCave.cs
if (typeof Include === "function") Include("CoreStory.js");

var MustyCave = globalThis.MustyCave = class MustyCave {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Storyline();
    Core.SetOptions(false);
  }
  Storyline() {
    if (Core.isCompletedBefore(7049)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(7034, "redfurvalley", "Guard Drone");
    this.Story.KillQuest(7035, "redfurvalley", "Harvester Drone");
    this.Story.KillQuest(7036, "redfurvalley", "Spy Drone");
    this.Story.BuyQuest(7037, "nibbleon", 1553, "Makai-Sun");
    this.Story.MapItemQuest(7038, "mustycave", 6588);
    if (!this.Story.QuestProgression(7039)) {
      Core.EnsureAccept(7039);
      Core.GetMapItem(6589, 1, "mustycave");
      Core.HuntMonster("mustycave", "Guard Drone", "Twilly\u0027s Cage Code", 1);
      Core.EnsureComplete(7039);
    }
    this.Story.MapItemQuest(7040, "mustycave", 6590, 6);
    this.Story.KillQuest(7041, "mustycave", "Harvester Drone");
    this.Story.KillQuest(7042, "mustycave", "Spy Drone");
    this.Story.KillQuest(7043, "nibbleon", "Void Mage");
    this.Story.MapItemQuest(7044, "mustycave", [6591, 6592, 6593, 6594]);
    this.Story.KillQuest(7045, "mustycave", "Guard Drone");
    this.Story.KillQuest(7046, "mustycave", "Guard Drone");
    this.Story.MapItemQuest(7047, "mustycave", 6595);
    this.Story.KillQuest(7048, "mustycave", "Mogdring");
    if (!this.Story.QuestProgression(7049)) {
      Core.EnsureAccept(7049);
      Core.HuntMonster("mustycave", "Mogdring", "Golden Gear", 5, false);
      Core.HuntMonster("mustycave", "Spy Drone", "Aura Core", 25, false);
      Core.HuntMonster("mustycave", "Guard Drone", "Dimension Stabilizer", 35, false);
      Core.EnsureComplete(7049);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MustyCave();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
