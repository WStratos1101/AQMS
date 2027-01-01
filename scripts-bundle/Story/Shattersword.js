// Transpiled by AQMS Roslyn AST Transpiler from Story/Shattersword.cs
if (typeof Include === "function") Include("CoreStory.js");

var Shattersword = globalThis.Shattersword = class Shattersword {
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
    if (Core.isCompletedBefore(2690)) {
      return;
    }
    if (!Core.IsMember) {
      Core.Logger("Shattersword is a member-only storyline.");
      return;
    }
    this.Story.PreLoad(this);
    if (!Core.isCompletedBefore(2680)) {
      Core.Join("shattersword");
      if (!Core.isCompletedBefore(2680, false)) {
        Core.EnsureAccept(2680);
        Core.EnsureComplete(2680);
      }
      if (!Core.isCompletedBefore(2680, false)) {
        Core.Logger("King vs Beast [2680] did not complete. Shattersword cannot continue until this quest is unlocked.", true);
        return;
      }
    }
    if (!this.Story.QuestProgression(2681)) {
      Core.EnsureAccept(2681);
      Core.GetMapItem(1642, 4, "shattersword");
      Core.KillMonster("shattersword", "Enter", "Spawn", "Forest Imp", "Imp Removed", 5, false);
      Core.EnsureComplete(2681);
    }
    if (!this.Story.QuestProgression(2682)) {
      Core.EnsureAccept(2682);
      Core.KillMonster("shattersword", "r2", "Left", "Fallen Warrior", "Guards Slain", 4, false);
      Core.EnsureComplete(2682);
    }
    if (!this.Story.QuestProgression(2683)) {
      Core.EnsureAccept(2683);
      Core.KillMonster("shattersword", "r3", "Left", "Dark Fairy", "Faerie Defeated", 6, false);
      Core.KillMonster("shattersword", "r3", "Left", "Dark Fairy", "Taint Reduced", 5, false);
      Core.EnsureComplete(2683);
    }
    if (!this.Story.QuestProgression(2684)) {
      Core.EnsureAccept(2684);
      Core.KillMonster("shattersword", "r6", "Right", "Shattersword Prisoner", "Minions Slain", 6, false);
      Core.EnsureComplete(2684);
    }
    if (!this.Story.QuestProgression(2685)) {
      Core.EnsureAccept(2685);
      Core.GetMapItem(1643, 6, "shattersword");
      Core.GetMapItem(1644, 3, "shattersword");
      Core.GetMapItem(1645, 4, "shattersword");
      Core.KillMonster("shattersword", "r2", "Left", "Fallen Warrior", "Flint and Striker", false);
      Core.EnsureComplete(2685);
    }
    if (!this.Story.QuestProgression(2686)) {
      Core.EnsureAccept(2686);
      Core.KillMonster("shattersword", "r6", "Right", "Shattersword Prisoner", "Attackers Slain", 7, false);
      Core.EnsureComplete(2686);
    }
    if (!this.Story.QuestProgression(2691)) {
      Core.EnsureAccept(2691);
      Core.KillMonster("shattersword", "r3", "Left", "Dark Fairy", "Dark Spark", 25, false);
      Core.EnsureComplete(2691);
    }
    if (!this.Story.QuestProgression(2687)) {
      Core.EnsureAccept(2687);
      Core.KillMonster("shattersword", "r7", "Right", "Forest Elf", "Treewalker Sandals", false);
      Core.KillMonster("shattersword", "r7", "Right", "Forest Elf", "Rappelling Gear", false);
      Core.KillMonster("shattersword", "r7", "Right", "Forest Elf", "Sap-B-Gone", 3, false);
      Core.EnsureComplete(2687);
    }
    if (!this.Story.QuestProgression(2688)) {
      Core.EnsureAccept(2688);
      Core.KillMonster("shattersword", "Enter", "Spawn", "Forest Imp", "Imp Slain", 6, false);
      Core.EnsureComplete(2688);
    }
    if (!this.Story.QuestProgression(2689)) {
      Core.EnsureAccept(2689);
      Core.GetMapItem(1646, 7, "shattersword");
      Core.GetMapItem(1647, 7, "shattersword");
      Core.KillMonster("shattersword", "r6", "Right", "Shattersword Prisoner", "Guards Slain", 5, false);
      Core.EnsureComplete(2689);
    }
    if (!this.Story.QuestProgression(2690)) {
      Core.EnsureAccept(2690);
      Core.KillMonster("shattersword", "r11", "Left", "Graveclaw the Defiler", "Graveclaw Slain", false);
      Core.EnsureComplete(2690);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Shattersword();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
