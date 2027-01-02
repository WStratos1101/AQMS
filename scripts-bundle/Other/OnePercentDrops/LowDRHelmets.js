// Transpiled by AQMS Roslyn AST Transpiler from Other/OnePercentDrops/LowDRHelmets.cs
if (typeof Include === "function") Include("CoreFarms.js");

var Helmets = globalThis.Helmets = { Sekts_Mummys_Hat: 0, Dracolich_Destroyer_Mask: 1, Asherion_Helmet: 2, Drakath_Mask: 3, Monster_Queens_Locks: 4, Monster_Queens_Malicious_Morph: 5, Reapers_Morph: 6, Reapers_Scream: 7, Reapers_Visage: 8, All: 9, None: 10 };
var LowDRHelmets = globalThis.LowDRHelmets = class LowDRHelmets {
  constructor() {
    this.OptionsStorage = "1%Helmets";
    this.DontPreconfigure = true;
    this.Options = [CoreBots.Instance.SkipOptions, ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetItem();
    Core.SetOptions(false);
  }
  GetItem() {
    let helmetConfig = ((__c => __c == null ? null : __c.Get("Helmets"))(Bot.Config));
    if (((helmetConfig == null) || (helmetConfig === Helmets.None))) {
      Core.Logger(`"None" Selected, Stopping.`);
      return;
    }
    Core.FarmingLogger(`${String(helmetConfig)}`, 1);
    if (((helmetConfig === Helmets.Sekts_Mummys_Hat) || ((helmetConfig === Helmets.All) && !Core.CheckInventory("Sekt\u0027s Mummy\u0027s Hat")))) {
      Core.HuntMonster("fourdpyramid", "Sekt\u0027s Mummy", "Sekt\u0027s Mummy\u0027s Hat", false);
    }
    if (((helmetConfig === Helmets.Dracolich_Destroyer_Mask) || ((helmetConfig === Helmets.All) && !Core.CheckInventory("Dracolich Destroyer Mask")))) {
      Core.HuntMonster("dragonheart", "Avatar of Desolich", "Dracolich Destroyer Mask", false);
    }
    if (((helmetConfig === Helmets.Asherion_Helmet) || ((helmetConfig === Helmets.All) && !Core.CheckInventory("Asherion Helmet")))) {
      Core.HuntMonster("stonewooddeep", "Sir Kut", "Asherion Helmet", false);
    }
    if (((helmetConfig === Helmets.Drakath_Mask) || ((helmetConfig === Helmets.All) && !Core.CheckInventory("Drakath Mask")))) {
      Core.HuntMonster("finalbattle", "drakath", "Drakath Mask", false);
    }
    if (((helmetConfig === Helmets.Monster_Queens_Locks) || ((helmetConfig === Helmets.All) && !Core.CheckInventory("Monster Queen\u0027s Locks")))) {
      Core.HuntMonster("deadlines", "Eternal Dragon", "Monster Queen\u0027s Locks", false);
    }
    if (((helmetConfig === Helmets.Monster_Queens_Malicious_Morph) || ((helmetConfig === Helmets.All) && !Core.CheckInventory("Monster Queen\u0027s Malicious Morph")))) {
      Core.HuntMonster("deadlines", "Eternal Dragon", "Monster Queen\u0027s Malicious Morph", false);
    }
    if (((helmetConfig === Helmets.Reapers_Morph) || ((helmetConfig === Helmets.All) && !Core.CheckInventory("Reaper\u0027s Morph")))) {
      Core.HuntMonster("thevoid", "Reaper", "Reaper\u0027s Morph", false);
    }
    if (((helmetConfig === Helmets.Reapers_Scream) || ((helmetConfig === Helmets.All) && !Core.CheckInventory("Reaper\u0027s Scream")))) {
      Core.HuntMonster("thevoid", "Reaper", "Reaper\u0027s Scream", false);
    }
    if (((helmetConfig === Helmets.Reapers_Visage) || ((helmetConfig === Helmets.All) && !Core.CheckInventory("Reaper\u0027s Visage")))) {
      Core.HuntMonster("thevoid", "Reaper", "Reaper\u0027s Visage", false);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LowDRHelmets();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
