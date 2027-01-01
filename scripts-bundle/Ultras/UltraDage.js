// Transpiled by AQMS Roslyn AST Transpiler from Ultras/UltraDage.cs
if (typeof Include === "function") Include("Ultras/CoreEngine.js");
if (typeof Include === "function") Include("Ultras/CoreUltra.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var DageComp = globalThis.DageComp = { Unselected: 0, BestAvailable: 1 };
var UltraDage = globalThis.UltraDage = class UltraDage {
  constructor() {
    this.a = "";
    this.b = "";
    this.DontPreconfigure = true;
    this.OptionsStorage = "UltraDage";
    this.Options = [({}), ({}), ({}), ({}), CoreBots.Instance.SkipOptions];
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
    if (!this.C.isCompletedBefore(793)) {
      this.C.Logger("player is not part of the legion, you will not be able to turn the quest in. though u cna prolly do the kill.");
    }
    this.C.Join("whitemap");
    if ((((Bot.Config != null) && (Bot.Config.Options || []).includes(this.C.SkipOptions)) && !Bot.Config.Get(this.C.SkipOptions))) {
      Bot.Config.Configure();
    }
    (this.a = this.NormalizeString(Bot.Config.Get("a")));
    (this.b = this.NormalizeString(Bot.Config.Get("b")));
    if (((!(this.a) || String(this.a).trim().length === 0) || (!(this.b) || String(this.b).trim().length === 0))) {
      Core.Log("Setup", "Fill both taunter classes in Script Options.");
      Bot.StopSync();
      return;
    }
    Core.Boot();
    this.Adv.GearStore(true);
    this.Prep();
    (Bot.Events.ExtensionPacketReceived += this.UltraDageListener);
    this.Fight();
    (Bot.Events.ExtensionPacketReceived -= this.UltraDageListener);
    if (Bot.Config.Get("DoEnh")) {
      this.Adv.GearStore(true, true);
    }
    Bot.StopSync();
  }
  IsTaunter() {
    return (Core.HasClassEquipped(this.a) || Core.HasClassEquipped(this.b));
  }
  Prep() {
    if (!Bot.Quests.IsUnlocked(793)) {
      Bot.Log(("Quest Not unlocked (we\u0027ll still do the ultra just you wont be able to complete it)\n" + " -- you must go run \u0022\\Story\\Legion\\DageChallengeStory.cs\u0022 first"));
    }
    Bot.Quests.UpdateQuest(793);
    let comp = Bot.Config.Get("DoEquipClasses");
    if ((comp !== DageComp.Unselected)) {
      let dpsOptions = ["Lich", "Legion Revenant", "Great Thief", "Hollowborn Vindicator", "Quantum Chronomancer", "Phantom Chronomancer", "Verus DoomKnight", "King\u0027s Echo", "Arachnomancer", "Archfiend", "Infinity Knight", "StoneCrusher"];
      let classes = [["Chaos Avenger"], ["ArchPaladin"], dpsOptions, dpsOptions];
      this.Ultra.EquipClassSync(classes, 4, "dage_class.sync");
    }
    if (Bot.Config.Get("DoEnh")) {
      this.DoEnh();
    }
    this.Ultra.UseAlchemyPotions(this.Ultra.GetBestTonicPotion(), this.Ultra.GetBestElixirPotion());
    if (this.IsTaunter()) {
      this.Ultra.GetScrollOfEnrage();
    }
  }
  Fight() {
    let map = "ultradage";
    let boss = "Dage the Dark Lord";
    let syncPath = this.Ultra.ResolveSyncPath("UltraItemCheck.sync");
    this.Ultra.ClearSyncFile(syncPath);
    Bot.Sleep(2500);
    this.C.AddDrop("Dage the Evil Insignia");
    this.C.EnsureAccept(8547);
    Core.Join(map);
    this.Ultra.WaitForArmy(3, "ultra_dage.sync");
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
      if (this.Ultra.CheckArmyProgressBool((() => this.C.CheckInventory("Dage the Dark Lord Defeated", 1)), syncPath)) {
        this.C.Jump("Enter", "Spawn");
        this.C.Logger("All players finished farm.");
        if (!Bot.Quests.IsDailyComplete(8547)) {
          this.C.EnsureComplete(8547);
        }
        break;
      }
      if ((Core.HasClassEquipped(this.a) || (Core.HasClassEquipped(this.b) && !(Bot.Target.Auras || []).some((a => (a.Name === "Focus")))))) {
        if (Bot.Skills.CanUseSkill(5)) {
          Bot.Skills.UseSkill(5);
        }
      }
      Bot.Sleep(500);
      if (!Bot.Player.HasTarget) {
        Bot.Combat.Attack(boss);
      }
    }
  }
  UltraDageListener(packet) {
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
    if ((String(zoneSet || "").toLowerCase() === String("A" || "").toLowerCase())) {
      void (Task.Run((() => Bot.Player.WalkTo(122, 420))));
      return;
    }
    if ((String(zoneSet || "").toLowerCase() === String("B" || "").toLowerCase())) {
      void (Task.Run((() => Bot.Player.WalkTo(856, 420))));
      return;
    }
  }
  DoEnh() {
    let className = ((Bot.Player.CurrentClass?.Name) ?? "");
    if ((!(className) || String(className).trim().length === 0)) {
      return;
    }
    switch (String(className || "").toLowerCase()) {
      case "chaos avenger":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Anima, (this.Adv.uDauntless() ? WeaponSpecial.Dauntless : WeaponSpecial.Health_Vamp), CapeSpecial.Vainglory);
        break;
      case "archpaladin":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, (this.Adv.uDauntless() ? WeaponSpecial.Dauntless : WeaponSpecial.Health_Vamp), CapeSpecial.Lament);
        break;
      case "legion revenant":
        this.Adv.EnhanceEquipped(EnhancementType.Wizard, HelmSpecial.Pneuma, (this.Adv.uDauntless() ? WeaponSpecial.Dauntless : WeaponSpecial.Health_Vamp), CapeSpecial.Vainglory);
        break;
      case "archfiend":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, (this.Adv.uDauntless() ? WeaponSpecial.Dauntless : WeaponSpecial.Health_Vamp), CapeSpecial.Vainglory);
        break;
      case "arachnomancer":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Anima, (this.Adv.uDauntless() ? WeaponSpecial.Dauntless : WeaponSpecial.Health_Vamp), CapeSpecial.Vainglory);
        break;
      case "king\u0027s echo":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Pneuma, (this.Adv.uDauntless() ? WeaponSpecial.Dauntless : WeaponSpecial.Health_Vamp), CapeSpecial.Lament);
        break;
      case "chrono shadowslayer":
      case "chrono shadowhunter":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Vim, WeaponSpecial.Health_Vamp, CapeSpecial.Lament);
        break;
      case "quantum chronomancer":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Anima, (this.Adv.uDauntless() ? WeaponSpecial.Dauntless : WeaponSpecial.Health_Vamp), CapeSpecial.Vainglory);
        break;
      case "phantom chronomancer":
      case "phantasm chronomancer":
        this.Adv.EnhanceEquipped(EnhancementType.Wizard, HelmSpecial.Pneuma, (this.Adv.uDauntless() ? WeaponSpecial.Dauntless : WeaponSpecial.Health_Vamp), CapeSpecial.Vainglory);
        break;
      case "infinity knight":
        this.Adv.EnhanceEquipped(EnhancementType.Wizard, HelmSpecial.Pneuma, (this.Adv.uDauntless() ? WeaponSpecial.Dauntless : WeaponSpecial.Health_Vamp), CapeSpecial.Vainglory);
        break;
      case "lich":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Examen, WeaponSpecial.Ravenous, CapeSpecial.Penitence);
        break;
      case "verus doomknight":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Anima, (this.Adv.uDauntless() ? WeaponSpecial.Dauntless : WeaponSpecial.Health_Vamp), CapeSpecial.Vainglory);
        break;
      case "hollowborn vindicator":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, (this.Adv.uDauntless() ? WeaponSpecial.Dauntless : WeaponSpecial.Health_Vamp), CapeSpecial.Penitence);
        break;
      case "great thief":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, (this.Adv.uDauntless() ? WeaponSpecial.Dauntless : WeaponSpecial.Health_Vamp), CapeSpecial.Vainglory);
        break;
      case "stonecrusher":
        this.Adv.EnhanceEquipped(EnhancementType.Wizard, HelmSpecial.Pneuma, (this.Adv.uDauntless() ? WeaponSpecial.Dauntless : WeaponSpecial.Health_Vamp), CapeSpecial.Vainglory);
        break;
    }
  }
};
UltraDage.DageComp = DageComp;
UltraDage.prototype.DageComp = DageComp;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UltraDage();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
