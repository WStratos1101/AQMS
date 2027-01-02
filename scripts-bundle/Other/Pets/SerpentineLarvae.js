// Transpiled by AQMS Roslyn AST Transpiler from Other/Pets/SerpentineLarvae.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var SerpentineLarvae = globalThis.SerpentineLarvae = class SerpentineLarvae {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.DoQuest();
    Core.SetOptions(false);
  }
  DoQuest() {
    Core.HuntMonster("darkalliance", "Shadowflame Nulgath", "Serpentine Larvae", false, false);
    this.AutoReward(8944);
    Core.TrashCan("Tainted Soul", "Blade of Holy Might", "Infected Dragon Soul");
  }
  AutoReward(questID = 0, quant = 1) {
    let RewardOptions = Core.EnsureLoad(questID).Rewards;
    for (const item of __iter(RewardOptions)) {
      Core.AddDrop(item.ID);
    }
    Core.EquipClass(ClassType.Solo);
    for (const item of __iter(RewardOptions)) {
      if (!Core.CheckInventory(item.ID)) {
        Core.FarmingLogger(item.Name, 1);
      }
      while ((!Bot.ShouldStop() && !Core.CheckInventory(item.ID, quant))) {
        Core.EnsureAccept(questID);
        Core.HuntMonster((Core.IsMember ? "nulgath" : "evilmarsh"), "Tainted Elemental", "Tainted Soul", 5, false, false);
        Core.HuntMonster("northlands", "Aisha\u0027s Drake", "Blade of Holy Might", false, false);
        this.Nation.FarmDarkCrystalShard(10);
        this.Nation.FarmTaintedGem(15);
        this.Adv.BuyItem("evilwarnul", 456, "Oversoul Witch of Nulgath");
        Core.HuntMonster("dragonhame", "Infected Dragon", "Infected Dragon Soul", 5, false, false);
        Core.EnsureComplete(questID, item.ID);
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SerpentineLarvae();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
