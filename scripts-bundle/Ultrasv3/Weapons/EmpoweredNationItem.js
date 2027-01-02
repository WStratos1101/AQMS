// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv3/Weapons/EmpoweredNationItem.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var EmpoweredItems = globalThis.EmpoweredItems = { Empowered_Overfiend_Blade: 70441, Empowered_Ungodly_Reavers: 70442, Empowered_Shadow_Spear: 70443, Empowered_Bloodletter: 70444, Empowered_Prismatic_Manslayer: 70445, Empowered_Prismatic_Manslayers: 70446, Empowered_Legacy_of_Nulgath: 70447, Empowered_Worshipper_of_Nulgath: 70448, Empowered_Evolved_Void: 70449, Empowered_Evolved_Fiend: 70450, Empowered_Evolved_Blood: 70451, Empowered_Evolved_Hex: 70452, Empowered_Evolved_Shadow: 70453, Empowered_Oblivion_Blade: 70454, Empowered_Charged_Oblivion_Blade: 70455 };
var EmpoweredWeaponsofNulgath = globalThis.EmpoweredWeaponsofNulgath = class EmpoweredWeaponsofNulgath {
  constructor() {
    this.OptionsStorage = "EmpoweredWeaponofN";
    this.DontPreconfigure = true;
    this.Options = [CoreBots.Instance.SkipOptions, ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(this.Nation.bagDrops || [])));
    Core.SetOptions();
    this.GetEmpoweredItem(Bot.Config.Get("EmpoweredWep"));
    Core.SetOptions(false);
  }
  GetEmpoweredItem(Item) {
    if (!Core.CheckInventory("Nulgath Insignia", 25)) {
      Core.Logger("Could not find 25x Nulgath Insignia, stopping.", true, true);
    }
    let selectedItem = null;
    for (let i = 0; (i < 5); i++) {
      (selectedItem = ((__c => __c == null ? null : __c.Get("EmpoweredWep"))(Bot.Config)));
      if ((selectedItem != null)) {
        break;
      }
      Core.Logger(`Attempt ${(i + 1)}: EmpoweredWep not found in config. Retrying...`);
      Core.Sleep(1000);
    }
    if ((selectedItem == null)) {
      Core.Logger("EmpoweredWep not found in config after 5 attempts.");
      return;
    }
    let itemName = ((__c => __c == null ? null : ((__c => __c == null ? null : String(__c || "").replaceAll("_", " "))(String(__c))))(selectedItem));
    if ((!(itemName) || String(itemName).trim().length === 0)) {
      Core.Logger("Item name is null or empty after conversion.");
      return;
    }
    this.Farm.Experience(80);
    Core.AddDrop(this.Nation.bagDrops);
    let questList = Array.from(Core.FromTo(8694, 8701) || []);
    (questList.push(...([10546, 10547, 10548] || [])));
    for (const Quest of __iter(questList)) {
      let q = Core.InitializeWithRetries((() => Core.EnsureLoad(Quest)));
      if ((q == null)) {
        Core.Logger(`Failed to load quest with ID ${Quest}`);
        continue;
      }
      Core.AddDrop(Array.from((q.Rewards || []).map((x => x.ID)) || []));
    }
    if (Core.CheckInventory(itemName, false)) {
      return;
    }
    Core.AddDrop(itemName);
    switch (((__c => __c == null ? null : __c.Get("EmpoweredWep"))(Bot.Config))) {
      case EmpoweredItems.Empowered_Bloodletter:
        if (!Core.CheckInventory("Bloodletter of Nulgath")) {
          Core.Logger(`Missing required items. Bot cannot continue`, true, true);
        }
        Core.EnsureAccept(8696);
        this.Nation.FarmTaintedGem(350);
        this.Nation.FarmDarkCrystalShard(200);
        this.Nation.FarmDiamondofNulgath(500);
        this.Nation.FarmVoucher(false);
        Core.EnsureComplete(8696);
        Bot.Wait.ForPickup(Bot.Config.Get("EmpoweredWep"));
        break;
      case EmpoweredItems.Empowered_Evolved_Fiend:
      case EmpoweredItems.Empowered_Evolved_Void:
        if (!Core.CheckInventory(((((__c => __c == null ? null : __c.Get("EmpoweredWep"))(Bot.Config)) === EmpoweredItems.Empowered_Evolved_Fiend) ? "Evolved Fiend Of Nulgath" : ((((__c => __c == null ? null : __c.Get("EmpoweredWep"))(Bot.Config)) === EmpoweredItems.Empowered_Evolved_Void) ? "Evolved Void Of Nulgath" : null)))) {
          Core.Logger("Missing required item. Bot cannot continue", true, true);
          break;
        }
        Core.EnsureAccept(8700);
        Core.EquipClass(ClassType.Solo);
        Core.HuntMonster("lair", "Red Dragon", "Phoenix Blade", false);
        Core.HuntMonster("Marsh2", "Soulseeker", "Soul Scythe", false);
        Core.HuntMonster("superdeath", "Super Death", "Chaos Tentacles", false);
        this.Nation.FarmDiamondofNulgath(1000);
        this.Nation.FarmTotemofNulgath(30);
        this.Farm.ChronoSpanREP(4);
        this.Adv.BuyItem("thespan", 435, "Shadow Warrior");
        this.Adv.BuyItem("tercessuinotlim", 1951, "Unmoulded Fiend Essence");
        Core.EnsureComplete(8700, Bot.Config.Get("EmpoweredWep"));
        break;
      case EmpoweredItems.Empowered_Evolved_Blood:
      case EmpoweredItems.Empowered_Evolved_Shadow:
      case EmpoweredItems.Empowered_Evolved_Hex:
        if (!Core.CheckInventory(((((__c => __c == null ? null : __c.Get("EmpoweredWep"))(Bot.Config)) === EmpoweredItems.Empowered_Evolved_Blood) ? "Evolved Blood of Nulgath" : ((((__c => __c == null ? null : __c.Get("EmpoweredWep"))(Bot.Config)) === EmpoweredItems.Empowered_Evolved_Shadow) ? "Evolved Shadow of Nulgath" : ((((__c => __c == null ? null : __c.Get("EmpoweredWep"))(Bot.Config)) === EmpoweredItems.Empowered_Evolved_Hex) ? "Evolved Hex of Nulgath" : null))))) {
          Core.Logger("Missing required item. Bot cannot continue", true, true);
          break;
        }
        Core.EnsureAccept(8701);
        Core.EquipClass(ClassType.Solo);
        Core.HuntMonster("lair", "Red Dragon", "Phoenix Blade", false);
        Core.HuntMonster("Marsh2", "Soulseeker", "Soul Scythe", false);
        Core.HuntMonster("superdeath", "Super Death", "Chaos Tentacles", false);
        this.Nation.FarmDiamondofNulgath(1000);
        this.Nation.FarmTotemofNulgath(30);
        this.Farm.ChronoSpanREP(4);
        this.Adv.BuyItem("thespan", 435, "Shadow Warrior");
        this.Adv.BuyItem("tercessuinotlim", 1951, "Unmoulded Fiend Essence");
        Core.EnsureComplete(8701, Bot.Config.Get("EmpoweredWep"));
        break;
      case EmpoweredItems.Empowered_Legacy_of_Nulgath:
        if (!Core.CheckInventory("Legacy of Nulgath")) {
          Core.Logger(`Missing required items. Bot cannot continue`, true, true);
        }
        Core.EnsureAccept(8698);
        this.Nation.FarmDiamondofNulgath();
        Core.EnsureComplete(8698);
        break;
      case EmpoweredItems.Empowered_Overfiend_Blade:
        if (!Core.CheckInventory("Overfiend Blade of Nulgath")) {
          Core.Logger(`Missing required items. Bot cannot continue`, true, true);
        }
        Core.EnsureAccept(8693);
        this.Nation.FarmTaintedGem(200);
        this.Nation.FarmDarkCrystalShard(100);
        this.Nation.FarmDiamondofNulgath(400);
        this.Nation.FarmVoucher(false);
        this.Nation.FarmTotemofNulgath(30);
        this.Nation.FarmGemofNulgath(80);
        Core.EnsureComplete(8693);
        break;
      case EmpoweredItems.Empowered_Prismatic_Manslayer:
      case EmpoweredItems.Empowered_Prismatic_Manslayers:
        if ((!Core.CheckInventory(((((__c => __c == null ? null : __c.Get("EmpoweredWep"))(Bot.Config)) === EmpoweredItems.Empowered_Prismatic_Manslayer) ? "Taro\u0027s Prismatic Manslayer" : "Taro\u0027s Dual Prismatic Manslayers")) || !Core.IsMember)) {
          Core.Logger("Required item not found or you\u0027re not a member. Bot cannot continue", true, true);
          break;
        }
        Core.EnsureAccept(8697);
        this.Nation.FarmTaintedGem(400);
        this.Nation.FarmDarkCrystalShard(250);
        this.Nation.FarmDiamondofNulgath(600);
        this.Nation.FarmGemofNulgath(150);
        this.Nation.FarmBloodGem(70);
        Core.EnsureComplete(8697, Bot.Config.Get("EmpoweredWep"));
        break;
      case EmpoweredItems.Empowered_Shadow_Spear:
        if (!Core.CheckInventory("Shadow Spear of Nulgath")) {
          Core.Logger(`Missing required items. Bot cannot continue`, true, true);
        }
        Core.EnsureAccept(8695);
        this.Nation.FarmTaintedGem(350);
        this.Nation.FarmDarkCrystalShard(200);
        this.Nation.FarmDiamondofNulgath(500);
        this.Nation.FarmVoucher(false);
        break;
      case EmpoweredItems.Empowered_Ungodly_Reavers:
        if (!Core.CheckInventory("Ungodly Reavers of Nulgath")) {
          Core.Logger(`Missing required items. Bot cannot continue`, true, true);
        }
        Core.EnsureAccept(8694);
        this.Nation.FarmTaintedGem(200);
        this.Nation.FarmDarkCrystalShard(100);
        this.Nation.FarmDiamondofNulgath(400);
        this.Nation.FarmVoucher(false);
        this.Nation.FarmTotemofNulgath(30);
        this.Nation.FarmGemofNulgath(80);
        Core.EnsureComplete(8694);
        break;
      case EmpoweredItems.Empowered_Worshipper_of_Nulgath:
        if (!Core.CheckInventory("Worshipper of Nulgath")) {
          Core.Logger(`Missing required items. Bot cannot continue`, true, true);
        }
        Core.EnsureAccept(8699);
        this.Nation.FarmDiamondofNulgath();
        Core.EnsureComplete(8699);
        break;
      case EmpoweredItems.Empowered_Oblivion_Blade:
        if (!Core.CheckInventory("Oblivion Blade of Nulgath")) {
          Core.Logger(`Missing required items. Bot cannot continue`, true, true);
        }
        Core.EnsureAccept(10546);
        this.Nation.NulgathsRouletteofMisfortune("Bane of Nulgath", 1);
        this.Nation.FarmDarkCrystalShard(150);
        this.Nation.FarmDiamondofNulgath(500);
        this.Nation.FarmTotemofNulgath(30);
        this.Nation.FarmVoucher(false);
        Core.EnsureComplete(10546);
        break;
      case EmpoweredItems.Empowered_Charged_Oblivion_Blade:
        if ((!Core.CheckInventory("Oblivion Blade of Nulgath") || !((Core.CheckInventory("Oblivion Blade of Nulgath Pet") || Core.CheckInventory("Oblivion Blade of Nulgath Pet (Rare)"))))) {
          Core.Logger(`Missing required items. Bot cannot continue`, true, true);
        }
        if (Core.CheckInventory("Oblivion Blade of Nulgath Pet")) {
          Core.EnsureAccept(10547);
        } else {
          Core.EnsureAccept(10548);
        }
        this.Nation.NulgathsRouletteofMisfortune("Bane of Nulgath", 1);
        this.Nation.FarmDarkCrystalShard(150);
        this.Nation.FarmDiamondofNulgath(500);
        this.Nation.FarmTotemofNulgath(30);
        this.Nation.FarmVoucher(false);
        if (Core.CheckInventory("Oblivion Blade of Nulgath Pet")) {
          Core.EnsureComplete(10547);
        } else {
          Core.EnsureComplete(10548);
        }
        break;
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EmpoweredWeaponsofNulgath();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
