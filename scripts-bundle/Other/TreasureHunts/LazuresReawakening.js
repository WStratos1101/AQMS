// Transpiled by AQMS Roslyn AST Transpiler from Other/TreasureHunts/LazuresReawakening.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Hollowborn/CoreHollowborn.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Story/Hollowborn/CoreHollowbornStory.js");
if (typeof Include === "function") Include("Hollowborn/Materials/HollowSoul.js");

var LazuresReawakening = globalThis.LazuresReawakening = class LazuresReawakening {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get HB() { return __singleton("CoreHollowborn"); }
  set HB(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get HBStory() { return __singleton("CoreHollowbornStory"); }
  set HBStory(_v) {}
  get HS() { return __singleton("HollowSoul"); }
  set HS(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetSkull();
    Core.SetOptions(false);
  }
  GetSkull() {
    if (Core.isCompletedBefore(9797)) {
      return;
    }
    if (!Core.CheckInventory("Lazure\u0027s Skull")) {
      Core.AddDrop("Lazure\u0027s Skull");
      this.HBStory.Shadowrealm();
    }
    this.Farm.Experience(70);
    Core.EnsureAccept(9797);
    this.HS.GetYaSoulsHeeeere(1500);
    if (!Core.CheckInventory("Gold Voucher 500k", 40)) {
      this.Adv.BuyItem("alchemyacademy", 395, "Gold Voucher 500k", 40);
    }
    if (!Core.CheckInventory("Shadow\u0027s Eye", 2000)) {
      Core.EquipClass(ClassType.Farm);
      Core.KillMonster("shadowrealm", "r2", "Left", "*", "Shadow\u0027s Eye", 2000, false);
    }
    if (!Core.CheckInventory("Chaoroot Vitamer", 1500)) {
      Core.EquipClass(ClassType.Farm);
      Core.KillMonster("hbchallenge", "r5", "Left", "*", "Chaoroot Vitamer", 1500, false);
    }
    if (!Core.CheckInventory("Jury\u0027s Statement", 1000)) {
      Core.EquipClass(ClassType.Farm);
      Core.KillMonster("hbchallenge", "r3", "Left", "*", "Jury\u0027s Statement", 1000, false);
    }
    Core.EnsureComplete(9797);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LazuresReawakening();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
