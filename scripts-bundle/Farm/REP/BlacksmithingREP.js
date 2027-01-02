// Transpiled by AQMS Roslyn AST Transpiler from Farm/REP/BlacksmithingREP.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var HydraLevels = globalThis.HydraLevels = { Level_25: 0, Level_35: 1, Level_45: 2, Level_55: 3, Level_65: 4, Level_75: 5, Level_85: 6, Level_90: 7 };
var BlacksmithingREP = globalThis.BlacksmithingREP = class BlacksmithingREP {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "BlackSmithRepGold";
    this.Options = [({}), ({}), ({}), CoreBots.Instance.SkipOptions];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    let useGold = Bot.Config.Get("UseGold");
    if (useGold) {
      this.Farm.BlacksmithingREP(10, Bot.Config.Get("UseGold"), Bot.Config.Get("BulkFarmGold"));
    } else {
      this.CustomBlacksmithingREP(Bot.Config.Get("HydraLevel"));
    }
    Core.SetOptions(false);
  }
  CustomBlacksmithingREP(hydraLevelSelection) {
    if ((this.Farm.FactionRank("Blacksmithing") >= 10)) {
      Core.Logger("Blacksmithing is already Rank 10.");
      return;
    }
    Core.Logger(`Farming Blacksmithing REP using ${String(String(hydraLevelSelection) || "").replaceAll("_", " ")} Hydras.`);
    Core.AddDrop("Creature Shard", "Monster Trophy", "Hydra Scale Piece");
    let hydraMonster = `Hydra Head ${String(String(hydraLevelSelection) || "").split("_")[1]}`;
    while ((!Bot.ShouldStop() && (this.Farm.FactionRank("Blacksmithing") < 10))) {
      Core.EnsureAccept(8736);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("maul", "Creature Creation", "Creature Shard", 1, false);
      Core.HuntMonster("towerofdoom", "Dread Klunk", "Monster Trophy", 15, false);
      if (((hydraLevelSelection === HydraLevels.Level_85) || (hydraLevelSelection === HydraLevels.Level_90))) {
        Core.EquipClass(ClassType.Solo);
      } else {
        Core.EquipClass(ClassType.Farm);
      }
      Core.HuntMonster("hydrachallenge", hydraMonster, "Hydra Scale Piece", 75, false);
      Core.EnsureComplete(8736);
    }
  }
};
BlacksmithingREP.HydraLevels = HydraLevels;
BlacksmithingREP.prototype.HydraLevels = HydraLevels;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BlacksmithingREP();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
