// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/VoidDestroyer.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var VoidDestroyer = globalThis.VoidDestroyer = class VoidDestroyer {
  constructor() {
    this.Rewards = ["Void Destroyer", "Void Destruction Blade", "Void Spear of War", "Horned Void War Helm", "Crested Void War Helm", "Wrap of the Void", "Tainted Destruction Blade", "Toxic Void Katana", "Dual Toxic Void Katanas"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetDestroyer();
    Core.SetOptions(false);
  }
  GetDestroyer() {
    if (Core.CheckInventory(this.Rewards)) {
      Core.Logger(`All rewards already owned`);
      return;
    }
    Bot.Drops.Add(Array.from(((Core.EnsureLoad(5661).Rewards || []).filter((x => ((x != null) && (this.Rewards || []).includes(x.Name)))) || []).map((x => x.Name)) || []));
    while ((!Bot.ShouldStop() && !Core.CheckInventory(this.Rewards, false))) {
      Core.EnsureAccept(5661);
      this.Nation.Supplies("Unidentified 4");
      this.Nation.FarmTaintedGem(1);
      this.Nation.FarmDarkCrystalShard(1);
      this.Nation.EssenceofNulgath(1);
      this.Nation.FarmGemofNulgath(1);
      Core.EnsureComplete(5661);
      for (const reward of __iter(this.Rewards)) {
        if ((Bot.Drops.CurrentDrops || []).includes(reward)) {
          Bot.Wait.ForPickup(reward);
        }
      }
    }
    Core.Logger((`All rewards collected, banking them;\n` + ` ${(Bot.Drops.CurrentDrops || []).join(", ")}`));
    Core.ToBank(this.Rewards);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new VoidDestroyer();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
