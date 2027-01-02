// Transpiled by AQMS Roslyn AST Transpiler from Nation/EvolvedOrb/EvolvedBloodOrbItems[Mem].cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Nation/EvolvedOrb/EvolvedBloodOrb.js");
if (typeof Include === "function") Include("Nation/Various/JuggernautItems.js");

var EvolvedBloodOrbItems = globalThis.EvolvedBloodOrbItems = class EvolvedBloodOrbItems {
  constructor() {
    this.Rewards = ["Evolved Blood of Nulgath", "Evolved Blood Guard"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get EBO() { return __singleton("EvolvedBloodOrb"); }
  set EBO(_v) {}
  get juggernaut() { return __singleton("JuggernautItemsofNulgath"); }
  set juggernaut(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.GetItems();
    Core.SetOptions(false);
  }
  GetItems() {
    if ((!Core.IsMember || Core.CheckInventory(this.Rewards, false))) {
      return;
    }
    this.EBO.GetEvolvedBloodOrb();
    this.FlowLikeBlood();
    this.BloodTears();
  }
  FlowLikeBlood() {
    if (((!Core.CheckInventory("Platinum Coin of Nulgath: 2500") || !Core.CheckInventory(33196)) || Core.CheckInventory("Evolved Blood of Nulgath"))) {
      return;
    }
    if (!Core.CheckInventory("1v1 PvP Trophy", 10)) {
      Core.Logger("You do not own \u002210x 1v1 PvP Trophies\u0022, stopping", true);
    }
    Core.AddDrop("Evolved Blood of Nulgath");
    if (!Core.CheckInventory("RustBucket")) {
      Core.GetMapItem(12756, 1, "crashsite");
      Bot.Wait.ForPickup("RustBucket");
    }
    this.Adv.RankUpClass("RustBucket");
    Core.EnsureAccept(4780);
    if (!Core.CheckInventory("Crimson Plate of Nulgath")) {
      Core.EnsureAccept(765);
      this.Nation.FarmTotemofNulgath(3);
      Core.HuntMonster("underworld", "Skull Warrior", "Skull Warrior Rune");
      Core.EnsureComplete(765, 4961);
    }
    this.Nation.FarmUni13(3);
    this.Nation.TheAssistant("Unidentified 23");
    this.juggernaut.JuggItems(JuggernautItemsofNulgath.RewardsSelection.Dimensional_Championof_Nulgath);
    if (Core.IsMember) {
      this.Nation.ForgeBloodGems(20);
    } else {
      this.Nation.FarmBloodGem(20);
    }
    Core.EnsureComplete(4780);
    Bot.Wait.ForPickup("Evolved Blood of Nulgath");
  }
  BloodTears() {
    if (((!Core.CheckInventory("Platinum Coin of Nulgath: 300") || !Core.CheckInventory("Evolved Blood Orb")) || Core.CheckInventory("Evolved Blood Guard"))) {
      return;
    }
    Core.EnsureAccept(4783);
    this.Nation.FarmDiamondofNulgath(10);
    this.Nation.FarmVoucher(false);
    Core.HuntMonster("orchestra", "Faust", "Faust Face", false);
    this.Nation.FarmTotemofNulgath(1);
    this.Nation.FarmBloodGem(5);
    Core.EnsureComplete(4783);
    Bot.Wait.ForPickup("Evolved Blood Guard");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EvolvedBloodOrbItems();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
