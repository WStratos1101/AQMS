// Transpiled by AQMS Roslyn AST Transpiler from Enhancement/InventoryEnhancer.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var InventoryEnhancer = globalThis.InventoryEnhancer = class InventoryEnhancer {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.EnhanceInventory();
    Core.SetOptions(false);
  }
  EnhanceInventory(type = EnhancementType.Lucky) {
    let _disableAutoEnhance = null;
    if ((Core.CBOBool("DisableAutoEnhance", null) && _disableAutoEnhance)) {
      return;
    }
    let InventoryItems = Array.from((Bot.Inventory.Items.FindAll((x => ((x.EnhancementLevel < Bot.Player.Level()) && ((((((x.ItemGroup !== "None") && (x.ItemGroup !== "am")) && (x.ItemGroup !== "mi")) && (x.ItemGroup !== "co")) && (x.ItemGroup !== "pe")))))) || []).map((x => x.Name)) || []);
    if ((InventoryItems.length === 0)) {
      Core.Logger("The bot couldn\u0027t find any items in your inventory that need enhancing.");
    }
    this.Adv.EnhanceItem(Array.from(InventoryItems || []), type);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new InventoryEnhancer();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
