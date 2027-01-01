// Transpiled by AQMS Roslyn AST Transpiler from Farm/CombatTrophy.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var CombatTrophy = globalThis.CombatTrophy = class CombatTrophy {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["The Secret 4", "Yoshino\u0027s Citrine", "Combat Trophy"] || [])));
    Core.SetOptions();
    this.DoCombatTrophy();
    Core.SetOptions(false);
  }
  DoCombatTrophy() {
    Core.Logger("90% of this farm is going to be transitioning rooms during pvp. There is nothing we can do to speed this up as it takes 2 return packets from the server a move and a \u0022mcid\u0022 packet to actualy transition rooms. ( no you can\u0027t jump cells as itll soft-lock the map, and yes we\u0027ve tried teh walking method its **Very** unrelaible as you can just get stuck at doors.)");
    this.Farm.BludrutBrawlBoss();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CombatTrophy();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
