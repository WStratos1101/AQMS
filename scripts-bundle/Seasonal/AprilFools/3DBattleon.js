// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/AprilFools/3DBattleon.cs
if (typeof Include === "function") Include("CoreStory.js");

var Battleon3D = globalThis.Battleon3D = class Battleon3D {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Fools Token I", "Fools Token II", "Fools Token III", "Fools Token IV", "Fools Token V", "Fools Token VI", "Fools Token VII", "Fools Token VIII"] || [])));
    Core.SetOptions();
    this.StoryLine();
    Core.SetOptions(false);
  }
  StoryLine() {
    const __self = this;
    if ((Core.CheckInventory("Fools Token VIII") || !Core.isSeasonalMapActive("aqw3d"))) {
      return;
    }
    this.Story.LegacyQuestManager(QuestLogic, 4943, 4944, 4945, 4946, 4947, 4948, 4949, 4951);
    function QuestLogic() {
      switch (__self.Story.LegacyQuestID) {
        case 4943:
          Core.GetMapItem(4321, 1, "aqw3d");
          Core.GetMapItem(4322, 1, "aqw3d");
          Core.GetMapItem(4323, 1, "aqw3d");
          Core.GetMapItem(4324, 1, "aqw3d");
          break;
        case 4944:
          Core.HuntMonster("aqw3d", "Slime", "Smack All the Monsters", 5);
          Core.HuntMonster("aqw3d", "Clawg", "Especially the Clawgs", 5);
          break;
        case 4945:
          Core.HuntMonster("aqw3d", "3D Flying Eye", "Sp-Eye Sample", 2);
          Core.HuntMonster("aqw3d", "Clawg", "Clawg Sample", 2);
          Core.HuntMonster("aqw3d", "Slime", "Slime Sample", 2);
          Core.HuntMonster("aqw3d", "Frogzard", "Frogzard Sample", 2);
          break;
        case 4946:
          Core.HuntMonster("aqw3d", "3D Flying Eye", "Sp-Eye Beams", 6);
          break;
        case 4947:
          Core.HuntMonster("aqw3d", "Horc Warrior", "Armor Plating", 4);
          Core.HuntMonster("aqw3d", "Slime", "Nuts \u0026amp; Bolts", 6);
          break;
        case 4948:
          Core.HuntMonster("aqw3d", "Clawg", "Clawg Claws", 8);
          break;
        case 4949:
          Core.HuntMonster("artistalley", "Con Rot", "Infected With Con Rot", 6);
          break;
        case 4951:
          Core.HuntMonster("aqw3d", "Trolluk", "ADDING Machine");
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Battleon3D();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
