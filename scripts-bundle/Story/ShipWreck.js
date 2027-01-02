// Transpiled by AQMS Roslyn AST Transpiler from Story/ShipWreck.cs
if (typeof Include === "function") Include("CoreStory.js");

var ShipWreck = globalThis.ShipWreck = class ShipWreck {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Golden Scale", "Crystal Fragment", "Powder Flask", "Broken Anti-Au Crystal", "Flagon of Water", "Old Weapon", "Shell", "Crystallized Crowbar", "Trapdoor Key", "What is THAT?!", "Lobthulu Claw"] || [])));
    Core.SetOptions();
    this.StoryLine();
    Core.SetOptions(false);
  }
  StoryLine() {
    const __self = this;
    if (Core.CheckInventory("Lobthulu Claw")) {
      return;
    }
    this.Story.LegacyQuestManager(QuestLogic, 4418, 4419, 4420, 4421, 4422, 4423, 4424, 4425, 4426, 4427, 4428);
    function QuestLogic() {
      switch (__self.Story.LegacyQuestID) {
        case 4418:
          Core.HuntMonster("shipwreck", "Gilded Merdraconian", "Mangled Merdraconian", 10);
          break;
        case 4419:
          Core.HuntMonster("shipwreck", "Cursed Pirate", "Pirate Interrogated", 4);
          Core.HuntMonster("shipwreck", "Gilded Crystal Undead", "Captured Crystal Crew", 8);
          break;
        case 4420:
          Core.HuntMonster("shipwreck", "Cursed Pirate", "Pirate Pistols", 8);
          break;
        case 4421:
          Core.HuntMonster("shipwreck", "Cursed Pirate", "Snatched Material", 12);
          break;
        case 4422:
          Core.HuntMonster("shipwreck", "Gilded Water", "Liquified Living Water", 10);
          break;
        case 4423:
          Core.HuntMonster("shipwreck", "Cursed Pirate", "Detained Crewman", 12);
          break;
        case 4424:
          Core.HuntMonster("shipwreck", "Gilded Merdraconian", "Powerfully Persuaded Merdraconian", 11);
          break;
        case 4425:
          Core.HuntMonster("shipwreck", "Gilded Crystal Undead", "Crystallized Crowbar");
          break;
        case 4426:
          Core.HuntMonster("shipwreck", "Captain Nubar", "No More Nubar");
          break;
        case 4427:
          Core.GetMapItem(3573, 1, "shipwreck");
          break;
        case 4428:
          Core.HuntMonster("shipwreck", "Lobthulhu", "Lobster a la mode");
          break;
      }
    }
    Core.Unbank("Golden Scale", "Crystal Fragment", "Powder Flask", "Broken Anti-Au Crystal", "Flagon of Water", "Old Weapon", "Shell", "Crystallized Crowbar", "Trapdoor Key", "What is THAT?!");
    Core.TrashCan("Golden Scale", "Crystal Fragment", "Powder Flask", "Broken Anti-Au Crystal", "Flagon of Water", "Old Weapon", "Shell", "Crystallized Crowbar", "Trapdoor Key", "What is THAT?!");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ShipWreck();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
