// Transpiled by AQMS Roslyn AST Transpiler from Story/ArtixWedding.cs
if (typeof Include === "function") Include("CoreStory.js");

var ArtixWedding = globalThis.ArtixWedding = class ArtixWedding {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.ArtixWeddingComplete();
    Core.SetOptions(false);
  }
  ArtixWeddingComplete() {
    this.GrimskullAnnex();
    this.ArtixWeddingQuests();
  }
  GrimskullAnnex() {
    if (Core.isCompletedBefore(3234)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.ChainQuest(3231);
    Core.Join("ArtixWedding");
    this.Story.KillQuest(3232, "GrimskullAnnex", "Grim Fighter");
    this.Story.KillQuest(3233, "GrimskullAnnex", "Grim Mage");
    this.Story.KillQuest(3234, "GrimskullAnnex", "Grim Soldier");
  }
  ArtixWeddingQuests() {
    if (Core.isCompletedBefore(3253)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(3235, "BattleWedding", "Silver Knight");
    this.Story.KillQuest(3236, "BattleWedding", "Dark Knight");
    this.Story.KillQuest(3237, "BattleWedding", "BrutalCorn");
    this.Story.KillQuest(3238, "BattleWedding", "EbilCorp Ninja");
    this.Story.KillQuest(3239, "BattleWedding", "EbilCorp Ninja");
    this.Story.KillQuest(3240, "BattleWedding", "EbilCorp Shadowscythe");
    this.Story.KillQuest(3241, "BattleWedding", "Platinum Mech Dragon");
    this.Story.KillQuest(3242, "BattleWedding", "EbilCorp Ninja");
    this.Story.KillQuest(3243, "BattleWedding", "Bellhop Human");
    this.Story.KillQuest(3244, "BattleWedding", "Nightwyvern");
    this.Story.KillQuest(3245, "BattleWedding", "Nightwyvern");
    this.Story.KillQuest(3246, "BattleWedding", "Iron Hero");
    this.Story.KillQuest(3247, "BattleWedding", "Bellhop Human");
    this.Story.KillQuest(3248, "BattleWedding", "Evil Hotel Manager");
    this.Story.KillQuest(3249, "BattleWedding", "Flying Eye");
    this.Story.KillQuest(3250, "BattleWedding", "Jimmy the Eye Heart");
    this.Story.KillQuest(3251, "BattleWedding", "BrutalCorn");
    this.Story.KillQuest(3252, "BattleWedding", "Evil Hotel Manager");
    this.Story.KillQuest(3253, "BattleWedding", "Platinum Mech Dragon");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ArtixWedding();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
