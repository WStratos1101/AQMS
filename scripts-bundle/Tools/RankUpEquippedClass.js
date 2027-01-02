// Transpiled by AQMS Roslyn AST Transpiler from Tools/RankUpEquippedClass.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var RankUpEquippedClass = globalThis.RankUpEquippedClass = class RankUpEquippedClass {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions(true);
    this.DoRankUpEquippedClass();
    Core.SetOptions(false);
  }
  DoRankUpEquippedClass() {
    if ((Bot.Player.CurrentClass != null)) {
      if ((Bot.Player.CurrentClassRank < 10)) {
        this.Adv.RankUpClass(Bot.Player.CurrentClass.Name);
      } else {
        Core.Logger(`${Bot.Player.CurrentClass.Name} is already at max rank.`);
      }
    } else {
      Core.Logger("No class is currently equipped.");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new RankUpEquippedClass();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
