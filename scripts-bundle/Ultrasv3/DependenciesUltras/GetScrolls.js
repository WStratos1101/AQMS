// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv3/DependenciesUltras/GetScrolls.cs
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreEnginev3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreUltrav3.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var GetScrolls = globalThis.GetScrolls = class GetScrolls {
  constructor() {
    this.Bot = Bot;
    this.C = Core;
  }
  get Core() { return __singleton("CoreEnginev3"); }
  set Core(_v) {}
  GetScrollOfEnrage() {
    let desiredCount = 200;
    if (!Core.Faction("SpellCrafting", 5)) {
      return;
    }
    let parchment = "Mystic Parchment";
    let ink = "Zealous Ink";
    let scroll = "Scroll of Enrage";
    while (!this.C.CheckInventory(scroll, desiredCount)) {
      Core.ForItem("Undead Infantry", "underworld", parchment, 2);
      Core.BuyItem(ink, 549, "dragonrune", 5, false);
      Core.Join("spellcraft");
      Bot.Drops.Add(scroll);
      Bot.Send.Packet("%xt%zm%crafting%1%spellOnStart%7%1555%Spell%");
      Bot.Sleep(5000);
      Bot.Send.Packet("%xt%zm%crafting%1%spellComplete%7%2330%Enrage%");
      Core.WaitForDrop(scroll, 10000);
      Core.Pickup(scroll);
      Bot.Drops.Remove(scroll);
      if (Bot.ShouldStop()) {
        break;
      }
    }
  }
  GetScrollOfDecay() {
    if (!Core.Faction("SpellCrafting", 5)) {
      return;
    }
    let parchment = "Mystic Parchment";
    let ink = "Zealous Ink";
    let scroll = "Scroll of Decay";
    while (!this.C.CheckInventory(scroll, 50)) {
      Core.ForItem("Undead Infantry", "underworld", parchment, 2);
      Core.BuyItem(ink, 549, "dragonrune", 5, false);
      Core.Join("spellcraft");
      Bot.Drops.Add(scroll);
      Bot.Send.Packet("%xt%zm%crafting%1%spellOnStart%7%1555%Spell%");
      Bot.Sleep(5000);
      Bot.Send.Packet("%xt%zm%crafting%1%spellComplete%7%2331%Decay%");
      Core.WaitForDrop(scroll, 5000);
      Core.Pickup(scroll);
    }
  }
  BuyVigil(desiredCount = 200) {
    let current = Bot.Inventory.GetQuantity("Vigil");
    if ((current >= desiredCount)) {
      this.C.Logger(`Already have ${current}x Vigil (desired: ${desiredCount}), skipping buy.`);
      return;
    }
    this.C.Logger(`Have ${current}x Vigil, buying up to ${desiredCount}.`);
    this.C.BuyItem("seavoice", 2320, "Vigil", desiredCount);
  }
  EquipVigil() {
    if (!Bot.Inventory.IsEquipped("Vigil")) {
      this.C.Equip(78994);
      this.C.Logger(`Vigil equipped? ${((__c => __c == null ? null : __c.IsEquipped("Vigil"))(Bot.Inventory))}`);
    } else {
      this.C.Logger("Vigil already equipped.");
    }
  }
};

