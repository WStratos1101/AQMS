// Transpiled by AQMS Roslyn AST Transpiler from Other/OnePercentDrops/LowDRArmors.cs
if (typeof Include === "function") Include("CoreFarms.js");

var Armors = globalThis.Armors = { Dark_FrostSpawn_Mage: 0, Feral_DoomKnight: 1, Alteons_Royal_Armor: 2, Dracolich_Destroyer: 3, Asherion_Armor: 4, Lore_Golem: 5, All: 6, None: 7 };
var LowDRArmors = globalThis.LowDRArmors = class LowDRArmors {
  constructor() {
    this.OptionsStorage = "1%Armors";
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
    let armorConfig = ((__c => __c == null ? null : __c.Get("Armors"))(Bot.Config));
    if (((armorConfig == null) || (armorConfig === Armors.None))) {
      Core.Logger(`"None" Selected, Stopping.`);
      return;
    }
    Core.FarmingLogger(`${String(armorConfig)}`, 1);
    if (((armorConfig === Armors.Dark_FrostSpawn_Mage) || ((armorConfig === Armors.All) && !Core.CheckInventory("Dark FrostSpawn Mage")))) {
      Core.HuntMonster("northstar", "Karok The Fallen", "Dark FrostSpawn Mage", false);
    }
    if (((armorConfig === Armors.Feral_DoomKnight) || ((armorConfig === Armors.All) && !Core.CheckInventory("Feral DoomKnight")))) {
      Core.HuntMonster("stonewooddeep", "Sir Kut", "Feral DoomKnight", false);
    }
    if (((armorConfig === Armors.Alteons_Royal_Armor) || ((armorConfig === Armors.All) && !Core.CheckInventory("Alteon\u0027s Royal Armor")))) {
      Core.HuntMonster("swordhavenfalls", "Chaos Lord Alteon", "Alteon\u0027s Royal Armor", false);
    }
    if (((armorConfig === Armors.Dracolich_Destroyer) || ((armorConfig === Armors.All) && !Core.CheckInventory("Dracolich Destroyer")))) {
      Core.HuntMonster("dragonheart", "Avatar of Desolich", "Dracolich Destroyer", false);
    }
    if (((armorConfig === Armors.Asherion_Armor) || ((armorConfig === Armors.All) && !Core.CheckInventory("Asherion Armor")))) {
      Core.HuntMonster("stonewooddeep", "Sir Kut", "Asherion Armor", false);
    }
    if (((armorConfig === Armors.Lore_Golem) || ((armorConfig === Armors.All) && !Core.CheckInventory("Lore Golem")))) {
      Core.HuntMonster("twistedcavern", "Lore Golem", "Lore Golem", false);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LowDRArmors();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
