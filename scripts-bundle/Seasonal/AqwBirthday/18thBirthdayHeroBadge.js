// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/AqwBirthday/18thBirthdayHeroBadge.cs
if (typeof Include === "function") Include("CoreStory.js");

var BirthdayHeroBadge = globalThis.BirthdayHeroBadge = class BirthdayHeroBadge {
  constructor() {
    this.badge = "Birthday Hero of DOOM";
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Badge();
    Core.SetOptions(false);
  }
  Badge() {
    if (Core.HasWebBadge(this.badge)) {
      Core.Logger(`Already have the ${this.badge} badge`);
      return;
    }
    Core.EquipClass(ClassType.Solo);
    if (!this.Story.QuestProgression(6554)) {
      Core.EnsureAccept(6554);
      Core.HuntMonster("birthday", "Birthday Cake", "Top Cherry", 1);
      Core.HuntMonster("birthday", "Birthday Cake", "Copper Knife", 1);
      Core.HuntMonster("birthday", "Birthday Cake", "Platinum Fork", 1);
      Core.HuntMonster("birthday", "Birthday Cake", "Gold Spoon", 1);
      Core.EnsureComplete(6554);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BirthdayHeroBadge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
