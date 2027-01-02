// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/HerosHeartDay/YguasuFalls.cs
if (typeof Include === "function") Include("CoreStory.js");

var YguasuFalls = globalThis.YguasuFalls = class YguasuFalls {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DoStory();
    Core.SetOptions(false);
  }
  DoStory() {
    if ((Core.isCompletedBefore(9587) || !Core.isSeasonalMapActive("yguasu"))) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(9580, "yguasu", "Boiuna");
    this.Story.KillQuest(9581, "yguasu", "Harpy Dancer");
    this.Story.MapItemQuest(9582, "yguasu", 12688);
    this.Story.KillQuest(9582, "yguasu", "Lovely Mask");
    this.Story.KillQuest(9583, "yguasu", ["Boiuna", "Harpy Dancer"]);
    this.Story.KillQuest(9584, "yguasu", "Lobisomen");
    this.Story.MapItemQuest(9585, "yguasu", 12689);
    this.Story.KillQuest(9585, "yguasu", "Boiuna");
    this.Story.MapItemQuest(9586, "yguasu", 12690);
    this.Story.KillQuest(9586, "yguasu", "Lobisomen");
    this.Story.KillQuest(9587, "yguasu", "M\u0027Boi");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new YguasuFalls();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
