// Transpiled by AQMS Roslyn AST Transpiler from Story/Nation/VoidRefuge.cs
if (typeof Include === "function") Include("CoreStory.js");

var VoidRefuge = globalThis.VoidRefuge = class VoidRefuge {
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
    if (Core.isCompletedBefore(9531)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(9522, "voidrefuge", "Lightguard Paladin");
    this.Story.KillQuest(9523, "voidrefuge", "Paladin Ascendant");
    if (!this.Story.QuestProgression(9524)) {
      Core.EnsureAccept(9524);
      Core.GetMapItem(12572, 1, "voidrefuge");
      Core.HuntMonster("voidrefuge", "Nation Caster", "Void Engraving", 5);
      Core.EnsureComplete(9524);
    }
    this.Story.KillQuest(9525, "voidrefuge", "Nation Outrider");
    if (!this.Story.QuestProgression(9526)) {
      Core.EnsureAccept(9526);
      Core.GetMapItem(12573, 1, "voidrefuge");
      Core.HuntMonster("voidrefuge", "Lightguard Paladin", "Paladin\u0027s Iudex Oath", 6);
      Core.HuntMonster("voidrefuge", "Paladin Ascendant", "Ascendant\u0027s Iudex Oath", 3);
      Core.EnsureComplete(9526);
    }
    if (!this.Story.QuestProgression(9527)) {
      Core.EnsureAccept(9527);
      Core.GetMapItem(12574, 5, "voidrefuge");
      Core.HuntMonster("voidrefuge", "Nation Caster", "Void Tattoo", 3);
      Core.EnsureComplete(9527);
    }
    this.Story.KillQuest(9528, "voidrefuge", "Nation Outrider");
    this.Story.MapItemQuest(9529, "voidrefuge", [12575, 12576, 12577]);
    if (!this.Story.QuestProgression(9530)) {
      Core.EnsureAccept(9530);
      Core.HuntMonster("voidrefuge", "Paladin Ascendant", "Shimmering Blood", 4);
      Core.HuntMonster("voidrefuge", "Nation Outrider", "Caustic Blood", 8);
      Core.EnsureComplete(9530);
    }
    this.Story.KillQuest(9531, "voidrefuge", "Carnage");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new VoidRefuge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
