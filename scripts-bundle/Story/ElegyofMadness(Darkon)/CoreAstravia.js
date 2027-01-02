// Transpiled by AQMS Roslyn AST Transpiler from Story/ElegyofMadness(Darkon)/CoreAstravia.cs
if (typeof Include === "function") Include("CoreStory.js");

var CoreAstravia = globalThis.CoreAstravia = class CoreAstravia {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.RunCore();
  }
  CompleteCoreAstravia() {
    this.Eridani();
    this.Astravia();
    this.AstraviaCastle();
    this.AstraviaJudgement();
    this.EridaniPast();
    this.AstraviaPast();
    this.FirstObservatory();
    this.GenesisGarden();
    this.TheWorld();
  }
  Eridani() {
    if (Core.isCompletedBefore(7779)) {
      Core.Logger("StoryLine Complete:   Eridani");
      return;
    }
    this.Story.PreLoad(this);
    Core.Join("Garden");
    Core.Sleep(2000);
    if (!this.Story.QuestProgression(7769)) {
      Core.EnsureAccept(7769);
      Core.GetMapItem(7783, 1, "eridani");
      Core.HuntMonster("eridani", "Maggot-Like Creature", "Creature Slain", 2);
      Core.EnsureComplete(7769);
    }
    if (!this.Story.QuestProgression(7770)) {
      Core.EnsureAccept(7770);
      Core.KillMonster("eridani", "Enter", "Spawn", "Maggot-Like Creature", "Dress Scraps", 5);
      Core.EnsureComplete(7770);
    }
    if (!this.Story.QuestProgression(7771)) {
      Core.EnsureAccept(7771);
      Core.KillMonster("eridani", "r10", "Right", "Rat-Like Creature", "Rats Exterminated", 5);
      Core.EnsureComplete(7771);
    }
    if (!this.Story.QuestProgression(7772)) {
      Core.EnsureAccept(7772);
      Core.KillMonster("eridani", "r10", "Right", "Bat-Like Creature", "Meat Cuts", 5);
      Core.EnsureComplete(7772);
    }
    this.Story.KillQuest(7773, "eridani", "Wolf-Like Creature");
    if (!this.Story.QuestProgression(7774)) {
      Core.EnsureAccept(7774);
      Core.HuntMonsterMapID("eridani", 3, "Rat-Like Creature Slain");
      Core.HuntMonsterMapID("eridani", 13, "Bat-Like Creature Slain");
      Core.HuntMonsterMapID("eridani", 1, "Maggot-Like Creatures Slain", 2);
      this.Story.MapItemQuest(7774, "eridani", 7784);
    }
    if (!this.Story.QuestProgression(7775)) {
      Core.EnsureAccept(7775);
      Core.GetMapItem(7785, 1, "eridani");
      Core.HuntMonster("eridani", "Wolf-Like Creature", "Wolf-Like Creature Slain", 2);
      Core.EnsureComplete(7775);
    }
    if (!this.Story.QuestProgression(7776)) {
      (Bot.Options.AttackWithoutTarget = true);
      Core.EnsureAccept(7776);
      Core.HuntMonsterMapID("eridani", 8, "Creature 15 Hunted");
      Core.HuntMonsterMapID("eridani", 11, "Creature 16 Hunted");
      Core.HuntMonsterMapID("eridani", 5, "Creature 34 Hunted", 7);
      Core.EnsureComplete(7776);
      (Bot.Options.AttackWithoutTarget = false);
    }
    if (!this.Story.QuestProgression(7777)) {
      (Bot.Options.AttackWithoutTarget = true);
      Core.EnsureAccept(7777);
      Core.HuntMonsterMapID("eridani", 17, "Creature 30 Hunted");
      Core.HuntMonsterMapID("eridani", 2, "Creature 31 Hunted");
      Core.EnsureComplete(7777);
      (Bot.Options.AttackWithoutTarget = false);
    }
    if (!this.Story.QuestProgression(7778)) {
      Core.EnsureAccept(7778);
      Core.GetMapItem(7786, 1, "eridani");
      Core.HuntMonster("eridani", "Door", "Door", 1);
      Core.EnsureComplete(7778);
    }
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(7779, "eridani", "Creature 6");
  }
  Astravia() {
    if (Core.isCompletedBefore(8000)) {
      Core.Logger("StoryLine Complete:   Astravia");
      return;
    }
    this.Eridani();
    this.Story.PreLoad(this);
    this.Story.KillQuest(7993, "astravia", "Monstrous Dove");
    this.Story.KillQuest(7994, "astravia", "Drago\u0027s Spy");
    if (!this.Story.QuestProgression(7995)) {
      Core.EnsureAccept(7995);
      Core.GetMapItems([[8264, 1], [8265, 1], [8266, 1]], "astravia");
      Core.HuntMonster("astravia", "Astravian Mercenary", "Greedy Mercenaries", 6);
      Core.EnsureComplete(7995);
    }
    if (!this.Story.QuestProgression(7996)) {
      Core.EnsureAccept(7996);
      Core.KillMonster("astravia", "r6", "Bottom", "Creature 27", "Creature 27 Slain", 8);
      Core.EnsureComplete(7996);
    }
    this.Story.KillQuest(7997, "astravia", "Creature 28");
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(7998, "astravia", "Ti");
    this.Story.KillQuest(7999, "astravia", "Creature 27");
    this.Story.KillQuest(8000, "astravia", "The Moon");
  }
  AstraviaCastle() {
    if (Core.isCompletedBefore(8256)) {
      Core.Logger("StoryLine Complete:   AstraviaCastle");
      return;
    }
    this.Astravia();
    this.Story.PreLoad(this);
    if (!Core.isCompletedBefore(8247)) {
      Core.EnsureAccept(8247);
      Core.KillMonster("astraviacastle", "r3", "Left", "*", "Key Pieces", 9);
      Core.EnsureComplete(8247);
    }
    if (!Core.isCompletedBefore(8248)) {
      Core.EnsureAccept(8248);
      Core.KillMonster("astraviacastle", "r3", "Left", "*", "Creatures Shoo\u0027d", 6);
      this.Story.MapItemQuest(8248, "astraviacastle", 8891, 6);
    }
    if (!this.Story.QuestProgression(8249)) {
      Core.EnsureAccept(8249);
      Core.GetMapItem(8892, 6, "astraviacastle");
      Core.HuntMonster("astraviacastle", "Creature 20", "Transformed Guard Exterminated", 4);
      Core.EnsureComplete(8249);
    }
    if (!Core.isCompletedBefore(8250)) {
      Core.EnsureAccept(8250);
      Core.KillMonster("astraviacastle", "r3", "Left", "*", "Creatures Repelled", 9);
      this.Story.MapItemQuest(8250, "astraviacastle", 8893);
    }
    if (!Core.isCompletedBefore(8251)) {
      Core.EnsureAccept(8251);
      Core.KillMonster("astraviacastle", "r3", "Left", "*", "Creatures Defeated", 6);
      this.Story.MapItemQuest(8251, "astraviacastle", 8894);
    }
    this.Story.KillQuest(8252, "astraviacastle", "Creature 20");
    this.Story.KillQuest(8253, "astraviacastle", "Astravian Royal Guard");
    if (!this.Story.QuestProgression(8254)) {
      Core.EnsureAccept(8254);
      Core.GetMapItem(8895, 3, "astraviacastle");
      Core.HuntMonster("astraviacastle", "Storage Spider", "Spiders Exterminated", 8);
      Core.EnsureComplete(8254);
    }
    this.Story.MapItemQuest(8255, "astraviacastle", 8896);
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(8256, "astraviacastle", "The Sun");
  }
  AstraviaJudgement() {
    if (Core.isCompletedBefore(8395)) {
      Core.Logger("StoryLine Complete:   AstraviaJudgement");
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(8386, "astraviajudge", 9275, 6);
    this.Story.KillQuest(8387, "astraviajudge", "Hand");
    this.Story.KillQuest(8388, "astraviajudge", "Trumpeter");
    if (!Core.isCompletedBefore(8389)) {
      Core.EnsureAccept(8389);
      Core.KillMonster("astraviajudge", "r4", "Left", "Juror", "Jurors Repelled", 9);
      Core.EnsureComplete(8389);
    }
    if (!this.Story.QuestProgression(8390)) {
      Core.EnsureAccept(8390);
      Core.GetMapItem(9276, 1, "astraviajudge");
      Core.HuntMonster("astraviajudge", "Trumpeter", "Horns Crushed", 9);
      Core.EnsureComplete(8390);
    }
    if (!this.Story.QuestProgression(8391)) {
      Core.EnsureAccept(8391);
      Core.GetMapItem(9277, 8, "astraviajudge");
      Core.HuntMonster("astraviajudge", "Hand", "Hands Impaled", 8);
      Core.EnsureComplete(8391);
    }
    this.Story.KillQuest(8392, "astraviajudge", "Trumpeter");
    if (!Core.isCompletedBefore(8393)) {
      Core.EnsureAccept(8393);
      Core.KillMonster("astraviajudge", "r4", "Left", "Juror", "Jurors Shoved", 9);
      Core.EnsureComplete(8393);
    }
    if (!this.Story.QuestProgression(8394)) {
      Core.EnsureAccept(8394);
      Core.GetMapItem(9278, 1, "astraviajudge");
      Core.HuntMonster("astraviajudge", "Shades", "Shades Dispelled", 1);
      Core.EnsureComplete(8394);
    }
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(8395, "astraviajudge", "La");
  }
  EridaniPast() {
    if (Core.isCompletedBefore(8530)) {
      Core.Logger("StoryLine Complete:   EridaniPast");
      return;
    }
    this.AstraviaJudgement();
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(8521, "eridanipast", 9681);
    if (!this.Story.QuestProgression(8522)) {
      Core.EnsureAccept(8522);
      Core.HuntMonster("eridanipast", "Bandit", "Bandit Defeated", 7);
      Core.HuntMonster("eridanipast", "Dog", "Dog Defeated", 7);
      Core.EnsureComplete(8522);
    }
    this.Story.MapItemQuest(8523, "eridanipast", 9676, 8);
    this.Story.KillQuest(8524, "eridanipast", "Bandit");
    if (!this.Story.QuestProgression(8525)) {
      Core.EnsureAccept(8525);
      Core.GetMapItem(9677, 1, "eridanipast");
      Core.HuntMonster("eridanipast", "Bat", "Bat Swatted", 8);
      Core.EnsureComplete(8525);
    }
    this.Story.MapItemQuest(8526, "eridanipast", 9678);
    this.Story.MapItemQuest(8526, "eridanipast", 9679);
    if (!this.Story.QuestProgression(8527)) {
      Core.EnsureAccept(8527);
      Core.HuntMonster("eridanipast", "Bat", "Bat Wings", 8);
      Core.HuntMonster("eridanipast", "Dog", "Dog Released", 8);
      Core.EnsureComplete(8527);
    }
    this.Story.KillQuest(8528, "eridanipast", "Bandit");
    if (!Core.isCompletedBefore(8529)) {
      Core.EnsureAccept(8529);
      Core.HuntMonsterMapID("eridanipast", 18, "Paladin Dueled");
      Core.EnsureComplete(8529);
    }
    if (!this.Story.QuestProgression(8530)) {
      Core.EnsureAccept(8530);
      Core.HuntMonster("eridanipast", "Bandit", "Bandit Remnants", 7);
      this.Story.MapItemQuest(8530, "eridanipast", 9680);
    }
  }
  AstraviaPast() {
    if (Core.isCompletedBefore(8601)) {
      Core.Logger("StoryLine Complete:   AstraviaPast");
      return;
    }
    this.EridaniPast();
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(8592, "astraviapast", 10017);
    this.Story.MapItemQuest(8592, "astraviapast", 10018);
    this.Story.KillQuest(8593, "astraviapast", "Astravian Soldier");
    this.Story.MapItemQuest(8594, "astraviapast", 10019, 7);
    this.Story.KillQuest(8595, "astraviapast", "Panicked Citizen");
    if (!this.Story.QuestProgression(8596)) {
      Core.EnsureAccept(8596);
      Core.GetMapItem(10020, 1, "astraviapast");
      Core.HuntMonster("astraviapast", "Astravian Soldier", "Soldiers Disciplined", 8);
      Core.EnsureComplete(8596);
    }
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(8597, "astraviapast", "Regulus");
    this.Story.KillQuest(8598, "astraviapast", "Titania");
    this.Story.KillQuest(8599, "astraviapast", "Aurola");
    this.Story.MapItemQuest(8600, "astraviapast", 10021);
    this.Story.KillQuest(8601, "astraviapast", "Forsaken Husk");
  }
  FirstObservatory() {
    if (Core.isCompletedBefore(8641)) {
      Core.Logger("StoryLine Complete:   FirstObservatory");
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(8630, "FirstObservatory", 10083);
    this.Story.KillQuest(8631, "FirstObservatory", "Astra Scorpio");
    this.Story.KillQuest(8632, "FirstObservatory", "Astra Leo");
    if (!this.Story.QuestProgression(8633)) {
      Core.EnsureAccept(8633);
      Core.GetMapItem(10084, 1, "FirstObservatory");
      Core.HuntMonster("firstobservatory", "Ancient Turret", "Turrets Destroyed", 8);
      Core.EnsureComplete(8633);
    }
    this.Story.MapItemQuest(8634, "FirstObservatory", 10085);
    this.Story.KillQuest(8635, "FirstObservatory", "Ancient Creature");
    this.Story.MapItemQuest(8636, "FirstObservatory", [10086, 10087]);
    if (!this.Story.QuestProgression(8637)) {
      Core.EnsureAccept(8637);
      Core.HuntMonster("firstobservatory", "Ancient Turret", "Turret Parts", 5);
      Core.HuntMonster("firstobservatory", "Ancient Creature", "Creature Limbs", 5);
      Core.EnsureComplete(8637);
    }
    this.Story.MapItemQuest(8638, "FirstObservatory", [10088, 10089]);
    this.Story.MapItemQuest(8639, "FirstObservatory", 10090);
    this.Story.KillQuest(8640, "FirstObservatory", "Empress\u2019 Finger");
    if (!this.Story.QuestProgression(8641)) {
      Core.EnsureAccept(8641);
      Core.HuntMonster("firstobservatory", "Ancient Turret", "Turret Pieces", 12);
      Core.HuntMonster("firstobservatory", "Empress\u2019 Finger", "Alprecha Observed", 1);
      Core.HuntMonster("firstobservatory", "Ancient Creature", "Creature Samples", 6);
      Core.EnsureComplete(8641);
    }
  }
  GenesisGarden() {
    if (Core.isCompletedBefore(8687)) {
      Core.Logger("StoryLine Complete:   GenesisGarden");
      return;
    }
    this.FirstObservatory();
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(8678, "genesisgarden", 10196, 6);
    this.Story.KillQuest(8679, "genesisgarden", "Drago\u0027s Soldier");
    this.Story.MapItemQuest(8680, "genesisgarden", [10197, 10198, 10199]);
    this.Story.KillQuest(8681, "genesisgarden", "Drago\u0027s Soldier");
    this.Story.MapItemQuest(8682, "genesisgarden", [10200, 10201]);
    this.Story.MapItemQuest(8683, "genesisgarden", 10202, 5);
    if (!this.Story.QuestProgression(8684)) {
      Core.EnsureAccept(8684);
      Core.HuntMonster("genesisgarden", "Ancient Creature", "Creature Sample", 8);
      Core.HuntMonster("genesisgarden", "Plant Beast", "Beast Sample", 8);
      Core.EnsureComplete(8684);
    }
    if (!this.Story.QuestProgression(8685)) {
      Core.EnsureAccept(8685);
      Core.GetMapItem(10203, 1, "genesisgarden");
      Core.HuntMonster("genesisgarden", "Ancient Turret", "Machine Parts", 8);
      Core.EnsureComplete(8685);
    }
    this.Story.KillQuest(8686, "genesisgarden", "Undead Humanoid");
    this.Story.KillQuest(8687, "genesisgarden", "Ancient Mecha");
  }
  TheWorld() {
    if (Core.isCompletedBefore(8733)) {
      Core.Logger("StoryLine Complete:   TheWorld");
      return;
    }
    this.GenesisGarden();
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(8723, "theworld", 10289);
    this.Story.KillQuest(8724, "theworld", "Nothingness");
    this.Story.KillQuest(8725, "theworld", "Re");
    this.Story.KillQuest(8726, "theworld", "Fa");
    this.Story.KillQuest(8727, "theworld", "Ti");
    this.Story.KillQuest(8728, "theworld", "So");
    this.Story.KillQuest(8729, "theworld", "Nothingness");
    this.Story.KillQuest(8730, "theworld", "So");
    this.Story.KillQuest(8731, "theworld", "So");
    this.Story.KillQuest(8732, "theworld", "Darkon");
    if (!this.Story.QuestProgression(8733)) {
      Core.EnsureAccept(8733);
      Core.HuntMonsterMapID("theworld", 12, "Encore Darkon Defeated");
      Core.EnsureComplete(8733);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreAstravia();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
