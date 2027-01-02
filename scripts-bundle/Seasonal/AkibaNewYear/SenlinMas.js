// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/AkibaNewYear/SenlinMas.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");

var SenlinMas = globalThis.SenlinMas = class SenlinMas {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Storyline();
    Core.SetOptions(false);
  }
  Storyline() {
    if ((Core.isCompletedBefore(3335) || !Core.isSeasonalMapActive("akibacny"))) {
      return;
    }
    this.Story.PreLoad(this);
    this.Farm.Experience(50);
    Core.EquipClass(ClassType.Farm);
    this.Story.KillQuest(3321, "yokairiver", "Kappa Ninja");
    this.Story.KillQuest(3322, "akibacny", ["Xingzhi", "Lingzhi"]);
    this.Story.KillQuest(3323, "akibacny", "Lingzhi");
    this.Story.KillQuest(3324, "pines", "Red Shell Turtle");
    this.Story.MapItemQuest(3325, "akibacny", 2448, 6);
    this.Story.KillQuest(3326, "pines", "Pine Troll");
    this.Story.KillQuest(3327, "farm", "Treeant");
    this.Story.KillQuest(3328, "faerie", "Chainsaw Sneevil");
    this.Story.KillQuest(3329, "akibacny", "Lingzhi");
    this.Story.KillQuest(3330, "akibacny", "Lingzhi");
    this.Story.MapItemQuest(3331, "akibacny", 2449, 1);
    this.Story.KillQuest(3332, "akibacny", "Lingzhi");
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(3333, "akibacny", "Yaomo");
    Core.EquipClass(ClassType.Farm);
    this.Story.KillQuest(3334, "akibacny", "Lingzhi");
    this.Story.KillQuest(3335, "akibacny", "Xingzhi");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SenlinMas();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
