// Transpiled by AQMS Roslyn AST Transpiler from Story/QuibbleHunt.cs
if (typeof Include === "function") Include("CoreStory.js");

var QuibbleHunt = globalThis.QuibbleHunt = class QuibbleHunt {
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
    if (Core.isCompletedBefore(5891)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(5878, "quibblehunt", "Void Larva");
    if (!this.Story.QuestProgression(5879)) {
      Core.EnsureAccept(5879);
      Core.HuntMonster("quibblehunt", "Aerodu Defense Machine", "Aerodux Crate", 6);
      Core.HuntMonster("quibblehunt", "Nimbo", "Ausome Package", 3);
      Core.EnsureComplete(5879);
    }
    this.Story.KillQuest(5880, "quibblehunt", "Void Elemental");
    this.Story.KillQuest(5881, "quibblehunt", "Entropy Dragon");
    this.Story.KillQuest(5882, "quibblehunt", "Void Elemental");
    if (!this.Story.QuestProgression(5883)) {
      Core.EnsureAccept(5883);
      Core.HuntMonster("quibblehunt", "Jimmy the Eye-Pod", "iChest", 3);
      Core.HuntMonster("quibblehunt", "Master Twang", "Combat Diploma", 1);
      Core.EnsureComplete(5883);
    }
    this.Story.KillQuest(5884, "quibblehunt", "Void Elemental");
    this.Story.KillQuest(5885, "quibblehunt", "RogueFiend");
    this.Story.KillQuest(5886, "quibblehunt", "Void Elemental");
    if (!this.Story.QuestProgression(5887)) {
      Core.EnsureAccept(5887);
      Core.HuntMonster("quibblehunt", "Braken Tentacle", "Soggy Note", 1);
      Core.HuntMonster("quibblehunt", "Jellyfish", "Nautican ShellCase", 8);
      Core.HuntMonster("quibblehunt", "Braken Tentacle", "Coral Capsule", 5);
      Core.EnsureComplete(5887);
    }
    this.Story.KillQuest(5888, "quibblehunt", "Void Elemental");
    this.Story.MapItemQuest(5889, "quibblehunt", 5311);
    this.Story.KillQuest(5890, "quibblehunt", "Clawg");
    this.Story.KillQuest(5891, "quibblehunt", "Dricken");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new QuibbleHunt();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
