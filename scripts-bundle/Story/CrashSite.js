// Transpiled by AQMS Roslyn AST Transpiler from Story/CrashSite.cs
if (typeof Include === "function") Include("CoreStory.js");

var CrashSite = globalThis.CrashSite = class CrashSite {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["DwaToken I", "DwaToken II", "DwaToken III", "DwaToken IV", "DwaToken V", "DwaToken VI", "DwaToken VII", "DwaToken VIII", "DwaToken IX", "DwaToken X"] || [])));
    Core.SetOptions();
    this.StoryLine();
    Core.SetOptions(false);
  }
  StoryLine() {
    const __self = this;
    if (Core.CheckInventory("LastQuestDrop")) {
      return;
    }
    this.Story.LegacyQuestManager(QuestLogic, 4787, 4788, 4789, 4790, 4791, 4792, 4793, 4794, 4795, 4796);
    function QuestLogic() {
      switch (__self.Story.LegacyQuestID) {
        case 4787:
          Core.HuntMonster("crashsite", "Dwakel Warrior", "Pneumatic Relay");
          Core.HuntMonster("crashsite", "Flamethrower Dwakel", "Sonic Transducer");
          Core.HuntMonster("crashsite", "Dwakel Blaster", "Solenoid Helix");
          break;
        case 4788:
          Core.HuntMonster("crashsite", "Mithril Man", "Cosmic Dongle");
          break;
        case 4789:
          Core.GetMapItem(4192, 10, "crashsite");
          break;
        case 4790:
          Core.HuntMonster("crashruins", "Spacetime Anomaly", "Anomalies Destroyed", 12);
          break;
        case 4791:
          Core.HuntMonster("crashruins", "Unlucky Explorer", "Rusty Key", 7);
          break;
        case 4792:
          Core.HuntMonster("crashruins", "Spacetime Anomaly", "Space-time Energy", 10);
          break;
        case 4793:
          Core.GetMapItem(4191, 5, "crashruins");
          Core.HuntMonster("crashruins", "Unlucky Explorer", "Pyrotechnic Flares", 3);
          Core.HuntMonster("crashruins", "Unlucky Explorer", "Matchbook");
          Core.HuntMonster("crashruins", "Dwakel Soldier", "Metal Shrapnel", 10);
          break;
        case 4794:
          Core.HuntMonster("crashruins", "Chest", "Useless Junk", 12);
          break;
        case 4795:
          Core.GetMapItem(4190, 6, "crashruins");
          break;
        case 4796:
          Core.HuntMonster("crashruins", "Cluckmoo Idol", "Cluckmoo Idol Defeated");
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CrashSite();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
