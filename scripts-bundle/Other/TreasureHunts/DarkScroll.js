// Transpiled by AQMS Roslyn AST Transpiler from Other/TreasureHunts/DarkScroll.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var DarkScroll = globalThis.DarkScroll = class DarkScroll {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Example();
    Core.SetOptions(false);
  }
  Example() {
    if (Core.CheckInventory(["The Point", "The Point Sword"])) {
      return;
    }
    if (!Core.CheckInventory("Deciphered Scroll")) {
      Core.Logger(`Step 1 Dark Scroll`);
      Core.EquipClass(ClassType.Farm);
      Core.KillMonster("tercessuinotlim", "m2", "Left", "*", "Dark Scroll", false);
      if (!Core.CheckInventory("Amethyst Inferno Tome")) {
        Core.Logger(`Step 2 Libro dell'Inferno`);
        if (!Core.CheckInventory("Libro dell\u0027Inferno")) {
          Core.BuyItem("zazul", 336, "Libro dell\u0027Inferno");
        }
        Core.EquipClass(ClassType.Solo);
        this.Adv.GearStore(true);
        Core.Logger(`Step 3 Amethyst Gem`);
        Core.HuntMonster("onslaughttower", "Maximillian Lionfang", "Amethyst Gem", false, false);
        this.Adv.GearStore(true, true);
        Core.Logger(`Step 4 Amethyst Inferno Tome`);
        Core.BuyItem("yokaiwar", 1370, "Amethyst Inferno Tome");
      }
      Core.Logger(`Step 5 Burning Seal`);
      Core.HuntMonster("phoenixrise", "Cinderclaw", "Burning Seal", false, false);
      Core.Logger(`Step 6 Blazing Catalyst`);
      if (!Core.CheckInventory(77148)) {
        Bot.Drops.Add(77148);
        Core.GetMapItem(11464, 1, "feverfew");
        Bot.Wait.ForDrop(77148, 20);
        Bot.Wait.ForPickup(77148);
      }
      Core.Logger(`Step 7 Deciphered Scroll`);
      Core.ChainComplete(5027);
      Core.BuyItem("Icarus", 590, "Deciphered Scroll");
    }
    Core.Logger(`Step 8 Rewards`);
    Core.AddDrop(38805, 41969);
    if (!Core.CheckInventory(38805)) {
      Core.EnsureAccept(3003);
      Core.GetMapItem(11475, 1, "junkheap");
      Core.EnsureComplete(3003, 38805);
    }
    if (!Core.CheckInventory(41969)) {
      Core.EnsureAccept(3003);
      Core.GetMapItem(11475, 1, "junkheap");
      Core.EnsureComplete(3003, 41969);
    }
    Core.Logger("All rewards gotten, congrats.");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DarkScroll();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
