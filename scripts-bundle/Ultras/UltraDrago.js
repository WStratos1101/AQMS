// Transpiled by AQMS Roslyn AST Transpiler from Ultras/UltraDrago.cs
if (typeof Include === "function") Include("Ultras/CoreEngine.js");
if (typeof Include === "function") Include("Ultras/CoreUltra.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/ElegyofMadness(Darkon)/CoreAstravia.js");

var DragoComp = globalThis.DragoComp = { Unselected: 0, Fast: 1, Safe: 2, F2PFast: 3 };
var UltraDrago = globalThis.UltraDrago = class UltraDrago {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "UltraDrago";
    this.Options = [({}), ({}), CoreBots.Instance.SkipOptions];
    this.TaunterGroup1 = Array.from(["ArchPaladin"] || []);
    this.isTaunterGroup1 = false;
    this.TaunterGroup2 = Array.from(["Lord of Order", "Lich", "Sentinel"] || []);
    this.isTaunterGroup2 = false;
    this.C = Core;
    this.Bot = Bot;
  }
  get Core() { return __singleton("CoreEnginev1"); }
  set Core(_v) {}
  get Ultra() { return __singleton("CoreUltrav1"); }
  set Ultra(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Astravia() { return __singleton("CoreAstravia"); }
  set Astravia(_v) {}
  ScriptMain(bot) {
    this.C.OneTimeMessage("WARNING", (("Please use the classes in the options to ensure proper role functionality.\n" + "We\u0027ve allowed you to choose \u0027Current Class\u0027, but it\u0027s recommended to select a specific role for optimal (safe) performance.\n") + "Current Class will Focus Boss -\u003E Left Summon -\u003E Right Summon"), true, true);
    if ((((Bot.Config != null) && (Bot.Config.Options || []).includes(this.C.SkipOptions)) && !Bot.Config.Get(this.C.SkipOptions))) {
      Bot.Config.Configure();
    }
    Core.Boot();
    this.Prep();
    if ((this.TaunterGroup1 || []).includes(Bot.Player.CurrentClass.Name)) {
      (this.isTaunterGroup1 = true);
    }
    if ((this.TaunterGroup2 || []).includes(Bot.Player.CurrentClass.Name)) {
      (this.isTaunterGroup2 = true);
    }
    this.C.EnsureComplete(8397);
    this.Fight();
  }
  Prep() {
    this.C.Join("whitemap");
    this.Astravia.AstraviaJudgement();
    let comp = Bot.Config.Get("DoEquipClasses");
    if ((comp !== DragoComp.Unselected)) {
      let classes = ((comp === DragoComp.Fast) ? [(this.C.CheckInventory("Chrono ShadowSlayer") ? "Chrono ShadowSlayer" : "Chrono ShadowHunter"), "Legion Revenant", "ArchPaladin", "Lord of Order"] : ((comp === DragoComp.Safe) ? ["Chaos Avenger", "Legion Revenant", "ArchPaladin", "Lord of Order"] : ((comp === DragoComp.F2PFast) ? ["King\u0027s Echo", "Legion Revenant", "ArchPaladin", "Lord of Order"] : ["ArchPaladin", "Legion Revenant", "Chaos Avenger", "Lord of Order"])));
      this.Ultra.EquipClassSync(classes, 4, "drago_class.sync");
    }
    this.Adv.GearStore(true);
    if (Bot.Config.Get("DoEnh")) {
      this.DoEnhs();
    }
    this.Ultra.UseAlchemyPotions(this.Ultra.GetBestTonicPotion(), this.Ultra.GetBestElixirPotion());
    this.Ultra.BuyAlchemyPotion("Potent Honor Potion");
    Core.EquipConsumable("Potent Honor Potion");
    if (((this.TaunterGroup1 || []).includes(((Bot.Player.CurrentClass?.Name) ?? "")) || (this.TaunterGroup2 || []).includes(((Bot.Player.CurrentClass?.Name) ?? "")))) {
      this.Ultra.GetScrollOfEnrage();
    }
  }
  Fight() {
    let map = "ultradrago";
    let boss = "King Drago";
    let leftSummon = "Bowmaster Algie";
    let rightSummon = "Executioner Dene";
    let syncPath = this.Ultra.ResolveSyncPath("UltraItemCheck.sync");
    this.Ultra.ClearSyncFile(syncPath);
    Bot.Sleep(2500);
    if (!Bot.Quests.IsUnlocked(8397)) {
      Bot.Quests.UpdateQuest(8395);
    }
    this.C.AddDrop("King Drago Insignia");
    Core.Join(map);
    this.C.EnsureAccept(8397);
    this.Ultra.WaitForArmy(3, "ultra_drago.sync");
    void (Core.ChooseBestCell(boss));
    Bot.Player.SetSpawnPoint();
    Core.EnableSkills();
    while (!Bot.ShouldStop()) {
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        continue;
      }
      if ((Bot.Player.Cell() !== bestCell)) {
        Bot.Sleep(200);
        this.C.Jump(bestCell, bestPad);
        Bot.Wait.ForCellChange(bestCell);
        continue;
      }
      if (this.Ultra.CheckArmyProgressBool((() => Bot.TempInv.Contains("Drago Dethroned", 1)), syncPath)) {
        this.C.JumpWait();
        this.C.Logger("All players finished farm.");
        if (Bot.Quests.IsUnlocked(8397)) {
          this.C.EnsureComplete(8397);
        }
        Bot.Wait.ForPickup("King Drago Insignia");
        if (Bot.Config.Get("DoEnh")) {
          this.Adv.GearStore(true, true);
        }
        break;
      }
      if ((this.isTaunterGroup1 && this.Ultra.MonsterAlive(rightSummon))) {
        while (!Bot.ShouldStop()) {
          this.Ultra.Taunt(((__c => __c == null ? null : (__c.CurrentClass?.Name))(Bot.Player)), rightSummon, "aura", 250, "Focus");
          if (!this.Ultra.MonsterAlive(rightSummon)) {
            break;
          }
        }
        continue;
      }
      if ((this.isTaunterGroup2 && this.Ultra.MonsterAlive(rightSummon))) {
        while (!Bot.ShouldStop()) {
          this.Ultra.Taunt(((__c => __c == null ? null : (__c.CurrentClass?.Name))(Bot.Player)), rightSummon, "aura", 700, "Focus");
          if (!this.Ultra.MonsterAlive(rightSummon)) {
            break;
          }
        }
        continue;
      }
      Core.KillWithPriority(boss, leftSummon, rightSummon);
      Bot.Skills.UseSkill(5);
    }
  }
  DoEnhs() {
    let className = ((Bot.Player.CurrentClass?.Name) ?? "");
    if ((!(className) || String(className).trim().length === 0)) {
      return;
    }
    switch (className) {
      case "Chrono ShadowSlayer":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Vim, WeaponSpecial.Valiance, CapeSpecial.Vainglory);
        break;
      case "Legion Revenant":
        this.Adv.EnhanceEquipped(EnhancementType.Wizard, HelmSpecial.Pneuma, WeaponSpecial.Valiance, CapeSpecial.Vainglory);
        break;
      case "ArchPaladin":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, WeaponSpecial.Valiance, CapeSpecial.Lament);
        break;
      case "Lord of Order":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, WeaponSpecial.Awe_Blast, CapeSpecial.Absolution);
        break;
      case "Chaos Avenger":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Anima, WeaponSpecial.Valiance, CapeSpecial.Vainglory);
        break;
      case "King\u0027s Echo":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Examen, WeaponSpecial.Ravenous, CapeSpecial.Vainglory);
        break;
      case "Arcana Invoker":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Examen, WeaponSpecial.Ravenous, CapeSpecial.Vainglory);
        break;
      case "Archfiend":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, WeaponSpecial.Ravenous, CapeSpecial.Vainglory);
        break;
      case "Lich":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Examen, WeaponSpecial.Ravenous, CapeSpecial.Penitence);
        break;
      case "Sentinel":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Anima, WeaponSpecial.Ravenous, CapeSpecial.Vainglory);
        break;
    }
  }
};
UltraDrago.DragoComp = DragoComp;
UltraDrago.prototype.DragoComp = DragoComp;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UltraDrago();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
