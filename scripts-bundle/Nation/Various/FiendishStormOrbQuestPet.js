// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/FiendishStormOrbQuestPet.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/ThunderFang.js");
if (typeof Include === "function") Include("Other/MergeShops/StormCacheMerge.js");

var FiendishStormOrbQuestPet = globalThis.FiendishStormOrbQuestPet = class FiendishStormOrbQuestPet {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get SCM() { return __singleton("StormCacheMerge"); }
  set SCM(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DoQuest();
    Core.SetOptions(false);
  }
  DoQuest() {
    if ((!Core.CheckInventory([83230, 83720]) || ((Core.CheckInventory(83720) && !Core.IsMember)))) {
      Core.Logger("You need to own Fiendish Storm Orb Quest Pet, and have active membership for Member version to do this quest.");
      return;
    }
    Core.AddDrop(Core.QuestRewards((Core.CheckInventory(83720) ? 9577 : 9576)));
    Core.EnsureAccept((Core.CheckInventory(83720) ? 9577 : 9576));
    this.SCM.BuyAllMerge("Cape of Lightning");
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("pride", "Valsarian", "BoltStriker Armor", false);
    Core.HuntMonster("queenreign", "Extriki", "LightningLord", false);
    Core.EnsureComplete((Core.CheckInventory(83720) ? 9577 : 9576));
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FiendishStormOrbQuestPet();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
