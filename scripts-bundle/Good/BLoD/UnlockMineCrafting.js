// Transpiled by AQMS Roslyn AST Transpiler from Good/BLoD/UnlockMineCrafting.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Good/BLoD/CoreBLOD.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("CoreStory.js");

var UnlockMineCrafting = globalThis.UnlockMineCrafting = class UnlockMineCrafting {
  constructor() {
    this.MineCaftingItems = ["Blinding Light of Destiny Handle", "Bonegrinder Medal", "Bone Dust", "Undead Essence", "Undead Energy", "Spirit Orb", "Loyal Spirit Orb"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get BLOD() { return __singleton("CoreBLOD"); }
  set BLOD(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(this.MineCaftingItems || [])));
    Core.SetOptions();
    this.DoUnlockMineCrafting();
    Core.SetOptions(false);
  }
  DoUnlockMineCrafting() {
    Core.AddDrop(this.MineCaftingItems);
    this.BLOD.UnlockMineCrafting();
    Core.ToBank(this.MineCaftingItems);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UnlockMineCrafting();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
