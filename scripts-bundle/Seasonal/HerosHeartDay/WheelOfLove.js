// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/HerosHeartDay/WheelOfLove.cs
if (typeof Include === "function") Include("CoreStory.js");

var WheeleOfLove = globalThis.WheeleOfLove = class WheeleOfLove {
  constructor() {
    this.Core = Core;
    this.Bot = Bot;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.DoWheeleOfLove();
    Core.SetOptions(false);
  }
  DoWheeleOfLove() {
    this.WheelOfLoveDungeon();
    this.WheelOfLoveQuest();
  }
  WheelOfLoveDungeon() {
    if (!Core.isSeasonalMapActive("wheeloflove")) {
      return;
    }
    if (Core.isCompletedBefore(5693)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(5684, "wheeloflove", "Love Shrub");
    this.Story.MapItemQuest(5685, "wheeloflove", 5146, 6);
    this.Story.MapItemQuest(5686, "wheeloflove", 5147, 4);
    this.Story.KillQuest(5686, "wheeloflove", "Lava Slime");
    this.Story.KillQuest(5687, "wheeloflove", "Undead Cherub");
    this.Story.MapItemQuest(5688, "wheeloflove", 5148);
    this.Story.KillQuest(5689, "wheeloflove", "Puppy Love");
    this.Story.KillQuest(5690, "wheeloflove", "Lil\u0027 Poot");
    this.Story.KillQuest(5691, "wheeloflove", "Last Year\u0027s Loser");
    this.Story.KillQuest(5692, "wheeloflove", "Lost Love");
    this.Story.KillQuest(5693, "wheeloflove", "Love Bug");
  }
  WheelOfLoveQuest() {
    let RewardOptions = Core.EnsureLoad(5694).Rewards;
    let RewardsList = [];
    for (const Item of __iter(RewardOptions)) {
      (RewardsList.push(Item.Name));
    }
    let Rewards = Array.from(RewardsList || []);
    if (Core.CheckInventory(Rewards)) {
      return;
    }
    Core.AddDrop(Rewards);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(Rewards))) {
      Core.EnsureAccept(5694);
      Core.HuntMonster("wheeloflove", "Undead Cherub", "Unlove Dart", 13);
      Core.EnsureCompleteChoose(5694, Rewards);
      Core.Sleep();
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new WheeleOfLove();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
