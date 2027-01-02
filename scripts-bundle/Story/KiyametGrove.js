// Transpiled by AQMS Roslyn AST Transpiler from Story/KiyametGrove.cs
if (typeof Include === "function") Include("CoreStory.js");

var KiyametGrove = globalThis.KiyametGrove = class KiyametGrove {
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
    if (Core.isCompletedBefore(10936)) {
      return;
    }
    this.Story.PreLoad(this);
    let UseableMonsters = ["Apocalyptic Colossus", "Apocalyptic Golem", "Overcharged Colossus"];
    this.Story.KillQuest(10935, "kiyametgrove", UseableMonsters[1]);
    this.Story.KillQuest(10936, "kiyametgrove", UseableMonsters[0]);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new KiyametGrove();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
