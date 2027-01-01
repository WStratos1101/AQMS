// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/LuckyDay/GoldenTicket.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");

var GoldenTicket = globalThis.GoldenTicket = class GoldenTicket {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Golden Ticket"] || [])));
    Core.SetOptions(true);
    this.MaxTickets();
    Core.SetOptions(false);
  }
  MaxTickets() {
    if (!Core.isSeasonalMapActive("luck")) {
      return;
    }
    (Bot.Events.PlayerAFK += Core.PlayerAFK);
    let CurrentQuant = Bot.Inventory.GetQuantity("Golden Ticket");
    let UpdatedQuant = 0;
    let SendNextPacket = true;
    Core.Join("luck");
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Golden Ticket", 65000))) {
      if ((Bot.Map.Name() !== "luck")) {
        Core.Join("luck");
      }
      if (SendNextPacket) {
        Core.SendPackets("%xt%zm%getMapItem%10173%101%");
        (SendNextPacket = false);
      }
      (UpdatedQuant = Bot.Inventory.GetQuantity("Golden Ticket"));
      if ((UpdatedQuant > CurrentQuant)) {
        (SendNextPacket = true);
        if (((UpdatedQuant / 100) > (CurrentQuant / 100))) {
          Core.FarmingLogger("Golden Ticket", 65000);
        }
        (CurrentQuant = UpdatedQuant);
      }
    }
    (Bot.Events.PlayerAFK -= Core.PlayerAFK);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GoldenTicket();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
