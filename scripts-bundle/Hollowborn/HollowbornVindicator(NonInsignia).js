// Transpiled by AQMS Roslyn AST Transpiler from Hollowborn/HollowbornVindicator(NonInsignia).cs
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

var HBVNonInsig = globalThis.HBVNonInsig = class HBVNonInsig {
  constructor() {
    this.OptionsStorage = "FarmerJoePet";
    this.DontPreconfigure = true;
    this.Options = [({}), CoreBots.Instance.SkipOptions];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get HS() { return __singleton("HollowSoul"); }
  set HS(_v) {}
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
  GetClass(rankUpClass = true, merge = false, quant = 4, FarmNextWeeks = false) {
    if ((((!merge && Core.CheckInventory(94357))) || ((merge && Core.CheckInventory("Condensed Grace", quant))))) {
      if ((!merge && rankUpClass)) {
        this.Adv.RankUpClass("Hollowborn Vindicator");
      }
      return;
    }
    this.Farm.Experience(80);
    this.Farm.HollowbornREP();
    this.HBS.DawnSanctum();
    Core.AddDrop("Condensed Grace");
    let preFarmNextWeeks = (FarmNextWeeks || Bot.Config.Get("Farm4Weeks"));
    let currentQty = Bot.Inventory.GetQuantity("Condensed Grace");
    let missingQty = (4 - currentQty);
    let multiplier = (preFarmNextWeeks ? missingQty : 1);
    if ((missingQty > 0)) {
      Core.EnsureAccept(10299);
      this.DP.GetDP(multiplier);
      this.HS.GetYaSoulsHeeeere((1500 * multiplier));
      this.VB.GetVindicatorBadge((200 * multiplier));
      this.GO.GetGraceOrb((400 * multiplier));
      this.GE.GetGramielsEmblem((300 * multiplier));
      this.VC.GetVindicatorCrest((100 * multiplier));
      if (Bot.Quests.IsDailyComplete(10299)) {
        Core.Logger("Weekly quest completed. Come back next week.");
        Core.Logger(`Next run: ${DateTime.Now.AddDays(7)}`);
        return;
      }
      Core.EnsureComplete(10299);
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
  const __inst = new HBVNonInsig();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
