// Transpiled by AQMS Roslyn AST Transpiler from Other/LoreMasterUniversityHouse.cs
if (typeof Include === "function") Include("CoreFarms.js");

var LoreMasterUniversity = globalThis.LoreMasterUniversity = class LoreMasterUniversity {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.University();
    Core.SetOptions(false);
  }
  University() {
    if (Core.CheckInventory("Loremaster University")) {
      return;
    }
    this.Library();
    this.getHouse("University", 6331, 5, 40, 50, 9, 6);
  }
  Library() {
    if (Core.CheckInventory("Loremaster Library")) {
      return;
    }
    this.Cottage();
    this.getHouse("Library", 6330, 2, 30, 40, 6, 4);
  }
  Cottage() {
    if (Core.CheckInventory("Loremaster Cottage")) {
      return;
    }
    this.Hutch();
    this.getHouse("Cottage", 6329, 1, 20, 30, 3, 2);
  }
  Hutch() {
    if (Core.CheckInventory("Loremaster Hutch")) {
      return;
    }
    this.Tent();
    this.getHouse("Hutch", 6328, 1, 10, 20, 2);
  }
  Tent() {
    if (Core.CheckInventory("Loremaster Tent")) {
      return;
    }
    Core.AddDrop("Loremaster Tent");
    Core.FarmingLogger("Loremaster Tent", 1);
    this.Mats(1, 5, 10);
    Core.BuyItem("librarium", 1403, "Loremaster Tent");
  }
  getHouse(type, quest, fabric, board, nail, paint = 0, varnish = 0) {
    Core.AddDrop(("Loremaster " + type));
    Core.FarmingLogger(("Loremaster " + type), 1);
    this.Farm.LoremasterREP(Core.PointsToLevel(Core.EnsureLoad(quest).RequiredFactionRep));
    Core.EnsureAccept(quest);
    this.Mats(fabric, board, nail, paint, varnish);
    Core.EnsureComplete(quest);
    Bot.Wait.ForPickup(("Loremaster " + type));
  }
  Mats(fabric, board, nail, paint = 0, varnish = 0) {
    Core.HuntMonster("greenguardeast", "Wolf", "Fabric", fabric, false);
    Core.HuntMonster("greenguardeast", "Toxic Treeant", "Board", board, false);
    Core.HuntMonster("greenguardeast", "Gurushroom", "Varnish", varnish, false);
    Core.HuntMonster("greenguardwest", "Black Knight", "Nail", nail, false);
    Core.HuntMonster("greenguardwest", "Slime", "Paint", paint, false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LoreMasterUniversity();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
