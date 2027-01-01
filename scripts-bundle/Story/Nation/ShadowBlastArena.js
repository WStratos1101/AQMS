// Transpiled by AQMS Roslyn AST Transpiler from Story/Nation/ShadowBlastArena.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var ShadowBlastArena = globalThis.ShadowBlastArena = class ShadowBlastArena {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Shadowscythe Round 1 Medal", "Shadowscythe Round 2 Medal", "Shadowscythe Round 3 Medal", "Shadowscythe Round 4 Medal", "Emblem of Gravelyn", "Diamond Token of Gravelyn"] || [])));
    Core.SetOptions();
    this.Doall();
    Core.SetOptions(false);
  }
  Doall() {
    this.StoryLineP1();
  }
  StoryLineP1() {
    const __self = this;
    if (Core.CheckInventory("Shadowscythe Round 4 Medal")) {
      return;
    }
    this.Story.LegacyQuestManager(QuestLogic, Core.FromTo(4733, 4736));
    function QuestLogic() {
      switch (__self.Story.LegacyQuestID) {
        case 4733:
          Core.HuntMonster("shadowblast", "Legion Airstrike", "Legion Rookie Defeated", 5);
          Core.HuntMonster("shadowblast", "CaesarIsTheDark", "Nation Rookie Defeated", 5);
          break;
        case 4734:
          Core.HuntMonster("shadowblast", "Legion Fenrir", "Legion Veteran Defeated", 7);
          Core.HuntMonster("shadowblast", "Carnage", "Nation Veteran Defeated", 7);
          break;
        case 4735:
          Core.HuntMonster("shadowblast", "Legion Cannon", "Legion Elite Defeated", 10);
          Core.HuntMonster("shadowblast", "Minotaurofwar", "Nation Elite Defeated", 10);
          break;
        case 4736:
          Core.HuntMonster("shadowblast", "Shadow Destroyer", "Shadowscythe Destroyer Vanquished");
          break;
      }
    }
  }
  EmblemofGravelyn(quant = 100) {
    if (Core.CheckInventory("Emblem of Gravelyn", quant)) {
      return;
    }
    if (!Core.CheckInventory("Shadowscythe Round 4 Medal")) {
      this.StoryLineP1();
    }
    Core.RegisterQuests(4750);
    Core.FarmingLogger("Diamond Token of Dage", quant);
    Core.AddDrop("Emblem of Gravelyn");
    while ((!Bot.ShouldStop() & !Core.CheckInventory("Emblem of Gravelyn", quant))) {
      Core.HuntMonster("shadowblast", "Carnage", "Shadow Seal", 1, false);
      Core.HuntMonster("shadowblast", "Legion Fenrir", "Gem of Superiority", 1, false);
      Bot.Wait.ForPickup("Emblem of Gravelyn");
    }
    Core.CancelRegisteredQuests();
  }
  DiamondTokenofGravelyn(quant = 100) {
    if (Core.CheckInventory("Diamond Token of Dage", quant)) {
      return;
    }
    if (!Core.CheckInventory("Shadowscythe Round 4 Medal")) {
      this.StoryLineP1();
    }
    Core.AddDrop("Legion Token", "Diamond Token of Dage");
    Core.FarmingLogger("Diamond Token of Dage", quant);
    Core.RegisterQuests(4750);
    while ((!Bot.ShouldStop() & !Core.CheckInventory("Diamond Token of Dage", quant))) {
      Core.EquipClass(ClassType.Farm);
      Core.KillMonster("tercessuinotlim", "m2", "Left", "*", "Defeated Makai", 25, false);
      Core.EquipClass(ClassType.Solo);
      Core.KillMonster("aqlesson", "Frame9", "Right", "Carnax", "Carnax Eye");
      Core.HuntMonster("deepchaos", "Kathool", "Kathool Tentacle");
      Core.KillMonster("dflesson", "r12", "Right", 29, 33257, true, true);
      Core.HuntMonster("lair", "Red Dragon", "Red Dragon\u0027s Fang");
      Core.HuntMonster("bloodtitan", "Blood Titan", "Blood Titan\u0027s Blade");
      Bot.Wait.ForPickup("Diamond Token of Dage");
    }
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ShadowBlastArena();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
