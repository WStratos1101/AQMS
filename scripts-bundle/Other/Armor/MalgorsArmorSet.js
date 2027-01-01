// Transpiled by AQMS Roslyn AST Transpiler from Other/Armor/MalgorsArmorSet.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("ShadowsOfWar/CoreSoWMats.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("Legion/YamiNoRonin/CoreYnR.js");
if (typeof Include === "function") Include("ShadowsOfWar/MergeShops/DeadLinesMerge.js");
if (typeof Include === "function") Include("ShadowsOfWar/MergeShops/ShadowflameFinaleMerge.js");
if (typeof Include === "function") Include("ShadowsOfWar/MergeShops/TimekeepMerge.js");
if (typeof Include === "function") Include("ShadowsOfWar/MergeShops/StreamwarMerge.js");
if (typeof Include === "function") Include("ShadowsOfWar/MergeShops/WorldsCoreMerge.js");
if (typeof Include === "function") Include("ShadowsOfWar/MergeShops/ManaCradleMerge.js");
if (typeof Include === "function") Include("Legion/SwordMaster.js");

var MalgorsArmorSet = globalThis.MalgorsArmorSet = class MalgorsArmorSet {
  constructor() {
    this.ArmorSet = ["Malgor the ShadowLord", "ShadowLord\u0027s Helm"];
    this.QuestItems = ["Timestream Ravager", "ShadowFlame Defender", "Mana Guardian", "Dark Dragon Slayer", "Mystical Devotee of Mana", "Dragon\u0027s Tear"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get SoW() { return __singleton("CoreSoW"); }
  set SoW(_v) {}
  get YNR() { return __singleton("CoreYnR"); }
  set YNR(_v) {}
  get DeadLinesMerge() { return __singleton("DeadLinesMerge"); }
  set DeadLinesMerge(_v) {}
  get ShadowflameFinaleMerge() { return __singleton("ShadowflameFinaleMerge"); }
  set ShadowflameFinaleMerge(_v) {}
  get TimekeepMerge() { return __singleton("TimekeepMerge"); }
  set TimekeepMerge(_v) {}
  get StreamwarMerge() { return __singleton("StreamwarMerge"); }
  set StreamwarMerge(_v) {}
  get WorldsCoreMerge() { return __singleton("WorldsCoreMerge"); }
  set WorldsCoreMerge(_v) {}
  get ManaCradleMerge() { return __singleton("ManaCradleMerge"); }
  set ManaCradleMerge(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(this.ArmorSet.Concat(this.QuestItems) || [])));
    Core.SetOptions();
    this.GetSet(true, this.ArmorSet);
    Core.SetOptions(false);
  }
  GetSet(useSet = true, item = null) {
    let items = (useSet ? this.ArmorSet : item);
    if (((items == null) || (items.length === 0))) {
      return;
    }
    if (Core.CheckInventory(items)) {
      Core.ToBank(Array.from(this.SoW.MalgorDrops.Concat(this.SoW.MainyuDrops) || []));
      return;
    }
    this.Adv.GearStore(true);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(items))) {
      this.DeadLinesMerge.BuyAllMerge("Timestream Ravager");
      this.ShadowflameFinaleMerge.BuyAllMerge("ShadowFlame Defender");
      this.TimekeepMerge.BuyAllMerge("Mana Guardian");
      this.StreamwarMerge.BuyAllMerge("Dark Dragon Slayer");
      this.WorldsCoreMerge.BuyAllMerge("Mystical Devotee of Mana");
      this.ManaCradleMerge.BuyAllMerge("Dragon\u0027s Tear");
      this.Adv.BuyItem("alchemyacademy", 395, "Gold Voucher 500k", 30);
      Core.Unbank(this.QuestItems);
      Core.ChainComplete(9127);
    }
    this.Adv.GearStore(true, true);
    Core.ToBank(Array.from(this.SoW.MalgorDrops.Concat(this.SoW.MainyuDrops) || []));
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MalgorsArmorSet();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
