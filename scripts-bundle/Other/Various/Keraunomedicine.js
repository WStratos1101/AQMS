// Transpiled by AQMS Roslyn AST Transpiler from Other/Various/Keraunomedicine.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");
if (typeof Include === "function") Include("Story/Oasis/CoreOasis.js");

var Keraunomedicine = globalThis.Keraunomedicine = class Keraunomedicine {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get COasis() { return __singleton("CoreOasis"); }
  set COasis(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetItems();
    Core.SetOptions(false);
  }
  GetItems() {
    this.COasis.CarcossaCabins();
    let questID = 10763;
    Core.AddDrop("Crown of the Sky", "Volgritian\u0027s Tempest Helm", "Energized Aetheria Wings", "Aetheria Wings", "Galvanized Astrap\u00E8", "Gold Voucher 100k", "Volgritian\u0027s Scale", "Volgritian\u0027s Vet Receipt", "EP Cell");
    Core.Logger("====================================");
    Core.Logger("      KERAUNOMEDICINE Started      ");
    Core.Logger("====================================");
    Core.EnsureAccept(questID);
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("naoisegrave", "Volgritian", "Volgritian\u0027s Scale", 25, false);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Volgritian\u0027s Vet Receipt"))) {
      Core.EnsureAccept(10762);
      if (!Core.CheckInventory("Gold Voucher 100k", 20)) {
        this.Farm.Voucher("Gold Voucher 100k", 20);
      }
      Core.EnsureComplete(10762);
    }
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Gold Voucher 100k", 20))) {
      this.Farm.Voucher("Gold Voucher 100k", 20);
    }
    Core.RegisterQuests((Core.IsMember ? 10761 : 10760));
    while ((!Bot.ShouldStop() && !Core.CheckInventory("EP Cell", 250))) {
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("carcossacabins", "Clementine", "Clementine\u0027s Blood Sample");
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("carcossacabins", "Evolved Lifeform", "Lifeform\u0027s Fingers", 9);
      Core.HuntMonster("carcossacabins", "Doom Leech", "Leech\u0027s Ganglion", 9);
      Bot.Wait.ForPickup("EP Cell");
    }
    Core.CancelRegisteredQuests();
    Core.EnsureComplete(questID);
    Core.Logger("====================================");
    Core.Logger("      KERAUNOMEDICINE COMPLETE      ");
    Core.Logger("====================================");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Keraunomedicine();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
