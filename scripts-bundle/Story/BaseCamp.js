// Transpiled by AQMS Roslyn AST Transpiler from Story/BaseCamp.cs
if (typeof Include === "function") Include("CoreStory.js");

var BaseCamp = globalThis.BaseCamp = class BaseCamp {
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
    if (Core.isCompletedBefore(10273)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(10270)) {
      Core.EnsureAccept(10270);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("cornelis", "Gargoyle", "Portal Bricks", 25);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("cornelis", "Stone Golem", "Support Pillars", 4);
      Core.HuntMonster("faerie", "Cyclops Warlord", "Magelight", 4);
      Core.EnsureComplete(10270);
    }
    if (!this.Story.QuestProgression(10271)) {
      Core.EnsureAccept(10271);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("dwarfhold", "Gemrald", "Magic Rocks", 8);
      Core.HuntMonster("crashsite", "Mithril Man", "Power Cable");
      Core.HuntMonster("crashsite", "ProtoSartorium", "75-inch Ultra-thin 144hz 1ms LED Display");
      Core.HuntMonster("digitalmaintown", "8-bit Lionfang", "1080x1920 JPEG of Battleon");
      Core.EnsureComplete(10271);
    }
    if (!this.Story.QuestProgression(10272)) {
      Core.EnsureAccept(10272);
      Core.HuntMonster("orctown", "General Porkon", "Burlap Sack");
      Core.HuntMonster("ubear", "Honey Glob", "Lifetime Subscription to Ubear");
      Core.HuntMonster("chaoslab", "Chaorrupted Moglin", "Chauffeur Moglin");
      this.Story.BuyQuest(10272, "arcangrove", 211, "Potion of Sleeping", 15);
    }
    if (!this.Story.QuestProgression(10273)) {
      Core.EnsureAccept(10273);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("swordhavenbridge", "Slime", "Nontoxic Children\u0027s Glue");
      Core.HuntMonster("farm", "Scarecrow", "Unused Popsicle Sticks", 10);
      Core.HuntMonster("boxes", "Sneeviltron", "Clear Tape");
      Core.EnsureComplete(10273);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BaseCamp();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
