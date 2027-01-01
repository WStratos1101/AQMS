// Transpiled by AQMS Roslyn AST Transpiler from Nation/AFDL/WillpowerExtraction.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var WillpowerExtraction = globalThis.WillpowerExtraction = class WillpowerExtraction {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(this.Nation.bagDrops.Concat(this.Nation.tercessBags).Concat(["Unidentified 34", "Unidentified 19", "Necrot", "Chaoroot", "Doomatter", "Mortality Cape of Revontheus", "Facebreakers of Nulgath", "SightBlinder Axes of Nulgath", "Mystic Tribal Sword", "King Klunk\u0027s Crown", "Golden Shadow Breaker", "Shadow Terror Axe"]) || [])));
    Core.SetOptions();
    this.Unidentified34();
    Core.SetOptions(false);
  }
  Unidentified34(quant = 300) {
    if (Core.CheckInventory("Unidentified 34", quant)) {
      return;
    }
    Core.FarmingLogger("Unidentified 34", quant);
    Core.AddDrop(Array.from(this.Nation.bagDrops.Concat(this.Nation.tercessBags).Concat(["Unidentified 34", "Unidentified 19", "Necrot", "Chaoroot", "Doomatter", "Facebreakers of Nulgath", "SightBlinder Axes of Nulgath", "Mystic Tribal Sword", "Golden Shadow Breaker", "Shadow Terror Axe"]) || []));
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Unidentified 34", quant))) {
      Core.EnsureAccept(5258);
      this.Adv.BuyItem("shadowfall", 89, "Shadow Lich");
      if (!Core.CheckInventory(this.Nation.Uni(19))) {
        if (Core.IsMember) {
          this.Adv.BuyItem("tercessuinotlim", 1951, "Unidentified 19");
        } else {
          this.Nation.Supplies("Unidentified 19");
        }
      }
      if (!Core.CheckInventory("Necrot", 5)) {
        this.Adv.BuyItem("tercessuinotlim", 1951, "Necrot", 10);
        Bot.Wait.ForItemBuy();
      }
      if (!Core.CheckInventory("Chaoroot", 5)) {
        this.Adv.BuyItem("tercessuinotlim", 1951, "Chaoroot", 10);
        Bot.Wait.ForItemBuy();
      }
      if (!Core.CheckInventory("Doomatter", 5)) {
        this.Adv.BuyItem("tercessuinotlim", 1951, "Doomatter", 10);
        Bot.Wait.ForItemBuy();
      }
      if (!Core.CheckInventory(18768)) {
        Core.AddDrop(18768);
        Core.EnsureAccept(3046);
        this.Nation.FarmUni13(1);
        Core.EquipClass(ClassType.Solo);
        Core.HuntMonster("citadel", "Grand Inquisitor", "Golden Shadow Breaker", 1, false);
        Core.HuntMonster("battleundera", "Bone Terror", "Shadow Terror Axe", 1, false);
        Core.EquipClass(ClassType.Farm);
        this.Nation.FarmDarkCrystalShard(5);
        this.Nation.FarmTaintedGem(5);
        this.Nation.FarmDiamondofNulgath(1);
        Core.EnsureComplete(3046, 18768);
        Bot.Wait.ForDrop(18768);
        Bot.Wait.ForPickup(18768);
      }
      this.Adv.BuyItem("arcangrove", 214, "Mystic Tribal Sword");
      this.Nation.ApprovalAndFavor(50, 0);
      this.Nation.FarmTotemofNulgath(1);
      Core.EnsureComplete(5258);
      Bot.Wait.ForQuestComplete(5258);
      Bot.Wait.ForPickup("Unidentified 34");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new WillpowerExtraction();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
