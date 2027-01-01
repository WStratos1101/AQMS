// Transpiled by AQMS Roslyn AST Transpiler from Other/WarFuryEmblem.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");

var WarfuryEmblem = globalThis.WarfuryEmblem = class WarfuryEmblem {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get SoW() { return __singleton("CoreSoW"); }
  set SoW(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.WarfuryEmblemFarm();
    Core.SetOptions(false);
  }
  WarfuryEmblemFarm(quant = 60) {
    if (Core.CheckInventory("Warfury Emblem", quant)) {
      return;
    }
    this.SoW.Tyndarius();
    Core.AddDrop("Warfury Emblem");
    Core.FarmingLogger("Warfury Emblems", quant);
    Core.EquipClass(ClassType.Farm);
    Core.RegisterQuests(8204);
    Core.HuntMonster("wartraining", "Warfury Soldier", "Warfury Emblem", quant, false);
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new WarfuryEmblem();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
