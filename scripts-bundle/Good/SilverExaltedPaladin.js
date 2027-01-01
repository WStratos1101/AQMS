// Transpiled by AQMS Roslyn AST Transpiler from Good/SilverExaltedPaladin.cs
if (typeof Include === "function") Include("CoreStory.js");

var SEP = globalThis.SEP = class SEP {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.SilverExaltedPaladin();
    Core.SetOptions(false);
  }
  SilverExaltedPaladin() {
    if (Core.CheckInventory("Silver Exalted Paladin")) {
      return;
    }
    this.Story.PreLoad(this);
    Core.AddDrop("Silver Exalted Paladin");
    if (!Core.isCompletedBefore(7586)) {
      if (!this.Story.QuestProgression(7580)) {
        Core.EnsureAccept(7580);
        Core.KillMonster("dragonheart", "r3", "Left", "*", "Ancient Paladin Chest 1");
        Core.KillMonster("dragonheart", "r5", "Left", "*", "Ancient Paladin Chest 2");
        Core.KillMonster("dragonheart", "r7", "Left", "*", "Ancient Paladin Chest 3");
        Core.KillMonster("dragonheart", "r9", "Left", "*", "Ancient Paladin Chest 4");
        Core.KillMonster("dragonheart", "r10", "Left", "Tempest Dracolich", "Ancient Paladin Chest 5");
        Core.KillMonster("dragonheart", "r11", "Left", "Granite Dracolich", "Ancient Paladin Chest 6");
        Core.KillMonster("dragonheart", "r12", "Left", "Avatar of Desolich", "Ancient Paladin Chest 7");
        Core.EnsureComplete(7580);
      }
      this.Story.KillQuest(7581, "ectocave", "Ichor Dracolich", false);
      Core.EnsureCompleteChoose(7581);
      Core.ToBank(["Silver Exalted Helmet", "Silver Exalted Visor"]);
      this.Story.KillQuest(7582, "frozenruins", "Frostdeep Dweller", false);
      Core.EnsureCompleteChoose(7582);
      Core.ToBank(["Silver Exalted Winged Helm", "Silver Exalted Winged Visor"]);
      this.Story.KillQuest(7583, "thirdspell", "Great Solar Elemental", false);
      Core.ToBank("Silver Exalted Haloed Wings");
      this.Story.KillQuest(7584, "table", "Roach", false);
      Core.EnsureCompleteChoose(7584);
      Core.ToBank(["Silver Exalted Paladin Spear", "Silver Exalted Paladin Poleaxe", "Silver Exalted Spears of Light"]);
      this.Story.KillQuest(7585, "dracocon", "Singer", false);
      Core.EnsureCompleteChoose(7585);
      Core.ToBank(["Silver Exalted Paladin Blade", "Silver Exalted Paladin Axe"]);
    }
    Core.EnsureAccept(7586);
    Core.HuntMonster("warhorc", "General Drox", "Paladin Armor Found");
    Core.EnsureComplete(7586);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SEP();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
