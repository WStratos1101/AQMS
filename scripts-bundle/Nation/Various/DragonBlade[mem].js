// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/DragonBlade[mem].cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var DragonBladeofNulgath = globalThis.DragonBladeofNulgath = class DragonBladeofNulgath {
  constructor() {
    this.TwistedItems = ["DragonFire of Nulgath", "Crimson Plate of Nulgath", "Crimson Face Plate of Nulgath"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(this.Nation.bagDrops || [])));
    (Core.BankingBlackList.push(...(this.TwistedItems || [])));
    (Core.BankingBlackList.push(...(["DragonBlade of Nulgath", "Combat Trophy", "Basic War Sword", "Behemoth Blade of Shadow", "Behemoth Blade of Light"] || [])));
    Core.SetOptions();
    this.GetDragonBlade();
    Core.SetOptions(false);
  }
  GetDragonBlade(DbladeOnly = false) {
    let DBON = Core.InitializeWithRetries((() => Bot.Quests.EnsureLoad(766)));
    let Rewards = [];
    let SeasonalActive = (!DbladeOnly && (Rewards || []).some((x => (x.Name === "Ebony DragonBlade of Nulgath"))));
    let TargetBlade = (SeasonalActive ? "Ebony DragonBlade of Nulgath" : "DragonBlade of Nulgath");
    if ((!Core.IsMember || Core.CheckInventory(TargetBlade))) {
      Core.Logger((!Core.IsMember ? "Not a Member, cannot get DragonBlade of Nulgath." : `"${TargetBlade}" owned.`));
      return;
    }
    Core.AddDrop(Array.from(this.Nation.bagDrops.Concat(this.TwistedItems).Concat(["DragonBlade of Nulgath", "Combat Trophy", "Basic War Sword", "Behemoth Blade of Shadow", "Behemoth Blade of Light", "Ebony DragonBlade of Nulgath"]) || []));
    Core.EnsureAccept(766);
    this.BehemothBladeof("Shadow");
    this.BehemothBladeof("Light");
    while ((!Bot.ShouldStop() && !Core.CheckInventory(this.TwistedItems))) {
      Core.EnsureAccept(765);
      this.Nation.FarmTotemofNulgath(3);
      Core.HuntMonster("underworld", "Skull Warrior", "Skull Warrior Rune");
      Core.EnsureCompleteChoose(765);
    }
    this.Nation.FarmTotemofNulgath(3);
    Core.HuntMonster("underworld", "Legion Fenrir", "Legion Fenrir Rune");
    Core.EnsureComplete(766);
    Bot.Wait.ForPickup(TargetBlade);
  }
  BehemothBladeof(blade) {
    if (Core.CheckInventory(`Behemoth Blade of ${blade}`)) {
      return;
    }
    Core.EquipClass(ClassType.Solo);
    if (!Core.CheckInventory("Basic War Sword")) {
      this.Farm.BludrutBrawlBoss(50);
      Core.BuyItem("battleon", 222, "Basic War Sword");
    }
    if (!Core.CheckInventory("Steel Afterlife")) {
      this.Farm.BludrutBrawlBoss(50);
      Core.BuyItem("battleon", 222, "Steel Afterlife");
    }
    this.Farm.BludrutBrawlBoss(500);
    Core.BuyItem("battleon", 222, `Behemoth Blade of ${blade}`);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DragonBladeofNulgath();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
