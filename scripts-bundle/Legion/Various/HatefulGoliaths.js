// Transpiled by AQMS Roslyn AST Transpiler from Legion/Various/HatefulGoliaths.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Hollowborn/CoreHollowborn.js");
if (typeof Include === "function") Include("Hollowborn/Materials/HollowSoul.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("Legion/Revenant/CoreLR.js");
if (typeof Include === "function") Include("Legion/InfiniteLegionDarkCaster.js");
if (typeof Include === "function") Include("Story/Legion/SeraphicWar.js");
if (typeof Include === "function") Include("Legion/LegionExcercise/LegionExercise3.js");
if (typeof Include === "function") Include("Legion/LegionExcercise/LegionExercise4.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Nation/Various/DragonBlade[mem].js");
if (typeof Include === "function") Include("Legion/MergeShops/UndeadLegionMerge.js");
if (typeof Include === "function") Include("Story/IsleOfFotia/CoreIsleOfFotia.js");
if (typeof Include === "function") Include("Story/Legion/SevenCircles(War).js");
if (typeof Include === "function") Include("Legion/HeadOfTheLegionBeast.js");
if (typeof Include === "function") Include("Seasonal/StaffBirthdays/DageTheEvil/FortressDelve.js");
if (typeof Include === "function") Include("Seasonal/StaffBirthdays/Nulgath/TempleSiege.js");
if (typeof Include === "function") Include("Seasonal/StaffBirthdays/Nulgath/TempleDelve.js");

var HatefulGoliaths = globalThis.HatefulGoliaths = class HatefulGoliaths {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get ULM() { return __singleton("UndeadLegionMerge"); }
  set ULM(_v) {}
  get IOF() { return __singleton("CoreIsleOfFotia"); }
  set IOF(_v) {}
  get HOTLB() { return __singleton("HeadoftheLegionBeast"); }
  set HOTLB(_v) {}
  get FD() { return __singleton("FortressDelve"); }
  set FD(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetHatefulGoliaths();
    Core.SetOptions(false);
  }
  GetHatefulGoliaths() {
    if (Core.CheckInventory(Core.QuestRewards(10103))) {
      return;
    }
    Core.AddDrop(Array.from((Core.EnsureLoad(10103).AcceptRequirements || []).map((item => item.Name)) || []));
    Core.AddDrop(Core.QuestRewards(10103));
    Core.Logger("Farming Prereqs...");
    this.ULM.BuyAllMerge("Ultimate Lich King");
    this.IOF.DageFortress(true);
    this.HOTLB.Indulgence(1);
    this.FD.DoStory();
    Core.EnsureAccept(9170);
    Core.EquipClass(ClassType.Farm);
    Core.HuntMonster("fortressdelve", "Enlightened Shadow", "Shadowscythe Bone Shard", 10, false);
    Core.HuntMonster("fortressdelve", "Delirious Elemental", "Elemental Residue", 10, false);
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("fortressdelve", "Astero", "Glass Wing", false);
    Core.EnsureComplete(9170);
    Core.Unbank(28835, 29883, 59992, 77003, 92258, 92259, 92260, 92261, 92262);
    Core.EnsureAccept(10103);
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("shadowblast", "Thanatos", "Thanatos\u0027 Soul", 1, false);
    Core.HuntMonster("evilwarnul", "Laken", "Laken\u0027s Soul", 1, false);
    Core.HuntMonster("envy", "Envy", "Envy\u0027s Soul", 1, false);
    Core.HuntMonster("darkfortress", "Wilhelm", "Wilhelm\u0027s Soul", 1, false);
    Core.HuntMonster("darkally", "Underfiend", "Underfiend\u0027s Soul", 1, false);
    Core.EnsureComplete(10103);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new HatefulGoliaths();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
