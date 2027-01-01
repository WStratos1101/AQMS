// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/TalkLikeaPirateDay/KaijuWar.cs
if (typeof Include === "function") Include("CoreFarms.js");

var KaijuWar = globalThis.KaijuWar = class KaijuWar {
  constructor() {
    this.AllLoot = ["Dark Corsair Eyepatch \u002B Locks", "Dark Corsair Bandanna", "Dark Corsair Tricorn \u002B Locks", "Dark Corsair Hair", "Crossed Silver Corsair Cutlasses", "Silver Corsair Cutlass", "Dark Corsair Hat and Locks", "Dark Corsair Eyepatch \u002B Beard", "Dark Corsair Tricorn", "Dark Corsair Beard", "Crossed Dark Corsair Cutlasses", "Dark Corsair Cutlass", "Dark Corsair", "Crossed Golden Corsair Cutlasses", "Gold Corsair Cutlass", "Dual Golden Corsair Cutlasses", "Dual Silver Corsair Cutlasses", "Dual Dark Corsair Cutlasses", "Dark Corsair Silver Back Gear", "Dark Corsair Gold Back Gear", "Kaiju Cannoneer", "Cannoneer Bandana"];
    this.Booty = ["Dark Corsair Eyepatch \u002B Locks", "Dark Corsair Bandanna", "Dark Corsair Tricorn \u002B Locks", "Dark Corsair Hair", "Crossed Silver Corsair Cutlasses", "Silver Corsair Cutlass", "Dark Corsair Hat and Locks", "Dark Corsair Eyepatch \u002B Beard", "Dark Corsair Tricorn", "Dark Corsair Beard", "Crossed Dark Corsair Cutlasses", "Dark Corsair Cutlass", "Dark Corsair", "Crossed Golden Corsair Cutlasses", "Gold Corsair Cutlass"];
    this.Mech = ["Dual Golden Corsair Cutlasses", "Dual Silver Corsair Cutlasses", "Dual Dark Corsair Cutlasses"];
    this.Capn = ["Dark Corsair Silver Back Gear", "Dark Corsair Gold Back Gear"];
    this.Kaiju = ["Kaiju Cannoneer", "Cannoneer Bandana"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.KaijuItems();
    Core.SetOptions(false);
  }
  KaijuItems() {
    const __self = this;
    if (!Core.isSeasonalMapActive("kaijuwar")) {
      return;
    }
    if (Core.CheckInventory(this.AllLoot, false)) {
      return;
    }
    if (!Core.CheckInventory(this.Booty, false)) {
      FirstThree();
    }
    if (!Core.CheckInventory(this.Mech, false)) {
      CallMech();
    }
    if (!Core.CheckInventory(this.Capn, false)) {
      Captain();
    }
    if (!Core.CheckInventory(this.Kaiju, false)) {
      Kraken();
    }
    function FirstThree() {
      Core.AddDrop(__self.Booty);
      Core.EquipClass(ClassType.Farm);
      Core.RegisterQuests(6006, 6007, 6008);
      while ((!Bot.ShouldStop() && (!Core.CheckInventory(__self.Booty, false)))) {
        Core.KillMonster("kaijuwar", "r5", "Left", "*", false);
      }
      Core.CancelRegisteredQuests();
      Core.ToBank(__self.Booty);
    }
    function CallMech() {
      Core.AddDrop(__self.Mech);
      Core.EquipClass(ClassType.Farm);
      Core.RegisterQuests(6009);
      while ((!Bot.ShouldStop() && (!Core.CheckInventory(__self.Mech, false)))) {
        Core.HuntMonster("kaijuwar", "Ship\u0027s Mechanic", "Can o\u0027 Diesel", 5);
      }
      Core.CancelRegisteredQuests();
      Core.ToBank(__self.Mech);
    }
    function Captain() {
      Core.AddDrop(__self.Capn);
      Core.EquipClass(ClassType.Solo);
      Core.RegisterQuests(6010);
      while ((!Bot.ShouldStop() && (!Core.CheckInventory(__self.Capn, false)))) {
        Core.HuntMonster("kaijuwar", "Captain Kraylox", "Defeat Cap\u0027n Kraylox");
      }
      Core.CancelRegisteredQuests();
      Core.ToBank(__self.Capn);
    }
    function Kraken() {
      Core.AddDrop(__self.Kaiju);
      Core.EquipClass(ClassType.Solo);
      Core.RegisterQuests(6011);
      while ((!Bot.ShouldStop() && (!Core.CheckInventory(__self.Kaiju, false)))) {
        Core.HuntMonster("kaijuwar", "Klashex", "Defeat Klashex");
      }
      Core.CancelRegisteredQuests();
      Core.ToBank(__self.Kaiju);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new KaijuWar();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
