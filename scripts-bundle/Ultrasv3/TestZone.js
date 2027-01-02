// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv3/TestZone.cs
if (typeof Include === "function") Include("Ultras/CoreEngine.js");
if (typeof Include === "function") Include("Ultras/CoreUltra.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");

var TestZone = globalThis.TestZone = class TestZone {
  constructor() {
    this.Bot = Bot;
  }
  get Core() { return __singleton("CoreEnginev1"); }
  set Core(_v) {}
  get Ultra() { return __singleton("CoreUltrav1"); }
  set Ultra(_v) {}
  ScriptMain(bot) {
    Core.Boot();
    this.Test();
    Bot.StopSync();
  }
  Test() {
    Core.KillQuest(165, "lair", "Water Draconian|Wyvern");
    Core.KillQuest(166, "lair", "Bronze Draconian|Purple Draconian|Venom Draconian");
    Core.KillQuest(167, "lair", "Dark Draconian|Golden Draconian");
    Core.KillQuest(168, "lair", "Red Dragon");
    Core.KillQuest(169, "lair", "Bronze Draconian|Purple Draconian|Venom Draconian");
    Core.KillQuest(109, "lair", "Bronze Draconian|Purple Draconian|Venom Draconian");
    Core.KillQuest(110, "lair", "Bronze Draconian|Purple Draconian|Venom Draconian");
    Core.KillQuest(111, "lair", "Bronze Draconian|Purple Draconian|Venom Draconian");
    Core.ChooseBestEnhancement("Weapon", "Valiance", "Spiral Carve", "Fighter");
    Core.ChooseBestEnhancement("Helm", "Pneuma", "Wizard");
    Core.ChooseBestEnhancement("Cape", "Vainglory", "Wizard");
  }
  JoinDemo() {
    Core.Join("greenguardwest");
    Core.Join("greenguardwest", "Enter", "Left");
    Core.Join("battleon", true);
    Core.Join("museum", 8383);
  }
  BestCellDemo() {
    Core.ChooseBestCell("Slime");
    Core.ChooseBestCell("Slime, Frogzard");
    Core.ChooseBestCell("Slime|Frogzard");
    Core.ChooseBestCell("*");
    Core.ChooseBestCell("Slime, Frogzard");
    Core.ChooseBestCell("Slime, Frogzard", true);
    Core.ChooseBestCell("Slime", "Farm1", "Left");
  }
  BuyItemDemo() {
    Core.BuyItem("Item", 2036, "Map", 5);
    Core.BuyItem(12345, 2036, "Map", 3);
    Core.BuyItem("Item", 2036, "Map", false);
    Core.BuyItem("Item", 2036, "Map", 10, false);
    Core.BuyItem("Item", 2036, "Map", 4, false);
    Core.BuyItem("Item", 1200, "Map", true);
    Core.BuyItem("Item", 456, "Map", false);
    Core.BuyItem("Item", 789, "Map", 10000);
    Core.BuyItem("Item", 111, "Map", false);
    Core.BuyItem("Item", 222, "Map", false);
  }
  AuraDemo() {
    let hasMightSelf = Core.HasAura("Might", true);
    let hasBleedTarget = Core.HasAura("Bleeding", false);
    let anyBuffSelf = Core.HasAnyAura(["Might", "Sage", "Battle Elixir"], true);
    let targetHasOther = Core.HasAnyAuraOtherThan("Stunned", false);
    let mightStacks = Core.GetAuraStacks("Might", true);
    let stunLeft = Core.GetAuraSecondsRemaining("Stunned", false);
    let has3StacksSelf = Core.Stacks("Might", 3, true);
    let stunEndingSoon = Core.Left("Stunned", 2, false);
    if (!Core.HasAura("Might", true)) {
    }
    if (Core.Stacks("Bleeding", 5, false)) {
    }
    if (Core.Left("Shield", 1, true)) {
    }
    if ((Core.GetAuraStacks("Nonexistent", true) === 0)) {
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TestZone();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
