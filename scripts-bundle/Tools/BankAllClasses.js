// Transpiled by AQMS Roslyn AST Transpiler from Tools/BankAllClasses.cs

var BankAllClasses = globalThis.BankAllClasses = class BankAllClasses {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.BankClasses();
    Core.SetOptions(false);
  }
  BankClasses() {
    Bot.Inventory.EnsureToBank(Array.from(((Bot.Inventory.Items || []).filter((item => (((item.Category === ItemCategory.Class) && !item.Equipped) || !Bot.Inventory.IsFavorited(item.ID)))) || []).map((item => item.ID)) || []));
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BankAllClasses();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
