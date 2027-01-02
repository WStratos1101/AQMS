// Transpiled by AQMS Roslyn AST Transpiler from Story/NytheraSaga.cs
if (typeof Include === "function") Include("CoreStory.js");

var NytheraSaga = globalThis.NytheraSaga = class NytheraSaga {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DoAll();
    Core.SetOptions(false);
  }
  DoAll() {
    if (Core.isCompletedBefore(904)) {
      return;
    }
    this.Northlands();
    this.KingCoal();
    this.Swallowed();
    this.BlindingSnow();
    this.Void();
  }
  Northlands() {
    if (Core.isCompletedBefore(444)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(437)) {
      Core.EnsureAccept(437);
      Core.GetMapItem(77, 1, "NorthLands");
      Core.HuntMonster("northlands", "Snow Golem", "Code Notes", 1);
      Core.EnsureComplete(437);
    }
    this.Story.KillQuest(438, "NorthLands", "Snow Golem");
    if (!this.Story.QuestProgression(439)) {
      Core.EnsureAccept(439);
      Core.HuntMonster("northlands", "Snow Golem", "Second Combination Number 3", 1);
      Core.HuntMonster("northlands", "Snow Golem", "Third Combination Number 4", 1);
      Core.HuntMonster("northlands", "Snow Golem", "Fourth Combination Number 7", 1);
      Core.EnsureComplete(439);
    }
    this.Story.KillQuest(440, "NorthLands", "Snow Golem");
    this.Story.MapItemQuest(8690, "NorthLands", 80);
    this.Story.MapItemQuest(8689, "NorthLands", 10205);
    this.Story.KillQuest(443, "NorthLands", "Water Draconian");
    this.Story.KillQuest(444, "NorthLands", "Aisha\u0027s Drake");
  }
  KingCoal() {
    if (Core.isCompletedBefore(449)) {
      return;
    }
    if (!this.Story.QuestProgression(447)) {
      Core.EnsureAccept(447);
      Core.HuntMonster("kingcoal", "Snow Golem", "Yellow Snow Syrup Bottle", 2);
      Core.HuntMonster("kingcoal", "Snow Golem", "Shaved Ice Bundle", 8);
      Core.EnsureComplete(447);
    }
    this.Story.KillQuest(448, "KingCoal", "Snow Golem");
    this.Story.KillQuest(449, "KingCoal", "Snow Golem");
  }
  Swallowed() {
    if (Core.isCompletedBefore(455)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(450, "Swallowed", "Germs");
    this.Story.KillQuest(451, "Swallowed", "Germs");
    this.Story.KillQuest(452, "Swallowed", "Germs");
    this.Story.KillQuest(453, "Swallowed", "Germs");
    this.Story.KillQuest(454, "Swallowed", "Germs");
    this.Story.KillQuest(455, "Swallowed", "Rhinovirus");
  }
  BlindingSnow() {
    if (Core.isCompletedBefore(900)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(898)) {
      Core.EnsureAccept(898);
      if (!Core.CheckInventory("C.P.S.")) {
        Core.AddDrop("C.P.S.");
        Core.GetMapItem(233, 10, "BlindingSnow");
        Core.GetMapItem(235, 1, "Northlands");
      }
      Core.EnsureComplete(898);
    }
    this.Story.KillQuest(899, "BlindingSnow", "Nythera");
    this.Story.KillQuest(900, "BlindingSnow", "Chaorrupted Wolf");
  }
  Void() {
    if (Core.isCompletedBefore(904)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(901, "Void", "Void Larva");
    this.Story.KillQuest(902, "Void", "Void Elemental");
    if (!this.Story.QuestProgression(903)) {
      Core.EnsureAccept(903);
      Core.HuntMonster("palooza", "Discordia", "Red Void Sphere", 1, false);
      Core.HuntMonster("palooza", "Discordia", "Blue Void Sphere", 1, false);
      Core.HuntMonster("palooza", "Discordia", "Green Void Sphere", 1, false);
      Core.HuntMonster("palooza", "Discordia", "Yellow Void Sphere", 1, false);
      Core.EnsureComplete(903);
    }
    this.Story.KillQuest(904, "Void", "Void Dragon");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new NytheraSaga();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
