// Transpiled by AQMS Roslyn AST Transpiler from Story/Nation/Tercessuinotlim.cs
if (typeof Include === "function") Include("CoreStory.js");

var Tercessuinotlim = globalThis.Tercessuinotlim = class Tercessuinotlim {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.JadziaQuests();
    Core.SetOptions(false);
  }
  JadziaQuests() {
    if (Core.isCompletedBefore(8474)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(8469)) {
      Core.EnsureAccept(8469);
      Core.HuntMonster("Tercessuinotlim", "Dark Makai", "Makai Captured", 15);
      Core.HuntMonster("ChaosLab", "Chaorrupted Moglin", "Chaorrupted Mutation", 5);
      Core.HuntMonster("RedDeath", "RedDeath Moglin", "RedDeath Mutation", 5);
      Core.HuntMonster("RedDeath", "Swamp Wraith", "Wraith Mutation", 5);
      Core.EnsureComplete(8469);
    }
    if (!this.Story.QuestProgression(8470)) {
      Core.EnsureAccept(8470);
      Core.HuntMonster("Underworld", "Revontheus", "Revontheus Reviewed");
      Core.HuntMonster("Underworld", "Bloodfiend", "Bloodfiend Browbeaten", 20);
      Core.HuntMonster("Underworld", "Dreadfiend of Nulgath", "Dreadfiend Disciplined", 20);
      Core.HuntMonster("Underworld", "Dilligas", "Dilligas Demoted");
      Core.HuntMonster("Underworld", "Klunk", "Klunk Kriticized");
      Core.EnsureComplete(8470);
    }
    if (!this.Story.QuestProgression(8471)) {
      Core.EnsureAccept(8471);
      Core.HuntMonster("Pastelia", "Chaos Queen Beleen", "Insanely Pink Energy");
      Core.HuntMonster("Pastelia", "Happy Cloud", "Fluffy Pink Energy", 7);
      Core.HuntMonster("Pastelia", "Cutie Makai", "Cutsey Pink Energy", 8);
      Core.HuntMonster("SewerPink", "Cutie Grumbley", "Slimy Pink Energy", 5);
      Core.EnsureComplete(8471);
    }
    if (!this.Story.QuestProgression(8472)) {
      Core.EnsureAccept(8472);
      Core.HuntMonster("Fiendshard", "Dirtlicker", "Dirtlicker\u0027s Dignity Decimated");
      Core.HuntMonster("citadel", "Death\u0027s Head", "Death\u0027s Head Demolished");
      Core.HuntMonster("ShadowBlast", "CaesarisTheDark", "Shadowblaster Shamed", 10);
      Core.HuntMonster("QuibbleHunt", "Skew", "Skew Straightened Out");
      Core.HuntMonster("ShadowBlast", "Crag and Bamboozle", "Crag and Bamboozle Cowering");
      Core.HuntMonster("ShadowBlast", "Grimlord Boss", "Grimlord Left Groveling");
      Core.HuntMonster("tercessuinotlim", "Void Monk", "Void Warrior Vanquished", 10);
      Core.EnsureComplete(8472);
    }
    if (!this.Story.QuestProgression(8473)) {
      Core.EnsureAccept(8473);
      Core.KillMonster("fiendshard", "r8", "Left", "Fiend Shard", "Dirtlicker\u0027s Shard Shaving", 3);
      Core.KillMonster("fiendshard", "r9", "Left", 15, "Nulgath\u0027s Shard Shaving", 3);
      Core.HuntMonster("QuibbleHunt", "RogueFiend", "Roguefiend Crystal Shaving", 5);
      Core.EnsureComplete(8473);
    }
    if (!this.Story.QuestProgression(8474)) {
      Core.EnsureAccept(8474);
      Core.HuntMonster("hachiko", "Dai Tengu", "101 Proof Blade Oil");
      Core.KillKitsune("Private Reserve Sake", 1, true);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("Tercessuinotlim", "Taro Blademaster", "The Tale of Taro");
      Core.EnsureComplete(8474);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Tercessuinotlim();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
