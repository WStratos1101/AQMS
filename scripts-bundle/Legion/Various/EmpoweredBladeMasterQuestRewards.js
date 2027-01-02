// Transpiled by AQMS Roslyn AST Transpiler from Legion/Various/EmpoweredBladeMasterQuestRewards.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("Legion/HeadOfTheLegionBeast.js");
if (typeof Include === "function") Include("Story/Legion/SevenCircles(War).js");
if (typeof Include === "function") Include("Story/Legion/DageChallengeStory.js");

var Rewards = globalThis.Rewards = { Empowered_Blade_Master: 68470, Empowered_Blade_Masters_Katana: 68471, Empowered_Dual_Katanas: 68472 };
var EmpoweredBladeMaster = globalThis.EmpoweredBladeMaster = class EmpoweredBladeMaster {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "EmpoweredBladeMasterRewards";
    this.Options = [CoreBots.Instance.SkipOptions, ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  get DageChallenge() { return __singleton("DageChallengeStory"); }
  set DageChallenge(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetSet();
    Core.SetOptions(false);
  }
  GetSet() {
    this.DageChallenge.DageChallengeQuests();
    let RewardOptions = Core.EnsureLoad(8554).Rewards;
    Core.AddDrop(Array.from((RewardOptions || []).map((x => x.Name)) || []));
    this.Farm.Experience(95);
    Core.EquipClass(ClassType.Solo);
    if (Bot.Config.Get("GetAllRewards")) {
      Core.RegisterQuests(8554);
    } else {
      Core.EnsureAccept(8554);
    }
    for (const Reward of __iter(RewardOptions)) {
      if (Core.CheckInventory(Reward.Name, false)) {
        return;
      }
      Core.FarmingLogger(Reward.Name, 1);
      this.Legion.FarmLegionToken(15000);
      this.DageInsignia(30);
      if (!Bot.Config.Get("GetAllRewards")) {
        Core.EnsureComplete(8554, Bot.Config.Get("RewardSelect"));
        return;
      }
      Core.JumpWait();
      Core.ToBank(Reward.Name);
    }
    Core.CancelRegisteredQuests();
  }
  DageInsignia(quant) {
    const __self = this;
    (Bot.Events.RunToArea += Event_RunToArea);
    if (!Core.CheckInventory("Dage the Evil Insignia", 30)) {
      if (Bot.Quests.IsDailyComplete(8547)) {
        Core.Logger("Can\u0027t accept quest 8547 because the weekly is complete", true, true);
      }
      Core.EnsureAccept(8547);
      Core.EquipClass(ClassType.Solo);
      this.Adv.BoostKillMonster("UltraDage", "Boss", "Right", "Dage the Dark Lord", "Dage the Dark Lord Defeated", false, false);
      Core.EnsureComplete(8547);
      Bot.Wait.ForPickup("Dage the Evil Insignia");
    }
    (Bot.Events.RunToArea -= Event_RunToArea);
    function Event_RunToArea(zone) {
      switch (String(zone || "").toLowerCase()) {
        case "a":
          Bot.Player.WalkTo(Bot.Random.Next(40, 175), Bot.Random.Next(400, 410), 8);
          break;
        case "b":
          Bot.Player.WalkTo(Bot.Random.Next(760, 930), Bot.Random.Next(410, 415), 8);
          break;
        default:
          Bot.Player.WalkTo(Bot.Random.Next(480, 500), Bot.Random.Next(300, 420), 8);
          break;
      }
    }
  }
};
EmpoweredBladeMaster.Rewards = Rewards;
EmpoweredBladeMaster.prototype.Rewards = Rewards;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EmpoweredBladeMaster();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
