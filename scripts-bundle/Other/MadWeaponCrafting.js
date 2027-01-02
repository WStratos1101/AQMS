// Transpiled by AQMS Roslyn AST Transpiler from Other/MadWeaponCrafting.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/ThroneofDarkness/CoreToD.js");

var MadWeaponCrafting = globalThis.MadWeaponCrafting = class MadWeaponCrafting {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get ToD() { return __singleton("CoreToD"); }
  set ToD(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetAll();
    Core.SetOptions(false);
  }
  GetAll() {
    let RewardOptions = Core.EnsureLoad(7070).Rewards;
    let RewardsList = [];
    let RewardList = Array.from((RewardOptions || []).map((x => x.Name)) || []);
    let Rewards = Array.from(RewardList || []);
    if (Core.CheckInventory(Rewards, false)) {
      return;
    }
    Bot.Drops.Add(Rewards);
    this.ToD.ShiftingPyramid();
    Core.RegisterQuests(7070);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(Rewards, false))) {
      while ((!Bot.ShouldStop() && !Core.CheckInventory("Anti-Matter Gem", 15))) {
        Core.AddDrop("Anti-Matter Gem");
        Core.EnsureAccept(5188);
        Core.HuntMonster("Whitehole", "Dimensional Crystal", "Crystal Shards", 5);
        Core.EnsureComplete(5188);
      }
      Core.HuntMonster("Artixpointe", "Enchanted Sushi", "Sushi!!!");
      Core.HuntMonster("Citadel", "Grizzly Bear", "Bear Feet", 2);
      Core.Jump("Enter", "Spawn");
      Core.ToBank(Rewards);
    }
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MadWeaponCrafting();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
