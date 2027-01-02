// Transpiled by AQMS Roslyn AST Transpiler from Story/Mazumi.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");

var Mazumi = globalThis.Mazumi = class Mazumi {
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
    this.MazumiQuests();
    Core.SetOptions(false);
  }
  MazumiQuests() {
    if (Core.isCompletedBefore(92)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(90, "pirates", "Fishman Soldier");
    if (!this.Story.QuestProgression(91)) {
      Core.EnsureAccept(91);
      Core.HuntMonster("greenguardwest", "Kittarian", "Kittarian\u0027s Wallet", 2);
      Core.HuntMonster("greenguardwest", "River Fishman", "River Fishman\u0027s Wallet", 2);
      Core.HuntMonster("greenguardwest", "Slime", "Slime-Soaked Wallet", 2);
      Core.KillMonster("greenguardwest", "West3", "Up", "Frogzard", "Frogzard\u0027s Lint Hoard", 2);
      Core.KillMonster("greenguardwest", "West12", "Up", "Big Bad Boar", "Big Bad Boar\u0027s Wallet");
      Core.EnsureComplete(91);
    }
    Core.EquipClass(ClassType.Solo);
    if (!this.Story.QuestProgression(92)) {
      Core.EnsureAccept(92);
      Core.HuntMonster("greenguardwest", "Breken the Vile", "Breken the Vile\u0027s Sword", 1);
      Core.HuntMonster("greenguardwest", "Ogug Stoneaxe", "Ogug Stoneaxe\u0027s Helmet", 1);
      Core.EnsureComplete(92);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Mazumi();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
