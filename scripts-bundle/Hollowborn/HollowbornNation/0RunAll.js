// Transpiled by AQMS Roslyn AST Transpiler from Hollowborn/HollowbornNation/0RunAll.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Nation/Various/JuggernautItems.js");
if (typeof Include === "function") Include("Hollowborn/CoreHollowborn.js");
if (typeof Include === "function") Include("Hollowborn/Materials/HollowSoul.js");
if (typeof Include === "function") Include("Hollowborn/HollowbornOblivionBlade.js");
if (typeof Include === "function") Include("Nation/Various/ShadowLegacyofNulgath.js");
if (typeof Include === "function") Include("Nation/AFDL/WillpowerExtraction.js");
if (typeof Include === "function") Include("Nation/Various/GoldenHanzoVoid.js");
if (typeof Include === "function") Include("Nation/AFDL/NulgathDemandsWork.js");
if (typeof Include === "function") Include("Nation/VHL/CoreVHL.js");
if (typeof Include === "function") Include("Good/BLOD/CoreBLOD.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Nation/Various/EnchantedNulgathNationHouse.js");
if (typeof Include === "function") Include("Hollowborn/HollowbornNation/1InTheFiendsShadow.js");
if (typeof Include === "function") Include("Hollowborn/HollowbornNation/2FiendsPurgatory.js");
if (typeof Include === "function") Include("Hollowborn/HollowbornNation/3MuddledPast.js");
if (typeof Include === "function") Include("Hollowborn/HollowbornNation/4TugandPull.js");
if (typeof Include === "function") Include("Hollowborn/HollowbornNation/5RolesUnreversed.js");

var HBA0 = globalThis.HBA0 = class HBA0 {
  constructor() {
    this.OptionsStorage = "HollowbornArchfiend";
    this.DontPreconfigure = true;
    this.Options = [({}), CoreBots.Instance.SkipOptions, ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get ITFS() { return __singleton("InTheFiendsShadow"); }
  set ITFS(_v) {}
  get FP() { return __singleton("FiendsPurgatory"); }
  set FP(_v) {}
  get MP() { return __singleton("MuddledPast"); }
  set MP(_v) {}
  get TaP() { return __singleton("TugandPull"); }
  set TaP(_v) {}
  get RU() { return __singleton("RolesUnreversed"); }
  set RU(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetAll();
    Core.SetOptions(false);
  }
  GetAll() {
    let getAllDrops = Bot.Config.Get("getAll");
    let fiendsShadowReward = (getAllDrops ? InTheFiendsShadow.Rewards.All : Bot.Config.Get("In The Fiend\u0027s Shadow"));
    let fiendsPurgatoryReward = (getAllDrops ? FiendsPurgatory.Rewards.All : Bot.Config.Get("Fiend\u0027s Purgatory"));
    let rolesUnreversedReward = (getAllDrops ? RolesUnreversed.Rewards.All : Bot.Config.Get("Roles Unreversed"));
    if ((fiendsShadowReward !== InTheFiendsShadow.Rewards.None)) {
      this.GetFiendsShadowRewards(fiendsShadowReward);
    }
    if ((!Bot.ShouldStop() && (fiendsPurgatoryReward !== FiendsPurgatory.Rewards.None))) {
      this.FP.Purgatory(fiendsPurgatoryReward);
    }
    if (!Bot.ShouldStop()) {
      this.MP.DoMuddledPast();
    }
    if (!Bot.ShouldStop()) {
      this.TaP.DoTugandPull();
    }
    if ((!Bot.ShouldStop() && (rolesUnreversedReward !== RolesUnreversed.Rewards.None))) {
      this.GetRolesUnreversedRewards(rolesUnreversedReward);
    }
  }
  GetFiendsShadowRewards(reward) {
    if ((reward === InTheFiendsShadow.Rewards.All)) {
      for (const selectedReward of __iter(Enum.GetValues())) {
        if (Bot.ShouldStop()) {
          return;
        }
        if (((selectedReward !== InTheFiendsShadow.Rewards.All) && (selectedReward !== InTheFiendsShadow.Rewards.None))) {
          this.ITFS.FiendsShadow(selectedReward);
        }
      }
      return;
    }
    this.ITFS.FiendsShadow(reward);
  }
  GetRolesUnreversedRewards(reward) {
    if ((reward === RolesUnreversed.Rewards.All)) {
      for (const selectedReward of __iter(Enum.GetValues())) {
        if (Bot.ShouldStop()) {
          return;
        }
        if (((selectedReward !== RolesUnreversed.Rewards.All) && (selectedReward !== RolesUnreversed.Rewards.None))) {
          this.RU.DoRolesUnreversed(selectedReward);
        }
      }
      return;
    }
    this.RU.DoRolesUnreversed(reward);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new HBA0();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
