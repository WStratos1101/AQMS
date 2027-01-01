// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/NewYear/YearBall.cs

var YearBall = globalThis.YearBall = class YearBall {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(Bot) {
    Core.SetOptions();
    this.GetDrops();
    Core.SetOptions(false);
  }
  GetDrops() {
    if (!Core.isSeasonalMapActive("newyear")) {
      return;
    }
    let ACNonmem = ["AntiRetrograde Clock", "Aurora Caller", "Aurora Caller\u0027s Bow", "Aurora Caller\u0027s Cape", "Aurora Caller\u0027s Hat", "Aurora Caller\u0027s Helm", "Aurora Caller\u0027s Rune", "Aurora Caller\u0027s Staff", "Aurora Caller\u0027s Wings", "Axeros\u0027 Snow Globe Wand", "Chaotic Chrono Eye", "Elegant Bejeweled Cane", "Frigid Wolf Spear", "Glacial Knight", "Glacial Knight Cape", "Glacial Knight Crown", "Glacial Knight Crown Locks", "Glacial Knight Hair", "Glacial Knight Locks", "Glacial Knight Rune", "Glacial Knight Rune Sword Cape", "Glacial Knight Shag", "Glacial Knight Sword", "Glacial Knight Swords", "Nascent ChronoWeaver\u0027s Runes", "New Year Dawning", "Party Time Twig Pet", "Sheathed Glacial Knight Cape", "Timeseeker\u0027s Blades", "Timeseeker\u0027s Staff"];
    if (Core.CheckInventory(ACNonmem, false)) {
      Core.Logger("You already have all of the items.");
      return;
    }
    for (const Reward of __iter(ACNonmem)) {
      Core.HuntMonster("newyear", "2023 Ball", Reward, false);
      Core.ToBank(Reward);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new YearBall();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
