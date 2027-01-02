// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/TalkLikeaPirateDay/CetoleonWarStory.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/TalkLikeaPirateDay/HeartOfTheSeaStory.js");

var CetoleonWarStory = globalThis.CetoleonWarStory = class CetoleonWarStory {
  constructor() {
    this.AllLoot = ["Skull-n-Bones Bandana", "Supernatural Skull Bandana", "Vampire Commander\u0027s Backblades", "Grislyfang Pirate\u0027s Tools", "Forgotten Cutlass", "Vampire Commander\u0027s Top Hat", "Vampire Commander\u0027s Top Hat \u002B Locks", "Shaggy Vampire Commander\u0027s Top Hat", "Shaggy Vampire Commander\u0027s Top Hat \u002B Locks", "Dual Forgotten Cutlasses", "Golden Naval Commander Hook", "Arachnid Commander\u0027s Sword", "Shipwrecked Captain\u0027s Rune", "Vampire Commander\u0027s Black Cutlass", "Golden Pirate Monkey", "Wrapped Captain\u0027s Tricorn", "Wrapped Captain\u0027s Tricorn \u002B Locks", "Guncraft Commander\u0027s Hair", "Guncraft Commander\u0027s Locks", "Guncraft Commander\u0027s Flintlock", "Golden Commander\u0027s Rapier", "Golden Commander\u0027s Bandana", "Golden Commander\u0027s Back Cutlass", "Golden Commander\u0027s Cutlass", "Golden Commander\u0027s Reavers", "Skull-n-Ghostbones Flag", "Vampire Commander\u0027s Shaggy Hair", "Vampire Commander\u0027s Shaggy Locks"];
    this.GrislyFangLoot = ["Skull-n-Bones Bandana", "Supernatural Skull Bandana", "Vampire Commander\u0027s Backblades", "Grislyfang Pirate\u0027s Tools"];
    this.WreckersLoot = ["Forgotten Cutlass", "Vampire Commander\u0027s Top Hat", "Vampire Commander\u0027s Top Hat \u002B Locks", "Shaggy Vampire Commander\u0027s Top Hat", "Shaggy Vampire Commander\u0027s Top Hat \u002B Locks"];
    this.EngineersLoot = ["Dual Forgotten Cutlasses", "Golden Naval Commander Hook", "Arachnid Commander\u0027s Sword", "Shipwrecked Captain\u0027s Rune"];
    this.GunPowderLoot = ["Vampire Commander\u0027s Black Cutlass", "Golden Pirate Monkey", "Wrapped Captain\u0027s Tricorn", "Wrapped Captain\u0027s Tricorn \u002B Locks"];
    this.SawLoot = ["Guncraft Commander\u0027s Hair", "Guncraft Commander\u0027s Locks", "Guncraft Commander\u0027s Flintlock", "Golden Commander\u0027s Rapier"];
    this.TentaclesLoot = ["Golden Commander\u0027s Bandana", "Golden Commander\u0027s Back Cutlass", "Golden Commander\u0027s Cutlass", "Golden Commander\u0027s Reavers"];
    this.RoachesLoot = ["Skull-n-Ghostbones Flag", "Vampire Commander\u0027s Shaggy Hair", "Vampire Commander\u0027s Shaggy Locks"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get HeartOfTheSeaStory() { return __singleton("HeartOfTheSeaStory"); }
  set HeartOfTheSeaStory(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.CetoleonWar();
    Core.SetOptions(false);
  }
  CetoleonWar() {
    const __self = this;
    if (!Core.isSeasonalMapActive("CetoleonWar")) {
      return;
    }
    if (Core.CheckInventory(this.AllLoot, false)) {
      return;
    }
    this.HeartOfTheSeaStory.HeartOfTheSea();
    if (!Core.CheckInventory(this.GrislyFangLoot, false)) {
      Grislyfang();
    }
    if (!Core.CheckInventory(this.WreckersLoot, false)) {
      Wreckers();
    }
    if (!Core.CheckInventory(this.EngineersLoot, false)) {
      Engineers();
    }
    if (!Core.CheckInventory(this.GunPowderLoot, false)) {
      GunPowder();
    }
    if (!Core.CheckInventory(this.SawLoot, false)) {
      Saw();
    }
    if (!Core.CheckInventory(this.TentaclesLoot, false)) {
      Tentacles();
    }
    if (!Core.CheckInventory(this.RoachesLoot, false)) {
      Roaches();
    }
    function Grislyfang() {
      Core.AddDrop(__self.GrislyFangLoot);
      Core.EquipClass(ClassType.Farm);
      Core.RegisterQuests(6523, 6524);
      while ((!Bot.ShouldStop() && (!Core.CheckInventory(__self.GrislyFangLoot, false)))) {
        Core.HuntMonster("CetoleonWar", "Grislyfang Wrecker", "Grislyfang Doubloon", 5, false);
      }
      Core.CancelRegisteredQuests();
      Core.ToBank(__self.GrislyFangLoot);
    }
    function Wreckers() {
      Core.AddDrop(__self.WreckersLoot);
      Core.EquipClass(ClassType.Farm);
      Core.RegisterQuests(6524);
      while ((!Bot.ShouldStop() && (!Core.CheckInventory(__self.WreckersLoot, false)))) {
        Core.HuntMonster("CetoleonWar", "Grislyfang Wrecker", "Hammer", false);
        Core.HuntMonster("CetoleonWar", "Grislyfang Wrecker", "Plank", 5, false);
        Core.HuntMonster("CetoleonWar", "Grislyfang Wrecker", "Nails", 25, false);
      }
      Core.CancelRegisteredQuests();
      Core.ToBank(__self.WreckersLoot);
    }
    function Engineers() {
      Core.AddDrop(__self.EngineersLoot);
      Core.EquipClass(ClassType.Farm);
      Core.RegisterQuests(6525);
      while ((!Bot.ShouldStop() && (!Core.CheckInventory(__self.EngineersLoot, false)))) {
        Core.HuntMonster("CetoleonWar", "Grislyfang Engineer", "Engineers Slain", 3, false);
      }
      Core.CancelRegisteredQuests();
      Core.ToBank(__self.EngineersLoot);
    }
    function GunPowder() {
      Core.AddDrop(__self.GunPowderLoot);
      Core.EquipClass(ClassType.Farm);
      Core.RegisterQuests(6526);
      while ((!Bot.ShouldStop() && (!Core.CheckInventory(__self.GunPowderLoot, false)))) {
        Core.HuntMonster("CetoleonWar", "Grislyfang Musketeer", "Grislyfang Gunpowder", 5, false);
      }
      Core.CancelRegisteredQuests();
      Core.ToBank(__self.GunPowderLoot);
    }
    function Saw() {
      Core.AddDrop(__self.SawLoot);
      Core.EquipClass(ClassType.Solo);
      Core.RegisterQuests(6527);
      while ((!Bot.ShouldStop() && (!Core.CheckInventory(__self.SawLoot, false)))) {
        Core.HuntMonster("CetoleonWar", "Captain Sawtooth", "Captain Sawtooth Defeated");
      }
      Core.CancelRegisteredQuests();
      Core.ToBank(__self.SawLoot);
    }
    function Tentacles() {
      Core.AddDrop(__self.TentaclesLoot);
      Core.EquipClass(ClassType.Farm);
      Core.RegisterQuests(6528);
      while ((!Bot.ShouldStop() && (!Core.CheckInventory(__self.TentaclesLoot, false)))) {
        Core.HuntMonster("CetoleonWar", "Nomura\u0027s Sting", "Tentacle Slain", 5, false);
      }
      Core.CancelRegisteredQuests();
      Core.ToBank(__self.TentaclesLoot);
    }
    function Roaches() {
      Core.AddDrop(__self.RoachesLoot);
      Core.EquipClass(ClassType.Farm);
      Core.RegisterQuests(6529);
      while ((!Bot.ShouldStop() && (!Core.CheckInventory(__self.RoachesLoot, false)))) {
        Core.HuntMonster("CetoleonWar", "Sea Roach", "Sea Roach Slain", 5, false);
      }
      Core.CancelRegisteredQuests();
      Core.ToBank(__self.RoachesLoot);
    }
    this.Story.KillQuest(6530, "CetoleonWar", "Nomura");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CetoleonWarStory();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
