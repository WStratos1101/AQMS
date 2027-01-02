// Transpiled by AQMS Roslyn AST Transpiler from Story/Legion/DageTheEvilIsland/CoreDageTheEvilIsland.cs
if (typeof Include === "function") Include("CoreStory.js");

var CoreDageTheEvilIsland = globalThis.CoreDageTheEvilIsland = class CoreDageTheEvilIsland {
  constructor() {
    this.EnvyItems = ["Envy Token V", "Envy Token IV", "Envy Token III", "Envy Token II", "Envy Token I"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    Core.RunCore();
    Core.SetOptions(false);
  }
  CompleteDageTheEvilIslandStory() {
    if (Core.isCompletedBefore(5658)) {
      Core.Logger("Saga Complete: Dage  the Evil Island");
      return;
    }
    this.DarkFortress();
    this.Seraph();
    this.LegionCrypt();
    this.EnvyMap();
    this.Laken();
  }
  DarkFortress() {
    if (Core.isCompletedBefore(4092)) {
      Core.Logger("StoryLine Complete:   DarkFortress storyline");
      return;
    }
    this.Story.PreLoad(this);
    Core.AddDrop("Ultra Dark Mystery Stone Of Evil Animosity");
    if (!this.Story.QuestProgression(4084)) {
      Core.EnsureAccept(4084);
      Core.HuntMonster("darkfortress", "Dark Makai", "Dark Makai Slain", 13);
      Core.HuntMonster("darkfortress", "Dark Makai", "Cavern Dweller Slain", 13);
      Core.EnsureComplete(4084);
    }
    if (!this.Story.QuestProgression(4085)) {
      Core.EnsureAccept(4085);
      Core.HuntMonster("DarkFortress", "Ninja Spy", "Spy Slain", 6);
      Core.HuntMonster("DarkFortress", "Cloaked Fiend", "Elemental Slain", 6);
      Core.HuntMonster("DarkFortress", "Cloaked Fiend", "Cloaked Fiend Slain", 6);
      Core.EnsureComplete(4085);
    }
    if ((!this.Story.QuestProgression(4086) || !Core.CheckInventory("Ultra Dark Mystery Stone Of Evil Animosity"))) {
      Core.AddDrop("Ultra Dark Mystery Stone Of Evil Animosity");
      Core.EnsureAccept(4086);
      Core.HuntMonster("DarkFortress", "Infernalfiend", "Ultra Dark Mystery Stone");
      Core.EnsureComplete(4086);
      Bot.Wait.ForPickup("Ultra Dark Mystery Stone Of Evil Animosity");
    }
    if (!this.Story.QuestProgression(4088)) {
      Core.EnsureAccept(4088);
      Core.HuntMonster("darkfortress", "Cloaked Fiend", "Guard Slain", 13);
      Core.EnsureComplete(4088);
    }
    this.Story.KillQuest(4089, "DarkFortress", "Dark Elemental");
    if (!this.Story.QuestProgression(4090)) {
      Core.EnsureAccept(4090);
      Core.HuntMonster("darkfortress", "Dark Elemental", "Rune Scroll", 1);
      Core.HuntMonster("darkfortress", "Cloaked Fiend", "Fiend Scroll", 1);
      Core.EnsureComplete(4090);
    }
    this.Story.KillQuest(4091, "DarkFortress", "Wilhelm");
    this.Story.KillQuest(4092, "DarkFortress", "Dage The Evil");
  }
  Seraph() {
    if (Bot.Quests.IsUnlocked(4186)) {
      Core.Logger("StoryLine Complete:   Seraph storyline");
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(4181, "Seraph", 3280);
    this.Story.KillQuest(4182, "Seraph", "Seraphic Recruit");
    if (!this.Story.QuestProgression(4183)) {
      Core.EnsureAccept(4183);
      Core.HuntMonster("seraph", "Legion Infiltrator", "Spy Rumors", 5);
      Core.HuntMonster("seraph", "Legion Infiltrator", "Seraphic Scrolls", 3);
      Core.HuntMonster("seraph", "Legion Infiltrator", "Undead Legion Sigil", 7);
      Core.EnsureComplete(4183);
    }
    this.Story.KillQuest(4184, "Seraph", "Legion Augur");
    if (!this.Story.QuestProgression(4185)) {
      Core.EnsureAccept(4185);
      Core.KillMonster("Seraph", "r6", "Left", "Legion Infiltrator", "Legion Infiltrators Defeated", 10, false);
      Core.EnsureComplete(4185);
    }
    Core.Logger("if the quest \u0022Finders Keepers\u0022 [4186] is not Unlocked, the Bot will then do the previous Quest \u0022It\u0027s War!\u0022 10x");
    while ((!Bot.ShouldStop() && !Bot.Quests.IsUnlocked(4186))) {
      Core.EnsureAccept(4185);
      Core.KillMonster("Seraph", "r6", "Left", "Legion Infiltrator", "Legion Infiltrators Defeated", 10, false);
      Core.EnsureComplete(4185);
    }
  }
  LegionCrypt() {
    if (Core.isCompletedBefore(4195)) {
      Core.Logger("StoryLine Complete:   LegionCrypt storyline");
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(4186, "LegionCrypt", "Gravedigger");
    this.Story.KillQuest(4187, "LegionCrypt", "Undead Infantry");
    this.Story.KillQuest(4188, "LegionCrypt", "Legion Doomknight");
    if (!this.Story.QuestProgression(4189)) {
      Core.EnsureAccept(4189);
      Core.GetMapItem(3295, 5, "LegionCrypt");
      Core.HuntMonster("legioncrypt", "Gravedigger", "Gravedigger Gun", 5);
      Core.EnsureComplete(4189);
    }
    if (!this.Story.QuestProgression(4190)) {
      Core.EnsureAccept(4190);
      Core.GetMapItem(3296, 5, "LegionCrypt");
      Core.HuntMonster("legioncrypt", "Legion DoomKnight", "Dead Doomknight", 6);
      Core.EnsureComplete(4190);
    }
    this.Story.MapItemQuest(4191, "LegionCrypt", 3297);
    if (!this.Story.QuestProgression(4192)) {
      Core.EnsureAccept(4192);
      Core.HuntMonster("legioncrypt", "Gravedigger", "Gravedigger Knife", 6);
      Core.HuntMonster("legioncrypt", "Legion DoomKnight", "Legion Weapons", 7);
      Core.EnsureComplete(4192);
    }
    this.Story.KillQuest(4193, "LegionCrypt", "Legion Doomknight");
    this.Story.KillQuest(4194, "LegionCrypt", "Vincenzo");
    this.Story.KillQuest(4195, "LegionCrypt", "Brutus");
  }
  EnvyMap() {
    const __self = this;
    if (Core.isCompletedBefore(4893)) {
      Core.Logger("StoryLine Complete:   Envy storyline");
      return;
    }
    this.Story.PreLoad(this);
    this.Story.LegacyQuestManager(QuestLogic, Core.FromTo(4884, 4886));
    if (!this.Story.QuestProgression(4887)) {
      Core.EnsureAccept(4887);
      Core.HuntMonster("Envy", "Fawning Sycophant", "Clue");
      Core.HuntMonster("Envy", "Fawning Sycophant", "Secret");
      Core.HuntMonster("Envy", "Fawning Sycophant", "Gossip");
      Core.HuntMonster("Envy", "Fawning Sycophant", "Sincere but Unhelpful Praise");
      Core.EnsureComplete(4887);
    }
    this.Story.LegacyQuestManager(QuestLogic2, Core.FromTo(4888, 4889));
    function QuestLogic() {
      switch (__self.Story.LegacyQuestID) {
        case 4884:
          Core.HuntMonster("Envy", "Legion Defector", "Legion Defectors Beaten", 3);
          Core.HuntMonster("Envy", "Fawning Sycophant", "Fawning Sycophants Beaten", 4);
          break;
        case 4885:
          Core.GetMapItem(4278, 4, "Envy");
          break;
        case 4886:
          Core.HuntMonster("Envy", "Fawning Sycophant", "Sycophant Hood");
          Core.HuntMonster("Envy", "Fawning Sycophant", "Sycophant Tunic");
          Core.HuntMonster("Envy", "Fawning Sycophant", "Sycophant Medallion");
          Core.HuntMonster("Envy", "Fawning Sycophant", "Sycophant Boots");
          break;
      }
    }
    function QuestLogic2() {
      switch (__self.Story.LegacyQuestID) {
        case 4888:
          Core.HuntMonster("Envy", "Disciple of Envy", "Disciple Helm");
          Core.HuntMonster("Envy", "Disciple of Envy", "Disciple Chestplate");
          Core.HuntMonster("Envy", "Disciple of Envy", "Disciple Leggings");
          Core.HuntMonster("Envy", "Disciple of Envy", "Disciple Blade");
          break;
        case 4889:
          Core.HuntMonster("Envy", "Legion Spy", "Legion Spies Defeated", 8);
          break;
      }
    }
    if (!this.Story.QuestProgression(4890)) {
      Core.EnsureAccept(4890);
      Core.HuntMonster("Envy", "Disciple of Envy", "Semi-Useful Information");
      Core.HuntMonster("Envy", "Disciple of Envy", "Cult Propaganda");
      Core.HuntMonster("Envy", "Disciple of Envy", "Another Clue");
      Core.HuntMonster("Envy", "Disciple of Envy", "Bad Puns");
      Core.EnsureComplete(4890);
    }
    if (!this.Story.QuestProgression(4891)) {
      Core.EnsureAccept(4891);
      Core.HuntMonster("envy", "Legion Defector", "Part 1", 1);
      Core.HuntMonster("envy", "Fawning Sycophant", "Part 2", 1);
      Core.HuntMonster("envy", "Disciple of Envy", "Part 3", 1);
      Core.EnsureComplete(4891);
    }
    this.Story.KillQuest(4892, "Envy", "Envy");
    this.Story.KillQuest(4893, "Envy", "Queen of Envy");
  }
  Laken() {
    if (Core.isCompletedBefore(5658)) {
      Core.Logger("StoryLine Complete:   Laken storyline");
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(5648)) {
      Core.EnsureAccept(5648);
      Core.HuntMonster("laken", "Cyborg Dog", "Cyborg Dogs Slain", 4);
      Core.HuntMonster("laken", "Augmented Guard", "Augmented Guards Slain", 4);
      Core.EnsureComplete(5648);
    }
    this.Story.KillQuest(5649, "Laken", "Mad Scientist");
    this.Story.KillQuest(5650, "Laken", "Mad Scientist");
    this.Story.MapItemQuest(5651, "Laken", 5123);
    if (!this.Story.QuestProgression(5652)) {
      this.Story.KillQuest(5652, "Laken", "Dr Eisenbacke");
      Bot.Wait.ForCellChange("Cut2");
      Core.JumpWait();
    }
    if (!this.Story.QuestProgression(5653)) {
      Core.EnsureAccept(5653);
      Core.GetMapItem(5124, 1, "Laken");
      Core.HuntMonster("laken", "Dustbunny", "Dustbunny Slain", 5);
      Core.EnsureComplete(5653);
    }
    if (!this.Story.QuestProgression(5654)) {
      Core.EnsureAccept(5654);
      Core.GetMapItem(5125, 1, "Laken");
      Core.HuntMonster("laken", "Closet Moth", "Closet Moth Slain", 5);
      Core.EnsureComplete(5654);
    }
    if (!this.Story.QuestProgression(5655)) {
      this.Story.MapItemQuest(5655, "Laken", 5126);
      Bot.Wait.ForCellChange("Cut3");
      Core.JumpWait();
    }
    if (!this.Story.QuestProgression(5656)) {
      Core.EnsureAccept(5656);
      if ((Bot.Player.Cell() !== "r10a")) {
        Core.Jump("r10a");
      }
      Core.KillMonster("Laken", "r10a", "Left", "Ada", "Spar With Ada");
      Bot.Wait.ForQuestComplete(5656);
      Core.JumpWait();
    }
    if (!this.Story.QuestProgression(5657)) {
      Core.EnsureAccept(5657);
      if ((Bot.Player.Cell() !== "r11")) {
        Core.Jump("r11");
      }
      Core.KillMonster("Laken", "r11", "Left", "Ada", "Spar Again");
      Bot.Wait.ForQuestComplete(5657);
      Core.JumpWait();
      Core.EnsureComplete(5657);
    }
    if (!this.Story.QuestProgression(5658)) {
      Core.EnsureAccept(5658);
      if ((Bot.Player.Cell() !== "r12")) {
        Core.Jump("r12");
      }
      Core.KillMonster("Laken", "r12", "Left", "Ada", "Spar One More Time");
      Bot.Wait.ForQuestComplete(5658);
      Bot.Wait.ForCellChange("Cut4");
      Core.JumpWait();
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreDageTheEvilIsland();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
