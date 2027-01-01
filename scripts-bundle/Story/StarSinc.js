// Transpiled by AQMS Roslyn AST Transpiler from Story/StarSinc.cs
if (typeof Include === "function") Include("CoreStory.js");

var StarSinc = globalThis.StarSinc = class StarSinc {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Nova Badge 1.0", "Nova Badge 2.0", "Nova Badge 3.0", "Nova Badge 3.0", "Nova Badge 4.0", "Nova Badge 5.0", "Nova Badge 6.0", "Nova Badge 7.0", "Nova Badge 8.0", "Nova Badge 9.0", "Nova Badge 10.0", "Nova Badge 11.0", "SuperNova Badge"] || [])));
    Core.SetOptions();
    this.StarSincQuests();
    Core.SetOptions(false);
  }
  StarSincQuests() {
    const __self = this;
    if (Core.CheckInventory("SuperNova Badge")) {
      return;
    }
    Bot.Drops.Add(Core.QuestRewards(4400, 4401, 4402, 4403, 4404, 4405, 4406, 4407, 4408, 4409, 4410, 4412));
    Core.EquipClass(ClassType.Farm);
    this.Story.LegacyQuestManager(QuestLogic, 4400, 4401, 4402, 4403, 4404, 4405, 4406, 4407, 4408, 4409, 4410, 4412);
    function QuestLogic() {
      switch (__self.Story.LegacyQuestID) {
        case 4400:
          Core.Logger("Nova Badge 1");
          Core.HuntMonster("starsinc", "Star Sprites", "Stardust", 15);
          break;
        case 4401:
          Core.Logger("Nova Badge 2");
          Core.HuntMonster("starsinc", "Star Sprites", "Sprite Magic Essence", 7);
          break;
        case 4402:
          Core.Logger("Nova Badge 3");
          Core.GetMapItem(3607, 4, "starsinc");
          break;
        case 4403:
          Core.Logger("Nova Badge 4");
          Core.GetMapItem(3608, 1, "starsinc");
          break;
        case 4404:
          Core.Logger("Nova Badge 5");
          Core.HuntMonster("starsinc", "Infernal Imp", "Darkness Fragment", 5);
          Core.HuntMonster("starsinc", "Living Star", "Light Fragment", 5);
          break;
        case 4405:
          Core.Logger("Nova Badge 6");
          Core.KillMonster("watchtower", "Frame2", "Left", "Chaos Spider", "Chaos Fragment", 10);
          break;
        case 4406:
          Core.Logger("Nova Badge 7");
          Core.HuntMonster("starsinc", "Star Sprites", "Monster Killed", 15);
          break;
        case 4407:
          Core.Logger("Nova Badge 8");
          Core.HuntMonster("starsinc", "Fortress Guard", "Guard Slain", 5);
          break;
        case 4408:
          Core.Logger("Nova Badge 9");
          Core.HuntMonster("starsinc", "Fortress Guard", "Guard\u0027s Key");
          break;
        case 4409:
          Core.Logger("Nova Badge 10");
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("starsinc", "Prime Dominus", "Prime Defeated", false);
          Core.Join("whitemap");
          Core.Logger("Resetting map");
          break;
        case 4410:
          Core.EquipClass(ClassType.Solo);
          Core.Logger("Nova Badge 11");
          Core.GetMapItem(3609, 6, "starsinc");
          Core.Logger("Resetting map");
          Core.Join("whitemap");
          break;
        case 4412:
          Core.Logger("SuperNova Badge");
          Core.EquipClass(ClassType.Solo);
          Core.KillMonster("starsinc", "r15", "Left", "Final", "Final Defeated");
          Core.Join("whitemap");
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new StarSinc();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
