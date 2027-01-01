// Transpiled by AQMS Roslyn AST Transpiler from Story/Glacera.cs
if (typeof Include === "function") Include("CoreStory.js");

var GlaceraStory = globalThis.GlaceraStory = class GlaceraStory {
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
  DoAll(Cryomancer = false) {
    this.FrozenTower(Cryomancer);
    this.FrozenRuins();
    this.Glacera();
    this.Glacera1();
    this.FrozenRuins2();
    this.Northstar();
    this.FrostRuins();
    this.IceWindPass();
    this.IceDungeon();
  }
  FrozenTower(Cryomancer = false) {
    if (Core.isCompletedBefore(3937)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(3907, "frozentower", 3022);
    this.Story.KillQuest(3908, "frozentower", "Polar Elemental");
    this.Story.MapItemQuest(3909, "frozentower", 3019);
    this.Story.MapItemQuest(3910, "frozentower", 3004, 13);
    if (!this.Story.QuestProgression(3911)) {
      Core.EnsureAccept(3911);
      Core.HuntMonster("frozentower", "Frostwyrm", "Refugee Saved", 7);
      Core.EnsureComplete(3911);
    }
    this.Story.KillQuest(3912, "frozentower", "FrostDeep Dweller");
    this.Story.MapItemQuest(3913, "frozentower", 3005, 13);
    this.Story.KillQuest(3914, "frozentower", "Twisted Ice");
    this.Story.MapItemQuest(3915, "frozentower", 3006);
    this.Story.KillQuest(3916, "frozentower", "Polar Elemental");
    this.Story.MapItemQuest(3917, "frozentower", 3007, 6);
    this.Story.MapItemQuest(3918, "frozentower", 3013);
    if (!this.Story.QuestProgression(3919)) {
      Core.EnsureAccept(3919);
      Core.GetMapItem(3008, 6, "frozentower");
      Core.HuntMonster("frozentower", "Polar Elemental", "Ice Sample", 6);
      Core.EnsureComplete(3919);
    }
    if (!this.Story.QuestProgression(3920)) {
      Core.EnsureAccept(3920);
      Core.GetMapItem(3020, 1, "frozentower");
      Core.HuntMonster("frozentower", "Polar Elemental", "Polar Elemental Guard Defeated", 4);
      Core.HuntMonster("frozentower", "Ice Wolf", "Ice Wolf Guard Defeated", 5);
      Core.EnsureComplete(3920);
    }
    if (!this.Story.QuestProgression(3921)) {
      Core.EnsureAccept(3921);
      Core.GetMapItem(3017, 6, "frozentower");
      Core.HuntMonster("frozentower", "FrostDeep Dweller", "FrostDeep Venom", 1);
      Core.EnsureComplete(3921);
    }
    this.Story.KillQuest(3922, "frozentower", "Polar Elemental");
    this.Story.KillQuest(3923, "frozentower", "Frostwyrm");
    this.Story.MapItemQuest(3924, "frozentower", 3009, 6);
    if (!this.Story.QuestProgression(3925)) {
      this.Story.MapItemQuest(3925, "frozentower", 3012, 4);
      this.Story.MapItemQuest(3925, "frozentower", 3011, 4);
      Core.HuntMonster("frozentower", "Frostwyrm", "Frozen Tail", 5);
      Core.HuntMonster("frozentower", "Arctic Eel", "Frozen Scale", 5);
      Core.EnsureComplete(3925);
    }
    this.Story.MapItemQuest(3926, "frozentower", 3021);
    this.Story.MapItemQuest(3927, "frozentower", 3014, 7);
    this.Story.KillQuest(3928, "frozentower", "Arctic Eel");
    this.Story.KillQuest(3929, "frozentower", "Polar Elemental");
    this.Story.KillQuest(3930, "frozentower", "Twisted Ice");
    this.Story.KillQuest(3931, "frozentower", "Frostwyrm");
    this.Story.MapItemQuest(3932, "frozentower", 3016, 13);
    this.Story.KillQuest(3933, "frozentower", "Ice Wolf");
    this.Story.KillQuest(3934, "frozentower", "Rotten Ice");
    if (!this.Story.QuestProgression(3935)) {
      Core.EnsureAccept(3935);
      Core.GetMapItem(3018, 13, "frozentower");
      Core.HuntMonster("frozentower", "Ice Wolf", "Blood of the Ice Wolf", 1);
      Core.EnsureComplete(3935);
    }
    if (!this.Story.QuestProgression(3936)) {
      Core.EnsureAccept(3936);
      Core.HuntMonster("frozentower", "Frost Invader", "FrostSpawn Invader defeated", 10);
      Core.EnsureComplete(3936);
    }
    if (!this.Story.QuestProgression(3937)) {
      Core.EnsureAccept(3937);
      Core.HuntMonster("frozentower", "Frost Fangbeast", "Fangbeasts defeated", 15);
      Core.EnsureComplete(3937);
    }
    if (Cryomancer) {
      return;
    }
  }
  FrozenRuins() {
    if (Core.isCompletedBefore(3946)) {
      return;
    }
    this.FrozenTower();
    this.Story.PreLoad(this);
    this.Story.KillQuest(3941, "frozenruins", "Frost Fangbeast");
    this.Story.KillQuest(3942, "frozenruins", "Frost Reaper");
    this.Story.KillQuest(3943, "frozenruins", "Frost Reaper");
    this.Story.KillQuest(3944, "frozenruins", "Frost Reaper");
    if (!this.Story.QuestProgression(3945)) {
      Core.EnsureAccept(3945);
      Core.GetMapItem(3050, 10, "frozenruins");
      Core.HuntMonster("frozenruins", "Frozen Moglinster", "Frostbreath Weed", 5);
      Core.EnsureComplete(3945);
    }
    if (!this.Story.QuestProgression(3946)) {
      Core.EnsureAccept(3946);
      if (!Core.CheckInventory(27357)) {
        Core.HuntMonster("frozenruins", "Frost Reaper", "Mercury");
      }
      Core.EnsureComplete(3946);
    }
  }
  Glacera() {
    if (Core.isCompletedBefore(3950)) {
      return;
    }
    this.FrozenRuins();
    if (!this.Story.QuestProgression(3947)) {
      Core.EnsureAccept(3947);
      Core.Join("glacera");
      Bot.Wait.ForMapLoad("glacera");
      Core.GetMapItem(3048, 1, "glacera");
      Core.EnsureComplete(3947);
      Core.Jump("Enter", "Spawn");
    }
    this.Story.KillQuest(3948, "glacera", "Frost Invader");
  }
  Glacera1() {
    if (Core.isCompletedBefore(3950)) {
      return;
    }
    this.Glacera();
    this.Story.MapItemQuest(3949, "glacera", 3049, 6);
    this.Story.MapItemQuest(3950, "Glacera", 3047);
  }
  FrozenRuins2() {
    if (Core.isCompletedBefore(3954)) {
      return;
    }
    this.Glacera1();
    if (!this.Story.QuestProgression(3951)) {
      Core.EnsureAccept(3951);
      Core.HuntMonster("frozenruins", "Frost Invader", "Ice Beast Destroyed", 10);
      Core.EnsureComplete(3951);
    }
    this.Story.KillQuest(3952, "frozenruins", "Frost Fangbeast");
    this.Story.KillQuest(3953, "frozenruins", "Frost Reaper");
    this.Story.KillQuest(3954, "frozenruins", "Frost General");
  }
  Northstar() {
    if (Core.isCompletedBefore(3971)) {
      return;
    }
    this.FrozenRuins2();
    if (!this.Story.QuestProgression(3958)) {
      Core.EnsureAccept(3958);
      Core.HuntMonster("northstar", "Monstrous Refugee", "Monstrous Refugee defeated", 3);
      Core.HuntMonster("northstar", "Frost Invader", "Frost Invader defeated", 5);
      Core.EnsureComplete(3958);
    }
    if (!this.Story.QuestProgression(3959)) {
      Core.EnsureAccept(3959);
      Core.HuntMonster("northstar", "Frost Fangbeast", "FrostSpawn defeated", 7);
      Core.EnsureComplete(3959);
    }
    this.Story.KillQuest(3960, "northstar", "Frost Reaper");
    if (!this.Story.QuestProgression(3961)) {
      Core.EnsureAccept(3961);
      Core.GetMapItems([[3060, 5], [3061, 7], [3073, 5]], "northstar");
      Core.HuntMonster("northstar", "Frost Reaper", "Lodestone Piece", 10);
      Core.EnsureComplete(3961);
    }
    this.Story.MapItemQuest(3972, "northstar", 3063, 10);
    if (!this.Story.QuestProgression(3973)) {
      Core.EnsureAccept(3973);
      Core.HuntMonster("northstar", "Frost Fangbeast", "Frozen Dinners", 10);
      Core.EnsureComplete(3973);
    }
    if (!this.Story.QuestProgression(3974)) {
      Core.EnsureAccept(3974);
      Core.HuntMonster("northstar", "Frost Fangbeast", "FrostSpawn Spine", 10);
      Core.HuntMonster("northstar", "Frost Fangbeast", "FrostSpawn Scale", 10);
      Core.EnsureComplete(3974);
    }
    this.Story.KillQuest(3970, "northstar", "The Queen\u0027s Gift");
    this.Story.KillQuest(3971, "northstar", "Karok The Fallen");
  }
  FrostRuins() {
    if (Core.isCompletedBefore(3954)) {
      return;
    }
    this.Glacera1();
    this.Story.KillQuest(3951, "frozenruins", "Frost Invader");
    this.Story.KillQuest(3952, "frozenruins", "Frost Fangbeast");
    this.Story.KillQuest(3953, "frozenruins", "Frost Reaper");
    this.Story.KillQuest(3954, "frozenruins", "Frost General");
  }
  IceWindPass() {
    if (Core.isCompletedBefore(5601)) {
      return;
    }
    this.FrostRuins();
    this.Story.MapItemQuest(5587, "IceWindPass", 5074, 5);
    this.Story.KillQuest(5588, "IceWindPass", "Glacial Elemental");
    if (!this.Story.QuestProgression(5589)) {
      Core.EnsureAccept(5589);
      Core.GetMapItem(5075, 5, "IceWindPass");
      Core.HuntMonster("icewindpass", "Glacial Elemental", "Iced Mana", 9);
      Core.EnsureComplete(5589);
    }
    this.Story.KillQuest(5590, "IceWindPass", "Polar Golem");
    this.Story.KillQuest(5591, "IceWindPass", "Frost Invader");
    this.Story.KillQuest(5592, "IceWindPass", "Frostspawn Symbiote");
    this.Story.KillQuest(5593, "IceWindPass", "Frost Invader");
    this.Story.KillQuest(5594, "IceWindPass", "Frostspawn Horror");
    if (!this.Story.QuestProgression(5595)) {
      Core.EnsureAccept(5595);
      Core.HuntMonster("icewindpass", "Frost Invader", "Frost Invader Slain", 5);
      Core.HuntMonster("icewindpass", "Frostspawn Troll", "Frostspawn Troll Slain", 5);
      Core.EnsureComplete(5595);
    }
    if (!this.Story.QuestProgression(5596)) {
      Core.EnsureAccept(5596);
      Core.HuntMonster("icewindpass", "Polar Golem", "Living Snow", 3);
      Core.HuntMonster("icewindpass", "Glacial Elemental", "Elemental Icicles", 3);
      Core.EnsureComplete(5596);
    }
    Core.EnsureAcceptmultiple([5597, 5598, 5599, 5600]);
    Core.EquipClass(ClassType.Farm);
    Core.HuntMonster("icewindwar", "Glaceran Defender", "FrostSpawn Medal", 10);
    Core.HuntMonster("icewindwar", "Glaceran Defender", "Mega Frostspawn Medal", 5);
    Core.HuntMonster("icewindwar", "Frost Invader", "World Ender Medal", 10);
    Core.HuntMonster("icewindwar", "Frost Invader", "Mega World Ender Medal", 5);
    Core.EnsureComplete([5597, 5598, 5599, 5600]);
    this.Story.KillQuest(5601, "icewindwar", "Soricomorpha");
  }
  IceDungeon() {
    if (Core.isCompletedBefore(7841)) {
      return;
    }
    this.IceWindPass();
    if (!this.Story.QuestProgression(7832)) {
      Core.EnsureAccept(7832);
      Core.HuntMonster("icedungeon", "Ice Symbiote", "Ice Symbiote Shattered", 5);
      Core.HuntMonster("icedungeon", "Frosted Banshee", "Frosted Banshee Cloth Scrap", 5);
      Core.HuntMonster("icedungeon", "Frozen Undead", "Frozen Undead Laid to Rest", 5);
      Core.EnsureComplete(7832);
    }
    if (!this.Story.QuestProgression(7833)) {
      Core.EnsureAccept(7833);
      Core.HuntMonster("icedungeon", "Spirit of Ice", "Spirit of Ice Captured", 5);
      Core.HuntMonster("icedungeon", "Ice Crystal", "Ice Crystal Collected", 5);
      Core.HuntMonster("icedungeon", "Frigid Spirit", "Frigid Spirit Banished", 3);
      Core.EnsureComplete(7833);
    }
    if (!this.Story.QuestProgression(7834)) {
      Core.EnsureAccept(7834);
      Core.HuntMonster("icedungeon", "Living Ice", "Living Ice Shattered", 5);
      Core.HuntMonster("icedungeon", "Crystallized Elemental", "Crystalized Elemental Defeated", 5);
      Core.HuntMonster("icedungeon", "Frozen Demon", "Frozen Demon Banished", 3);
      Core.EnsureComplete(7834);
    }
    this.Story.KillQuest(7835, "IceDungeon", "Image of Glace");
    this.Story.KillQuest(7836, "IceDungeon", "Abel");
    this.Story.KillQuest(7837, "IceDungeon", "Shade of Kyanos");
    if (!this.Story.QuestProgression(7838)) {
      Core.EnsureAccept(7838);
      Core.HuntMonster("icedungeon", "Frosted Banshee", "Frosted Banshee Defeated", 10);
      Core.HuntMonster("icedungeon", "Frozen Undead", "Frozen Undead Defeated", 10);
      Core.HuntMonster("icedungeon", "Ice Symbiote", "Ice Symbiote Defeated", 10);
      Core.EnsureComplete(7838);
    }
    if (!this.Story.QuestProgression(7839)) {
      Core.EnsureAccept(7839);
      Core.HuntMonster("icedungeon", "Spirit of Ice", "Spirit of Ice Defeated", 10);
      Core.HuntMonster("icedungeon", "Ice Crystal", "Ice Crystal Defeated", 10);
      Core.HuntMonster("icedungeon", "Frigid Spirit", "Frigid Spirit Defeated", 10);
      Core.EnsureComplete(7839);
    }
    if (!this.Story.QuestProgression(7840)) {
      Core.EnsureAccept(7840);
      Core.HuntMonster("icedungeon", "Living Ice", "Living Ice Defeated", 5);
      Core.HuntMonster("icedungeon", "Crystallized Elemental", "Crystallized Elemental Defeated", 5);
      Core.HuntMonster("icedungeon", "Frozen Demon", "Frozen Demon Defeated", 5);
      Core.EnsureComplete(7840);
    }
    if (!this.Story.QuestProgression(7841)) {
      Core.EnsureAccept(7841);
      Core.HuntMonster("icedungeon", "Image of Glace", "Glace\u0027s Approval", 1);
      Core.HuntMonster("icedungeon", "Abel", "Abel\u0027s Approval", 1);
      Core.HuntMonster("icedungeon", "Shade of Kyanos", "Kyanos\u0027 Approval", 1);
      Core.EnsureComplete(7841);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GlaceraStory();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
