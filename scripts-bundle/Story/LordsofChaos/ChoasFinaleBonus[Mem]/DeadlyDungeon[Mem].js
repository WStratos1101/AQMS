// Transpiled by AQMS Roslyn AST Transpiler from Story/LordsofChaos/ChoasFinaleBonus[Mem]/DeadlyDungeon[Mem].cs
if (typeof Include === "function") Include("CoreStory.js");

var DeadlyDungeon = globalThis.DeadlyDungeon = class DeadlyDungeon {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DeadlyDungeonQuest_Line();
    Core.SetOptions(false);
  }
  DeadlyDungeonQuest_Line() {
    if (Core.isCompletedBefore(3699)) {
      return;
    }
    if (!Core.IsMember) {
      Core.Logger("You need to be a member for complete this questline.");
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(3680, "deadlydungeon", "Dire Muncher ");
    this.Story.KillQuest(3681, "deadlydungeon", "Hulking Dire Wolf");
    this.Story.KillQuest(3682, "deadlydungeon", "Undead Dungeon Crawler");
    this.Story.KillQuest(3683, "deadlydungeon", "Hulking Dire Wolf");
    this.Story.MapItemQuest(3684, "deadlydungeon", 2764, 1);
    this.Story.KillQuest(3684, "deadlydungeon", "Dire Draugr");
    this.Story.MapItemQuest(3685, "deadlydungeon", 2756, 8);
    this.Story.KillQuest(3685, "deadlydungeon", "Hulking Dire Wolf");
    this.Story.KillQuest(3686, "deadlydungeon", "Weeping Spyball");
    this.Story.KillQuest(3687, "deadlydungeon", "Dire Muncher ");
    this.Story.KillQuest(3688, "deadlydungeon", "Weeping Spyball");
    this.Story.MapItemQuest(3689, "deadlydungeon", 2766, 1);
    this.Story.KillQuest(3689, "deadlydungeon", "DoomKitten");
    this.Story.MapItemQuest(3690, "deadlydungeon", 2765, 1);
    this.Story.KillQuest(3690, "deadlydungeon", "Dire Draugr");
    this.Story.KillQuest(3691, "deadlydungeon", "Giant Dungeon Spider");
    this.Story.KillQuest(3692, "deadlydungeon", "Undead Dungeon Crawler");
    this.Story.KillQuest(3693, "deadlydungeon", "Giant Dungeon Spider");
    this.Story.KillQuest(3694, "deadlydungeon", "Dire Draugr");
    this.Story.KillQuest(3695, "deadlydungeon", "Dire Draugr");
    this.Story.MapItemQuest(3696, "deadlydungeon", 2767, 1);
    this.Story.KillQuest(3696, "deadlydungeon", "DoomKitten");
    this.Story.KillQuest(3697, "deadlydungeon", "Giant Dungeon Spider");
    if (!this.Story.QuestProgression(3698)) {
      Core.EnsureAccept(3698);
      let quest = Core.InitializeWithRetries((() => Core.EnsureLoad(3698)));
      if ((quest != null)) {
        let Item = ((quest.Requirements || [])[0] ?? null);
        if ((Item != null)) {
          if (Core.CheckInventory(Item.ID, 100)) {
            Core.SellItem(Item.Name, 1);
          }
          Core.HuntMonster("deadlydungeon", "Dire Draugr", Item.Name, 100, false);
          Core.EnsureComplete(3698);
        } else {
          Core.Logger(`Quest ${quest.Name} returned no requirements.`);
        }
      } else {
        Core.Logger("Quest could not be loaded.");
      }
    }
    this.Story.KillQuest(3699, "deadlydungeon", "Chest Guardian");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DeadlyDungeon();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
