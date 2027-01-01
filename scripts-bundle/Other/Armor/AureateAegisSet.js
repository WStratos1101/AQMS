// Transpiled by AQMS Roslyn AST Transpiler from Other/Armor/AureateAegisSet.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");

var AureateAegisSet = globalThis.AureateAegisSet = class AureateAegisSet {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get LOC() { return __singleton("Core13LoC"); }
  set LOC(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.GetSet();
    Core.SetOptions(false);
  }
  GetSet() {
    if (Core.CheckInventory(Core.QuestRewards(9241))) {
      return;
    }
    Core.AddDrop(Core.QuestRewards(9241));
    this.LOC.Vath();
    while ((!Bot.ShouldStop() && !Core.CheckInventory(Core.QuestRewards(9241)))) {
      Core.EnsureAccept(9241);
      Core.HuntMonster("darkheart", "Toxic Grove Spider", "Cavern Gold", 1000, false);
      Core.HuntMonster(`templedelve`, "Doomed Troll", "Troll\u0027s Gold", 1000, false);
      Core.HuntMonster(`greed`, "Sneevil Looter", "Looter\u0027s Gold", 1000, false);
      Core.HuntMonster(`greed`, "Goregold", "Goregold\u0027s Gold", 250, false);
      this.Adv.BuyItem("alchemyacademy", 2115, "Gold Voucher 500k", 60);
      Core.EnsureComplete(9241);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AureateAegisSet();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
