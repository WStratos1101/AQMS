// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Carnaval/Firebird.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/Carnaval/Batista.js");
if (typeof Include === "function") Include("Seasonal/Carnaval/TerraDeFesta.js");

var Firebird = globalThis.Firebird = class Firebird {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get TDF() { return __singleton("TerraDeFesta"); }
  set TDF(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Storyline();
    Core.SetOptions(false);
  }
  Storyline() {
    if ((Core.isCompletedBefore(5721) || !Core.isSeasonalMapActive("firebird"))) {
      return;
    }
    this.TDF.Storyline();
    this.Story.PreLoad(this);
    this.Story.KillQuest(5711, "firebird", "Flaming Dancer");
    this.Story.KillQuest(5712, "firebird", "Lantern");
    if (!this.Story.QuestProgression(5713)) {
      Core.EnsureAccept(5713);
      Core.HuntMonster("terradefesta", "GreenRat", "Green Fur", 8);
      Core.HuntMonster("terradefesta", "Crow", "Crow Egg", 5);
      Core.HuntMonster("terradefesta", "Baron Sunday", "Voodoo Dust", 1);
      Core.EnsureComplete(5713);
    }
    if (!this.Story.QuestProgression(5714)) {
      Core.EnsureAccept(5714);
      Core.HuntMonster("firebird", "Fire Elemental", "Elemental Out", 6);
      Core.HuntMonster("firebird", "Phoenix", "Phoenix Out", 6);
      Core.EnsureComplete(5714);
    }
    this.Story.MapItemQuest(5715, "firebird", 5156, 10);
    this.Story.KillQuest(5716, "firebird", "Flame Imp");
    this.Story.MapItemQuest(5717, "firebird", 5157);
    if (!this.Story.QuestProgression(5718)) {
      Core.EnsureAccept(5718);
      Core.HuntMonster("carnaval", "Mulher de Branco", "Fireproof Hide", 5);
      Core.HuntMonster("carnaval", "Boiuna", "Black Scales", 7);
      Core.EnsureComplete(5718);
    }
    this.Story.KillQuest(5719, "firebird", "Belo Passaro");
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(5721, "firebird", "Ultra Belo");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Firebird();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
