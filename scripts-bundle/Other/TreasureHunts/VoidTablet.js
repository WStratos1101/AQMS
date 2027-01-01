// Transpiled by AQMS Roslyn AST Transpiler from Other/TreasureHunts/VoidTablet.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var VoidTablet = globalThis.VoidTablet = class VoidTablet {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.DoHunt();
    Core.SetOptions(false);
  }
  DoHunt() {
    if (Core.CheckInventory("Void Medulla Makila")) {
      return;
    }
    Core.AddDrop("Void Medulla Makila");
    if (!Core.CheckInventory(93827)) {
      Core.AddDrop(93827);
      Core.GetMapItem(14493, "museum");
    }
    if (!Core.CheckInventory(93828)) {
      Core.AddDrop(93828);
      Core.GetMapItem(14494, "voidcave");
    }
    if (!Core.CheckInventory(Core.QuestRewards(10269))) {
      Core.AddDrop(Core.QuestRewards(10269));
      Core.EnsureAccept(10269);
      this.Adv.BuyItem("alchemyacademy", 397, 11474, 2, 2, 1231);
      Core.HuntMonster("lumafortress", "Light Treeant", "Light Apples", 4);
      Core.HuntMonster("rivensylth", "Rivensylth Spider", "Spider Venom", 8);
      if (!Core.CheckInventory("Void Energy Crystal")) {
        Core.GetMapItem(14495, "laken");
      }
      Core.EnsureComplete(10269);
      Bot.Wait.ForPickup(Core.QuestRewards(10269)[0]);
    }
    if (!Core.CheckInventory("Golden Void Star")) {
      Core.AddDrop("Golden Void Star");
      Core.GetMapItem(14497, "voidtempext");
    }
    Core.BuyItem("void", 2583, 75303);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new VoidTablet();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
