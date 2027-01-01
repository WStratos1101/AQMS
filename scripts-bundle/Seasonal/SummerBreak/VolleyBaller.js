// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/SummerBreak/VolleyBaller.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var VolleyBaller = globalThis.VolleyBaller = class VolleyBaller {
  constructor() {
    this.Rewards = ["Volleyball Captain", "Volleyball Hero", "Volleyball Hero\u0027s Hat", "Volleyball Heroine\u0027s Hat", "Volleyball Hero\u0027s Hat \u002B Glasses", "Volleyball Heroine\u0027s Hat \u002B Glasses", "Volleyball Hero\u0027s Glasses", "Volleyball Team A Mascot", "Volleyball Hero\u0027s Board Cape", "Volleyball Team A Mascot Pet", "Volleyball Hero\u0027s Rod", "Volleyball Hero\u0027s Surfboard", "Volleyball Hero\u0027s Foam Spear", "Volleyball Hero\u0027s Foam Gauntlets", "Volleyball Hero\u0027s WaterGun", "Volleyball Hero\u0027s WaterGuns"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(this.Rewards || [])));
    Core.SetOptions();
    this.VolleyBallerQuest();
    Core.SetOptions(false);
  }
  VolleyBallerQuest() {
    if (!Core.isSeasonalMapActive("summerbreak")) {
      return;
    }
    Core.AddDrop(this.Rewards);
    let i = 1;
    while ((!Bot.ShouldStop() && !Core.CheckInventory(this.Rewards, false))) {
      Core.EnsureAccept(8794);
      Core.HuntMonster("summerbreak", "MMMirage", "Gum Ball", 6);
      Core.EnsureCompleteChoose(8794);
      Core.ToBank(this.Rewards);
      Core.Logger(`Completed x${i++}`);
    }
    Core.Logger("All drops Already Acquired");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new VolleyBaller();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
