// Transpiled by AQMS Roslyn AST Transpiler from Story/LordsofChaos/ChoasFinaleBonus[Mem]/PyramidofPain[Mem].cs
if (typeof Include === "function") Include("CoreStory.js");

var PyramidofPain = globalThis.PyramidofPain = class PyramidofPain {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.PyramidofPain_Line();
    Core.SetOptions(false);
  }
  PyramidofPain_Line() {
    if (Core.isCompletedBefore(3659)) {
      return;
    }
    if (!Core.IsMember) {
      Core.Logger("You need to be a member for complete this questline.");
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(3640)) {
      Core.EnsureAccept(3640);
      Core.HuntMonster("pyramidpain", "Cactus Creeper ", "Cup of Cactus Water", 5);
      Core.HuntMonster("pyramidpain", "Golden Scarab ", "Slab of Scarab Meat", 3);
      Core.EnsureComplete(3640);
    }
    this.Story.KillQuest(3641, "pyramidpain", "Pyramid Vase");
    this.Story.KillQuest(3642, "pyramidpain", "Cactus Creeper ");
    this.Story.KillQuest(3643, "pyramidpain", "Golden Scarab ");
    if (!this.Story.QuestProgression(3644)) {
      Core.EnsureAccept(3644);
      Core.HuntMonster("pyramidpain", "Cactus Creeper ", "Additional Cup of Cactus Water", 5);
      Core.HuntMonster("pyramidpain", "Golden Scarab ", "Stored Slab of Scarab Meat", 6);
      Core.EnsureComplete(3644);
    }
    this.Story.KillQuest(3645, "pyramidpain", "Sandshark ");
    this.Story.KillQuest(3646, "pyramidpain", "Kalestri Worshipper ");
    this.Story.MapItemQuest(3647, "pyramidpain", 2758, 7);
    this.Story.KillQuest(3648, "pyramidpain", "Tomb Robber ");
    this.Story.KillQuest(3649, "pyramidpain", "Sandshark ");
    this.Story.KillQuest(3650, "pyramidpain", "Pyramid Vase");
    if (!this.Story.QuestProgression(3651)) {
      Core.EnsureAccept(3651);
      Core.HuntMonster("pyramidpain", "Cactus Creeper ", "Cacti Cut", 7);
      Core.HuntMonster("pyramidpain", "Golden Scarab ", "Scarab Squashed", 5);
      Core.EnsureComplete(3651);
    }
    this.Story.MapItemQuest(3652, "pyramidpain", 2770, 13);
    this.Story.KillQuest(3653, "pyramidpain", "Kalestri Worshipper ");
    this.Story.KillQuest(3655, "pyramidpain", "Golden Scarab ");
    this.Story.KillQuest(3654, "pyramidpain", "Golden Scarab ");
    this.Story.KillQuest(3656, "pyramidpain", "Chaorrupted Robber ");
    this.Story.KillQuest(3657, "pyramidpain", "Kalestri Worshipper ");
    this.Story.KillQuest(3658, "pyramidpain", "Pyramid Vase");
    this.Story.KillQuest(3659, "pyramidpain", "Viridi");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new PyramidofPain();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
