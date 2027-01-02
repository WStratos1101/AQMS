// Transpiled by AQMS Roslyn AST Transpiler from Story/QueenofMonsters/Extra/LivingDungeon.cs
if (typeof Include === "function") Include("CoreStory.js");

var LivingDungeon = globalThis.LivingDungeon = class LivingDungeon {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.LivingDungeonStory();
    Core.SetOptions(false);
  }
  LivingDungeonStory() {
    if (Core.isCompletedBefore(4384)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.ChainQuest(4348);
    this.Story.KillQuest(4349, "livingdungeon", "Root of Evil");
    this.Story.KillQuest(4350, "livingdungeon", "Seed Spitter");
    if (!this.Story.QuestProgression(4351)) {
      Core.EnsureAccept(4351);
      Core.HuntMonster("livingdungeon", "Evil Plant Horror", "It\u0027s a CLUE!", 10);
      Core.EnsureComplete(4351);
    }
    this.Story.KillQuest(4352, "livingdungeon", "Weeping Widowmaker");
    this.Story.KillQuest(4353, "livingdungeon", "Chia Warrior");
    if (!this.Story.QuestProgression(4354)) {
      Core.EnsureAccept(4354);
      Core.HuntMonster("livingdungeon", "Titan Decay", "Titan Decay defeated", 5);
      Core.HuntMonster("livingdungeon", "Seed Spitter", "Seed Spitter de-seeded", 5);
      Core.HuntMonster("livingdungeon", "Evil Plant Horror", "Evil Plant Horror defeated", 5);
      Core.EnsureComplete(4354);
    }
    this.Story.KillQuest(4355, "livingdungeon", "Evil Tree Faerie");
    this.Story.KillQuest(4356, "livingdungeon", "Vulchurion");
    if (!this.Story.QuestProgression(4357)) {
      Core.EnsureAccept(4357);
      Core.HuntMonster("livingdungeon", "Evil Plant Horror", "Magic Tree Bark", 10);
      Core.EnsureComplete(4357);
    }
    if (!this.Story.QuestProgression(4358)) {
      Core.EnsureAccept(4358);
      Core.HuntMonster("livingdungeon", "Evil Plant Horror", "Titan\u0027s Heart", 1);
      Core.EnsureComplete(4358);
    }
    this.Story.KillQuest(4359, "livingdungeon", "Drayko");
    if (!this.Story.QuestProgression(4360)) {
      Core.EnsureAccept(4360);
      Core.HuntMonster("livingdungeon", "Evil Plant Horror", "Monsters defeated", 15);
      Core.EnsureComplete(4360);
    }
    if (!this.Story.QuestProgression(4361)) {
      Core.EnsureAccept(4361);
      Core.HuntMonster("livingdungeon", "Evil Plant Horror", "Tree Titan Brain Chunk", 10);
      Core.EnsureComplete(4361);
    }
    this.Story.KillQuest(4362, "treetitanbattle", "Dakka the Dire Dragon");
    this.Story.KillQuest(4363, "livingdungeon", "Lil\u0027 Poot");
    this.Story.KillQuest(4364, "livingdungeon", "Epic Drop");
    Core.AddDrop("Wooden Ring", "Salad!", "Weeping Widowmaker Bone", "Chia in a pot!", "Fairy Phone", "Vulchurion Quill", "Drayko\u0027s Medallion", "Giant Dakka Fang");
    if (!Core.CheckInventory("Drayko\u0027s Medallion")) {
      Core.Logger("Drayko\u0027s Medallion not found, finding it for you");
      Core.EnsureAccept(4383);
      if (!Core.CheckInventory("Vulchurion Quill")) {
        Core.Logger("Vulchurion Quill not found, finding it for you");
        Core.EnsureAccept(4382);
        if (!Core.CheckInventory("Fairy Phone")) {
          Core.Logger("Fairy Phone not found, finding it for you");
          Core.EnsureAccept(4381);
          if (!Core.CheckInventory("Chia in a pot!")) {
            Core.Logger("Chia in a pot! not found, finding it for you");
            Core.EnsureAccept(4380);
            if (!Core.CheckInventory("Weeping Widowmaker Bone")) {
              Core.Logger("Weeping Widowmaker Bone not found, finding it for you");
              Core.EnsureAccept(4379);
              if (!Core.CheckInventory("Salad!")) {
                Core.Logger("Salad! not found, finding it for you");
                Core.EnsureAccept(4378);
                if (!Core.CheckInventory("Wooden Ring")) {
                  Core.Logger("Wooden Ring not found, finding it for you");
                  Core.EnsureAccept(4377);
                  Core.HuntMonster("livingdungeon", "Root of Evil", "Wooden Ring Piece", 5);
                  Core.EnsureComplete(4377);
                  Bot.Wait.ForPickup("Wooden Ring");
                  Core.Sleep(1000);
                }
                Core.HuntMonster("livingdungeon", "Evil Plant Horror", "Evil Plant Horror Leaf", 6);
                Core.EnsureComplete(4378);
                Bot.Wait.ForPickup("Salad!");
                Core.Sleep(1000);
              }
              Core.HuntMonster("livingdungeon", "Weeping Widowmaker", "Widowmaker deboned", 5);
              Core.EnsureComplete(4379);
              Bot.Wait.ForPickup("Weeping Widowmaker Bone");
              Core.Sleep(1000);
            }
            Core.HuntMonster("livingdungeon", "Chia Warrior", "Chia Warrior defeated", 3);
            Core.EnsureComplete(4380);
            Bot.Wait.ForPickup("Chia in a pot!");
            Core.Sleep(1000);
          }
          Core.HuntMonster("livingdungeon", "Evil Tree Faerie", "Fairy Purse", 5);
          Core.EnsureComplete(4381);
          Bot.Wait.ForPickup("Fairy Phone");
          Core.Sleep(1000);
        }
        Core.HuntMonster("livingdungeon", "Vulchurion", "Vulchurion Feather", 3);
        Core.EnsureComplete(4382);
        Bot.Wait.ForPickup("Vulchurion Quill");
        Core.Sleep(1000);
      }
      Core.HuntMonster("livingdungeon", "Drayko", "Drayko Defeated... again");
      Core.EnsureComplete(4383);
      Bot.Wait.ForPickup("Drarko\u0027s Medalion");
      Core.Sleep(1000);
    }
    if (!this.Story.QuestProgression(4384)) {
      Core.Logger("Giant Dakka Fang not found, finding it for you");
      Core.EnsureAccept(4384);
      Core.HuntMonster("treetitanbattle", "Dakka the Dire Dragon", "Dakka Defeated... again");
      Core.EnsureComplete(4384);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LivingDungeon();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
