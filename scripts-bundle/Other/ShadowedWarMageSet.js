// Transpiled by AQMS Roslyn AST Transpiler from Other/ShadowedWarMageSet.cs
if (typeof Include === "function") Include("CoreFarms.js");

var ShadowedWarMageSet = globalThis.ShadowedWarMageSet = class ShadowedWarMageSet {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetAll();
    Core.SetOptions(false);
  }
  GetAll() {
    const __self = this;
    let rewards = ["Dual Shadow War-Mage Blades", "Shadowed War-Mage", "Shadowed War-Mage Back-blade", "Shadowed War-Mage Blade", "Shadowed War-Mage Hat", "Shadowed War-Mage Scarf", "Shadowed War-Mage Scarf \u002B Hat", "Shadowed War-Mage Staff", "Shadowed War-Mage Staff Cape"];
    if (Core.CheckInventory(rewards)) {
      return;
    }
    let count = 0;
    Core.CheckSpaces(count, rewards);
    Core.AddDrop(rewards);
    Core.EquipClass(ClassType.Solo);
    (Bot.Events.ItemDropped += ItemDropped);
    Core.Logger((`Farm for the Shadowed War-Mage set started. Farming to get ${(rewards.length - count)} more item` + (((((rewards.length - count)) > 1) ? "s" : ""))));
    while ((!Bot.ShouldStop() && !Core.CheckInventory(rewards))) {
      for (const item of __iter(rewards)) {
        Core.HuntMonster("timestream", "ShadowKnight Gar", item, false);
        Bot.Wait.ForPickup(item);
      }
    }
    (Bot.Events.ItemDropped -= ItemDropped);
    function ItemDropped(item, addedToInv, quantityNow) {
      if ((rewards || []).includes(item.Name)) {
        count++;
        Core.Logger(`Got ${item.Name}, ${(rewards.length - count)} items to go`);
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ShadowedWarMageSet();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
