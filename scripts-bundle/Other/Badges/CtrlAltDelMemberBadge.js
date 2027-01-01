// Transpiled by AQMS Roslyn AST Transpiler from Other/Badges/CtrlAltDelMemberBadge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");

var CtrlAltDelMemberBadge = globalThis.CtrlAltDelMemberBadge = class CtrlAltDelMemberBadge {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Badge();
    Core.SetOptions(false);
  }
  Badge() {
    if ((!Core.IsMember || Core.isCompletedBefore(953))) {
      return;
    }
    Core.EquipClass(ClassType.Farm);
    this.Story.ChainQuest(940);
    this.Story.MapItemQuest(941, "gamehaven", 267, 10);
    this.Story.KillQuest(942, "gamehaven", "Evil Arcade Machine");
    this.Story.KillQuest(943, "gamehaven", "Evil Console Machine");
    this.Story.MapItemQuest(944, "gamehaven", 269);
    this.Story.MapItemQuest(945, "WareHouse", 270, 10);
    this.Story.KillQuest(946, "WareHouse", "Delivery Sneevil");
    this.Story.KillQuest(947, "WareHouse", "Snapper Shrub");
    this.Story.MapItemQuest(948, "WareHouse", 272);
    Core.EquipClass(ClassType.Solo);
    this.Story.MapItemQuest(950, "arcadion", 271, 8);
    this.Story.KillQuest(951, "arcadion", "Megadude");
    this.Story.KillQuest(952, "arcadion", "Blue Hedgehog");
    this.Story.KillQuest(953, "arcadion", "Orc Plumber");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CtrlAltDelMemberBadge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
