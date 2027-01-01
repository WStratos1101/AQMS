// Transpiled by AQMS Roslyn AST Transpiler from Dailies/0AllDailies.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Evil/SDKA/CoreSDKA.js");
if (typeof Include === "function") Include("Good/BLoD/CoreBLOD.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Story/Nation/CitadelRuins.js");
if (typeof Include === "function") Include("Story/DragonFableOrigins.js");
if (typeof Include === "function") Include("Story/Glacera.js");
if (typeof Include === "function") Include("Story/Friendship.js");
if (typeof Include === "function") Include("Dailies/LordOfOrder.js");
if (typeof Include === "function") Include("Dailies/MineCrafting.js");
if (typeof Include === "function") Include("Tools/BankAllItems.js");

var DailySet = globalThis.DailySet = { Recommended: 0, All: 1, All_Without_Friendship: 2 };
var FarmAllDailies = globalThis.FarmAllDailies = class FarmAllDailies {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "FarmAllDailies";
    this.Options = [({}), CoreBots.Instance.SkipOptions];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  get LOO() { return __singleton("LordOfOrder"); }
  set LOO(_v) {}
  get Glac() { return __singleton("GlaceraStory"); }
  set Glac(_v) {}
  get BLOD() { return __singleton("CoreBLOD"); }
  set BLOD(_v) {}
  get FR() { return __singleton("Friendship"); }
  set FR(_v) {}
  get CSDKA() { return __singleton("CoreSDKA"); }
  set CSDKA(_v) {}
  get MineCrafting() { return __singleton("MineCrafting"); }
  set MineCrafting(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Lord of Order"] || [])));
    Core.SetOptions();
    this.DoAllDailies(Bot.Config.Get("Select Dailies Set"));
    Core.SetOptions(false);
  }
  DoAllDailies(Set = DailySet.All) {
    if ((Set === DailySet.Recommended)) {
      Core.Logger(`Doing selected set of dailies: Recommended`);
      if (!Core.CheckInventory([50741, 50576], true, false)) {
        this.LOO.GetLoO();
      } else {
        Core.ToBank(50741, 50576);
      }
      if (!Core.CheckInventory([12811, 12812], true, false)) {
        this.Daily.Pyromancer();
      } else {
        Core.ToBank(12811, 12812);
      }
      this.Daily.ShadowScytheClass();
      this.Daily.WheelofDoom();
      this.Daily.FreeDailyBoost();
      this.Daily.CollectorClass();
      this.Glac.FrozenTower();
      if (!Core.CheckInventory("Cryomancer", false)) {
        this.Daily.Cryomancer();
      } else {
        Core.ToBank("Cryomancer");
      }
      this.Daily.EldersBlood();
      this.Daily.SparrowsBlood();
      this.Daily.ShadowShroud();
      this.Daily.DagesScrollFragment();
      this.MineCrafting.DoMinecrafting();
      this.Daily.CryptoToken();
      Core.Logger("Recommended Dailies finished!");
    } else {
      Core.Logger(`Doing selected set of dailies: All`);
      if (!Core.CheckInventory([50741, 50576], true, false)) {
        this.LOO.GetLoO();
      } else {
        Core.ToBank(50741, 50576);
      }
      if (!Core.CheckInventory([12811, 12812], true, false)) {
        this.Daily.Pyromancer();
      } else {
        Core.ToBank(12811, 12812);
      }
      this.Daily.ShadowScytheClass();
      this.Daily.WheelofDoom();
      this.Daily.FreeDailyBoost();
      this.Daily.CollectorClass();
      this.Glac.FrozenTower();
      if (!Core.CheckInventory("Cryomancer", false)) {
        this.Daily.Cryomancer();
      } else {
        Core.ToBank("Cryomancer");
      }
      this.Daily.EldersBlood();
      this.Daily.PearlOfNulgath();
      this.Daily.CryptoToken();
      this.Daily.ShadowShroud();
      this.MineCrafting.DoMinecrafting();
      this.Daily.SparrowsBlood();
      this.Daily.BeastMasterChallenge();
      this.Daily.FungiforaFunGuy();
      this.CSDKA.UnlockHardCoreMetals();
      this.Daily.HardCoreMetals(["Arsenic", "Beryllium", "Chromium", "Palladium", "Rhodium", "Thorium", "Mercury"], 10, true);
      this.Daily.GoldenInquisitor();
      this.Daily.BreakIntotheHoard(false, false);
      this.Daily.EldenRuby();
      this.Daily.NCSGem();
      this.Daily.EnchantedDarkBlood();
      this.Daily.MadWeaponSmith();
      this.Daily.CyserosSuperHammer();
      this.Daily.BrightKnightArmor();
      this.Daily.GrumbleGrumble();
      this.Daily.TenacityChallenge();
      this.Daily.MonthlyTreasureChestKeys();
      this.Daily.PowerGem();
      this.Daily.DesignNotes();
      this.Daily.MoglinPets();
      if ((Set === DailySet.All)) {
        this.FR.CompleteStory();
        this.Daily.Friendships();
      }
      this.Daily.DagesScrollFragment();
      Core.Logger("\u0022All\u0022 Dailies finished!");
    }
  }
};
FarmAllDailies.DailySet = DailySet;
FarmAllDailies.prototype.DailySet = DailySet;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FarmAllDailies();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
