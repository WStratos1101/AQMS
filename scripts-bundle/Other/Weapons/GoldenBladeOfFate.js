// Transpiled by AQMS Roslyn AST Transpiler from Other/Weapons/GoldenBladeOfFate.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");

var GoldenBladeOfFate = globalThis.GoldenBladeOfFate = class GoldenBladeOfFate {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetGBoF();
    Core.SetOptions(false);
  }
  GetGBoF() {
    if (Core.CheckInventory("Golden Blade of Fate")) {
      return;
    }
    this.Story.PreLoad(this);
    if (!Core.CheckInventory("Golden Blade of Fate")) {
      Core.Logger("Doing for the Golden Blade of Fate");
      if (!Core.isCompletedBefore(5679)) {
        this.Story.KillQuest(5669, "tutor", "Horc Tutor Trainer");
        this.Story.KillQuest(5670, "prison", "Piggy Drake");
        this.Story.KillQuest(5671, "lavarun", "Phedra");
        this.Story.KillQuest(5672, "chaoscrypt", "Chaorrupted Armor");
        this.Story.KillQuest(5673, "j6", "Sketchy Frogzard");
        this.Story.MapItemQuest(5674, "orcpath", 5143, 3);
        this.Story.KillQuest(5675, "lair", "Red Dragon");
        this.Story.MapItemQuest(5676, "well", 5144);
        this.Story.KillQuest(5677, "cellar", "GreenRat");
        if (!this.Story.QuestProgression(5678)) {
          Core.EnsureAccept(5678);
          if (!Core.CheckInventory(38354)) {
            Core.HuntMonster("sepulchure", "Dark Sepulchure", "Dark Spirit");
          }
          Core.EnsureComplete(5678);
        }
      }
      Core.EnsureAccept(5679);
      Core.GetMapItem(5145, 1, "yulgar");
      Core.EnsureComplete(5679);
      Bot.Wait.ForPickup("Golden Blade of Fate");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GoldenBladeOfFate();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
