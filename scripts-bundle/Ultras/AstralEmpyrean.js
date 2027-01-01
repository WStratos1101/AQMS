// Transpiled by AQMS Roslyn AST Transpiler from Ultras/AstralEmpyrean.cs
if (typeof Include === "function") Include("Ultras/CoreEngine.js");
if (typeof Include === "function") Include("Ultras/CoreUltra.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var Players = globalThis.Players = { Four_Players: 4, Five_Players: 5, Six_Players: 6, Seven_Players: 7 };
var AstralEmpyrean = globalThis.AstralEmpyrean = class AstralEmpyrean {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "AstralEmpyrean";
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
  NormalizeString(input) {
    return String(String(((input ?? "")) || "").trim() || "").toLowerCase();
  }
  ScriptMain(bot) {
    if (!Bot.Quests.IsUnlocked(9803)) {
      this.C.Logger("Quest not unlocked: Asterism\u0027s Toll, we\u0027ll continue anyway");
      Bot.Quests.UpdateQuest(9803);
    }
    Core.Boot();
    this.Adv.GearStore(true);
    this.Prep();
    this.Fight();
    this.Adv.GearStore(true, true);
    Bot.StopSync();
  }
  Prep() {
    if (Bot.Config.Get("DoEnh")) {
      this.DoEnhs();
    }
    Bot.Quests.UpdateQuest(9802);
    this.Ultra.UseAlchemyPotions(this.Ultra.GetBestTonicPotion(), this.Ultra.GetBestElixirPotion());
    this.Ultra.GetScrollOfEnrage();
    Core.EquipEnrage();
  }
  Fight() {
    let map = "astralshrine";
    let boss = "Astral Empyrean";
    let syncPath = this.Ultra.ResolveSyncPath("UltraItemCheck.sync");
    this.Ultra.ClearSyncFile(syncPath);
    Bot.Sleep(2500);
    (Bot.Events.ExtensionPacketReceived += this.AstralZoneListener);
    this.C.AddDrop("Star of the Empyrean");
    this.C.EnsureAccept(9803);
    Core.Join(map);
    this.Ultra.WaitForArmy((Bot.Config.Get("PlayerCount") - 1), "AstralEmpyrean.sync");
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
      if (this.Ultra.CheckArmyProgressBool((() => Bot.TempInv.Contains("Astral\u0027s Supernova")), syncPath)) {
        this.C.Jump("Enter", "Spawn");
        this.C.Logger("All players finished farm.");
        if (Bot.Quests.CanCompleteFullCheck(9803)) {
          this.C.EnsureComplete(9803);
        }
        break;
      }
      if (!Bot.Player.HasTarget) {
        Bot.Combat.Attack("*");
      }
      Bot.Sleep(200);
      if ((!(Bot.Target.Auras || []).some((x => ((x != null) && (x.Name === "Focus")))) && Bot.Skills.CanUseSkill(5))) {
        Bot.Skills.UseSkill(5);
      }
    }
    (Bot.Events.ExtensionPacketReceived -= this.AstralZoneListener);
    if (Bot.Config.Get("DoEnh")) {
      this.Adv.GearStore(true, true);
    }
  }
  DoEnhs() {
    let className = ((Bot.Player.CurrentClass?.Name) ?? "");
    if ((!(className) || String(className).trim().length === 0)) {
      return;
    }
    this.C.Logger("Starting Ultra Enhancing -- Beep Boop");
    switch (className) {
      case "Chrono ShadowSlayer":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Vim, WeaponSpecial.Valiance, CapeSpecial.Lament);
        break;
      case "Archfiend":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, WeaponSpecial.Ravenous, CapeSpecial.Lament);
        break;
      case "Arachnomancer":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Vim, WeaponSpecial.Ravenous, CapeSpecial.Lament);
        break;
      case "Legion Revenant":
        this.Adv.EnhanceEquipped(EnhancementType.Wizard, HelmSpecial.Pneuma, WeaponSpecial.Ravenous, CapeSpecial.Lament);
        break;
      case "Verus DoomKnight":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Anima, WeaponSpecial.Ravenous, CapeSpecial.Penitence);
        break;
      case "Legendary Hero":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Anima, WeaponSpecial.Valiance, CapeSpecial.Lament);
        break;
      case "Lord of Order":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Examen, WeaponSpecial.Valiance, CapeSpecial.Absolution);
        break;
      case "Arcana Invoker":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Examen, WeaponSpecial.Ravenous, CapeSpecial.Penitence);
        break;
      case "Lich":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Examen, WeaponSpecial.Ravenous, CapeSpecial.Penitence);
        break;
      case "King\u0027s Echo":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Examen, WeaponSpecial.Ravenous, CapeSpecial.Lament);
        break;
      case "Sentinel":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Anima, WeaponSpecial.Ravenous, CapeSpecial.Lament);
        break;
      case "Great Thief":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, WeaponSpecial.Arcanas_Concerto, CapeSpecial.Lament);
        break;
      case "Guardian":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, WeaponSpecial.Ravenous, CapeSpecial.Penitence);
        break;
      case "Phantom Chronomancer":
        this.Adv.EnhanceEquipped(EnhancementType.Wizard, HelmSpecial.Examen, WeaponSpecial.Ravenous, CapeSpecial.Lament);
        break;
      case "Light Caster":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Pneuma, WeaponSpecial.Ravenous, CapeSpecial.Lament);
        break;
    }
  }
  AstralZoneListener(packet) {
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
    let rnd = new Random();
    let x = 0;
    let y = 0;
    switch (String(zoneSet || "").toUpperCase()) {
      case "B":
        (x = rnd.Next(116, 366));
        (y = rnd.Next(193, 208));
        break;
      case "A":
        (x = rnd.Next(405, 801));
        (y = rnd.Next(403, 456));
        break;
      default:
        return;
    }
    void (Task.Run((() => Bot.Player.WalkTo(x, y))));
  }
};
AstralEmpyrean.Players = Players;
AstralEmpyrean.prototype.Players = Players;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AstralEmpyrean();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
