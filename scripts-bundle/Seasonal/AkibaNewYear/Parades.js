// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/AkibaNewYear/Parades.cs
if (typeof Include === "function") Include("CoreStory.js");

var Parades = globalThis.Parades = class Parades {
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
    const __self = this;
    if ((Core.CheckInventory("Parades Token XI") || !Core.isSeasonalMapActive("parades"))) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    this.Story.LegacyQuestManager(QuestLogic, 4830, 4831, 4832, 4833, 4834, 4835, 4836, 4837, 4838, 4839, 4840, 4841, 4842);
    function QuestLogic() {
      switch (__self.Story.LegacyQuestID) {
        case 4830:
          if (!Core.CheckInventory("Cool Lemonade")) {
            Core.EnsureAccept(4830);
            Core.GetMapItem(4226, 1, "parades");
            Core.EnsureComplete(4830);
            Bot.Wait.ForPickup("Cool Lemonade");
          }
          break;
        case 4831:
          Core.HuntMonster("parades", "Paper Lantern", "Paper Lantern Destroyed", 6, false);
          Core.GetMapItem(4232, 5, "parades");
          break;
        case 4832:
          Core.HuntMonster("parades", "Xingzhi", "Xingzhi Slain", 8, false);
          break;
        case 4833:
          Core.GetMapItem(4227, 1, "parades");
          Core.GetMapItem(4228, 6, "parades");
          break;
        case 4834:
          Core.HuntMonster("parades", "Shushen", "Shushen Slain", 10, false);
          break;
        case 4835:
          Core.HuntMonster("parades", "Raven", "Raven Feathers", 5, false);
          Core.HuntMonster("parades", "Lingzhi", "Lingzhi Spores", 5, false);
          break;
        case 4836:
          Core.GetMapItem(4233, 1, "parades");
          Bot.Wait.ForPickup("Sleepytime Necklace");
          break;
        case 4837:
          Core.GetMapItem(4229, 8, "parades");
          Core.HuntMonster("parades", "Carnaval Mask", "Carnaval Mask Destroyed", 6, false);
          break;
        case 4838:
          Core.HuntMonster("parades", "Boiuna", "Boiuna Slain", 10, false);
          break;
        case 4839:
          Core.GetMapItem(4230, 8, "parades");
          break;
        case 4840:
          Core.HuntMonster("parades", "Shushen", "Spectral Essence", 8, false);
          Core.HuntMonster("parades", "Raven", "Raven\u0027s Blood", 4, false);
          break;
        case 4841:
          Core.HuntMonster("hachiko", "Ninja Nopperabo", "Scroll of Summoning", false);
          break;
        case 4842:
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("parades", "Oni", "Oni Defeated", false);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Parades();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
