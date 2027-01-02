// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/TalkLikeaPirateDay/GravelynsUndeadDoomParrot.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var UndeadDoomParrot = globalThis.UndeadDoomParrot = class UndeadDoomParrot {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.GetItem();
    Core.SetOptions(false);
  }
  GetItem() {
    if (Core.CheckInventory(79501)) {
      return;
    }
    Core.EnsureAccept(10425);
    Core.AddDrop(Core.QuestRewards(10425));
    Core.HuntMonster("piratewar", "Blazing Commander", "Drink Shipment Found!");
    Core.HuntMonster("piratewar", "Doomknight Commander", "Doomknight Commander Defeated", 10);
    Core.HuntMonster("doompirate", "Gallaeon", "Gallaeon Defeated for Fun");
    this.Adv.BuyItem("pirates", 724, "Shard of Ice");
    Core.EnsureComplete(10425);
    Bot.Wait.ForPickup("Gravelyn\u0027s Undead Doom Parrot");
    Core.ToBank(Core.QuestRewards(10425));
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UndeadDoomParrot();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
