// Transpiled by AQMS Roslyn AST Transpiler from Story/CruxShip.cs
if (typeof Include === "function") Include("CoreStory.js");

var CruxShip = globalThis.CruxShip = class CruxShip {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.StoryLine();
    Core.SetOptions(false);
  }
  StoryLine(badge = false) {
    if (Core.isCompletedBefore(4614)) {
      return;
    }
    this.Story.PreLoad(this);
    Core.EquipClass(ClassType.Farm);
    if (!this.Story.QuestProgression(4598)) {
      Core.EnsureAccept(4598);
      Core.KillMonster("CruxShip", "r2", "Left", "Shadow Locust", "Locusts Defeated", 10);
      Core.EnsureComplete(4598);
    }
    if (!this.Story.QuestProgression(4599)) {
      Core.EnsureAccept(4599);
      Core.GetMapItem(3901, 2, "CruxShip");
      Core.KillMonster("CruxShip", "r2", "Left", "Shadow Locust", "Locusts Defeated", 5);
      Core.EnsureComplete(4599);
    }
    if (!this.Story.QuestProgression(4600)) {
      Core.Join("cruxship", "Enter", "Spawn");
      Core.Jump("Cut1", "Left");
      Bot.Wait.ForQuestComplete(4600);
      Core.Jump("Enter", "Spawn");
    }
    if (!Bot.Quests.IsUnlocked(4603)) {
      Core.EnsureAcceptmultiple([4601, 4602]);
      Core.Join("cruxship", "Enter", "Spawn");
      Core.Jump("r5", "Left");
      Core.Sleep(1500);
      Core.SendPackets(`%xt%zm%tryQuestComplete%${Bot.Map.RoomID}%4601%-1%false%1%wvz%`);
      Core.Sleep(1500);
      Bot.Wait.ForQuestComplete(4601);
      Core.SendPackets(`%xt%zm%moveToCell%${Bot.Map.RoomID}%Cut2%Left%`);
      Core.Sleep(1500);
      Core.SendPackets(`%xt%zm%tryQuestComplete%${Bot.Map.RoomID}%4602%1%false%1%wvz%`);
      Bot.Wait.ForQuestComplete(4602);
      Core.Sleep(1500);
      Core.Jump("r6", "Left");
    }
    this.Story.KillQuest(4603, "CruxShip", "Treasure Hunter");
    this.Story.MapItemQuest(4604, "CruxShip", 3902, 3);
    if (!this.Story.QuestProgression(4605)) {
      Core.Join("cruxship", "Enter", "Spawn");
      Core.Jump("Cut3", "Left");
      Bot.Wait.ForQuestComplete(4605);
      Core.Jump("Enter", "Spawn");
    }
    if (!this.Story.QuestProgression(4606)) {
      Core.EnsureAccept(4606);
      Core.HuntMonster("CruxShip", "Shadow Locust", "Locusts Beaten", 12);
      Core.EnsureComplete(4606);
    }
    if (!this.Story.QuestProgression(4607)) {
      Core.EnsureAccept(4607);
      Core.HuntMonster("CruxShip", "Nokris Plaguebringer", "Nokris Plaguebringer Defeated");
      Core.KillMonster("CruxShip", "r2", "Left", "Shadow Locust", "Locusts Defeated", 3);
      Core.EnsureComplete(4607);
    }
    if (!this.Story.QuestProgression(4610)) {
      Core.EnsureAccept(4610);
      Core.HuntMonster("CruxShip", "Ancient Mummy", "Mummy Defeated", 12);
      Core.HuntMonster("CruxShip", "Treasure Hunter", "Treasure Hunter Defeated", 8);
      Core.EnsureComplete(4610);
    }
    if (!this.Story.QuestProgression(4611)) {
      Core.EnsureAccept(4611);
      Core.HuntMonster("CruxShip", "Treasure Hunter Captain", "Captain Defeated");
      Core.HuntMonster("CruxShip", "Treasure Hunter", "Treasure Hunter Defeated", 8);
      Core.EnsureComplete(4611);
    }
    if (!this.Story.QuestProgression(4612)) {
      Core.Join("cruxship", "Enter", "Spawn");
      Core.Jump("Cut4", "Left");
      Bot.Wait.ForQuestComplete(4612);
    }
    if (!this.Story.QuestProgression(4613)) {
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(4613);
      Core.HuntMonster("CruxShip", "Apephryx", "Apephryx Defeated");
      Core.EnsureComplete(4613);
    }
    if (!this.Story.QuestProgression(4614)) {
      Core.Jump("Cut5", "Left");
      Bot.Wait.ForQuestComplete(4612);
    }
    if (!badge) {
      return;
    }
    if (!this.Story.QuestProgression(4616)) {
      Core.EquipClass(ClassType.Farm);
      Core.EnsureAccept(4616);
      Core.HuntMonster("Mummies", "Mummy", "Mummy Defeated", 100);
      Bot.Wait.ForQuestComplete(4616);
      Core.Sleep(2500);
      if (Core.HasWebBadge("Mummy Slayer")) {
        return;
      } else {
        Core.EnsureComplete(4616);
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CruxShip();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
