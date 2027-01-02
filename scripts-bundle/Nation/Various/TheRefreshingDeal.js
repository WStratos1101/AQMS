// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/TheRefreshingDeal.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Nation/Various/PurifiedClaymoreOfDestiny.js");

var TheRefreshingDeal = globalThis.TheRefreshingDeal = class TheRefreshingDeal {
  constructor() {
    this.OptionsStorage = "RefreshingDeal";
    this.DontPreconfigure = true;
    this.Options = [CoreBots.Instance.SkipOptions, ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get PCoD() { return __singleton("PurifiedClaymoreOfDestiny"); }
  set PCoD(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(this.Nation.bagDrops || [])));
    Core.SetOptions();
    this.Nation.Deal(Bot.Config.Get("GemQuantity"), Bot.Config.Get("TotemQuantity"));
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TheRefreshingDeal();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
