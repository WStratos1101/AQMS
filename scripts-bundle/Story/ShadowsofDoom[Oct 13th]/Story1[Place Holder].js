// Transpiled by AQMS Roslyn AST Transpiler from Story/ShadowsofDoom[Oct 13th]/Story1[Place Holder].cs
if (typeof Include === "function") Include("CoreStory.js");

var Story1 = globalThis.Story1 = class Story1 {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.SagaName();
    Core.SetOptions(false);
  }
  SagaName() {
    if (Core.isCompletedBefore(0)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(0, "mapname", "MonsterName");
    this.Story.KillQuest(0, "mapname", ["Monstername", "Monstername"]);
    this.Story.MapItemQuest(0, "mapname", 1, 1);
    this.Story.MapItemQuest(0, "mapname", [0, 0, 0]);
    this.Story.ChainQuest(0);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Story1();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
