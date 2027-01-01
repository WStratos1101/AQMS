// Transpiled by AQMS Roslyn AST Transpiler from Farm/REP/1GetAllRanks.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");
if (typeof Include === "function") Include("Story/ThroneofDarkness/CoreToD.js");
if (typeof Include === "function") Include("Story/Glacera.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/Extra/BrightOak.js");

var GetAllRanks = globalThis.GetAllRanks = class GetAllRanks {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "GetAllRanks";
    this.Options = [({}), CoreBots.Instance.SkipOptions];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get TOD() { return __singleton("CoreToD"); }
  set TOD(_v) {}
  get LOC() { return __singleton("Core13LoC"); }
  set LOC(_v) {}
  get Glac() { return __singleton("GlaceraStory"); }
  set Glac(_v) {}
  get BrightOak() { return __singleton("BrightOak"); }
  set BrightOak(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DoGetAllRanks();
    Core.SetOptions(false);
  }
  DoGetAllRanks() {
    Core.Logger("Doing Required Stories for the reps, let tato know if another is required.");
    let doDeathPit = Bot.Config.Get("doDeathPit");
    this.TOD.CompleteToD(!doDeathPit);
    this.LOC.Complete13LOC();
    this.BrightOak.doall(true);
    Core.Logger("when doing the \u0060Glacera\u0060 storyline, you may have to restart it in the middle of the quests due to ae\u0027s bullshit how it keeps another quest locked even though the preivosu is completed till you relog");
    this.Glac.DoAll();
    Core.Logger(`Doing all Reputations to Rank 10, Death Pit: ${doDeathPit}`);
    if (doDeathPit) {
      this.TOD.DeathPitPVP();
    }
    this.Farm.GetAllRanks(doDeathPit);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GetAllRanks();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
