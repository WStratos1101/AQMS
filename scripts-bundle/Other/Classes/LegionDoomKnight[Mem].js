// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/LegionDoomKnight[Mem].cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Evil/SDKA/CoreSDKA.js");

var LegionDoomKnight = globalThis.LegionDoomKnight = class LegionDoomKnight {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get SDKA() { return __singleton("CoreSDKA"); }
  set SDKA(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetLDK();
    Core.SetOptions(false);
  }
  GetLDK(rankUpClass = true) {
    if (Core.CheckInventory(38742)) {
      return;
    }
    if (!Core.CheckInventory("Sepulchure\u0027s DoomKnight Armor")) {
      this.SDKA.DoAll();
    }
    Core.RegisterQuests(4099);
    Core.HuntMonster("sepulchure", "Dark Sepulchure", "Dark Sepulchure\u0027s Badge", 100, false);
    Core.CancelRegisteredQuests();
    Core.BuyItem("battleon", 1106, 38742);
    if (rankUpClass) {
      this.Adv.RankUpClass(38742);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LegionDoomKnight();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
