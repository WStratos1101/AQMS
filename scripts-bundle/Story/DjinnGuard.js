// Transpiled by AQMS Roslyn AST Transpiler from Story/DjinnGuard.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/DjinnGate.js");

var DjinnGuard = globalThis.DjinnGuard = class DjinnGuard {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get DjinnGateStory() { return __singleton("DjinnGateStory"); }
  set DjinnGateStory(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.CompleteDjinnGuard();
    Core.SetOptions(false);
  }
  CompleteDjinnGuard() {
    this.DjinnGateStory.DjinnGate();
    if (Core.isCompletedBefore(6274)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(6270, "DjinnGuard", "Jaan al Bahar");
    this.Story.KillQuest(6271, "DjinnGuard", "Jaan al Hawa");
    this.Story.KillQuest(6272, "DjinnGuard", "Jaan al Ard");
    this.Story.KillQuest(6273, "DjinnGuard", "Jaan al Nair");
    this.Story.KillQuest(6274, "DjinnGuard", "Image of Crulon");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DjinnGuard();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
