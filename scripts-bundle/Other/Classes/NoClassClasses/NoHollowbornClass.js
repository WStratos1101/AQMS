// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/NoClassClasses/NoHollowbornClass.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/Hollowborn/CoreHollowbornStory.js");

var NoHollowbornClass = globalThis.NoHollowbornClass = class NoHollowbornClass {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get HB() { return __singleton("CoreHollowbornStory"); }
  set HB(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetNHBC();
    Core.SetOptions(false);
  }
  GetNHBC(rankUpClass = true) {
    if (!Core.isSeasonalMapActive("trygve")) {
      return;
    }
    if (Core.CheckInventory("No Hollowborn Class")) {
      if ((rankUpClass && ((Core.CheckClassRank(false, "No Hollowborn Class") < 10)))) {
        this.Adv.RankUpClass("No Hollowborn Class");
      }
      return;
    }
    this.HB.Trygve();
    Core.AddDrop("No Hollowborn Class");
    Bot.Quests.UpdateQuest(8298);
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("trygve", "Gramiel", "No Hollowborn Class", false);
    Bot.Wait.ForPickup("No Hollowborn Class");
    if (rankUpClass) {
      this.Adv.RankUpClass("No Hollowborn Class");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new NoHollowbornClass();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
