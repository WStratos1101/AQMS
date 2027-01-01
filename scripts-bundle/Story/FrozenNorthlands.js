// Transpiled by AQMS Roslyn AST Transpiler from Story/FrozenNorthlands.cs
if (typeof Include === "function") Include("CoreStory.js");

var FrozenNorthlands = globalThis.FrozenNorthlands = class FrozenNorthlands {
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
    if (!Core.IsMember) {
      Core.Logger("This is a member-only storyline.");
      return;
    }
    if (Core.isCompletedBefore(3638)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(3634)) {
      Core.EnsureAccept(3634);
      Core.HuntMonster("chaosnorth", "Chaotic Symbiote", "Symbiote Slain", 10);
      Core.HuntMonster("chaosnorth", "Chaorruption", "Chaorruption Cleansed", 10);
      Core.EnsureComplete(3634);
    }
    if (!this.Story.QuestProgression(3635)) {
      Core.EnsureAccept(3635);
      Core.HuntMonster("chaosnorth", "Chaorrupted Mage", "Chaos Magic Nullified", 13);
      Core.HuntMonster("chaosnorth", "Chaorrupted Mage", "Tempus Chaos Amulet");
      Core.HuntMonster("chaosnorth", "Chaorrupted Mage", "Book of Chaos and Flames");
      Core.EnsureComplete(3635);
    }
    if (!this.Story.QuestProgression(3636)) {
      Core.EnsureAccept(3636);
      Core.HuntMonster("chaosnorth", "Chaos Gemrald", "Shard of Chaos", 13);
      Core.EnsureComplete(3636);
    }
    if (!this.Story.QuestProgression(3637)) {
      Core.EnsureAccept(3637);
      Core.HuntMonster("chaosnorth", "Chaorruption", "Chaorrupted Tongue", 3);
      Core.HuntMonster("chaosnorth", "Chaos Sp-eye", "Chaos Eyes", 3);
      Core.HuntMonster("chaosnorth", "Chaorrupted Imp", "Imp Ears", 3);
      Core.HuntMonster("chaosnorth", "Chaorrupted Mage", "Mage Nose", 3);
      Core.EnsureComplete(3637);
    }
    this.Story.KillQuest(3638, "chaosnorth", "Chaorrupted Xan");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FrozenNorthlands();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
