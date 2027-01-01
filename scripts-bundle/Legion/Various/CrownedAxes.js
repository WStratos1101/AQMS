// Transpiled by AQMS Roslyn AST Transpiler from Legion/Various/CrownedAxes.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("Legion/Various/LegionCastle.js");

var CrownedAxes = globalThis.CrownedAxes = class CrownedAxes {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get LC() { return __singleton("GetLegionCastle"); }
  set LC(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetCrownedAxes();
    Core.SetOptions(false);
  }
  GetCrownedAxes() {
    if (Core.CheckInventory(Core.QuestRewards(10102))) {
      return;
    }
    this.LC.AllYourBaseAreBelongToUs();
    if (!Core.CheckInventory("Legion Castle")) {
      Core.Logger("You need to have Legion Castle to complete this quest. It\u0027s daily locked, run the script tomorrow.");
      return;
    }
    Core.AddDrop(Core.QuestRewards(10102));
    Core.EquipClass(ClassType.Solo);
    Core.EnsureAccept(10102);
    Core.HuntMonster("evilwarnul", "Laken", "King Klunk\u0027s Crown", false);
    Core.HuntMonster("swordhavenfalls", "Chaos Lord Alteon", "Chaos King Crown", false);
    Core.HuntMonster("brightfortress", "Imbalanced Alteon", "Imbalanced Crown", false);
    Core.HuntMonster("lust", "Lascivia", "Cecily\u0027s Crown", false);
    Core.HuntMonster("goldenarena", "Queen of Hope", "Laurel Crown", false);
    Core.HuntMonster("snowmore", "Jon S\u0027Nooooooo", "Northern Crown", false);
    Core.EnsureComplete(10102);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CrownedAxes();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
