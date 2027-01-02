// Transpiled by AQMS Roslyn AST Transpiler from Other/CelestialOfMysteries.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/Extra/CelestialPast.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/Extra/InfernalParadise.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/Extra/InfernalDianoia.js");
if (typeof Include === "function") Include("Other/MergeShops/InfernalParadiseMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/InfernalCelestialFinaleMerge.js");

var CelestialOfMysteries = globalThis.CelestialOfMysteries = class CelestialOfMysteries {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get ID() { return __singleton("InfernalDianoia"); }
  set ID(_v) {}
  get IPM() { return __singleton("InfernalParadiseMerge"); }
  set IPM(_v) {}
  get ICFM() { return __singleton("InfernalCelestialFinaleMerge"); }
  set ICFM(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.DoQuest();
    Core.SetOptions(false);
  }
  DoQuest() {
    if (Core.CheckInventory(Core.QuestRewards(10096))) {
      return;
    }
    this.ID.Storyline();
    this.Farm.Experience(90);
    let q = Core.InitializeWithRetries((() => Core.EnsureLoad(10096)));
    if ((q == null)) {
      Core.Logger("Failed to load quest 10096.");
      return;
    }
    for (const req of __iter(q.AcceptRequirements)) {
      if (!Core.CheckInventory(req.ID)) {
        this.IPM.BuyAllMerge(req.Name);
      }
      Core.Unbank(req.ID);
    }
    this.Farm.Voucher("Gold Voucher 500k", 35);
    this.Adv.GearStore(true);
    if (!Core.CheckInventory("Duo\u0027s Dinner", 35)) {
      Core.UseBossClass();
      Core.HuntMonster("infernalarena", "Deadly Duo", "Duo\u0027s Dinner", 35, false);
    }
    if (!Core.CheckInventory("Cervus Dente", 35)) {
      Core.UseBossClass();
      Core.HuntMonster("infernalarena", "Cervus Malus", "Cervus Dente", 35, false);
    }
    if (!Core.CheckInventory("Infernal Incantation", 35)) {
      Core.UseBossClass("Dragon of Time");
      this.Adv.EnhanceEquipped(EnhancementType.Healer, WeaponSpecial.Elysium);
      Core.HuntMonster("infernalarena", "Key of Sholemoh", "Infernal Incantation", 35, false);
    }
    if (!Core.CheckInventory("Scythe Shard", 35)) {
      this.Adv.EnhanceEquipped(EnhancementType.Lucky, WeaponSpecial.Health_Vamp);
      Core.UseDodgeClass("Lord of Order");
      Core.HuntMonster("infernalarena", "Azalith\u0027s Scythe", "Scythe Shard", 35, false);
    }
    if (!Core.CheckInventory("Champion\u0027s Seal", 20)) {
      Core.UseBossClass((Core.CheckInventory("Void HighLord (IoDA)") ? "Void HighLord (IoDA)" : "Void Highlord"));
      this.Adv.EnhanceEquipped(EnhancementType.Lucky, CapeSpecial.Penitence, HelmSpecial.Vim, WeaponSpecial.Valiance);
      Core.HuntMonster("infernalarena", "Na\u0027al", "Champion\u0027s Seal", 20, false, false);
    }
    this.ICFM.InfernalDown(50);
    if (!Core.CheckInventory("The Divine Will")) {
      Core.Logger("Farming Azalith for The Divine Will. Azalith is tough, consider using an army to speed it up.");
      Core.EquipClass(ClassType.Dodge);
      Core.HuntMonster("celestialpast", "Azalith", "The Divine Will", 1, false);
    }
    this.Adv.GearStore(true, true);
    Core.AddDrop(Core.QuestRewards(10096));
    Core.ChainComplete(10096);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CelestialOfMysteries();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
