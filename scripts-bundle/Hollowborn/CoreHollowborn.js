// Transpiled by AQMS Roslyn AST Transpiler from Hollowborn/CoreHollowborn.cs
if (typeof Include === "function") Include("CoreFarms.js");

var CoreHollowborn = globalThis.CoreHollowborn = class CoreHollowborn {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(Bot) {
    Core.RunCore();
  }
  HardcoreContract() {
    if (Core.CheckInventory(55157)) {
      return;
    }
    Core.AddDrop("Human Soul", "Fallen Soul", "Lae\u0027s Hardcore Contract");
    this.Farm.Experience(65);
    Core.Logger("Getting Lae\u0027s Hardcore Contract");
    Core.EnsureAccept(7556);
    if (!Core.CheckInventory("Soul Potion")) {
      this.Farm.Gold(2500000);
      Core.BuyItem("alchemyacademy", 2036, "Gold Voucher 500k", 5);
      Core.BuyItem("alchemyacademy", 2036, "Soul Potion");
      Bot.Wait.ForItemBuy();
    }
    this.HumanSoul(50);
    Core.EquipClass(ClassType.Solo);
    Core.KillMonster("doomwood", "r10", "right", "Undead Paladin", "Fallen Soul", 13, false);
    Core.EnsureComplete(7556);
  }
  HumanSoul(quant = 300) {
    if (Core.CheckInventory("Human Soul", quant)) {
      return;
    }
    Core.AddDrop("Human Soul");
    Core.EquipClass(ClassType.Farm);
    Core.KillMonster("noxustower", "r13", "Left", "*", "Human Soul", quant, false);
  }
  FreshSouls(Uni36Quant = 3, FSQuant = 1000) {
    if ((Core.CheckInventory("Unidentified 36", Uni36Quant) && Core.CheckInventory("Fresh Soul", FSQuant))) {
      return;
    }
    this.Farm.Experience(50);
    Core.AddDrop("Unidentified 36");
    Core.AddDrop(52588);
    Core.RegisterQuests(7293);
    if ((FSQuant > 0)) {
      Core.FarmingLogger("Fresh Soul", FSQuant);
    }
    if ((Uni36Quant > 0)) {
      Core.FarmingLogger("Unidentified 36", Uni36Quant);
    }
    while ((!Bot.ShouldStop() && ((!Core.CheckInventory("Unidentified 36", Uni36Quant) || !Core.CheckInventory(52588, FSQuant))))) {
      Core.HuntMonster("citadel", "Inquisitor Guard", "Fresh Soul?", 10, false);
      Bot.Wait.ForPickup(52588);
    }
    Core.CancelRegisteredQuests();
  }
  HBLycanClaw(quant = 1000) {
    if (Core.CheckInventory("Hollowborn Lycan Claw", quant)) {
      return;
    }
    Core.FarmingLogger("Hollowborn Lycan Claw", quant);
    Core.EquipClass(ClassType.Solo);
    Core.RegisterQuests(9489);
    Core.KillMonster("hbchallenge", "r9", "Left", "*", "Hollowborn Lycan Claw", quant, false);
    Bot.Wait.ForPickup("Hollowborn Lycan Claw");
    Core.CancelRegisteredQuests();
  }
  HBVampireFang(quant = 1000) {
    Core.FarmingLogger("Hollowborn Vampire Fang", quant);
    Core.EquipClass(ClassType.Solo);
    Core.RegisterQuests(9488);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Hollowborn Vampire Fang", quant))) {
      Core.KillMonster("hbchallenge", "r8", "Left", "Hollowborn Vampire", "Hollowborn Vampire Fang", quant, false);
    }
    Bot.Wait.ForPickup("Hollowborn Vampire Fang");
    Core.CancelRegisteredQuests();
  }
  HBHollowbornResidue(quant = 1000) {
    Core.FarmingLogger("Hollowborn Residue", quant);
    Core.EquipClass(ClassType.Farm);
    Core.RegisterQuests(8996);
    Core.KillMonster("hbchallenge", "r5", "Left", "*", "Hollowborn Residue", quant, false);
    Bot.Wait.ForPickup("Hollowborn Residue");
    Core.CancelRegisteredQuests();
  }
  HBWrit(quant = 1000) {
    Core.FarmingLogger("Hollowborn Writ", quant);
    Core.EquipClass(ClassType.Farm);
    Core.RegisterQuests(8418);
    Core.KillMonster("hbchallenge", "r3", "Right", "Judge\u0027s Minion", "Hollowborn Writ", quant, false);
    Bot.Wait.ForPickup("Hollowborn Writ");
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreHollowborn();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
