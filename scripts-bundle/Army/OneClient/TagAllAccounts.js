// Transpiled by AQMS Roslyn AST Transpiler from Army/OneClient/TagAllAccounts.cs
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Army/CoreArmyLite.js");

var TagAll = globalThis.TagAll = class TagAll {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Army() { return __singleton("CoreArmyLite"); }
  set Army(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.DoTheThing();
    Core.SetOptions(false);
  }
  DoTheThing() {
    (Bot.Options.ReloginServer = "Twilly");
    let accounts = Bot.Accounts.GetAllAccounts();
    let AccCount = accounts.length;
    let i = 1;
    while ((!Bot.ShouldStop() && this.Army.doForAll())) {
      while ((!Bot.ShouldStop() && !Bot.Player.IsLoggedIn())) {
        Core.Sleep(1000);
        if (Bot.Wait.ForMapLoad("battleon")) {
          break;
        }
      }
      Core.Logger(`Adding Tags to ${Bot.Player.Username()} [Account ${i}/${AccCount}], please be patient`, "Tag All");
      Core.AutoAddTags();
      Core.Logger(`Tags for ${Bot.Player.Username()}, finished!`, "Tag All");
      i++;
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TagAll();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
