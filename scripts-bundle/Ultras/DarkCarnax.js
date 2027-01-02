// Transpiled by AQMS Roslyn AST Transpiler from Ultras/DarkCarnax.cs
if (typeof Include === "function") Include("Ultras/CoreEngine.js");
if (typeof Include === "function") Include("Ultras/CoreUltra.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var UltraDarkCarnax = globalThis.UltraDarkCarnax = class UltraDarkCarnax {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "UltraDarkCarnax";
    this.Options = [({}), ({}), CoreBots.Instance.SkipOptions];
    this.C = Core;
    this.Bot = Bot;
  }
  get Core() { return __singleton("CoreEnginev1"); }
  set Core(_v) {}
  get Ultra() { return __singleton("CoreUltrav1"); }
  set Ultra(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    this.C.Join("whitemap");
    if ((((Bot.Config != null) && (Bot.Config.Options || []).includes(this.C.SkipOptions)) && !Bot.Config.Get(this.C.SkipOptions))) {
      Bot.Config.Configure();
    }
    Core.Boot();
    this.Adv.GearStore(true);
    this.Prep();
    this.Fight();
    (Bot.Events.ExtensionPacketReceived -= this.DarkCarnaxListener);
    if (Bot.Config.Get("DoEnh")) {
      this.Adv.GearStore(true, true);
    }
    Bot.StopSync();
  }
  Prep() {
    (Bot.Events.ExtensionPacketReceived += this.DarkCarnaxListener);
    this.Ultra.UseAlchemyPotions(this.Ultra.GetBestTonicPotion(), this.Ultra.GetBestElixirPotion());
    if (Bot.Config.Get("DoEnh")) {
      this.DoEnh();
    }
  }
  Fight() {
    let map = "darkcarnax";
    let boss = "Nightmare Carnax";
    let attemptSolo = Bot.Config.Get("AttemptSolo");
    let syncPath = this.Ultra.ResolveSyncPath("UltraItemCheck.sync");
    this.Ultra.ClearSyncFile(syncPath);
    Bot.Sleep(1500);
    this.C.AddDrop("Synthetic Viscera");
    this.C.RegisterQuests(8872);
    Core.Join(map);
    this.Ultra.WaitForArmy((attemptSolo ? 0 : 3), "darkcarnax.sync");
    void (Core.ChooseBestCell(boss));
    Bot.Player.SetSpawnPoint();
    if (attemptSolo) {
      if (this.C.CheckInventory("Dragon of Time")) {
        this.C.Equip("Dragon of Time");
        Bot.Skills.StartAdvanced("3|2|4|2|1|2", 250, SkillUseMode.WaitForCooldown);
      } else {
        if (this.C.CheckInventory("Healer (Rare)")) {
          Bot.Skills.StartAdvanced("Healer (Rare)", true, ClassUseMode.Base);
        } else {
          if (this.C.CheckInventory("Healer")) {
            Bot.Skills.StartAdvanced("Healer", true, ClassUseMode.Base);
          } else {
            this.C.EquipClass(ClassType.Solo);
          }
        }
      }
      if (Bot.Config.Get("DoEnh")) {
        this.Adv.EnhanceEquipped(EnhancementType.Healer, WeaponSpecial.Elysium);
      }
    } else {
      if (((Bot.Player.CurrentClass?.Name) === "Dragon of Time")) {
        Bot.Skills.StartAdvanced("3|2|4|2|1|2", 250, SkillUseMode.WaitForCooldown);
      } else {
        Core.EnableSkills();
      }
    }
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
      if (this.Ultra.CheckArmyProgressBool((() => Bot.Inventory.Contains("Synthetic Viscera", 1000)), syncPath)) {
        this.C.Jump("Enter", "Spawn");
        this.C.Logger("All players finished farm.");
        if (Bot.Config.Get("DoEnh")) {
          this.Adv.GearStore(true, true);
        }
        break;
      }
      if ((Bot.Map.Name() !== map)) {
        Core.Join(map, "Boss", "Left");
      }
      if ((Bot.Player.Cell() !== "Boss")) {
        this.C.Jump("Boss", "Left");
      }
      if (!Bot.Player.HasTarget) {
        Bot.Combat.Attack(boss);
      }
      Bot.Sleep(250);
    }
    this.C.CancelRegisteredQuests();
    (Bot.Options.AttackWithoutTarget = false);
  }
  DarkCarnaxListener(packet) {
    if ((((__c => __c == null ? null : ((__c => __c == null ? null : ((__c => __c == null ? null : String(__c))(__c.type)))(__c["params"])))(packet)) !== "json")) {
      return;
    }
    if (!Bot.Player.Alive()) {
      return;
    }
    let data = packet["params"].dataObj;
    if ((((__c => __c == null ? null : ((__c => __c == null ? null : String(__c))(__c.cmd)))(data)) !== "event")) {
      return;
    }
    let zoneSet = ((__c => __c == null ? null : ((__c => __c == null ? null : ((__c => __c == null ? null : String(__c))(__c.zoneSet)))(__c.args)))(data));
    if ((!(zoneSet) || String(zoneSet).trim().length === 0)) {
      return;
    }
    let y = Bot.Random.Next(380, 475);
    let x = 0;
    switch (String(zoneSet || "").toUpperCase()) {
      case "A":
        (x = Bot.Random.Next(600, 931));
        break;
      case "B":
        (x = Bot.Random.Next(25, 326));
        break;
      default:
        (x = Bot.Random.Next(325, 601));
        break;
    }
    void (Task.Run((() => Bot.Player.WalkTo(x, y))));
  }
  DoEnh() {
    let className = ((Bot.Player.CurrentClass?.Name) ?? "");
    if ((!(className) || String(className).trim().length === 0)) {
      return;
    }
    switch (String(className || "").toLowerCase()) {
      case "chaos avenger":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Anima, WeaponSpecial.Dauntless, CapeSpecial.Vainglory);
        break;
      case "archpaladin":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, WeaponSpecial.Dauntless, CapeSpecial.Lament);
        break;
      case "legion revenant":
        this.Adv.EnhanceEquipped(EnhancementType.Wizard, HelmSpecial.Pneuma, WeaponSpecial.Dauntless, CapeSpecial.Vainglory);
        break;
      case "lord of order":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, WeaponSpecial.Awe_Blast, CapeSpecial.Absolution);
        break;
      case "archfiend":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, WeaponSpecial.Dauntless, CapeSpecial.Vainglory);
        break;
      case "arachnomancer":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Anima, WeaponSpecial.Dauntless, CapeSpecial.Vainglory);
        break;
      case "king\u0027s echo":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Pneuma, WeaponSpecial.Dauntless, CapeSpecial.Lament);
        break;
      case "chrono shadowslayer":
      case "chrono shadowhunter":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Vim, WeaponSpecial.Health_Vamp, CapeSpecial.Lament);
        break;
      case "quantum chronomancer":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Anima, WeaponSpecial.Dauntless, CapeSpecial.Vainglory);
        break;
      case "phantom chronomancer":
      case "phantasm chronomancer":
        this.Adv.EnhanceEquipped(EnhancementType.Wizard, HelmSpecial.Pneuma, WeaponSpecial.Dauntless, CapeSpecial.Vainglory);
        break;
      case "infinity knight":
        this.Adv.EnhanceEquipped(EnhancementType.Wizard, HelmSpecial.Pneuma, WeaponSpecial.Dauntless, CapeSpecial.Vainglory);
        break;
      case "lich":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Examen, WeaponSpecial.Ravenous, CapeSpecial.Penitence);
        break;
      case "verus doomknight":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Anima, WeaponSpecial.Dauntless, CapeSpecial.Vainglory);
        break;
      case "hollowborn vindicator":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, WeaponSpecial.Dauntless, CapeSpecial.Penitence);
        break;
      case "great thief":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, WeaponSpecial.Dauntless, CapeSpecial.Vainglory);
        break;
      case "healer":
      case "healer (rare)":
        this.Adv.EnhanceEquipped(EnhancementType.Healer, WeaponSpecial.Elysium);
        break;
      case "dragon of time":
        this.Adv.EnhanceEquipped(EnhancementType.Healer, WeaponSpecial.Elysium);
        break;
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UltraDarkCarnax();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
