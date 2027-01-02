// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/HerosHeartDay/LoveLockdown.cs
if (typeof Include === "function") Include("CoreStory.js");

var LoveLockdown = globalThis.LoveLockdown = class LoveLockdown {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Heart Token I", "Heart Token II", "Heart Token III", "Heart Token IV", "Heart Token V", "Heart Token VI", "Heart Token VII", "Heart Token VIII", "Heart Token IX", "Heart Token X", "Heart Token XI", "Heart Token XII", "Final Heart Token"] || [])));
    Core.SetOptions();
    this.StoryLine();
    Core.SetOptions(false);
  }
  StoryLine() {
    const __self = this;
    if (Core.CheckInventory("Final Heart Token")) {
      return;
    }
    if (!Core.isSeasonalMapActive("lovelockdown")) {
      return;
    }
    this.Story.LegacyQuestManager(QuestLogic, 4814, 4815, 4816, 4817, 4818, 4819, 4820, 4821, 4822, 4823, 4824, 4825, 4826);
    function QuestLogic() {
      switch (__self.Story.LegacyQuestID) {
        case 4814:
          Core.HuntMonster("lovelockdown", "Sweeter Fish", "Sweeter Fish Swished", 6);
          break;
        case 4815:
          Core.HuntMonster("lovelockdown", "O-Dokurose", "O-DokuROSE Defeated");
          break;
        case 4816:
          Core.GetMapItem(4217, 7, "lovelockdown");
          break;
        case 4817:
          Core.HuntMonster("lovelockdown", "Alchemist\u2019s Sorrow", "Alchemist\u0027s Sorrow Slain");
          break;
        case 4818:
          Core.GetMapItem(4218, "lovelockdown");
          Core.GetMapItem(4219, "lovelockdown");
          break;
        case 4819:
          Core.HuntMonster("lovelockdown", "Book Swarm", "Book Swarm Defeated", 7);
          break;
        case 4820:
          Core.GetMapItem(4220, 6, "lovelockdown");
          break;
        case 4821:
          Core.HuntMonster("lovelockdown", "Sock Wraith", "Sock Wraith Slain", 6);
          break;
        case 4822:
          Core.HuntMonster("lovelockdown", "Left Socktopus", "Left Socktopus Socked");
          break;
        case 4823:
          Core.HuntMonster("lovelockdown", "Thanotops", "Thanatops Obliterated");
          break;
        case 4824:
          Core.GetMapItem(4221, 6, "lovelockdown");
          break;
        case 4825:
          Core.HuntMonster("lovelockdown", "Ultra Cuddles", "Ultra Cuddles Defeated");
          break;
        case 4826:
          Core.HuntMonster("lovelockdown", "The Unrequited", "Unrequited Love Defeated");
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LoveLockdown();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
