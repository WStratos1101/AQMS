// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/WeaponMastery(AC).cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");

var WeaponMasteryAC = globalThis.WeaponMasteryAC = class WeaponMasteryAC {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get LoC() { return __singleton("Core13LoC"); }
  set LoC(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(this.Nation.bagDrops || [])));
    Core.SetOptions();
    this.GetWM();
    Core.SetOptions(false);
  }
  GetWM() {
    if (Core.CheckInventory(["Evolved Warlord Hammer", "Evolved Warlord Axe"])) {
      Core.Logger(`Weapon Mastery archieved!`);
      return;
    }
    if (!Core.CheckInventory([33366, 33199], true)) {
      Core.Logger(`Evolved Warlord Orb not found!`);
      return;
    }
    this.LoC.Xiang();
    Core.AddDrop(this.Nation.bagDrops);
    Core.AddDrop("Evolved Warlord Axe", "Evolved Warlord Hammer");
    Core.FarmingLogger("Evolved Warlord Hammer", 1);
    Core.FarmingLogger("Evolved Warlord Axe", 1);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(["Evolved Warlord Hammer", "Evolved Warlord Axe"]))) {
      Core.EnsureAccept((Core.CheckInventory(33366, false) ? 4786 : 4784));
      this.Nation.FarmUni13(1);
      this.Nation.FarmTaintedGem(10);
      this.Nation.FarmDarkCrystalShard(10);
      this.Nation.FarmTotemofNulgath(1);
      this.Nation.FarmGemofNulgath(10);
      if (!Core.CheckInventory("Underfriend Blade of Nulgath")) {
        Core.EquipClass(ClassType.Solo);
        Core.HuntMonsterMapID("mirrorportal", 1, "Mirror Realm Token", 10, false);
        this.Farm.Gold(100000);
        Core.BuyItem("mirrorportal", 618, "Underfriend Blade of Nulgath");
      }
      Core.EnsureComplete((Core.CheckInventory(33366, false) ? 4786 : 4784));
      Bot.Wait.ForPickup("Evolved Warlord Hammer");
      Bot.Wait.ForPickup("Evolved Warlord Axe");
    }
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new WeaponMasteryAC();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
