// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/Enforcer.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");

var Enforcer = globalThis.Enforcer = class Enforcer {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.GetClass();
    Core.SetOptions(false);
  }
  GetClass(rankUpClass = true) {
    if (Core.CheckInventory("Enforcer")) {
      Core.Logger("You already own Enforcer class.");
      return;
    }
    Core.AddDrop("Enforcer");
    this.Story.KillQuest(122, "crashsite", "Dwakel Blaster");
    this.Story.KillQuest(123, "crashsite", "Dwakel Blaster");
    this.Story.KillQuest(124, "crashsite", "Dwakel Blaster");
    this.Story.KillQuest(125, "crashsite", "Mithril Man");
    this.Story.KillQuest(126, "crashsite", "ProtoSartorium");
    if (rankUpClass) {
      this.Adv.RankUpClass("Enforcer");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Enforcer();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
