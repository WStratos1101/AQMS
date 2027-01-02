// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Frostvale/Yulecat.cs

var Yulecat = globalThis.Yulecat = class Yulecat {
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
    if (!Core.isSeasonalMapActive("yulecat")) {
      Core.Logger("This seasonal map is not available right now.");
      return;
    }
    let DropsM = ["Festive Flying Piggy Guard", "Northlands Hunter Blades", "Northlands Hunter Winged Helm", "Ziri\u0027s Holiday Horror Kitty"];
    let Drops = ["Festive Wand", "Furred Hunter\u0027s Cape", "Holiday Party Piggy Guard", "Kitty Yu-Yule Guard", "Kitty\u0027s Last Lunch", "Northlands BeastHunter", "Northlands Hunter Blade", "Northlands Hunter Helmet"];
    let MemDrops = Array.from(DropsM.Concat(Drops) || []);
    if ((((Core.CheckInventory(MemDrops) && Core.IsMember)) || ((Core.CheckInventory(Drops) && !Core.IsMember)))) {
      Core.Logger("You already have all of the items.");
      return;
    }
    Core.EquipClass(ClassType.Solo);
    if (Core.IsMember) {
      Core.AddDrop(MemDrops);
    } else {
      Core.AddDrop(Drops);
    }
    if (Core.IsMember) {
      while ((!Bot.ShouldStop() && !Core.CheckInventory(MemDrops))) {
        for (const drop of __iter(MemDrops)) {
          Core.HuntMonster("yulecat", "Kitty Yu Yule", drop, false);
        }
      }
    } else {
      while ((!Bot.ShouldStop() && !Core.CheckInventory(Drops))) {
        for (const drop of __iter(Drops)) {
          Core.HuntMonster("yulecat", "Kitty Yu Yule", drop, false);
        }
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Yulecat();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
