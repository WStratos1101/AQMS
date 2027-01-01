// Transpiled by AQMS Roslyn AST Transpiler from Other/EternalDragonDrops.cs

var EternalDragonDrops = globalThis.EternalDragonDrops = class EternalDragonDrops {
  constructor() {
    this.Options = [CoreBots.Instance.SkipOptions, ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetDrops();
    Core.SetOptions(false);
  }
  GetDrops() {
    let MemDrops = ["Dark Embrace Of The Queen", "ShadowFlame Aura"];
    let NonMemDrops = ["Dark Stars", "Embrace of the Queen", "Enchanted Dragon\u0027s Battle Gear", "Monster Queen\u0027s Locks", "Monster Queen\u0027s Malicious Morph", "Monster Queen\u0027s Wings", "Requiescat Regina", "Requiescat Regina Cane", "Requiescat Regina Hair", "Requiescat Regina Locks", "ShadowFlame Portal", "Timestream Ravager\u0027s Sigil"];
    if (Core.CheckInventory(NonMemDrops)) {
      Core.Logger("You already have the items");
      return;
    }
    if (Core.IsMember) {
      Core.AddDrop(MemDrops);
    }
    Core.AddDrop(NonMemDrops);
    Core.EquipClass(ClassType.Solo);
    Core.Logger("Starting to get drops");
    if (!Bot.Config.Get("CanSolo")) {
      while ((!Bot.ShouldStop() && !Core.CheckInventory(NonMemDrops))) {
        for (const item of __iter(NonMemDrops)) {
          Core.HuntMonster("deadlines", "Eternal Dragon", item, false, true);
        }
      }
    } else {
      while ((!Bot.ShouldStop() && !Core.CheckInventory(NonMemDrops))) {
        for (const item of __iter(NonMemDrops)) {
          Core.HuntMonster("deadlines", "Eternal Dragon", item, false);
        }
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EternalDragonDrops();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
