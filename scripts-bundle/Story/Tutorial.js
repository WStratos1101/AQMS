// Transpiled by AQMS Roslyn AST Transpiler from Story/Tutorial.cs

var Tutorial = globalThis.Tutorial = class Tutorial {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.Badges();
    Core.SetOptions(false);
  }
  Badges() {
    if (Core.HasAchievement(31)) {
      return;
    }
    let achievements = ["Combat", "Interact", "Quest", "Skill", "Shop", "Enhance", "Rest", "World", "Emotes", "Travel"];
    Core.Logger("Doing \u0060Tutorial Badges\u0060 to look a bit more \u0022~legit~\u0022.");
    Core.Join("oaklore");
    for (let i = 0; (i < achievements.length); i++) {
      let achievement = achievements[i];
      if (Core.HasAchievement((22 + i))) {
        Core.Logger(`Achievement: ${achievement}, Status: ${((Core.HasAchievement((22 + i)) ? "\u2705" : "\u274C"))}`);
      }
      Core.SetAchievement((22 + i));
      Bot.Wait.ForActionCooldown(GameActions.DoIA);
      Core.Sleep(1500);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Tutorial();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
