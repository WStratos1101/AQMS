// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/Members-CLasses/Acolyte[Mem].cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var Acolyte = globalThis.Acolyte = class Acolyte {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetAcolyte();
    Core.SetOptions(false);
  }
  GetAcolyte(rankUpClass = true) {
    if (!Core.IsMember) {
      return;
    }
    if (Core.CheckInventory("Acolyte")) {
      return;
    }
    if (Core.CheckInventory("Healer")) {
      Core.BuyItem("trainers", 176, "Healer");
      this.Adv.RankUpClass("Healer");
      Core.BuyItem("trainers", 177, "Acolyte");
      if (rankUpClass) {
        this.Adv.RankUpClass("Acolyte");
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Acolyte();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
