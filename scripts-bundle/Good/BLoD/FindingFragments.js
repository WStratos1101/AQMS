// Transpiled by AQMS Roslyn AST Transpiler from Good/BLoD/FindingFragments.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Good/BLoD/CoreBLOD.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("CoreStory.js");

var FindingFragments_Any = globalThis.FindingFragments_Any = class FindingFragments_Any {
  constructor() {
    this.OptionStorage = "FindingFragmentsV2";
    this.DontPreconfigure = true;
    this.Options = [({}), CoreBots.Instance.SkipOptions];
    this.Bot = Bot;
    this.Core = Core;
  }
  get BLOD() { return __singleton("CoreBLOD"); }
  set BLOD(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Blinding Light Fragments", "Spirit Orb", "Loyal Spirit Orb", "Bright Aura", "Brilliant Aura", "Blinding Aura"] || [])));
    Core.SetOptions();
    this.FindingFragments(Bot.Config.Get("questID"));
    Core.SetOptions(false);
  }
  FindingFragments(weapon = WeaponOfDestiny.Blade) {
    let quest = ((weapon === WeaponOfDestiny.Bow) ? 2174 : ((weapon === WeaponOfDestiny.Daggers) ? 2175 : ((weapon === WeaponOfDestiny.Mace) ? 2176 : ((weapon === WeaponOfDestiny.Scythe) ? 2177 : ((weapon === WeaponOfDestiny.Broadsword) ? 2178 : ((weapon === WeaponOfDestiny.Blade) ? 2179 : 0))))));
    for (const item of __iter(Core.EnsureLoad(quest).Rewards)) {
      this.BLOD.FindingFragments(weapon, item.Name, item.MaxStack);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FindingFragments_Any();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
