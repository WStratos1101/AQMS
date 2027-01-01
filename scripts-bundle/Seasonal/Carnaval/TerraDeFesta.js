// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Carnaval/TerraDeFesta.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/Carnaval/Batista.js");

var TerraDeFesta = globalThis.TerraDeFesta = class TerraDeFesta {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Bat() { return __singleton("Batista"); }
  set Bat(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Storyline();
    Core.SetOptions(false);
  }
  Storyline() {
    if ((Core.isCompletedBefore(3392) || !Core.isSeasonalMapActive("terradefesta"))) {
      return;
    }
    this.Bat.Storyline();
    this.Story.PreLoad(this);
    this.Story.KillQuest(3398, "carnaval", "Cuco");
    this.Story.KillQuest(3382, "carnaval", "Cuco");
    this.Story.KillQuest(3383, "terradefesta", "GreenRat");
    if (!this.Story.QuestProgression(3384)) {
      Core.EnsureAccept(3384);
      Core.HuntMonster("terradefesta", "Crow", "Scrap of Fabric", 4);
      Core.HuntMonster("terradefesta", "Crow", "Bundle of Straw", 4);
      Core.EnsureComplete(3384);
    }
    this.Story.KillQuest(3385, "carnaval", "Mulher de Branco");
    if (!this.Story.QuestProgression(3386)) {
      Core.EnsureAccept(3386);
      Core.HuntMonster("terradefesta", "Voodoo Doll", "Feathered Topknot", 4);
      Core.HuntMonster("terradefesta", "Voodoo Doll", "Little Cloth Bodies", 4);
      Core.HuntMonster("terradefesta", "Voodoo Doll", "Straw Stuffing", 4);
      Core.HuntMonster("terradefesta", "Voodoo Doll", "Skully Head", 4);
      Core.EnsureComplete(3386);
    }
    if (!this.Story.QuestProgression(3387)) {
      Core.EnsureAccept(3387);
      Core.HuntMonster("terradefesta", "Party Zombie", "Seriously Bad Mojo", 1);
      Core.HuntMonster("terradefesta", "Party Zombie", "A Dramatic Flair", 1);
      Core.HuntMonster("terradefesta", "Party Zombie", "The Smell Of Death", 1);
      Core.HuntMonster("terradefesta", "Party Zombie", "Distinctive Talisman", 1);
      Core.EnsureComplete(3387);
    }
    this.Story.KillQuest(3388, "terradefesta", "GreenRat");
    this.Story.KillQuest(3389, "terradefesta", "Crow");
    this.Story.KillQuest(3390, "terradefesta", "Dancing Zombie");
    if (!this.Story.QuestProgression(3391)) {
      Core.EnsureAccept(3391);
      Core.HuntMonster("terradefesta", "GreenRat", "Rat Guts", 4);
      Core.HuntMonster("terradefesta", "Crow", "Crow Entrails", 4);
      Core.EnsureComplete(3391);
    }
    this.Story.KillQuest(3392, "terradefesta", "Baron Sunday");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TerraDeFesta();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
