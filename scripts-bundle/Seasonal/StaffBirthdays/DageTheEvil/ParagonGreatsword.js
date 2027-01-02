// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/StaffBirthdays/DageTheEvil/ParagonGreatsword.cs

var ParagonGS = globalThis.ParagonGS = class ParagonGS {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetCape();
    Core.SetOptions(false);
  }
  GetCape() {
    if (Core.CheckInventory(43061)) {
      return;
    }
    Core.AddDrop(43061);
    Core.HuntMonsterQuest(10104, ["darkpath", "Void Knight", ClassType.Farm], ["darkpath", "Void Wyrm", ClassType.Solo], ["darkpath", "Void Elemental", ClassType.Farm]);
    Bot.Wait.ForPickup(43061);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ParagonGS();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
