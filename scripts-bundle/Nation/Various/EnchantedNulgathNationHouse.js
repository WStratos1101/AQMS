// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/EnchantedNulgathNationHouse.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Good/BLOD/CoreBLOD.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var EnhancedNulgathNationHouse = globalThis.EnhancedNulgathNationHouse = class EnhancedNulgathNationHouse {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get BLOD() { return __singleton("CoreBLOD"); }
  set BLOD(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(this.Nation.bagDrops || [])));
    Core.SetOptions();
    this.GetENNH();
    Core.SetOptions(false);
  }
  GetENNH() {
    if (Core.CheckInventory("Enchanted Nulgath Nation House")) {
      Core.Logger("ENNH Owned");
      return;
    }
    Core.AddDrop(Array.from(this.Nation.bagDrops.Concat(["Cemaros\u0027 Amethyst", "Aluminum", "NUE Necronomicon", "Nulgath Nation House", "Enchanted Nulgath Nation House"]) || []));
    if (!Core.CheckInventory("Nulgath Nation House")) {
      this.Nation.FarmUni10(400);
      this.Nation.FarmUni13(1);
      this.Nation.FarmVoucher(false, true);
      this.Nation.FarmDiamondofNulgath(300);
      this.Nation.FarmDarkCrystalShard(250);
      this.Nation.FarmTotemofNulgath(30);
      this.Nation.FarmGemofNulgath(150);
      this.Nation.FarmTaintedGem(200);
      this.Nation.FarmBloodGem(100);
      this.Nation.ApprovalAndFavor(1000, 0);
      this.Adv.BuyItem("mountdoomskull", 776, "Cemaros\u0027 Amethyst");
      this.BLOD.UnlockMineCrafting();
      this.Daily.MineCrafting(["Aluminum"]);
      this.Adv.BuyItem("lightguard", 277, "NUE Necronomicon");
      if (!Core.EnsureComplete(4779)) {
        Core.Logger("Could not complete the quest, stopping bot", true);
        return;
      }
      Bot.Wait.ForQuestComplete(4779);
      Bot.Wait.ForPickup("Nulgath Nation House");
    }
    this.Adv.BuyItem("tercessuinotlim", 1951, "Pink Star Diamond of Nulgath");
    Core.HuntMonster("timelibrary", "Ancient Chest", "Musgravite of Nulgath", 2, false);
    this.Adv.BuyItem("archportal", 1211, "Enchanted Nulgath Nation House");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EnhancedNulgathNationHouse();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
