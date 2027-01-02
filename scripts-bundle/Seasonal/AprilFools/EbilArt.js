// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/AprilFools/EbilArt.cs
if (typeof Include === "function") Include("CoreStory.js");

var EbilArt = globalThis.EbilArt = class EbilArt {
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
    if ((Core.isCompletedBefore(9659) || !Core.isSeasonalMapActive("ebilart"))) {
      return;
    }
    this.Story.PreLoad(this);
    Core.EquipClass(ClassType.Farm);
    this.Story.KillQuest(9650, "ebilart", "GorillAIphant");
    this.Story.MapItemQuest(9651, "ebilart", [12874, 12875]);
    this.Story.KillQuest(9652, "ebilart", "AI Clones");
    this.Story.MapItemQuest(9653, "ebilart", 12876, 4);
    this.Story.KillQuest(9654, "ebilart", "UNUNSkellingdens");
    this.Story.MapItemQuest(9655, "ebilart", [12877, 12878]);
    this.Story.KillQuest(9656, "ebilart", "Fish");
    this.Story.MapItemQuest(9657, "ebilart", [12879, 12880]);
    this.Story.KillQuest(9658, "ebilart", ["Fish", "UNUNSkellingdens"]);
    if (!Core.isCompletedBefore(9659)) {
      Core.EquipClass(ClassType.Solo);
      this.Story.KillQuest(9659, "ebilart", "Ebil AI Blender");
      Core.EquipClass(ClassType.Farm);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EbilArt();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
