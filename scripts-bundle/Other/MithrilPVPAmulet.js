// Transpiled by AQMS Roslyn AST Transpiler from Other/MithrilPVPAmulet.cs
if (typeof Include === "function") Include("CoreFarms.js");

var MitrilPvPAmulet = globalThis.MitrilPvPAmulet = class MitrilPvPAmulet {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetAmulet();
    Core.SetOptions(false);
  }
  GetAmulet() {
    if (Core.CheckInventory(59667)) {
      return;
    }
    Core.HuntMonster("thevoid", "Reaper", "Diamond PvP Amulet \u002B5500", false);
    Core.HuntMonster("thevoid", "Reaper", "Platinum PvP Amulet \u002B5000", false);
    Core.BuyItem(Bot.Map.Name(), 222, "Mithril PvP Amulet \u002B15000");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MitrilPvPAmulet();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
