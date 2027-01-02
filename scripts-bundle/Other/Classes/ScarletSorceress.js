// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/ScarletSorceress.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/ThroneofDarkness/CoreToD.js");
if (typeof Include === "function") Include("Other/Classes/BloodSorceress.js");

var ScarletSorceress = globalThis.ScarletSorceress = class ScarletSorceress {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get TOD() { return __singleton("CoreToD"); }
  set TOD(_v) {}
  get BS() { return __singleton("BloodSorceress"); }
  set BS(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetSSorc();
    Core.SetOptions(false);
  }
  GetSSorc(rankUpClass = true) {
    if (Core.CheckInventory("Scarlet Sorceress")) {
      if (rankUpClass) {
        this.Adv.RankUpClass("Scarlet Sorceress");
      }
      return;
    }
    Core.AddDrop("Scarlet Sorceress");
    Core.AddDrop(36298);
    let BloodSorceress = ((Bot.Inventory.Items.Concat(Bot.Bank.Items) || []).find((i => ((i != null) && (i.ID === 36298)))) ?? null);
    this.TOD.TowerofMirrors();
    if ((!Core.CheckInventory(36298) || ((BloodSorceress != null) && (BloodSorceress.Quantity < 302500)))) {
      this.BS.GetBSorc();
      Bot.Wait.ForPickup("Blood Sorceress");
      this.Adv.EnhanceItem("Blood Sorceress", EnhancementType.Lucky);
    }
    (BloodSorceress = ((Bot.Inventory.Items.Concat(Bot.Bank.Items) || []).find((i => ((i != null) && (i.ID === 36298)))) ?? null));
    if (((BloodSorceress != null) && (BloodSorceress.Quantity < 302500))) {
      Core.Relogin("\u0022Blood Sorceress\u0022 Received from Quest is unenhanced, relogging to properly set its enh. type.");
      this.Adv.RankUpClass("Blood Sorceress", 36298);
    }
    if (!Core.CheckInventory("Scarlet Sorceress")) {
      this.Farm.Experience(50);
      (Bot.Options.AggroMonsters = false);
      Core.ChainComplete(6236);
      Bot.Wait.ForPickup("Scarlet Sorceress");
      this.Adv.EnhanceItem("Scarlet Sorceress", EnhancementType.Lucky);
      if (rankUpClass) {
        this.Adv.RankUpClass("Scarlet Sorceress");
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ScarletSorceress();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
