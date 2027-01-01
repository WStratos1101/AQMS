// Transpiled by AQMS Roslyn AST Transpiler from Tools/BestGearAttemptX.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");

var BestGearAttemptX = globalThis.BestGearAttemptX = class BestGearAttemptX {
  constructor() {
    this.OptionsStorage = "BestGearAttemptX";
    this.DontPreconfigure = true;
    this.Options = [({}), CoreBots.Instance.SkipOptions];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.EquipBestItemsForMetaTest();
    Core.SetOptions(false);
  }
  EquipBestItemsForMetaTest() {
    Bot.ShowMessageBox("For the moment it\u0027s purely manual input from me with it being 90% dmg all with some gold/xp/classpoints MetaTypes (MetaTypes = Boost Type)", "READ ME");
    let rnd = new Random();
    if ((rnd.Next(1, 6) === 1)) {
      let userConfirmed = (Bot.ShowMessageBox(`\n            Initializing "Semi" -Best Gear™ (Unoptimized) Pro®\\n\n            █▓▒░ Now Featuring:\\n\n            ⚔️ [Gear+™ Edition] ⚔️\\n\n            ✓ Best-in-class efficiency!\\n\n            ✓ Highly Rated®: (★★★★★)\\n\n            ✓ Meta™ Gear™ Booster® 2.0™✓\\n\n            ➡️ Get: [Instant +™ Power™ + Gear Boost™]⚡\\n\n            ⬇ Upgrade Now ⬇\\n\n            ⬛⬜◼ More Logos™, More™ Power™ ◼⬛\\n\n            Rated: R™ - *Powering Up*\\n`, "AD-LIKE MESSAGE", true) === true);
      if (userConfirmed) {
        Bot.ShowMessageBox(`\n                ⚡ SUCCESS! ⚡\\n\n                ✨ You are now in the elite tier! ✨\\n\n                ░▒▓ Your power level has been boosted! ▓▒░\\n\n                💥 More Logos™ Incoming: 💥\\n\n                🌟 - Ultimate Boost™ - 🌟\\n\n                ⚔ Powered by ChatGPT™ ⚔\\n\n                ░▒ Power Surge Pro Max® Edition ▒░\\n\n                🛡 Defense UP! ™\\n\n                ⚡ - Unlimited Boost™ - ⚡\\n\n            `, "Power Up Complete!");
        Core.Logger(`\n                USER CONFIRMED ACTION! ⚡\\n\n                ✨ Elite Tier Achieved! Powered by ChatGPT™✨\\n\n                ░▒▓ Boost™ Active ▓▒░\\n\n            `);
      } else {
        Bot.ShowMessageBox(`\n                ❌ ACTION DECLINED ❌\\n\n                You missed out on:\\n\n                ❗ Power Boost Pro Max™ ❗\\n\n                ✨ Ultimate Tier™ ✨\\n\n                ⚔ The Ultimate Logo Infusion™ ⚔\\n\n                🔥 Upgrade Denied 🔥\\n\n            `, "Declined Opportunity!");
        Core.Logger(`\n                USER DECLINED ACTION! ❌\\n\n                Missed out on ⚔ Ultimate Logo Infusion™ ⚔ and ✨ Elite Power Surge™ ✨\\n\n            `);
      }
    }
    if (Bot.Config.Get("Restore Equipment After")) {
      this.Adv.GearStore(true);
    }
    if ((Bot.House.Items || []).some((h => h.Equipped))) {
      Bot.Send.Packet(`%xt%zm%house%1%${Core.Username()}%`);
      Bot.Wait.ForMapLoad("house");
    }
    Core.EquipBestItemsForMeta(({}));
    if (Bot.Config.Get("Restore Equipment After")) {
      this.Adv.GearStore(true, true);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BestGearAttemptX();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
