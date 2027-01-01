// Transpiled by AQMS Roslyn AST Transpiler from Dailies/MineCrafting.cs
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Good/BLoD/CoreBLOD.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");

var MineCrafting = globalThis.MineCrafting = class MineCrafting {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  get BLOD() { return __singleton("CoreBLOD"); }
  set BLOD(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.DoMinecrafting();
    Core.SetOptions(false);
  }
  DoMinecrafting() {
    this.BLOD.UnlockMineCrafting();
    if (this.Daily.CheckDailyv2(2091)) {
      if (!Core.CheckInventory("Blinding Light of Destiny", false)) {
        Core.Logger("Blinding Light of Destiny not owned yet getting metals");
        this.Daily.MineCrafting(["Barium", "Copper", "Silver"], 1, true);
      } else {
        if (!Core.CheckInventory("Necrotic Sword of Doom", false)) {
          Core.Logger("NSoD not owned yet getting metals");
          this.Daily.MineCrafting(["Barium"], 4, true);
        } else {
          Core.Logger("BLoD \u0026 NSoD owned, getting extra metals.");
          this.Daily.MineCrafting(["Aluminum", "Barium", "Gold", "Iron", "Copper", "Silver", "Platinum"], 1, true);
        }
      }
    }
    Core.Logger("Finished MineCrafting, Checking HardCore Metals(mem)");
    if (((!Core.IsMember || !Core.isCompletedBefore(2090)) || !this.Daily.CheckDailyv2(2098))) {
      Core.Logger((!Core.IsMember ? "Membership required for SDK \u002B HardCoreMetals stopping." : (!Core.isCompletedBefore(2090) ? "Hard Core Metals is not unlocked yet, skipping." : "Daily already complete, try tomarrow.")));
      return;
    }
    if (!Core.CheckInventory("Sepulchure\u0027s DoomKnight Armor", false)) {
      let hardcoreMetals = ({});
      for (const metal of __iter(hardcoreMetals)) {
        if (Core.CheckInventory(metal.Key, metal.Value, false)) {
          continue;
        }
        if (!this.Daily.CheckDailyv2(2098, false, false, metal.Key)) {
          return;
        }
        this.Daily.HardCoreMetals([metal.Key], metal.Value, true);
      }
    } else {
      let metals = ["Arsenic", "Beryllium", "Chromium", "Palladium", "Rhodium", "Thorium", "Mercury"];
      if (!Core.CheckInventory(metals, 1, false)) {
        this.Daily.HardCoreMetals(metals, 1, true);
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MineCrafting();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
