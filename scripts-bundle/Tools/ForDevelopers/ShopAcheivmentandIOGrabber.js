// Transpiled by AQMS Roslyn AST Transpiler from Tools/ForDevelopers/ShopAcheivmentandIOGrabber.cs

var ShopAcheivmentandIOGrabber = globalThis.ShopAcheivmentandIOGrabber = class ShopAcheivmentandIOGrabber {
  constructor() {
    this.OptionsStorage = "ShopAcheivmentGrabber";
    this.DontPreconfigure = true;
    this.Options = [({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(Bot) {
    Core.SetOptions();
    this.GrabME(Bot.Config.Get("ShopMap"), Bot.Config.Get("ShopID"));
    Core.SetOptions(false);
  }
  GrabME(map, ShopID) {
    Core.Join(((map === "None") ? Bot.Map.Name() : map));
    let retry = 0;
    while ((!Bot.ShouldStop() && (Bot.Shops.ID !== ShopID))) {
      Bot.Shops.Load(ShopID);
      Bot.Wait.ForActionCooldown(GameActions.LoadShop);
      Bot.Wait.ForTrue((() => (Bot.Shops.IsLoaded && (Bot.Shops.ID === ShopID))), 20);
      Core.Sleep(1000);
      if (((Bot.Shops.ID === ShopID) || (retry === 20))) {
        break;
      } else {
        retry++;
      }
    }
    let achievementID = Bot.Flash.GetGameObject("world.shopinfo.iIndex");
    let io = Bot.Flash.GetGameObject("world.shopinfo.sField");
    if (((achievementID > 0) && (io != null))) {
      Core.Logger(`Acheivment ID:${achievementID}, IO: ${io}`);
    } else {
      Core.Logger(`[${ShopID}] invalid, or [${map}] is wrong!`);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ShopAcheivmentandIOGrabber();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
