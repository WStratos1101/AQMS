// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Carnaval/Batista.cs
if (typeof Include === "function") Include("CoreStory.js");

var Batista = globalThis.Batista = class Batista {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Storyline();
    Core.SetOptions(false);
  }
  Storyline() {
    if ((Core.isCompletedBefore(2697) || !Core.isSeasonalMapActive("carnaval"))) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(2692)) {
      Core.EnsureAccept(2692);
      Core.GetMapItem(1674, 1, "carnaval");
      Core.HuntMonster("carnaval", "Mapinguari", "Mapinguari Foot", 1);
      Core.EnsureComplete(2692);
    }
    if (!this.Story.QuestProgression(2693)) {
      Core.EnsureAccept(2693);
      Core.HuntMonster("carnaval", "Mula Sem Cabe\u00E7a", "Mula Sem Cabe\u00E7a Defeated", 2);
      Core.HuntMonster("carnaval", "Mapinguari", "Mapinguari Defeated", 2);
      Core.HuntMonster("carnaval", "Cuco", "Cocu Defeated", 2);
      Core.HuntMonster("carnaval", "Boiuna", "Boi\u00FAna Defeated", 2);
      Core.HuntMonster("carnaval", "Mulher de Branco", "Mulher de Branco Defeated", 2);
      Core.EnsureComplete(2693);
    }
    this.Story.KillQuest(2694, "carnaval", "Boiuna");
    this.Story.KillQuest(2695, "carnaval", "Boiuna");
    if (!this.Story.QuestProgression(2696)) {
      Core.EnsureAccept(2696);
      Core.GetMapItem(1677, 5, "carnaval");
      Core.HuntMonster("carnaval", "Mulher de Branco", "Mulher de Branco\u0027s Hair", 1);
      Core.HuntMonster("carnaval", "Mula Sem Cabe\u00E7a", "Horse Tail Paint Brush", 1);
      Core.HuntMonster("carnaval", "Boiuna", "Boi\u00FAna Fangs", 2);
      Core.HuntMonster("carnaval", "Cuco", "Cuco\u0027s Claw", 1);
      Core.EnsureComplete(2696);
    }
    this.Story.KillQuest(2697, "carnaval", "Lobisomem");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Batista();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
