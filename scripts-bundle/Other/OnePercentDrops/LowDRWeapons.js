// Transpiled by AQMS Roslyn AST Transpiler from Other/OnePercentDrops/LowDRWeapons.cs
if (typeof Include === "function") Include("CoreFarms.js");

var Weapons = globalThis.Weapons = { Adas_Overcharged_Scythe: 0, Amethyst_Pickaxe: 1, Ancient_Frying_Pan: 2, Blood_of_the_Void_Blade: 3, Blood_of_the_Void_Daggers: 4, Burning_Blade: 5, Deaths_Bright_Blade: 6, Deaths_Scythe: 7, Diamonds_Of_Time: 8, Bone_Claws_of_Turmoil: 9, Underworldly_Dark_Wand: 10, Legion_Chain_Whip: 11, Blood_Scythe_Of_Destruction: 12, Sanctified_Guardian_Blade: 13, Feral_Blade_of_Doom: 14, Feral_DoomBlade: 15, Ruby_Pickaxe: 16, Duel_Swords_of_Vindication: 17, Apocryphal_Blade_Of_The_Truth: 18, Evolved_Agony_Chain: 19, Purified_Void_Blade: 20, Purified_Void_Daggers: 21, TOO_Big_100K: 22, All: 23, None: 24 };
var LowDRWeapons = globalThis.LowDRWeapons = class LowDRWeapons {
  constructor() {
    this.OptionsStorage = "1%Weapons";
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
  GetItem(item = null) {
    if ((Bot.Config.Get("Weapons") === Weapons.None)) {
      Core.Logger(`"None" Selected, Stopping.`);
      return;
    }
    if (((Bot.Config.Get("Weapons") === Weapons.Adas_Overcharged_Scythe) || (Bot.Config.Get("Weapons") === Weapons.All))) {
      Core.KillMonster("laken", "r12", "Left", "Ada", "Ada\u0027s Overcharged Scythe", false);
    }
    if (((Bot.Config.Get("Weapons") === Weapons.Amethyst_Pickaxe) || (Bot.Config.Get("Weapons") === Weapons.All))) {
      Core.HuntMonster("djinn", "Tibicenas", "Amethyst Pickaxe", false);
    }
    if (((Bot.Config.Get("Weapons") === Weapons.Ancient_Frying_Pan) || (Bot.Config.Get("Weapons") === Weapons.All))) {
      Core.HuntMonster("timevoid", "Unending Avatar", "Ancient Frying Pan", false);
    }
    if (((Bot.Config.Get("Weapons") === Weapons.Blood_of_the_Void_Daggers) || (Bot.Config.Get("Weapons") === Weapons.All))) {
      Core.HuntMonster("voidbattle", "Jir\u0027abin Challenge", "Blood of the Void Daggers", false);
    }
    if (((Bot.Config.Get("Weapons") === Weapons.Blood_of_the_Void_Blade) || (Bot.Config.Get("Weapons") === Weapons.All))) {
      Core.HuntMonster("voidbattle", "Jir\u0027abin Challenge", "Blood of the Void Blade", false);
    }
    if (((Bot.Config.Get("Weapons") === Weapons.Purified_Void_Blade) || (Bot.Config.Get("Weapons") === Weapons.All))) {
      Core.HuntMonster("voidbattle", "Jir\u0027abin Challenge", "Purified Void Blade", false);
    }
    if (((Bot.Config.Get("Weapons") === Weapons.Purified_Void_Daggers) || (Bot.Config.Get("Weapons") === Weapons.All))) {
      Core.HuntMonster("voidbattle", "Jir\u0027abin Challenge", "Purified Void Daggers", false);
    }
    if (((Bot.Config.Get("Weapons") === Weapons.Burning_Blade) || ((Bot.Config.Get("Weapons") === Weapons.All) && !Core.CheckInventory(31058)))) {
      Core.HuntMonster("lostruinswar", "Diabolical Warlord", "Burning Blade");
    }
    if (((Bot.Config.Get("Weapons") === Weapons.Deaths_Bright_Blade) || (Bot.Config.Get("Weapons") === Weapons.All))) {
      Core.HuntMonster("citadel", "Death\u0027s Head", "Death\u0027s Bright Blade", false);
    }
    if (((Bot.Config.Get("Weapons") === Weapons.Deaths_Scythe) || ((Bot.Config.Get("Weapons") === Weapons.All) && !Core.CheckInventory(25117)))) {
      Core.HuntMonster("shadowattack", "Death", "Death\u0027s Scythe", false);
    }
    if (((Bot.Config.Get("Weapons") === Weapons.Bone_Claws_of_Turmoil) || (Bot.Config.Get("Weapons") === Weapons.All))) {
      Core.HuntMonster("cloister", "Acornent", "Bone Claws of Turmoil", false);
    }
    if (((Bot.Config.Get("Weapons") === Weapons.Diamonds_Of_Time) || (Bot.Config.Get("Weapons") === Weapons.All))) {
      Core.HuntMonster("cloister", "Acornent", "Diamonds Of Time", false);
    }
    if (((Bot.Config.Get("Weapons") === Weapons.Underworldly_Dark_Wand) || (Bot.Config.Get("Weapons") === Weapons.All))) {
      Core.HuntMonster("legionarena", "Exalted Legion Champion", "Underworldly Dark Wand", false);
    }
    if (((Bot.Config.Get("Weapons") === Weapons.Legion_Chain_Whip) || (Bot.Config.Get("Weapons") === Weapons.All))) {
      Core.HuntMonster("legionarena", "Exalted Legion Champion", "Legion Chain Whip", false);
    }
    if (((Bot.Config.Get("Weapons") === Weapons.Blood_Scythe_Of_Destruction) || (Bot.Config.Get("Weapons") === Weapons.All))) {
      Core.HuntMonster("infernalspire", "Helzekiel", "Blood Scythe Of Destruction", false);
    }
    if (((Bot.Config.Get("Weapons") === Weapons.Sanctified_Guardian_Blade) || (Bot.Config.Get("Weapons") === Weapons.All))) {
      Core.HuntMonster("aqlesson", "Carnax", "Sanctified Guardian Blade", false);
    }
    if (((Bot.Config.Get("Weapons") === Weapons.Feral_Blade_of_Doom) || (Bot.Config.Get("Weapons") === Weapons.All))) {
      Core.HuntMonster("stonewooddeep", "Sir Kut", "Feral Blade of Doom", false);
    }
    if (((Bot.Config.Get("Weapons") === Weapons.Feral_DoomBlade) || (Bot.Config.Get("Weapons") === Weapons.All))) {
      Core.HuntMonster("stonewooddeep", "Sir Kut", "Feral DoomBlade", false);
    }
    if (((Bot.Config.Get("Weapons") === Weapons.Ruby_Pickaxe) || (Bot.Config.Get("Weapons") === Weapons.All))) {
      Core.HuntMonster("banished", "Desterrat Moya", "Ruby Pickaxe", false);
    }
    if (((Bot.Config.Get("Weapons") === Weapons.Duel_Swords_of_Vindication) || (Bot.Config.Get("Weapons") === Weapons.All))) {
      Core.HuntMonster("xancave", "Shurpu Ring Guardian", "Duel Swords of Vindication", false);
    }
    if (((Bot.Config.Get("Weapons") === Weapons.Apocryphal_Blade_Of_The_Truth) || (Bot.Config.Get("Weapons") === Weapons.All))) {
      Core.HuntMonster("banished", "Desterrat Moya", "Apocryphal Blade Of The Truth", false);
    }
    if (((Bot.Config.Get("Weapons") === Weapons.Evolved_Agony_Chain) || (Bot.Config.Get("Weapons") === Weapons.All))) {
      Core.HuntMonster("lust", "Lascivia", "Evolved Agony Chain", false);
    }
    if (((Bot.Config.Get("Weapons") === Weapons.TOO_Big_100K) || (Bot.Config.Get("Weapons") === Weapons.All))) {
      Core.HuntMonster("lair", "Red Dragon", "TOO Big 100K", false);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LowDRWeapons();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
