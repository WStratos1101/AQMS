// Transpiled by AQMS Roslyn AST Transpiler from Story/Eden.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Story/Shinkansen.js");

var Eden = globalThis.Eden = class Eden {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Shin() { return __singleton("Shinkansen"); }
  set Shin(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.StoryLine();
    Core.SetOptions(false);
  }
  StoryLine() {
    if (Core.isCompletedBefore(8801)) {
      return;
    }
    this.Shin.Storyline();
    this.Story.PreLoad(this);
    this.Story.KillQuest(8795, "eden", "Harmless Choir");
    if (!this.Story.QuestProgression(8796)) {
      Core.EnsureAccept(8796);
      Core.HuntMonster("eden", "Cosplayer", "Pictures Taken", 6);
      Core.HuntMonster("eden", "Klawaii Machine", "Prize Won");
      Core.EnsureComplete(8796);
    }
    if (!this.Story.QuestProgression(8797)) {
      Core.EnsureAccept(8797);
      Core.HuntMonster("eden", "SalaryMan", "KotaMart Samples", 3);
      Core.HuntMonster("eden", "SalaryMan", "Salarymen Politely Mugged", 6);
      Core.EnsureComplete(8797);
    }
    if (!this.Story.QuestProgression(8798)) {
      Core.EnsureAccept(8798);
      this.Story.MapItemQuest(8798, "eden", 10448, 5);
      Core.HuntMonster("eden", "SalaryMan Anomaly", "Salarymen Anomalies Slain", 7);
      Core.HuntMonster("eden", "Cosplayer Anomaly", "Cosplayer Anomalies Slain", 7);
      Core.HuntMonster("eden", "Police Anomaly", "Police Anomalies Slain", 7);
      Core.EnsureComplete(8798);
    }
    this.Story.KillQuest(8799, "eden", "CRC Power Armor");
    if (!this.Story.QuestProgression(8800)) {
      Core.EnsureAccept(8800);
      Core.GetMapItem(10449, 3, "eden");
      Core.HuntMonster("eden", "Yokaified Experiment 1", "Anomaly Slain", 6);
      Core.EnsureComplete(8800);
    }
    this.Story.KillQuest(8801, "eden", "Major Anomaly");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Eden();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
