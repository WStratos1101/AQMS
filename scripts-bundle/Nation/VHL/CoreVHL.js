// Transpiled by AQMS Roslyn AST Transpiler from Nation/VHL/CoreVHL.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Nation/AssistingCragAndBamboozle[Mem].js");

var CoreVHL = globalThis.CoreVHL = class CoreVHL {
  constructor() {
    this.UseSparrowMethod = true;
    this.OptionsStorage = "VoidHighLordOptions";
    this.DontPreconfigure = true;
    this.Options = [({}), CoreBots.Instance.SkipOptions];
    this.ChallengeRewards = ["Void Highlord Armor", "Helm of the Highlord", "Highlord\u0027s Void Wrap"];
    this.Bot = Bot;
    this.Core = Core;
    this.sCore = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get ACAB() { return __singleton("AssistingCragAndBamboozle"); }
  set ACAB(_v) {}
  ScriptMain(bot) {
    Core.RunCore();
  }
  GetVHL(rankUpClass = true) {
    if (Core.CheckInventory("Void Highlord")) {
      if (rankUpClass) {
        this.Adv.RankUpClass("Void Highlord");
      }
      return;
    }
    this.VHLChallenge(15);
    this.VHLCrystals();
    if ((Core.CheckInventory("Roentgenium of Nulgath", 15) && Core.CheckInventory(["Void Crystal A", "Void Crystal B"]))) {
      this.Adv.BuyItem("tercessuinotlim", 1355, "Void Highlord");
      if (rankUpClass) {
        this.Adv.RankUpClass("Void Highlord");
      }
    }
  }
  VHLChallenge(quant, farmextra = false) {
    if (Core.CheckInventory("Roentgenium of Nulgath", quant)) {
      return;
    }
    Core.Logger("Getting Void HighLord Challenge prerequisites");
    this.Farm.Experience(80);
    Core.AddDrop(this.Nation.bagDrops);
    if (!Core.CheckInventory(this.ChallengeRewards, false)) {
      Core.AddDrop(this.ChallengeRewards);
    }
    Core.AddDrop("Roentgenium of Nulgath");
    Core.FarmingLogger("Roentgenium of Nulgath", quant);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Roentgenium of Nulgath", quant))) {
      Core.EnsureAccept(5660);
      Core.KillMonster("tercessuinotlim", "m4", "Right", "Shadow of Nulgath", "Hadean Onyx of Nulgath", false);
      if (!Core.CheckInventory("Elders\u0027 Blood", (((quant - Core.dynamicQuant("Elders\u0027 Blood", false)) > 5) ? 5 : ((quant - Core.dynamicQuant("Elders\u0027 Blood", false)))))) {
        this.Daily.EldersBlood();
        this._SparrowMethod(((((quant - Core.dynamicQuant("Elders\u0027 Blood", false))) > 5) ? 5 : ((quant - Core.dynamicQuant("Elders\u0027 Blood", false)))));
      }
      this.Nation.FarmVoucher(false);
      this.Farm.BlackKnightOrb();
      this.Adv.BuyItem("citadel", 44, 38316, 22367);
      if (!Core.CheckInventory("Aelita\u0027s Emerald")) {
        this.Adv.BuyItem("yulgar", 16, "Aelita\u0027s Emerald");
      }
      this.Nation.FarmUni13(1);
      this.Nation.FarmGemofNulgath(20);
      this.Nation.EmblemofNulgath(20);
      this.Nation.EssenceofNulgath(50);
      this.Nation.FarmTaintedGem(100);
      this.Nation.ApprovalAndFavor(300, 300);
      Core.EnsureComplete(5660);
      Bot.Wait.ForPickup("Roentgenium of Nulgath");
      Core.ToBank(this.ChallengeRewards);
      if ((Core.CheckInventory("Elders\u0027 Blood") && !Core.CheckInventory("Roentgenium of Nulgath", quant))) {
        /* [skipped: GotoStatement] */
      } else {
        if ((!Core.CheckInventory("Elders\u0027 Blood") && !Core.CheckInventory("Roentgenium of Nulgath", quant))) {
          Core.Logger(`Not enough "Elders' Blood", please do the daily ${(2 - Core.dynamicQuant("Elders\u0027 Blood", false))}`);
          if (farmextra) {
            this.FarmExtra();
          }
          return;
        }
      }
    }
  }
  VHLCrystals() {
    if ((Core.CheckInventory("Void Crystal A") && Core.CheckInventory("Void Crystal B"))) {
      return;
    }
    Core.AddDrop(this.Nation.bagDrops);
    this.Nation.FarmUni13(1);
    if (!Core.CheckInventory("Void Crystal A")) {
      Core.Logger("Obtaining Void Crystal A ");
      this.Nation.FarmUni10(200);
      this.Nation.FarmTaintedGem(200);
      this.Nation.FarmDarkCrystalShard(200);
      this.Nation.FarmGemofNulgath(150);
      this.Adv.BuyItem("tercessuinotlim", 1355, "Void Crystal A");
    }
    if (!Core.CheckInventory("Void Crystal B")) {
      Core.Logger("Obtaining Void Crystal B");
      if (!Core.CheckInventory("Elders\u0027 Blood", 2)) {
        this.Daily.EldersBlood();
      }
      this._SparrowMethod(2);
      if (!Core.CheckInventory("Elders\u0027 Blood", 2)) {
        Core.Logger(`Not enough "Elders' Blood", please do the daily ${(2 - Bot.Inventory.GetQuantity("Elders\u0027 Blood"))} more times (not today)`);
        Core.Logger("Gathering Materials for Void Crystal B");
        this.Nation.FarmTotemofNulgath(15);
        this.Nation.FarmDiamondofNulgath(200);
        this.Nation.FarmBloodGem(30);
        Core.Logger("Mats are all preped for Void Crystal B");
      } else {
        this.Nation.FarmTotemofNulgath(15);
        this.Nation.FarmDiamondofNulgath(200);
        this.Nation.FarmBloodGem(30);
        this.Adv.BuyItem("tercessuinotlim", 1355, "Void Crystal B");
      }
    }
  }
  FarmExtra(quant = 25) {
    if (Core.CheckInventory("Roentgenium of Nulgath", quant)) {
      return;
    }
    let quantity = Core.dynamicQuant("Roentgenium of Nulgath", false);
    Core.Logger(`Roentgenium of Nulgath: ${Core.dynamicQuant("Roentgenium of Nulgath", false)}/${quant}`, "Not Enough Roent");
    Core.Logger("Not enough \u0022Roentgenium of Nulgath\u0022, maxing mats so it\u0027s easier tomorrow. You can just leave this running!");
    this.Farm.BlackKnightOrb();
    this.Adv.BuyItem("citadel", 44, 38316, 22367);
    if (!Core.CheckInventory("Aelita\u0027s Emerald")) {
      this.Adv.BuyItem("yulgar", 16, "Aelita\u0027s Emerald");
    }
    this.Nation.FarmUni13(13);
    this.Nation.FarmGemofNulgath(1000);
    this.Nation.EmblemofNulgath(500);
    this.Nation.EssenceofNulgath(60);
    this.Nation.FarmTaintedGem(1000);
    this.Nation.ApprovalAndFavor(5000, 5000);
    this.Nation.FarmBloodGem();
    if (!Core.CheckInventory("Unidentified 19")) {
      let item = ((Core.EnsureLoad(7551).Rewards || []).find((x => (x.ID === 57446))) ?? null);
      this.Nation.SwindleReturn(item.Name, 6);
      this.Adv.BuyItem("tercessuinotlim", 1951, "Unidentified 19");
    }
    this.Nation.FarmTotemofNulgath(15);
    this.Nation.FarmVoucher(false);
    this.Nation.FarmVoucher(true);
    Core.Logger("Materials max out! You should be good for tomorrow.");
  }
  _SparrowMethod(EldersBloodQuant) {
    if ((((!Bot.Config.Get("SparrowMethod") || !Core.IsMember) || !Core.CheckInventory(this.Nation.CragName)) || Core.CheckInventory("Elders\u0027 Blood", EldersBloodQuant))) {
      return;
    }
    this.ACAB.AssistingCandB(AssistingCragAndBamboozle.Rewards.Elders_Blood);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreVHL();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
