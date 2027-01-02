// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/FrostvalInJuly/EnchantedMountaineerAndFlameHeartWarriorSets.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/FrostvalInJuly/IceStorm.js");

var EnchantedMountaineerAndFlameHeartWarriorSets = globalThis.EnchantedMountaineerAndFlameHeartWarriorSets = class EnchantedMountaineerAndFlameHeartWarriorSets {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get IS() { return __singleton("IceStorm"); }
  set IS(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.QuestFarming();
    Core.SetOptions(false);
  }
  QuestFarming() {
    if (!Core.isSeasonalMapActive("BrightLights")) {
      return;
    }
    this.IS.Storyline();
    let Rewards = (Array.from((Core.EnsureLoad(8176).Rewards || []).map((i => i.Name)) || []));
    Core.AddDrop(Rewards);
    let i = 0;
    while ((!Bot.ShouldStop() && !Core.CheckInventory(Rewards, false))) {
      Core.EnsureAccept(8176);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("BrightLights", "Fire Imp", "Fallen Stars", 25, false);
      Core.EnsureComplete(8176);
      i++;
      if (((i % 5) === 0)) {
        Core.JumpWait();
        Core.ToBank(Rewards);
      }
    }
    Core.ToBank(Rewards);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EnchantedMountaineerAndFlameHeartWarriorSets();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
