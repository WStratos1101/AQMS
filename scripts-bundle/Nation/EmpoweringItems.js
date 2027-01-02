// Transpiled by AQMS Roslyn AST Transpiler from Nation/EmpoweringItems.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var EmpoweringItems = globalThis.EmpoweringItems = class EmpoweringItems {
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
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.EmpoweringStuff();
    Core.SetOptions(false);
  }
  EmpoweringStuff() {
    if (Core.CheckInventory("Death Scythe of Nulgath")) {
      return;
    }
    Core.AddDrop("Death Scythe of Nulgath");
    Core.EnsureAccept(558);
    this.Nation.FarmUni13(1);
    this.Nation.FarmDiamondofNulgath(10);
    if (!Core.CheckInventory(4867)) {
      Core.EnsureAccept(623);
      this.Nation.FarmUni13(1);
      Core.HuntMonster("willowcreek", "Hidden Spy", "The Secret 1", false);
      Core.EnsureComplete(623);
      Bot.Wait.ForPickup(4867);
    }
    Core.HuntMonster("underworld", "Undead Bruiser", "Undead Bruiser Sigil");
    Core.EnsureComplete(558);
    Bot.Wait.ForPickup("Death Scythe of Nulgath");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EmpoweringItems();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
