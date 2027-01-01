// Transpiled by AQMS Roslyn AST Transpiler from ShadowsOfWar/RGOWQuestPrereq.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Chaos/DrakathsArmor.js");
if (typeof Include === "function") Include("Good/GearOfAwe/Awescended.js");
if (typeof Include === "function") Include("Hollowborn/HollowbornPaladin/CoreHollowbornPaladin.js");
if (typeof Include === "function") Include("Other/Armor/FireChampionsArmor.js");
if (typeof Include === "function") Include("Other/Armor/MalgorsArmorSet.js");
if (typeof Include === "function") Include("Seasonal/StaffBirthdays/Nulgath/BeetleQuests.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");

var RadiantGoddessOfWarPreReqs = globalThis.RadiantGoddessOfWarPreReqs = class RadiantGoddessOfWarPreReqs {
  constructor() {
    this.OptionsStorage = "RGoWPreReqs";
    this.DontPreconfigure = true;
    this.Options = [({}), CoreBots.Instance.SkipOptions];
    this.RequiredItems = ["Empowered Drakath Armor", "Fire Champion\u0027s Armor", "Void Beetle Warlord", "Malgor the ShadowLord", "Classic Hollowborn Paladin Armor", "Awescended"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get SoW() { return __singleton("CoreSoW"); }
  set SoW(_v) {}
  get DAB() { return __singleton("DrakathArmorBot"); }
  set DAB(_v) {}
  get FCA() { return __singleton("FireChampionsArmor"); }
  set FCA(_v) {}
  get BeetleQuests() { return __singleton("BeetleQuests"); }
  set BeetleQuests(_v) {}
  get Awescended() { return __singleton("Awescended"); }
  set Awescended(_v) {}
  get HBP() { return __singleton("CoreHollowbornPaladin"); }
  set HBP(_v) {}
  get MalgorsArmorSet() { return __singleton("MalgorsArmorSet"); }
  set MalgorsArmorSet(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(this.RequiredItems || [])));
    (Core.BankingBlackList.push(...(["Drakath Armor", "Champion Drakath Insignia"] || [])));
    Core.SetOptions();
    try {
      this.GetPrereqs();
    } finally {
      Core.SetOptions(false);
    }
  }
  GetPrereqs() {
    if (Core.CheckInventory("Radiant Goddess of War")) {
      Core.Logger("Radiant Goddess of War is already owned");
      return;
    }
    if (!Core.CheckInventory(this.RequiredItems)) {
      this.SoW.CompleteCoreSoW();
      this.Farm.Experience();
      this.GetEmpoweredDrakathArmor();
      this.FCA.GetFireChampsArmor();
      this.BeetleQuests.WarlordRewards("Void Beetle Warlord");
      this.Awescended.GetAwe();
      this.HBP.GetSpecific("Classic Hollowborn Paladin Armor");
      this.MalgorsArmorSet.GetSet(false, ["Malgor the ShadowLord"]);
    }
    if (Core.CheckInventory(this.RequiredItems)) {
      Core.Logger("All item requirements needed to accept the quest \u0022The Goddess of War\u0022 are ready.");
    } else {
      for (const item of __iter(this.RequiredItems)) {
        if (!Core.CheckInventory(item)) {
          Core.Logger(`Missing requirement for quest 9184, The Goddess of War: ${item}`);
        }
      }
    }
    Core.Logger("Next: Run UltraSpeakerMergePreReqs.cs to obtain Goddess Of War armor and complete the quest");
  }
  GetEmpoweredDrakathArmor() {
    if (Core.CheckInventory("Empowered Drakath Armor")) {
      return;
    }
    if (!Bot.Config.Get("UseInsigsonEmpDrkArm")) {
      Core.Logger("Empowered Drakath Armor was skipped because insignia use is disabled");
      return;
    }
    if (!Core.CheckInventory("Champion Drakath Insignia", 5)) {
      Core.Logger("Empowered Drakath Armor requires 5 Champion Drakath Insignias");
      return;
    }
    this.DAB.DrakathArmor();
    if (!Core.CheckInventory("Drakath Armor")) {
      Core.Logger("Empowered Drakath Armor could not be bought because Drakath Armor is missing");
      return;
    }
    this.Farm.ChaosMilitiaREP();
    Core.BuyItem("championdrakath", 2055, "Empowered Drakath Armor");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new RadiantGoddessOfWarPreReqs();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
