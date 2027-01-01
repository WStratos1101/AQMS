// Transpiled by AQMS Roslyn AST Transpiler from Story/ShadowsOfChaos/CoreSoC.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");

var CoreSoC = globalThis.CoreSoC = class CoreSoC {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get SoW() { return __singleton("CoreSoW"); }
  set SoW(_v) {}
  ScriptMain(bot) {
    Core.RunCore();
  }
  CompleteCoreSoC() {
    if (Core.isCompletedBefore(7768)) {
      Core.Logger("Saga Complete: Shadows Of Chaos");
      return;
    }
    this.SoW.ShadowWar();
    this.DualPlane();
    this.ChaosAmulet();
    this.LagunaBeach();
    this.Laguna();
    this.ShadowOff();
    this.BrightShadow();
    this.BrightChaos();
    this.BrightForest();
    this.BrightForestPast();
    this.BrightForestExtra();
  }
  DualPlane() {
    if (Core.isCompletedBefore(7571)) {
      Core.Logger("StoryLine Complete:  Dualplane storyline");
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(7561, "dualplane", "Terrarsite");
    this.Story.KillQuest(7562, "dualplane", "Droognax");
    this.Story.MapItemQuest(7563, "dualplane", 7459);
    this.Story.KillQuest(7564, "dualplane", "Terrarsite");
    if (!this.Story.QuestProgression(7565)) {
      Core.EnsureAccept(7565);
      Core.HuntMonster("dualplane", "SpiderWing", "Batwings", 4);
      Core.HuntMonster("dualplane", "Terrarsite", "Horns", 4);
      Core.EnsureComplete(7565);
    }
    this.Story.KillQuest(7566, "dualplane", "Droognax");
    this.Story.KillQuest(7567, "dualplane", "Netherpit Lackey");
    this.Story.KillQuest(7568, "dualplane", "Netherpit Bruiser");
    if (!this.Story.QuestProgression(7569)) {
      Core.EnsureAccept(7569);
      Core.HuntMonster("dualplane", "Terrarsite", "Monsters Defeated", 10);
      Core.HuntMonster("dualplane", "Netherpit Lackey", "Willing Lackey", 1);
      Core.EnsureComplete(7569);
    }
    this.Story.MapItemQuest(7570, "dualplane", 7460);
    this.Story.KillQuest(7571, "dualplane", "Xiang");
  }
  ChaosAmulet() {
    if (Core.isCompletedBefore(7688)) {
      Core.Logger("StoryLine Complete:  Chaos Amulet storyline");
      return;
    }
    this.DualPlane();
    this.Story.PreLoad(this);
    if (!Bot.Quests.IsUnlocked(7687)) {
      if (!Bot.Quests.IsUnlocked(7686)) {
        Core.EnsureAccept(7685);
        Core.HuntMonster("chaosamulet", "Shadowflame Scout", "Shadow Medal", 5);
        Core.EnsureComplete(7685);
      }
      Core.EnsureAccept(7686);
      Core.HuntMonster("chaosamulet", "Shadowflame Scout", "Mega Shadow Medal", 3);
      Core.EnsureComplete(7686);
    }
    if (!this.Story.QuestProgression(7687)) {
      Core.EnsureAccept(7687);
      Core.HuntMonster("chaosamulet", "Goldun", "Goldun Defeated");
      Core.EnsureComplete(7687);
    }
    if (!this.Story.QuestProgression(7688)) {
      Core.EnsureAccept(7688);
      Core.HuntMonster("chaosamulet", "Goldun", "Goldun Defeated", 1);
      Core.HuntMonster("chaosamulet", "Shadowflame Berserker", "Minion Quelled", 30);
      Core.EnsureComplete(7688);
    }
  }
  LagunaBeach() {
    if (Core.isCompletedBefore(7700)) {
      Core.Logger("StoryLine Complete:  Laguna Beach storyline");
      return;
    }
    this.Story.PreLoad(this);
    this.ChaosAmulet();
    this.Story.KillQuest(7690, "lagunabeach", "Flying Fisheye");
    this.Story.MapItemQuest(7691, "lagunabeach", 7636);
    this.Story.KillQuest(7692, "lagunabeach", "ShadowChaos Brigand");
    if (!this.Story.QuestProgression(7693)) {
      Core.EnsureAccept(7693);
      Core.GetMapItem(7637, 5, "lagunabeach");
      Core.HuntMonster("lagunabeach", "Chaos Kelp", "Kelp Sample", 8);
      Core.EnsureComplete(7693);
    }
    this.Story.KillQuest(7694, "lagunabeach", "ShadowChaos Brigand");
    this.Story.KillQuest(7695, "lagunabeach", "Flying Fisheye");
    this.Story.MapItemQuest(7696, "lagunabeach", 7638, 3);
    this.Story.MapItemQuest(7696, "lagunabeach", 7639);
    this.Story.KillQuest(7697, "lagunabeach", "ShadowChaos Brigand");
    if (!this.Story.QuestProgression(7698)) {
      Core.EnsureAccept(7698);
      Core.GetMapItem(7640, 1, "lagunabeach");
      Core.HuntMonster("lagunabeach", "ShadowChaos Gunner", "Grenade", 5);
      Core.EnsureComplete(7698);
    }
    this.Story.KillQuest(7699, "lagunabeach", "Heart of Chaos");
    this.Story.KillQuest(7700, "lagunabeach", "Flying Fisheye");
  }
  Laguna() {
    if (Core.isCompletedBefore(7712)) {
      Core.Logger("StoryLine Complete:  Laguna storyline");
      return;
    }
    this.LagunaBeach();
    this.Story.PreLoad(this);
    this.Story.KillQuest(7702, "laguna", "ShadowChaos Brigand");
    this.Story.MapItemQuest(7703, "laguna", 7675);
    this.Story.KillQuest(7704, "laguna", "ShadowChaos Gunner");
    if (!this.Story.QuestProgression(7705)) {
      Core.EnsureAccept(7705);
      Core.GetMapItem(7676, 1, "laguna");
      Core.HuntMonster("laguna", "ShadowChaos Gunner", "Matchstick", 4);
      Core.EnsureComplete(7705);
    }
    this.Story.KillQuest(7706, "laguna", "Captain Laguna");
    this.Story.KillQuest(7707, "laguna", "ShadowChaos Brigand");
    this.Story.KillQuest(7708, "laguna", "Chaos Roe");
    this.Story.KillQuest(7709, "laguna", "Chaos Burrower");
    if (!this.Story.QuestProgression(7710)) {
      Core.EnsureAccept(7710);
      Core.GetMapItem(7678, 1, "laguna");
      Core.HuntMonster("laguna", "ShadowChaos Brigand", "Monster Slain", 9);
      Core.EnsureComplete(7710);
    }
    this.Story.KillQuest(7711, "laguna", "Writhing Chaos");
    this.Story.KillQuest(7712, "laguna", "Chaos Roe");
  }
  ShadowOff() {
    if (Core.isCompletedBefore(7732)) {
      Core.Logger("StoryLine Complete:  Shadowoff storyline");
      return;
    }
    this.Laguna();
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(7728)) {
      Core.EnsureAccept(7728);
      Core.HuntMonster("shadowoff", "Shadowflame Militia", "Invader Slain", 10);
      Core.EnsureComplete(7728);
    }
    if (!this.Story.QuestProgression(7729)) {
      Core.EnsureAccept(7729);
      Core.GetMapItem(7699, 6, "Shadowoff");
      Core.HuntMonster("shadowoff", "Shadowflame Sorcerer", "Sorcerer Slain", 6);
      Core.EnsureComplete(7729);
    }
    this.Story.KillQuest(7730, "Shadowoff", "Shadowflame Militia");
    if (!this.Story.QuestProgression(7731)) {
      Core.EnsureAccept(7731);
      Core.HuntMonster("shadowoff", "Shadowflame Militia", "Militia Clue", 2);
      Core.HuntMonster("shadowoff", "Shadowflame Scout", "Scout Clue", 2);
      Core.HuntMonster("shadowoff", "Shadowflame Sorcerer", "Sorcerer Clue", 2);
      Core.EnsureComplete(7731);
    }
    this.Story.KillQuest(7732, "Shadowoff", "Shadowflame Paladin");
  }
  BrightShadow() {
    if (Core.isCompletedBefore(7738)) {
      Core.Logger("StoryLine Complete:  BrightShadow storyline");
      return;
    }
    this.ShadowOff();
    this.Story.PreLoad(this);
    this.Story.KillQuest(7733, "BrightShadow", "BrightFall light");
    if (!this.Story.QuestProgression(7734)) {
      Core.EnsureAccept(7734);
      Core.HuntMonster("brightshadow", "Brightfall Guard", "Invader Slain", 10);
      Core.EnsureComplete(7734);
    }
    this.Story.KillQuest(7735, "BrightShadow", "BrightFall Guard");
    this.Story.MapItemQuest(7736, "BrightShadow", 7701);
    this.Story.KillQuest(7737, "BrightShadow", "Gravelyn the Good", false);
    if (!this.Story.QuestProgression(7738)) {
      Core.EnsureAccept(7738);
      Core.HuntMonster("brightshadow", "Brightfall Guard", "BrightFall Dark", 10);
      Core.HuntMonster("brightshadow", "Brightfall Light", "BrightFall Light", 5);
      Core.EnsureComplete(7738);
    }
  }
  BrightChaos() {
    if (Core.isCompletedBefore(7750)) {
      Core.Logger("StoryLine Complete:  BrightChaos storyline");
      return;
    }
    this.BrightShadow();
    this.Story.PreLoad(this);
    this.Story.KillQuest(7740, "BrightChaos", "Shadowflame Militia");
    this.Story.KillQuest(7741, "BrightChaos", "Shadowflame Sorcerer");
    if (!this.Story.QuestProgression(7742)) {
      Core.EnsureAccept(7742);
      Core.HuntMonster("brightchaos", "Shadowflame Militia", "Captain\u0027s Tags", 5);
      Core.EnsureComplete(7742);
    }
    if (!this.Story.QuestProgression(7743)) {
      Core.EnsureAccept(7743);
      Core.GetMapItem(7731, 6, "BrightChaos");
      Core.HuntMonster("brightchaos", "Shadow Flame", "Shadow Flame Slain", 10);
      Core.EnsureComplete(7743);
    }
    if (!this.Story.QuestProgression(7744)) {
      Core.EnsureAccept(7744);
      Core.GetMapItem(7732, 5, "BrightChaos");
      Core.HuntMonster("brightchaos", "Hidden Monster", "Hidden Monster Slain", 10);
      Core.EnsureComplete(7744);
    }
    this.Story.KillQuest(7745, "BrightChaos", "Shadow Trap");
    this.Story.KillQuest(7746, "BrightChaos", "ShadowBeast");
    this.Story.MapItemQuest(7747, "BrightChaos", 7733, 6);
    this.Story.KillQuest(7748, "BrightChaos", "ShadowBeast");
    this.Story.KillQuest(7749, "BrightChaos", "Blight");
    this.Story.KillQuest(7750, "BrightChaos", "Blight");
  }
  BrightForest() {
    if (Core.isCompletedBefore(7758)) {
      Core.Logger("StoryLine Complete:  BrightForest storyline");
      return;
    }
    this.BrightChaos();
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(7756)) {
      Core.EnsureAccept(7756);
      Core.HuntMonster("brightforest", "Shadow Flame", "Ashes of Death", 5);
      Core.HuntMonster("brightforest", "Shadowflame Scout", "Blood of Life", 5);
      Core.EnsureComplete(7756);
    }
    if (!this.Story.QuestProgression(7757)) {
      Core.EnsureAccept(7757);
      Core.HuntMonster("brightforest", "Shadowflame Scout", "Essence of Time", 10);
      Core.EnsureComplete(7757);
    }
    this.Story.MapItemQuest(7758, "BrightForest", 7754, 2);
    this.Story.MapItemQuest(7758, "BrightForest", 7755, 1);
  }
  BrightForestPast() {
    if (Core.isCompletedBefore(7766)) {
      Core.Logger("StoryLine Complete:  BrightForestPast storyline");
      return;
    }
    this.BrightForest();
    this.Story.PreLoad(this);
    this.Story.KillQuest(7759, "BrightForestPast", "Time Wraith");
    if (!this.Story.QuestProgression(7760)) {
      Core.EnsureAccept(7760);
      Core.GetMapItem(7753, 1, "BrightForestPast");
      Core.HuntMonster("brightforestpast", "Spacetime Energy", "Spacetime Gathered", 6);
      Core.EnsureComplete(7760);
    }
    this.Story.MapItemQuest(7761, "BrightForestPast", 7756);
    this.Story.KillQuest(7762, "BrightForestPast", "Undead Minion");
    if (!this.Story.QuestProgression(7763)) {
      Core.EnsureAccept(7763);
      Core.HuntMonster("brightforestpast", "Undead Minion", "Elemental Evil", 8);
      Core.EnsureComplete(7763);
    }
    if (!this.Story.QuestProgression(7764)) {
      Core.EnsureAccept(7764);
      Core.KillMonster("BrightForestPast", "r8", "Left", "Twisted Treeant", "Twisted Treeant Slain", 10);
      Core.EnsureComplete(7764);
    }
    if (!this.Story.QuestProgression(7765)) {
      Core.EnsureAccept(7765);
      Core.GetMapItem(7757, 1, "BrightForestPast");
      Core.KillMonster("BrightForestPast", "r8", "Left", "Treeant", "Purified Oil", 8);
      Core.EnsureComplete(7765);
    }
    this.Story.MapItemQuest(7766, "BrightForestPast", 7758);
  }
  BrightForestExtra() {
    if (Core.isCompletedBefore(7768)) {
      Core.Logger("StoryLine Complete:  BrightForest Extra storyline");
      return;
    }
    this.BrightForestPast();
    this.Story.PreLoad(this);
    this.Story.KillQuest(7767, "BrightForest", "ShadowFlame Dragon");
    this.Story.KillQuest(7768, "BrightForest", "ShadowFlame Dragon");
    this.Story.KillQuest(7768, "BrightForest", ["Shadowflame Scout", "Shadowflame Warrior"]);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreSoC();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
