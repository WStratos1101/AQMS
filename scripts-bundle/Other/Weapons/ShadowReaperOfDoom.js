// Transpiled by AQMS Roslyn AST Transpiler from Other/Weapons/ShadowReaperOfDoom.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");

var SRoD = globalThis.SRoD = class SRoD {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get LoC() { return __singleton("Core13LoC"); }
  set LoC(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.ShadowReaperOfDoom();
    Core.SetOptions(false);
  }
  ShadowReaperOfDoom() {
    if (Core.CheckInventory("ShadowReaper Of Doom")) {
      return;
    }
    Core.FarmingLogger("ShadowReaper Of Doom", 1);
    this.LoC.Xiang();
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonsterMapID("mirrorportal", 1, "Mirror Realm Token", 300, false);
    Core.CancelRegisteredQuests();
    Core.KillMonster("overworld", "boss1", "Left", "Undead Artix", "Undead Paladin Token", false);
    Core.BuyItem("overworld", 618, "ShadowReaper Of Doom", 1220);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SRoD();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
