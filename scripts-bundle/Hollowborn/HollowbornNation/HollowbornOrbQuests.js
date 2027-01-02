// Transpiled by AQMS Roslyn AST Transpiler from Hollowborn/HollowbornNation/HollowbornOrbQuests.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Hollowborn/CoreHollowborn.js");
if (typeof Include === "function") Include("Hollowborn/Materials/HollowSoul.js");
if (typeof Include === "function") Include("Hollowborn/HollowbornNation/1InTheFiendsShadow.js");
if (typeof Include === "function") Include("Hollowborn/HollowbornNation/2FiendsPurgatory.js");
if (typeof Include === "function") Include("Hollowborn/HollowbornNation/3MuddledPast.js");
if (typeof Include === "function") Include("Hollowborn/HollowbornNation/4TugandPull.js");
if (typeof Include === "function") Include("Hollowborn/HollowbornNation/5RolesUnreversed.js");
if (typeof Include === "function") Include("Hollowborn/HollowbornOblivionBlade.js");
if (typeof Include === "function") Include("Nation/Various/ShadowLegacyofNulgath.js");
if (typeof Include === "function") Include("Nation/AFDL/WillpowerExtraction.js");
if (typeof Include === "function") Include("Nation/Various/GoldenHanzoVoid.js");
if (typeof Include === "function") Include("Nation/AFDL/NulgathDemandsWork.js");
if (typeof Include === "function") Include("Nation/VHL/CoreVHL.js");

var Rewards = globalThis.Rewards = { All: 0, Hexed_Void: 1, Blood_for_Blood: 2, Frontline_Fiend: 3, Empty_Void: 4, None: 5 };
var HollowbornOrbQuests = globalThis.HollowbornOrbQuests = class HollowbornOrbQuests {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "HollowbornOrbQuests";
    this.Options = [CoreBots.Instance.SkipOptions, ({})];
    this.QuestIDs = ({});
    this.Bot = Bot;
    this.Core = Core;
  }
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get RU() { return __singleton("RolesUnreversed"); }
  set RU(_v) {}
  get ITFS() { return __singleton("InTheFiendsShadow"); }
  set ITFS(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DoThing(Bot.Config.Get("RewardSelect"));
    Core.SetOptions(false);
  }
  DoThing(reward = Rewards.All) {
    let chosen = ((reward === Rewards.All) ? [] : [reward]);
    for (const selectedReward of __iter(chosen)) {
      let questId = this.QuestIDs[selectedReward];
      let rewards = Core.InitializeWithRetries((() => Core.QuestRewards(questId)));
      if ((rewards != null)) {
        Core.AddDrop(rewards);
      }
      this.DoQuest(questId, selectedReward, (rewards ?? []));
    }
  }
  DoQuest(questId, reward, rewards) {
    if (!Core.CheckInventory("Hollowborn Void Orb")) {
      this.RU.DoRolesUnreversed(RolesUnreversed.Rewards.Hollowborn_Void_Orb);
    }
    while ((!Bot.ShouldStop() && !Core.CheckInventory(rewards))) {
      Core.EnsureAccept(questId);
      this.Nation.FarmBloodGem(10);
      this.Nation.FarmUni13(1);
      this.Nation.TheAssistant(this.UniforQuest(questId));
      this.ITFS.FiendsShadow(InTheFiendsShadow.Rewards.Hollowborn_Void_of_Nulgath, 1);
      if ((reward === Rewards.Empty_Void)) {
        Bot.Quests.UpdateQuest(3879);
        while ((!Bot.ShouldStop() && !Core.CheckInventory(33306))) {
          Core.KillMonster("chaoslord", "r2", "Left", "*");
        }
      }
      Core.EnsureComplete(questId);
    }
  }
  UniforQuest(questId) {
    return ((questId === 10794) ? this.Nation.Uni(22) : ((questId === 10795) ? this.Nation.Uni(23) : ((questId === 10796) ? this.Nation.Uni(24) : ((questId === 10798) ? this.Nation.Uni(25) : null))));
  }
};
HollowbornOrbQuests.Rewards = Rewards;
HollowbornOrbQuests.prototype.Rewards = Rewards;
HollowbornOrbQuests.UniforQuest = (...__a) => __singleton("HollowbornOrbQuests").UniforQuest(...__a);

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new HollowbornOrbQuests();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
