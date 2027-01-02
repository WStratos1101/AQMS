// Transpiled by AQMS Roslyn AST Transpiler from Other/OnePercentDrops/LowDRCapes.cs
if (typeof Include === "function") Include("CoreFarms.js");

var Capes = globalThis.Capes = { Infinity_Shield_Cape: 0, Drakath_Wings: 1, Wings_Of_Destruction: 2, Chaotic_Champion_Wings: 3, ShadowScythe_Warlocks_Demonic_Flames: 4, ShadowScythe_Warlocks_Flames: 5, Skull_Pauldrons_of_Vordred: 6, All: 7, None: 8 };
var LowDRCapes = globalThis.LowDRCapes = class LowDRCapes {
  constructor() {
    this.OptionsStorage = "1%Capes";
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
    let capeConfig = ((__c => __c == null ? null : __c.Get("Capes"))(Bot.Config));
    if (((capeConfig == null) || (capeConfig === Capes.None))) {
      Core.Logger(`"None" Selected, Stopping.`);
      return;
    }
    Core.FarmingLogger(`${String(capeConfig)}`, 1);
    if (((capeConfig === Capes.Infinity_Shield_Cape) || ((capeConfig === Capes.All) && !Core.CheckInventory("Infinity Shield Cape")))) {
      Core.HuntMonster("whitehole", "Mehensi Serpent", "Infinity Shield Cape", false);
    }
    if (((capeConfig === Capes.Drakath_Wings) || ((capeConfig === Capes.All) && !Core.CheckInventory("Drakath Wings")))) {
      Core.HuntMonster("finalbattle", "Drakath", "Drakath Wings", false);
    }
    if (((capeConfig === Capes.Chaotic_Champion_Wings) || ((capeConfig === Capes.All) && !Core.CheckInventory("Chaotic Champion Wings")))) {
      Core.HuntMonster("finalbattle", "Drakath", "Chaotic Champion Wings", false);
    }
    if (((capeConfig === Capes.Wings_Of_Destruction) || ((capeConfig === Capes.All) && !Core.CheckInventory("Wings Of Destruction")))) {
      Core.HuntMonster("infernalspire", "Malxas", "Wings Of Destruction", false);
    }
    if (((capeConfig === Capes.ShadowScythe_Warlocks_Demonic_Flames) || ((capeConfig === Capes.All) && !Core.CheckInventory("ShadowScythe Warlock\u0027s Demonic Flames")))) {
      Core.HuntMonster("innershadows", "Krahen", "ShadowScythe Warlock\u0027s Demonic Flames", false);
    }
    if (((capeConfig === Capes.ShadowScythe_Warlocks_Flames) || ((capeConfig === Capes.All) && !Core.CheckInventory("ShadowScythe Warlock\u0027s Flames")))) {
      Core.HuntMonster("innershadows", "Krahen", "ShadowScythe Warlock\u0027s Flames", false);
    }
    if (((capeConfig === Capes.Skull_Pauldrons_of_Vordred) || ((capeConfig === Capes.All) && !Core.CheckInventory("Skull Pauldrons of Vordred")))) {
      Core.HuntMonster("vordredboss", "Vordred", "Skull Pauldrons of Vordred", false);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LowDRCapes();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
