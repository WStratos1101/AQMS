// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/AqwBirthday/Fortressparty.cs
if (typeof Include === "function") Include("CoreStory.js");

var Fortressparty = globalThis.Fortressparty = class Fortressparty {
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
    if (Core.isCompletedBefore(10892)) {
      return;
    }
    this.Story.PreLoad(this);
    let UseableMonsters = ["Alteon Cosplayer", "Athon Cosplayer", "Doom Figment", "Drago Cosplayer", "Empire Reveler", "Fiend Servant", "Hopeful Shadow", "Photoghoulpher", "Shadowmuncher"];
    this.Story.KillQuest(10883, "fortressparty", UseableMonsters[4]);
    this.Story.KillQuest(10884, "fortressparty", UseableMonsters[8]);
    this.Story.KillQuest(10885, "fortressparty", UseableMonsters[7]);
    this.Story.KillQuest(10886, "fortressparty", UseableMonsters[5]);
    this.Story.KillQuest(10887, "fortressparty", UseableMonsters[1]);
    this.Story.KillQuest(10888, "fortressparty", UseableMonsters[0]);
    this.Story.KillQuest(10889, "fortressparty", UseableMonsters[2]);
    this.Story.KillQuest(10890, "fortressparty", UseableMonsters[3]);
    this.Story.MapItemQuest(10891, "fortressparty", 16250);
    this.Story.KillQuest(10892, "fortressparty", UseableMonsters[6]);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Fortressparty();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
