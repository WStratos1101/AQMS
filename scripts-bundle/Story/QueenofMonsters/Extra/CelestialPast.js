// Transpiled by AQMS Roslyn AST Transpiler from Story/QueenofMonsters/Extra/CelestialPast.cs
if (typeof Include === "function") Include("CoreStory.js");

var CelestialPast = globalThis.CelestialPast = class CelestialPast {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.CompleteCeletialPast();
    Core.SetOptions(false);
  }
  CompleteCeletialPast() {
    if (Core.isCompletedBefore(7681)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(7674)) {
      Core.EnsureAccept(7674);
      Core.HuntMonster("celestialpast", "Blessed Deer", "Leaf of Visibility", 1);
      Core.HuntMonster("celestialpast", "Blessed Bear", "Root of Clarity", 1);
      Core.HuntMonster("celestialpast", "Blessed Centaur", "Spice of Direction", 1);
      Core.HuntMonster("celestialpast", "Blessed Hydra", "Broth", 1);
      Core.EnsureComplete(7674);
    }
    if (!this.Story.QuestProgression(7675)) {
      Core.EnsureAccept(7675);
      Core.GetMapItem(7592, 1, "CelestialPast");
      Core.HuntMonster("celestialpast", "Blessed Deer", "Beasts Cleared", 5);
      Core.EnsureComplete(7675);
    }
    if (!this.Story.QuestProgression(7676)) {
      Core.EnsureAccept(7676);
      Core.GetMapItem(7593, 1, "CelestialPast");
      Core.HuntMonster("celestialpast", "Blessed Deer", "Beasts Defeated", 7);
      Core.EnsureComplete(7676);
    }
    if (!this.Story.QuestProgression(7677)) {
      Core.EnsureAccept(7677);
      Core.GetMapItem(7594, 1, "CelestialPast");
      Core.HuntMonster("celestialpast", "Blessed Deer", "Horn of Blessed Gold", 1);
      Core.HuntMonster("celestialpast", "Blessed Centaur", "Tail of Blessed Centaur", 1);
      Core.HuntMonster("celestialpast", "Blessed Hydra", "Blessed Green Water", 1);
      Core.HuntMonster("celestialpast", "Blessed Bear", "Blessed Bear Claw", 1);
      Core.EnsureComplete(7677);
    }
    if (!this.Story.QuestProgression(7678)) {
      Core.EnsureAccept(7678);
      Core.GetMapItem(7595, 1, "CelestialPast");
      Core.HuntMonster("celestialpast", "Well Guardian", "Well Guardian Defeated", 1);
      Core.EnsureComplete(7678);
    }
    this.Story.KillQuest(7679, "CelestialPast", "Infernal Soldier");
    this.Story.KillQuest(7680, "CelestialPast", "Infernal Soldier");
    if (!this.Story.QuestProgression(7681)) {
      Core.EnsureAccept(7681);
      while ((!Bot.ShouldStop() && !Bot.TempInv.Contains(56077))) {
        if ((Bot.Map.Name() !== "CelestialPast")) {
          Core.Join("CelestialPast");
        }
        if ((Bot.Player.Cell() !== "r11a")) {
          Core.Jump("r11a", "Left");
        }
        if (!Bot.Player.InCombat()) {
          Bot.Combat.Attack("*");
        }
        Bot.Sleep(500);
        if (Bot.TempInv.Contains(56077)) {
          Core.JumpWait();
          break;
        }
      }
      Core.EnsureComplete(7681);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CelestialPast();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
