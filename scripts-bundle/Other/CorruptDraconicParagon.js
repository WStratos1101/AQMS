// Transpiled by AQMS Roslyn AST Transpiler from Other/CorruptDraconicParagon.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");

var CorruptDraconicParagon = globalThis.CorruptDraconicParagon = class CorruptDraconicParagon {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get SoW() { return __singleton("CoreSoW"); }
  set SoW(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetAll();
    Core.SetOptions(false);
  }
  GetAll() {
    let RewardOptions = Core.EnsureLoad(7428).Rewards;
    let RewardsList = [];
    let RewardList = Array.from((RewardOptions || []).map((x => x.Name)) || []);
    let Rewards = Array.from(RewardList || []);
    if (Core.CheckInventory(Rewards, false)) {
      return;
    }
    Core.AddDrop(Rewards);
    this.SoW.DarkAlly();
    let count = 0;
    Core.CheckSpaces(count, Rewards);
    Core.EquipClass(ClassType.Solo);
    Core.RegisterQuests(7428);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(Rewards, false))) {
      Core.HuntMonster("darkally", "Underfiend", "Underfiend Defeated");
    }
    Core.ToBank("Corrupt Draconic Paragon Plate");
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CorruptDraconicParagon();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
