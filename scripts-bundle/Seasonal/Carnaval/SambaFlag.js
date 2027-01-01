// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Carnaval/SambaFlag.cs
if (typeof Include === "function") Include("CoreStory.js");

var SambasFlag = globalThis.SambasFlag = class SambasFlag {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.StoryLine();
    Core.SetOptions(false);
  }
  StoryLine() {
    if ((Core.isCompletedBefore(9115) || !Core.isSeasonalMapActive("Sambaflag"))) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(9110)) {
      Core.EnsureAccept(9110);
      Core.HuntMonster("bloodtusk", "Rhison", "Rhison Fur", 8);
      Core.HuntMonster("bloodtusk", "Jungle Vulture", "Vulture Feathers", 8);
      Core.EnsureComplete(9110);
    }
    if (!this.Story.QuestProgression(9111)) {
      Core.EnsureAccept(9111);
      Core.HuntMonster("dwarfhold", "Gemrald", "Gem Sequin", 8);
      Core.HuntMonster("dwarfhold", "Glow Worm", "Glowing Residue", 8);
      Core.EnsureComplete(9111);
    }
    if (!this.Story.QuestProgression(9112)) {
      Core.EnsureAccept(9112);
      Core.HuntMonster("fotia", "Femme Cult Worshiper", "Cult Veil", 8);
      Core.HuntMonster("fotia", "Fotia Spirit", "Fotia Spirit Dress", 8);
      Core.EnsureComplete(9112);
    }
    if (!this.Story.QuestProgression(9113)) {
      Core.EnsureAccept(9113);
      Core.HuntMonster("shipwreck", "Gilded Merdraconian", "Gilded Draconia Scale", 8);
      Core.HuntMonster("shipwreck", "Gilded Crystal Undead", "Gold Crystals", 8);
      Core.EnsureComplete(9113);
    }
    if (!this.Story.QuestProgression(9114)) {
      Core.EnsureAccept(9114);
      Core.HuntMonster("falguard", "Chaonslaught Cavalry", "Chaos Cavalry Defeated", 8);
      Core.HuntMonster("falguard", "Chaonslaught Caster", "Chaos Caster Defeated", 8);
      Core.EnsureComplete(9114);
    }
    if (!this.Story.QuestProgression(9115)) {
      Core.EnsureAccept(9115);
      Core.HuntMonster("sambaflag", "Flag Bearer", "Flag Standard", 1);
      Core.HuntMonster("sambaflag", "Master of Ceremonies", "Ceremony Feather", 1);
      Core.EnsureComplete(9115);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SambasFlag();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
