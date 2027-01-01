// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/GrimNecromancer[600kAC].cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var GrimNecromancer = globalThis.GrimNecromancer = class GrimNecromancer {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetGN();
    Core.SetOptions(false);
  }
  GetGN(rankUpClass = true) {
    if (Core.CheckInventory(45848)) {
      return;
    }
    if (!Core.HasAchievement(29, "ip14")) {
      Core.Logger("This class requires you to have 600,000 ACs badge.");
      return;
    }
    this.Adv.BuyItem("whitemap", 1649, "Grim Necromancer");
    if (!this.Story.QuestProgression(6924)) {
      Core.EnsureAccept(6924);
      Core.HuntMonster("bonecastle", "Vaden", "Vaden Invited");
      Core.HuntMonster("graveyard", "Big Jack Sprat", "Big Jack Sprat Invited");
      Core.HuntMonster("thespan", "Moglin Ghost", "Moglin Ghost Invited");
      Core.EnsureComplete(6924);
    }
    if (!this.Story.QuestProgression(6925)) {
      Core.EnsureAccept(6925);
      this.Adv.BuyItem("sandsea", 245, "Cuppycake", 25);
      this.Adv.BuyItem("vendorbooths", 659, "Strawberry Frog Cookie");
      Core.HuntMonster("baconcatlair", "Ice Cream Shark", "Ice Cream Shark Defeated", 5);
      Core.EnsureComplete(6925);
    }
    this.Story.KillQuest(6926, "vordredboss", "Vordred");
    if (!this.Story.QuestProgression(6927)) {
      Core.EnsureAccept(6927);
      Core.AddDrop(45848, 48785);
      Core.EquipClass(ClassType.Farm);
      Core.RegisterQuests(6928);
      while ((!Bot.ShouldStop() && !Core.CheckInventory(48785, 50))) {
        Core.HuntMonster("citadel", "Grizzly Bear", "Grizzly Bear Captured", 3);
        Core.HuntMonster("battlegroundb", "Polar Bear", "Polar Bear Captured", 3);
        Core.HuntMonster("huntersmoon", "Eclipsed One", "Eclipsed One Captured", 3);
        Bot.Wait.ForPickup(48785);
      }
      Core.CancelRegisteredQuests();
      Core.EnsureComplete(6927);
    }
    if (rankUpClass) {
      this.Adv.RankUpClass("Grim Necromancer");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GrimNecromancer();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
