// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/HanzoOrbQuest.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var HanzoOrbQuest = globalThis.HanzoOrbQuest = class HanzoOrbQuest {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.HanzoOrb();
  }
  HanzoOrb(Reward = "Any", quant = 1, AnyReward = false) {
    let questID = 0;
    if (Core.CheckInventory("Astral Orb Pet")) {
      Core.Logger("Using \u0022Astral Orb Pet Quest\u0022");
      (questID = 4020);
    } else {
      if (Core.CheckInventory("Crimson Orb Pet")) {
        Core.Logger("Using \u0022Crimson Orb Pet Quest\u0022");
        (questID = 4019);
      } else {
        Core.Logger("Neither orb owned, stopping");
        return;
      }
    }
    let rewards = Core.QuestRewards(questID);
    Core.AddDrop(rewards);
    Core.RegisterQuests(questID);
    if (AnyReward) {
      for (const item of __iter(rewards)) {
        while ((!Bot.ShouldStop() && ((!Core.CheckInventory(item) || !Bot.Inventory.IsMaxStack(item))))) {
          Core.HuntMonster("graveyard", "Big Jack Sprat", "Jacked Eye", 5, false);
          Core.HuntMonster("marsh", "Dreadspider", "Dreadspider Silk", false);
          Core.KillMonster("tercessuinotlim", "m2", "Left", "*", "Makai Fang", 5, false);
          Core.HuntMonster("bludrut", "Rattlebones", "Rattle Bones", 3, false);
        }
      }
    } else {
      while ((!Bot.ShouldStop() && !Core.CheckInventory(Reward, quant))) {
        Core.HuntMonster("graveyard", "Big Jack Sprat", "Jacked Eye", 5, false);
        Core.HuntMonster("marsh", "Dreadspider", "Dreadspider Silk", false);
        Core.KillMonster("tercessuinotlim", "m2", "Left", "*", "Makai Fang", 5, false);
        Core.HuntMonster("bludrut", "Rattlebones", "Rattle Bones", 3, false);
      }
    }
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new HanzoOrbQuest();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
