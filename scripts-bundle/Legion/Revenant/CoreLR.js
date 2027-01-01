// Transpiled by AQMS Roslyn AST Transpiler from Legion/Revenant/CoreLR.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("Legion/InfiniteLegionDarkCaster.js");
if (typeof Include === "function") Include("Story/Legion/SeraphicWar.js");

var CoreLR = globalThis.CoreLR = class CoreLR {
  constructor() {
    this.LR = ["Exalted Crown", "Revenant\u0027s Spellscroll", "Conquest Wreath", "Legion Revenant"];
    this.LF1 = ["Aeacus Empowered", "Tethered Soul", "Darkened Essence", "Dracolich Contract"];
    this.LF2 = ["Grim Cohort Conquered", "Ancient Cohort Conquered", "Pirate Cohort Conquered", "Battleon Cohort Conquered", "Mirror Cohort Conquered", "Darkblood Cohort Conquered", "Vampire Cohort Conquered", "Spirit Cohort Conquered", "Dragon Cohort Conquered", "Doomwood Cohort Conquered"];
    this.LF3 = ["Hooded Legion Cowl", "Legion Token", "Dage\u0027s Favor", "Emblem of Dage", "Diamond Token of Dage", "Dark Token"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  get ILDC() { return __singleton("InfiniteLegionDC"); }
  set ILDC(_v) {}
  get Seraph() { return __singleton("SeraphicWar_Story"); }
  set Seraph(_v) {}
  ScriptMain(bot) {
    Core.RunCore();
  }
  GetLR(rankUpClass) {
    if ((Core.CheckInventory("Legion Revenant") && (Core.Badges || []).includes("Legion Revenant"))) {
      if (rankUpClass) {
        this.Adv.RankUpClass("Legion Revenant");
      }
      return;
    }
    this.Legion.JoinLegion();
    Core.AddDrop("Legion Token");
    Core.AddDrop(this.Legion.legionMedals);
    Core.AddDrop(this.LR);
    Core.AddDrop(this.LF1);
    Core.AddDrop(this.LF2);
    Core.AddDrop(this.LF3);
    this.RevenantSpellscroll(1, true);
    this.RevenantSpellscroll();
    this.ConquestWreath(1, true);
    this.ConquestWreath();
    this.ExaltedCrown(1, true);
    this.ExaltedCrown();
    if (!Core.isCompletedBefore(6900)) {
      this.ExaltedCrown(1);
    }
    Core.ChainComplete(6900);
    Bot.Wait.ForDrop("Legion Revenant", 20);
    Bot.Wait.ForPickup("Legion Revenant", 20);
    if (rankUpClass) {
      this.Adv.RankUpClass("Legion Revenant");
    }
  }
  RevenantSpellscroll(quant = 20, forquest = false) {
    if (((forquest && Core.isCompletedBefore(6897)) || (!forquest && Core.CheckInventory("Revenant\u0027s Spellscroll", quant)))) {
      return;
    }
    this.Legion.JoinLegion();
    Core.AddDrop("Legion Token");
    Core.AddDrop(this.LR);
    Core.AddDrop(this.LF1);
    this.Farm.EvilREP();
    let i = 1;
    Core.FarmingLogger("Revenant\u0027s Spellscroll", quant);
    Bot.Quests.UpdateQuest(2060);
    while ((!Bot.ShouldStop() && ((((forquest && !Core.isCompletedBefore(6897))) || (!forquest && !Core.CheckInventory("Revenant\u0027s Spellscroll", quant)))))) {
      Core.EnsureAccept(6897);
      Core.EquipClass(ClassType.Solo);
      Core.KillMonster("judgement", "r10a", "Left", "Ultra Aeacus", "Aeacus Empowered", 50, false, Core.PublicDifficult);
      Core.EquipClass(ClassType.Farm);
      Core.KillMonster("revenant", "r2", "Left", "*", "Tethered Soul", 300, false);
      Core.KillMonster("shadowrealmpast", "Enter", "Spawn", "*", "Darkened Essence", 500, false);
      Core.KillMonster("necrodungeon", "r22", "Down", "*", "Dracolich Contract", 1000, false);
      Core.EnsureComplete(6897);
      Bot.Wait.ForPickup("Revenant\u0027s Spellscroll");
      Core.Logger(`Completed x${i++}`);
      if (forquest) {
        return;
      }
    }
  }
  ConquestWreath(quant = 6, forquest = false) {
    if ((((forquest && Core.isCompletedBefore(6898))) || (!forquest && Core.CheckInventory("Conquest Wreath", quant)))) {
      return;
    }
    if (!Core.isCompletedBefore(6898)) {
      this.RevenantSpellscroll(1, true);
    }
    this.Legion.JoinLegion();
    Core.AddDrop("Legion Token");
    Core.AddDrop(this.LR);
    Core.AddDrop(this.LF2);
    let i = 1;
    Core.EquipClass(ClassType.Farm);
    Core.FarmingLogger("Conquest Wreath", quant);
    Bot.Quests.UpdateQuest(4614);
    while ((!Bot.ShouldStop() && ((((forquest && !Core.isCompletedBefore(6898))) || !Core.CheckInventory("Conquest Wreath", quant))))) {
      Core.EnsureAccept(6898);
      Core.KillMonster("mummies", "Enter", "Spawn", "*", "Ancient Cohort Conquered", 400, false);
      Core.KillMonster("doomvault", "r1", "Right", "*", "Grim Cohort Conquered", 400, false);
      Core.KillMonster("wrath", "r5", "Left", "*", "Pirate Cohort Conquered", 400, false);
      Core.KillMonster("doomwar", "r6", "Left", "*", "Battleon Cohort Conquered", 400, false);
      Core.KillMonster("overworld", "Enter", "Spawn", "*", "Mirror Cohort Conquered", 400, false);
      Core.KillMonster("deathpits", "r1", "Left", "*", "Darkblood Cohort Conquered", 400, false);
      Core.KillMonster("maxius", "r2", "Left", "*", "Vampire Cohort Conquered", 400, false);
      Core.KillMonster("curseshore", "Enter", "Spawn", "*", "Spirit Cohort Conquered", 400, false);
      Core.KillMonster("dragonbone", "Enter", "Spawn", "*", "Dragon Cohort Conquered", 400, false);
      Core.KillMonster("doomwood", "r6", "Right", "*", "Doomwood Cohort Conquered", 400, false);
      Core.EnsureComplete(6898);
      Bot.Wait.ForPickup("Conquest Wreath");
      Core.Logger(`Completed x${i++}`);
      if (forquest) {
        return;
      }
    }
  }
  ExaltedCrown(quant = 10, forquest = false) {
    if ((((forquest && Core.isCompletedBefore(6899))) || (!forquest && Core.CheckInventory("Exalted Crown", quant)))) {
      return;
    }
    if (!Core.isCompletedBefore(6899)) {
      this.ConquestWreath(1, true);
    }
    this.Legion.JoinLegion();
    this.Seraph.SeraphicWar_Questline();
    Core.AddDrop("Legion Token");
    Core.AddDrop(this.LR);
    Core.AddDrop(this.LF3);
    let i = 1;
    Core.FarmingLogger("Exalted Crown", quant);
    while ((!Bot.ShouldStop() && ((((forquest && !Core.isCompletedBefore(6899))) || !Core.CheckInventory("Exalted Crown", quant))))) {
      Core.EnsureAccept(6899);
      this.Adv.BuyItem("underworld", 216, "Hooded Legion Cowl");
      this.Legion.FarmLegionToken(4000);
      this.Legion.ApprovalAndFavor(0, 300);
      this.Legion.EmblemofDage(1);
      this.Legion.DiamondTokenofDage(30);
      this.Legion.DarkToken(100);
      Core.EnsureComplete(6899);
      Bot.Wait.ForPickup("Exalted Crown");
      Core.Logger(`Completed x${i++}`);
      if (forquest) {
        return;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreLR();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
