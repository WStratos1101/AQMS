// Transpiled by AQMS Roslyn AST Transpiler from Prototypes/KathoolAdept/KathoolAdeptPrerequisite.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/AgeOfRuin/CoreAOR.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Other/MergeShops/UndineCommissaryMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/SeaviewSouvenirsMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/TwilightZoneMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/AbyssalZoneMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/TrenchObserveMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/SeaVoiceMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/MidnightZoneMerge.js");
if (typeof Include === "function") Include("Farm/REP/FishingREP.js");
if (typeof Include === "function") Include("Farm/REP/SomniaREP.js");

var KathoolAdeptPrerequisites = globalThis.KathoolAdeptPrerequisites = class KathoolAdeptPrerequisites {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get AOR() { return __singleton("CoreAOR"); }
  set AOR(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get UCM() { return __singleton("UndineCommissaryMerge"); }
  set UCM(_v) {}
  get SSM() { return __singleton("SeaviewSouvenirsMerge"); }
  set SSM(_v) {}
  get TZM() { return __singleton("TwilightZoneMerge"); }
  set TZM(_v) {}
  get MZM() { return __singleton("MidnightZoneMerge"); }
  set MZM(_v) {}
  get AZM() { return __singleton("AbyssalZoneMerge"); }
  set AZM(_v) {}
  get TOM() { return __singleton("TrenchObserveMerge"); }
  set TOM(_v) {}
  get SVM() { return __singleton("SeaVoiceMerge"); }
  set SVM(_v) {}
  ScriptMain(bot) {
    Core.Logger("use the actual class script at KathoolAdept.cs instead", true);
    Core.Sleep(2000);
  }
  FarmPreReqs(BuyItems = false) {
    if (Core.CheckInventory("Adeptus Kathooli")) {
      Core.Logger("Prerequisites already in inventory (Adeptus Kathooli)");
      return;
    }
    if ((((((((Core.CheckInventory("Ashray Villager") && Core.CheckInventory("Undine Defence Director")) && Core.CheckInventory("Evacuation Protocol Suit")) && Core.CheckInventory("Elven Heritage Guardian")) && Core.CheckInventory("Ashray Elf Warden")) && Core.CheckInventory("DeepWater Drow")) && Core.CheckInventory("Midnight Glaucus Sage")) && Core.CheckInventory("Kathool Acolyte"))) {
      Core.Logger("Prerequisites already in inventory (Method 1)");
      return;
    }
    Core.Logger("Farming Prerequisites");
    this.SSM.BuyAllMerge("Ashray Villager");
    this.UCM.BuyAllMerge("Undine Defence Director");
    this.TZM.BuyAllMerge("Evacuation Protocol Suit");
    this.MZM.BuyAllMerge("Elven Heritage Guardian");
    this.AZM.BuyAllMerge("Ashray Elf Warden");
    this.TOM.BuyAllMerge("DeepWater Drow");
    Core.AddDrop("Glaucus Mystic");
    this.SVM.BuyAllMerge("Midnight Glaucus Sage");
    if (!Core.CheckInventory("Midnight Glaucus Sage")) {
      this.SVM.BuyAllMerge("Midnight Glaucus Sage");
    }
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("deepchaos", "Kathool", "Kathool Acolyte", 1, false, false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new KathoolAdeptPrerequisites();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
