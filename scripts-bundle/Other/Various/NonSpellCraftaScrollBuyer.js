// Transpiled by AQMS Roslyn AST Transpiler from Other/Various/NonSpellCraftaScrollBuyer.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var Scrolls = globalThis.Scrolls = { LifeSteal: 0, DarkFlare: 1, Nightmares: 2 };
var BuyNSCScrolls = globalThis.BuyNSCScrolls = class BuyNSCScrolls {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "BuyNSCScrolls";
    this.Options = [({}), ({}), CoreBots.Instance.SkipOptions];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.BuyScroll(Bot.Config.Get("scrollSelect"), Bot.Config.Get("scrollAmount"));
    Core.SetOptions(false);
  }
  BuyScroll(scroll, quant = -1) {
    let scrollName = this.GetScrollName(scroll);
    let currentQuantity = Bot.Inventory.GetQuantity(scrollName);
    let maxStack = 99;
    let buyAmount = ((quant === -1) ? (maxStack - currentQuantity) : quant);
    Bot.Log(`Buying ${scrollName} - Current: ${currentQuantity}, Buy Amount: ${buyAmount}, Max Stack: ${maxStack}`);
    if ((buyAmount < 0)) {
      Core.Logger("You cannot buy a negative amount of scrolls.");
      return;
    } else {
      if ((buyAmount > 0)) {
        if (Core.CheckInventory(scrollName, buyAmount)) {
          Core.Logger(`You already have ${currentQuantity}x ${scrollName} in your inventory.`);
          return;
        }
        Core.Logger(`Buying ${buyAmount}x ${scrollName}.`);
        this.Adv.BuyItem("terminatemple", 2328, scrollName, buyAmount);
      }
    }
  }
  GetScrollName(scroll) {
    return ((scroll === Scrolls.LifeSteal) ? "Scroll of Life Steal" : ((scroll === Scrolls.DarkFlare) ? "Scroll of Dark Flare" : ((scroll === Scrolls.Nightmares) ? "Scroll of Nightmares" : "")));
  }
};
BuyNSCScrolls.Scrolls = Scrolls;
BuyNSCScrolls.prototype.Scrolls = Scrolls;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BuyNSCScrolls();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
