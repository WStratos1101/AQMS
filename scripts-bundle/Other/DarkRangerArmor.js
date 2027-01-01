// Transpiled by AQMS Roslyn AST Transpiler from Other/DarkRangerArmor.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var DarkRanger = globalThis.DarkRanger = class DarkRanger {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetArmor();
    Core.SetOptions(false);
  }
  GetArmor() {
    if (Core.CheckInventory("Dark Ranger")) {
      return;
    }
    if (!Core.HasAchievement(24, "ip9")) {
      Core.Logger("You need to have \u00228 years played\u0022 badge in order to use this bot.");
      return;
    }
    this.Adv.BuyItem("whitemap", 1317, "Golden 8th Birthday Candle");
    this.Farm.SandseaREP();
    Core.AddDrop("Dark Ranger");
    Core.RegisterQuests(5517);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Dark Ranger"))) {
      Core.HuntMonster("nostalgiaquest", "Zardman Grunt", "Grunt Leather", 6);
      Core.HuntMonster("nostalgiaquest", "Big Jack Sprat", "Black Dye", 2);
      Bot.Wait.ForPickup("Dark Ranger");
    }
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DarkRanger();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
