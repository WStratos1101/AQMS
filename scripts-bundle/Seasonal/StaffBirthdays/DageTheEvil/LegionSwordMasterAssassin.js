// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/StaffBirthdays/DageTheEvil/LegionSwordMasterAssassin.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("Legion/LegionMaterials/SoulSand.js");
if (typeof Include === "function") Include("Legion/Various/LegionBonfire.js");
if (typeof Include === "function") Include("Story/Legion/SeraphicWar.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var LegionSwordMasterAssassin = globalThis.LegionSwordMasterAssassin = class LegionSwordMasterAssassin {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get SSand() { return __singleton("AnotherOneBitesTheDust"); }
  set SSand(_v) {}
  get Bon() { return __singleton("LegionBonfire"); }
  set Bon(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetClass();
    Core.SetOptions(false);
  }
  GetClass(rankUpClass = true) {
    if ((Core.CheckInventory("Legion SwordMaster Assassin") || !Core.isSeasonalMapActive("darkbirthday"))) {
      return;
    }
    Core.AddDrop("Soul Essence");
    this.Legion.ObsidianRock(300);
    this.Legion.FarmLegionToken(5000);
    this.Adv.BuyItem("darkbirthday", 1697, "Legion SwordMaster Assassin");
    if (rankUpClass) {
      this.Adv.RankUpClass("Legion SwordMaster Assassin");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LegionSwordMasterAssassin();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
