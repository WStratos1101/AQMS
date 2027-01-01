// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/TalkLikeaPirateDay/BlazeBeardStory.cs
if (typeof Include === "function") Include("CoreStory.js");

var BlazeBeard = globalThis.BlazeBeard = class BlazeBeard {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.TokenQuests();
    Core.SetOptions(false);
  }
  TokenQuests() {
    const __self = this;
    if ((Core.CheckInventory("Pirate Booty XV") || !Core.isSeasonalMapActive("BlazeBeard"))) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.LegacyQuestManager(QuestLogic, 4513, 4514, 4515, 4516, 4517, 4518, 4519, 4520, 4521, 4522, 4523, 4524, 4525, 4526, 4527);
    function QuestLogic() {
      switch (__self.Story.LegacyQuestID) {
        case 4514:
          Core.HuntMonster("CrashSite", "Barrier Bot", "Dwakel Scrap Metal", 10);
          break;
        case 4515:
          Core.HuntMonster("Mafic", "Living Fire", "Mysterious Molten Metal", 12);
          break;
        case 4516:
          Core.HuntMonster("Elemental", "Mana Falcon", "Mana Droplets", 12);
          break;
        case 4517:
          Core.HuntMonster("EarthStorm", "Earth Elemental", "No Explosion", 15);
          break;
        case 4518:
          Core.GetMapItem(3725, 12, "BlazeBeard");
          break;
        case 4519:
          Core.GetMapItem(3725, 12, "BlazeBeard");
          break;
        case 4520:
          Core.HuntMonster("BlazeBeard", "Pirate Plunderer", "Blazebeard\u0027s Plans", 5);
          break;
        case 4521:
          Core.HuntMonster("BlazeBeard", "Pirate Plunderer", "Blazebeard\u0027s Plans", 5);
          break;
        case 4522:
          Core.HuntMonster("BlazeBeard", "Pirate Captain", "Captain Defeated");
          break;
        case 4523:
          Core.HuntMonster("ManaCannon", "Pirate Gunner", "Hand Cannons", 6);
          break;
        case 4524:
          Core.HuntMonster("ManaCannon", "Pirate Plunderer", "Location Researched", 10);
          break;
        case 4525:
          Core.HuntMonster("ManaCannon", "Pirate Crew", "Crew Defeated", 15);
          break;
        case 4526:
          Core.HuntMonster("ManaCannon", "Pirate Caster", "Pirate Caster Defeated", 15);
          break;
        case 4527:
          Core.HuntMonster("ManaCannon", "Blazebeard", "Blazebeard Doused");
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BlazeBeard();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
