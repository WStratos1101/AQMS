// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/TaintedClaymore.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");

var TaintedClaymore = globalThis.TaintedClaymore = class TaintedClaymore {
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
    this.DoAll();
    Core.SetOptions(false);
  }
  DoAll() {
    this.PreReq();
    this.GetWep();
  }
  PreReq() {
    if (Core.isCompletedBefore(324)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(319, "tavern", 56, 7);
    this.Story.KillQuest(320, "pines", "Pine Grizzly");
    this.Story.KillQuest(321, "pines", "Red Shell Turtle");
    this.Story.KillQuest(322, "pines", "Twistedtooth");
    this.Story.KillQuest(324, "pines", "Red Shell Turtle");
  }
  GetWep() {
    if (Core.CheckInventory("Tainted Claymore")) {
      return;
    }
    Core.AddDrop("Tainted Claymore");
    this.Farm.EvilREP(8);
    Core.EnsureAccept(121);
    Core.HuntMonster("battleundera", "Undead Berserker", "Warrior Claymore Blade", false);
    Core.EnsureComplete(121);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TaintedClaymore();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
