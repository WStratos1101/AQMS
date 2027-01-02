// Transpiled by AQMS Roslyn AST Transpiler from Hollowborn/HollowbornVindicator(Insignia).cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Hollowborn/CoreHollowborn.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Hollowborn/Materials/HollowSoul.js");
if (typeof Include === "function") Include("Hollowborn/Materials/VindicatorBadge.js");
if (typeof Include === "function") Include("Hollowborn/Materials/DeathsPower.js");
if (typeof Include === "function") Include("Hollowborn/Materials/GraceOrb.js");
if (typeof Include === "function") Include("Hollowborn/Materials/GramielsEmblem.js");
if (typeof Include === "function") Include("Hollowborn/Materials/VindicatorCrest.js");
if (typeof Include === "function") Include("Story/Hollowborn/CoreHollowbornStory.js");
if (typeof Include === "function") Include("Hollowborn/HollowbornVindicator(NonInsignia).js");

var HBVInsig = globalThis.HBVInsig = class HBVInsig {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get HS() { return __singleton("HollowSoul"); }
  set HS(_v) {}
  get HBV() { return __singleton("HBVNonInsig"); }
  set HBV(_v) {}
  get HBS() { return __singleton("CoreHollowbornStory"); }
  set HBS(_v) {}
  get VB() { return __singleton("VindicatorBadge"); }
  set VB(_v) {}
  get DP() { return __singleton("DeathsPower"); }
  set DP(_v) {}
  get GO() { return __singleton("GraceOrb"); }
  set GO(_v) {}
  get GE() { return __singleton("GramielsEmblem"); }
  set GE(_v) {}
  get VC() { return __singleton("VindicatorCrest"); }
  set VC(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetClass();
    Core.SetOptions(false);
  }
  GetClass(rankUpClass = true) {
    if (Core.CheckInventory(94357)) {
      if (rankUpClass) {
        this.Adv.RankUpClass("Hollowborn Vindicator");
      }
      return;
    }
    this.Farm.Experience(80);
    this.Farm.HollowbornREP();
    this.HBS.DawnSanctum();
    Core.AddDrop("Condensed Grace");
    let currentQty = Bot.Inventory.GetQuantity("Condensed Grace");
    let missingQty = (4 - currentQty);
    let multiplier = missingQty;
    if ((missingQty > 0)) {
      if (!Core.CheckInventory("Gramiel the Graceful\u0027s Insignia", 5)) {
        Core.Logger("Requires 5x Gramiel the Graceful\u0027s Insignia.");
        return;
      }
      if (Bot.Quests.IsDailyComplete(10300)) {
        Core.Logger("Weekly already completed.");
        Core.Logger(`Next run: ${DateTime.Now.AddDays(7)}`);
        return;
      }
      Core.EnsureAccept(10300);
      this.DP.GetDP(multiplier);
      this.HS.GetYaSoulsHeeeere((75 * multiplier));
      this.VB.GetVindicatorBadge((10 * multiplier));
      this.GO.GetGraceOrb((20 * multiplier));
      this.GE.GetGramielsEmblem((15 * multiplier));
      this.VC.GetVindicatorCrest((5 * multiplier));
      Core.EnsureComplete(10300);
      Bot.Wait.ForPickup("Condensed Grace");
    }
    if (!Core.CheckInventory("Condensed Grace", 4)) {
      Core.Logger(`Progress: ${Bot.Inventory.GetQuantity("Condensed Grace")}/4 ${"Condensed Grace"}`);
      Core.Logger(`Run again next week: ${DateTime.Now.AddDays(7)}`);
      return;
    }
    this.Adv.BuyItem("ultragramielhub", 2593, "Hollowborn Vindicator");
    if (rankUpClass) {
      this.Adv.RankUpClass("Hollowborn Vindicator");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new HBVInsig();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
