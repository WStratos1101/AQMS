// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Mogloween/VampireLord(Class).cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var VampireLord = globalThis.VampireLord = class VampireLord {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push("Blood Moon Token"));
    Core.SetOptions();
    this.GetClass(true);
    Core.SetOptions(false);
  }
  GetClass(rankUpClass = false) {
    if (!Core.isSeasonalMapActive("mogloween")) {
      return;
    }
    if (Core.CheckInventory(41575, false)) {
      return;
    }
    Core.FarmingLogger("Blood Moon Token", 300);
    Core.AddDrop("Blood Moon Token");
    Core.EquipClass(ClassType.Solo);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Blood Moon Token", 300))) {
      Core.EnsureAccept((Core.IsMember ? 6060 : 6059));
      Core.KillMonster("bloodmoon", "r12a", "Left", "Black Unicorn", "Black Blood Vial", 99, false);
      Core.KillMonster("bloodmoon", "r4a", "Left", "Lycan Guard", "Moon Stone", 33, false);
      Core.EnsureCompleteMulti((Core.IsMember ? 6060 : 6059));
      Bot.Wait.ForPickup("Blood Moon Token");
      if (Bot.Inventory.Contains("Blood Moon Token", 300)) {
        break;
      }
    }
    Core.BuyItem("mogloween", 1477, "Vampire Lord", 4496);
    if (rankUpClass) {
      this.Adv.RankUpClass("Vampire Lord");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new VampireLord();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
