// Transpiled by AQMS Roslyn AST Transpiler from Darkon/Materials/0MaxDarkonMats.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Darkon/CoreDarkon.js");
if (typeof Include === "function") Include("Story/ElegyofMadness(Darkon)/CoreAstravia.js");

var MaxAllDarkon = globalThis.MaxAllDarkon = class MaxAllDarkon {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Darkon() { return __singleton("CoreDarkon"); }
  set Darkon(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    (Core.BankingBlackList.push(...(["A Melody", "Ancient Remnant", "Bandit\u0027s Correspondence", "Darkon\u0027s Receipt", "La\u0027s Gratitude", "Mourning Flower", "Jus Divinum Scale", "Unfinished Musical Score", "Teeth"] || [])));
    this.GetAllMats();
    Core.SetOptions(false);
  }
  GetAllMats() {
    this.Darkon.AMelody(true);
    this.Darkon.AncientRemnant(true);
    this.Darkon.BanditsCorrespondence(true);
    this.Darkon.FarmReceipt(true);
    this.Darkon.LasGratitude(true);
    this.Darkon.WheelofFortune(true);
    this.Darkon.SukisPrestiege(true);
    this.Darkon.Teeth(true);
    this.Darkon.AstravianMedal(true);
    this.Darkon.UnfinishedMusicalScore(300);
    Core.Logger(`This will require ${(((22 - Core.dynamicQuant("Darkon\u0027s Instant Noodle", false))) * 2222222)} gold`);
    this.Adv.BuyItem("garden", 1831, "Darkon\u0027s Instant Noodle", 22);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MaxAllDarkon();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
