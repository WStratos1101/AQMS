// Transpiled by AQMS Roslyn AST Transpiler from Story/Legion/DageChallengeStory.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("Story/Legion/SevenCircles(War).js");
if (typeof Include === "function") Include("Legion/HeadOfTheLegionBeast.js");

var DageChallengeStory = globalThis.DageChallengeStory = class DageChallengeStory {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  get HOTLB() { return __singleton("HeadoftheLegionBeast"); }
  set HOTLB(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DageChallengeQuests();
    Core.SetOptions(false);
  }
  DageChallengeQuests() {
    if (Core.isCompletedBefore(8546)) {
      return;
    }
    this.Story.PreLoad(this);
    Core.AddDrop("Underworld Medal", "Underworld Laurel", "Underworld Accolade");
    if (!this.Story.QuestProgression(8544)) {
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(8544);
      Core.HuntMonster("Dage", "Dage the Evil", "Dage Dueled", true);
      Core.EnsureComplete(8544);
      Bot.Wait.ForPickup("Underworld Laurel");
    }
    if (!this.Story.QuestProgression(8545)) {
      Core.AddDrop("Underworld Medal", "Souls of Heresy", "Dage\u0027s Favor");
      Core.EquipClass(ClassType.Farm);
      Core.EnsureAccept(8545);
      if (!Core.CheckInventory("Dage\u0027s Favor", 200)) {
        Core.HuntMonster("underworld", "Dark Makai", "Dage\u0027s Favor", 200, false);
      }
      this.Legion.ObsidianRock(10);
      this.HOTLB.SoulsHeresy(30);
      Core.EnsureComplete(8545);
      Bot.Wait.ForPickup("Underworld Medal");
    }
    if (!this.Story.QuestProgression(8546)) {
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(8546);
      Core.HuntMonster("legionarena", "Legion Fiend Rider", "Fiend Rider\u0027s Approval");
      Core.HuntMonster("frozenlair", "Lich Lord", "Lich Lord\u0027s Approval");
      Core.HuntMonster("dagefortress", "Grrrberus", "Grrrberus\u0027s Grr Grrr");
      Core.EnsureComplete(8546);
      Bot.Wait.ForPickup("Underworld Accolade");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DageChallengeStory();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
