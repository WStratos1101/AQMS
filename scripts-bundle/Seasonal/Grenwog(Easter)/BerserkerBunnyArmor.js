// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Grenwog(Easter)/BerserkerBunnyArmor.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var BerserkerBunnyArmorEaster = globalThis.BerserkerBunnyArmorEaster = class BerserkerBunnyArmorEaster {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetBBA();
    Core.SetOptions(false);
  }
  GetBBA() {
    if (Core.CheckInventory("Berserker Bunny Armor")) {
      return;
    }
    if (!Core.CheckInventory("Berserker Bunny Armor")) {
      Core.EnsureAccept(236);
      Core.KillMonster("greenguardwest", "West12", "Up", "Big Bad Boar", "Were Egg", false);
      Core.EnsureComplete(236);
      Bot.Wait.ForPickup("Berserker Bunny Armor");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BerserkerBunnyArmorEaster();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
