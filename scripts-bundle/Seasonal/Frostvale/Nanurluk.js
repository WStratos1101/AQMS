// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Frostvale/Nanurluk.cs
if (typeof Include === "function") Include("CoreStory.js");

var Nanurluk = globalThis.Nanurluk = class Nanurluk {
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
    if ((Core.isCompletedBefore(10973) || !Core.isSeasonalMapActive("nanurluk"))) {
      return;
    }
    this.Story.PreLoad(this);
    let UseableMonsters = ["Nanurluk", "Ursice Ranger", "Ursice Warrior"];
    if (!this.Story.QuestProgression(10971)) {
      this.Story.KillQuest(10971, "nanurluk", UseableMonsters[2]);
    }
    if (!this.Story.QuestProgression(10972)) {
      this.Story.KillQuest(10972, "nanurluk", UseableMonsters[1]);
    }
    if (!this.Story.QuestProgression(10973)) {
      this.Story.KillQuest(10973, "nanurluk", UseableMonsters[0]);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Nanurluk();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
