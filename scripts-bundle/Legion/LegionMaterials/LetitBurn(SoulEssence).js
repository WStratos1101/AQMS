// Transpiled by AQMS Roslyn AST Transpiler from Legion/LegionMaterials/LetitBurn(SoulEssence).cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("Legion/LegionMaterials/SoulSand.js");
if (typeof Include === "function") Include("Legion/Various/LegionBonfire.js");
if (typeof Include === "function") Include("Story/Legion/SeraphicWar.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var LetItBurn = globalThis.LetItBurn = class LetItBurn {
  constructor() {
    this.rewards = ["Legion Undead Spawn", "Legion Undead Visor", "Legion Forge Banisher", "Legion Spawn Bonker"];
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
    this.SoulEssence();
    Core.SetOptions(false);
  }
  SoulEssence(quant = 50, ChooseItem = 0) {
    if (Core.CheckInventory("Soul Essence", quant)) {
      return;
    }
    if (((ChooseItem > 0) && Core.CheckInventory(ChooseItem))) {
      return;
    }
    Core.AddDrop("Soul Essence");
    if ((ChooseItem > 0)) {
      Core.AddDrop(ChooseItem);
    } else {
      Core.AddDrop(this.rewards);
    }
    Core.FarmingLogger("Soul Essence", quant);
    this.Farm.Experience(65);
    this.Bon.GetLegionBonfire();
    Core.EquipClass(ClassType.Solo);
    while (((!Bot.ShouldStop() && !Core.CheckInventory("Soul Essence", quant)) && (((ChooseItem <= 0) || !Core.CheckInventory(ChooseItem))))) {
      Core.EnsureAccept(7992);
      Core.HuntMonster("dagefortress", "Grrrberus", "Grrberus\u0027 Flame");
      this.SSand.SoulSand(3);
      if ((ChooseItem > 0)) {
        if (!(this.rewards || []).every((x => Core.CheckInventory(x, false)))) {
          Core.EnsureCompleteChoose(7992, Array.from((this.rewards || []).filter((x => !Core.CheckInventory(x))) || []));
        } else {
          Core.EnsureComplete(7992);
        }
      } else {
        Core.EnsureComplete(7992);
      }
      Bot.Wait.ForPickup("Soul Essence");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LetItBurn();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
