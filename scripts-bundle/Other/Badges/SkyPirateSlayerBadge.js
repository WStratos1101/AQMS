// Transpiled by AQMS Roslyn AST Transpiler from Other/Badges/SkyPirateSlayerBadge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Story/SkyGuardSaga.js");
if (typeof Include === "function") Include("CoreStory.js");

var SkyPirateBadge = globalThis.SkyPirateBadge = class SkyPirateBadge {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get SkyGuardSaga() { return __singleton("SkyGuardSaga"); }
  set SkyGuardSaga(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Badge();
    Core.SetOptions(false);
  }
  Badge() {
    if (!Core.IsMember) {
      return;
    }
    if (Core.HasWebBadge("SkyPirate Slayer")) {
      Core.Logger("Already have the SkyPirate Slayer badge");
      return;
    }
    this.SkyGuardSaga.DoAll();
    Core.AddDrop("SkyPirate Annhilator Recognition");
    Core.EquipClass(ClassType.Farm);
    Core.EnsureAccept(1291);
    Core.KillMonster("strategy", "r22", "Left", "*", "SkyPirate Annihilator Token", 100, false);
    Core.EnsureComplete(1291);
    Core.JumpWait();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SkyPirateBadge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
