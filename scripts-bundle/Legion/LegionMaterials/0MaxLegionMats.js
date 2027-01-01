// Transpiled by AQMS Roslyn AST Transpiler from Legion/LegionMaterials/0MaxLegionMats.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("Legion/LegionMaterials/SoulSand.js");
if (typeof Include === "function") Include("Legion/LegionMaterials/LetitBurn(SoulEssence).js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Legion/SwordMaster.js");
if (typeof Include === "function") Include("Legion/YamiNoRonin/CoreYnR.js");
if (typeof Include === "function") Include("Legion/Various/LegionBonfire.js");
if (typeof Include === "function") Include("Story/Legion/SeraphicWar.js");

var MaxLegionMats = globalThis.MaxLegionMats = class MaxLegionMats {
  constructor() {
    this.Core = Core;
  }
  get CL() { return __singleton("CoreLegion"); }
  set CL(_v) {}
  get LetItBurn() { return __singleton("LetItBurn"); }
  set LetItBurn(_v) {}
  get AnotherOneBitesTheDust() { return __singleton("AnotherOneBitesTheDust"); }
  set AnotherOneBitesTheDust(_v) {}
  get CoreYnR() { return __singleton("CoreYnR"); }
  set CoreYnR(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.MaxLeg();
    Core.SetOptions(false);
  }
  MaxLeg() {
    this.CL.JoinLegion();
    this.CL.ApprovalAndFavor();
    this.CL.FarmLegionToken();
    this.CL.EmblemofDage();
    this.CL.DarkToken();
    this.CL.BoneSigil();
    this.CL.DiamondTokenofDage();
    this.CL.ObsidianRock();
    this.LetItBurn.SoulEssence();
    this.AnotherOneBitesTheDust.SoulSand();
    this.CoreYnR.YokaiSwordScroll();
    this.CL.DagePvP();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MaxLegionMats();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
