// Transpiled by AQMS Roslyn AST Transpiler from Other/Various/GenerosityCoin.cs

var GenerosityCoinDonation = globalThis.GenerosityCoinDonation = class GenerosityCoinDonation {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(Bot) {
    Core.SetOptions();
    this.GenerosityCoin();
    Core.SetOptions(false);
  }
  GenerosityCoin(TestMode = false) {
    Bot.Wait.ForTrue((() => Bot.Player.IsLoggedIn()), 20);
    let currentAcs = Bot.Flash.GetGameObject("world.myAvatar.objData.intCoins");
    let StaticACs = currentAcs;
    Core.FarmingLogger("Generosity Coin", 300);
    if (((!Core.CheckInventory("Generosity Coin", 300) && (currentAcs >= 250)) && (Bot.ShowMessageBox("This Script will do a 1-time Donation of *250* Acs, click \u0022Yes\u0022 to continue.", "Warning!", true) === true))) {
      Core.AddDrop("Generosity Coin");
      Core.Logger(`Current Acs: ${currentAcs}`);
      if (((currentAcs - 250) < 250)) {
        Core.Logger(`Current Acs: ${currentAcs}. You need ${(250 - currentAcs)} more acs to be elegable to donate for the coin.`, true);
      } else {
        Core.SendPackets(`%xt%zm%cmd%1%giftcoins%250%`);
        Core.Sleep();
        Bot.Wait.ForPickup("Generosity Coin");
        (currentAcs = Bot.Flash.GetGameObject("world.myAvatar.objData.intCoins"));
        Core.Sleep();
        if ((currentAcs === (StaticACs - 250))) {
          Core.Logger((("Donation Successful! Remaining Acs: " + (currentAcs)) + ". Remember to come back tomarrow!!"));
        } else {
          Core.Logger("Donation Failed!");
        }
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GenerosityCoinDonation();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
