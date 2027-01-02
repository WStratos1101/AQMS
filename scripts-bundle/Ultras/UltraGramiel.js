// Transpiled by AQMS Roslyn AST Transpiler from Ultras/UltraGramiel.cs
if (typeof Include === "function") Include("Ultras/CoreEngine.js");
if (typeof Include === "function") Include("Ultras/CoreUltra.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");

var GramielComp = globalThis.GramielComp = { Unselected: 0, Recommended: 1, Alternate: 2 };
var CustomRole = globalThis.CustomRole = { Unselected: 0, LeftCrystalT1: 1, LeftCrystalT2: 2, RightCrystalT1: 3, RightCrystalT2: 4 };
var UltraGramiel = globalThis.UltraGramiel = class UltraGramiel {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "UltraGramiel";
    this.tauntCounter = 0;
    this.lastTauntWarningTime = DateTime.MinValue;
    this.shouldExecuteTaunt = false;
    this.gramielFightStartTime = DateTime.MinValue;
    this.tauntOffsetSeconds = 0;
    this.TauntIntervalSeconds = 20;
    this.TauntWindowSeconds = 4;
    this.crystalMapId = 2;
    this.isT1Taunter = false;
    this.crystalDeathCount = 0;
    this.Options = [({}), ({}), ({}), CoreBots.Instance.SkipOptions];
    this.C = Core;
    this.Bot = Bot;
  }
  get Core() { return __singleton("CoreEnginev1"); }
  set Core(_v) {}
  get Ultra() { return __singleton("CoreUltrav1"); }
  set Ultra(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    this.C.OneTimeMessage("Ultra Gramiel", (((("This is a technical fight requiring optimal enhancements and classes.\n" + "Recommended comp: SC / IT, LoO, AP, VHL.\n") + "Alternate comp: SC / IT, LC, LOO, VDK.\n") + "The crystal phase is RNG and deaths will occur.\n") + "If you are not prepared, please do not run this script."), true, true);
    Bot.Options.LagKiller(true);
    if ((((Bot.Config != null) && (Bot.Config.Options || []).includes(this.C.SkipOptions)) && !Bot.Config.Get(this.C.SkipOptions))) {
      Bot.Config.Configure();
    }
    Core.Boot();
    this.Adv.GearStore(true);
    (Bot.Events.ExtensionPacketReceived += this.GramielMessageListener);
    try {
      this.Prep();
      this.Fight();
    } finally {
      (Bot.Events.ExtensionPacketReceived -= this.GramielMessageListener);
    }
    if (Bot.Config.Get("DoEnh")) {
      this.Adv.GearStore(true, true);
    }
    Bot.StopSync();
  }
  Prep(skipEnhancements = false) {
    let comp = Bot.Config.Get("DoEquipClasses");
    if ((comp !== GramielComp.Unselected)) {
      let classes = ((comp === GramielComp.Recommended) ? [["StoneCrusher", "Infinity Titan"], ["ArchPaladin"], ["Lord of Order"], ["Void Highlord"]] : ((comp === GramielComp.Alternate) ? [["StoneCrusher", "Infinity Titan"], ["LightCaster"], ["Lord of Order"], ["Verus DoomKnight"]] : (() => { throw __singleton("NotImplementedException"); })()));
      this.Ultra.EquipClassSync(classes, 4, "gramiel_class.sync");
    }
    if ((Bot.Config.Get("DoEnh") && !skipEnhancements)) {
      this.DoEnhs();
    }
    let className = ((Bot.Player.CurrentClass?.Name) ?? "");
    switch (className) {
      case "StoneCrusher":
      case "Infinity Titan":
        (this.crystalMapId = 2);
        (this.isT1Taunter = true);
        break;
      case "LightCaster":
      case "ArchPaladin":
        (this.crystalMapId = 2);
        (this.isT1Taunter = false);
        break;
      case "Lord of Order":
        (this.crystalMapId = 3);
        (this.isT1Taunter = true);
        break;
      case "Verus DoomKnight":
      case "Void Highlord":
        (this.crystalMapId = 3);
        (this.isT1Taunter = false);
        break;
      default:
        let role = Bot.Config.Get("CustomRole");
        if ((role === CustomRole.Unselected)) {
          this.C.Logger(`Your class "${className}" isn't auto-mapped. Please select a Custom Role in the options.`, "Fix This", true, true);
          return;
        }
        switch (role) {
          case CustomRole.LeftCrystalT1:
            (this.crystalMapId = 2);
            (this.isT1Taunter = true);
            break;
          case CustomRole.LeftCrystalT2:
            (this.crystalMapId = 2);
            (this.isT1Taunter = false);
            break;
          case CustomRole.RightCrystalT1:
            (this.crystalMapId = 3);
            (this.isT1Taunter = true);
            break;
          case CustomRole.RightCrystalT2:
            (this.crystalMapId = 3);
            (this.isT1Taunter = false);
            break;
        }
        this.C.Logger(`Off-comp class "${className}" — using Custom Role: ${role}`);
        break;
    }
    this.C.Logger(`Assigned to crystal ID '${this.crystalMapId}' as ${((this.isT1Taunter ? "T1" : "T2"))}`);
    if (((this.crystalMapId === 2) && this.isT1Taunter)) {
      (this.tauntOffsetSeconds = 0);
    } else {
      if (((this.crystalMapId === 2) && !this.isT1Taunter)) {
        (this.tauntOffsetSeconds = 5);
      } else {
        if (((this.crystalMapId === 3) && this.isT1Taunter)) {
          (this.tauntOffsetSeconds = 10);
        } else {
          (this.tauntOffsetSeconds = 15);
        }
      }
    }
    this.C.Logger(`Gramiel taunt offset: ${this.tauntOffsetSeconds}s`);
    switch (className) {
      case "StoneCrusher":
      case "Infinity Titan":
        this.Ultra.UseAlchemyPotions("Sage Tonic", "Crusader Elixir");
        break;
      case "LightCaster":
      case "ArchPaladin":
        this.Ultra.UseAlchemyPotions("Potent Malevolence Elixir", "Sage Tonic");
        break;
      case "Lord of Order":
        this.Ultra.UseAlchemyPotions("Divine Elixir", "Sage Tonic");
        break;
      case "Verus DoomKnight":
      case "Void Highlord":
        this.Ultra.UseAlchemyPotions("Potent Battle Elixir", "Sage Tonic");
        break;
      default:
        this.Ultra.UseAlchemyPotions(this.Ultra.GetBestTonicPotion(), this.Ultra.GetBestElixirPotion());
        break;
    }
    this.Ultra.GetScrollOfEnrage();
    Bot.Sleep(2500);
  }
  Fight() {
    let map = "ultragramiel";
    let syncPath = this.Ultra.ResolveSyncPath("UltraItemCheck.sync");
    this.Ultra.ClearSyncFile(syncPath);
    Bot.Sleep(2500);
    Core.Join("whitemap");
    Bot.Wait.ForMapLoad("whitemap");
    this.Ultra.WaitForArmy(3, "UltraItemCheck.sync");
    Bot.Sleep(1500);
    this.C.EnsureAccept(10301);
    this.C.AddDrop("Gramiel the Graceful Vanquished");
    Core.Join(map);
    this.Ultra.WaitForArmy(3, "ultra_gramiel.sync");
    void (Core.ChooseBestCell("*"));
    Bot.Player.SetSpawnPoint();
    Core.EnableSkills();
    while (!Bot.ShouldStop()) {
      let anyCrystalAlive = (Bot.Monsters.CurrentAvailableMonsters || []).some((x => (((x != null) && x.Alive) && (((x.MapID === 2) || (x.MapID === 3))))));
      if ((!Bot.Player.Alive() && anyCrystalAlive)) {
        this.crystalDeathCount++;
        this.C.Logger(`Death during crystal phase (${this.crystalDeathCount}/2)`);
        while ((!Bot.Player.Alive() && !Bot.ShouldStop())) {
          Bot.Sleep(500);
        }
        Bot.Sleep(250);
        if ((this.crystalDeathCount < 2)) {
          continue;
        }
        Core.DisableSkills();
        this.C.Logger("2nd crystal phase death \u2014 leaving room to restart and avoid desync.");
        (this.tauntCounter = 0);
        (this.crystalDeathCount = 0);
        (this.gramielFightStartTime = DateTime.MinValue);
        Core.Join("whitemap");
        Bot.Wait.ForMapLoad("whitemap");
        this.Ultra.ClearSyncFile(syncPath);
        Bot.Sleep(2500);
        this.Prep(true);
        this.Ultra.WaitForArmy(3, "UltraItemCheck.sync");
        Core.Join(map);
        Bot.Wait.ForMapLoad(map);
        this.Ultra.WaitForArmy(3, "ultra_gramiel.sync");
        Core.ChooseBestCell("*");
        Bot.Player.SetSpawnPoint();
        Core.EnableSkills();
        continue;
      }
      if ((Bot.Map.PlayerCount < 3)) {
        Core.DisableSkills();
        this.C.Logger("Army member missing (during crystal phase?) - restarting!");
        (this.tauntCounter = 0);
        (this.crystalDeathCount = 0);
        (this.gramielFightStartTime = DateTime.MinValue);
        Core.Join("whitemap");
        Bot.Wait.ForMapLoad("whitemap");
        this.Prep(true);
        this.Ultra.WaitForArmy(3, "ultra_gramiel.sync");
        Core.Join(map);
        Bot.Wait.ForMapLoad(map);
        Core.ChooseBestCell("*");
        Bot.Player.SetSpawnPoint();
        Core.EnableSkills();
        continue;
      }
      if (this.Ultra.CheckArmyProgressBool((() => this.C.CheckInventory("Gramiel the Graceful Vanquished", 1)), syncPath)) {
        Core.DisableSkills();
        this.C.Jump("Enter", "Spawn");
        this.C.Logger("All players finished farm.");
        if (!Bot.Quests.IsDailyComplete(10301)) {
          this.C.EnsureComplete(10301);
        }
        break;
      }
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        Bot.Sleep(1000);
        continue;
      }
      this.AttackWithPriority();
      Bot.Sleep(250);
    }
  }
  DoEnhs() {
    let className = (((__c => __c == null ? null : String(__c.Name || "").toLowerCase())(Bot.Player.CurrentClass)) ?? "");
    if ((!(className) || String(className).trim().length === 0)) {
      return;
    }
    switch (className) {
      case "stonecrusher":
      case "infinity titan":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, HelmSpecial.Anima, WeaponSpecial.Valiance, CapeSpecial.Absolution);
        break;
      case "lord of order":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, WeaponSpecial.Arcanas_Concerto, CapeSpecial.Penitence);
        break;
      case "lightcaster":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Pneuma, WeaponSpecial.Ravenous, CapeSpecial.Penitence);
        break;
      case "verus doomknight":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Anima, WeaponSpecial.Ravenous, CapeSpecial.Vainglory);
        break;
      case "archpaladin":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, WeaponSpecial.Awe_Blast, CapeSpecial.Penitence);
        break;
      case "void highlord":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, WeaponSpecial.Valiance, CapeSpecial.Lament);
        break;
      default:
        this.Adv.SmartEnhance(Bot.Player.CurrentClass.Name);
        break;
    }
  }
  AttackWithPriority() {
    let className = ((Bot.Player.CurrentClass?.Name) ?? "");
    let gramielMapId = 1;
    if (this.shouldExecuteTaunt) {
      (this.shouldExecuteTaunt = false);
      Core.DisableSkills();
      Bot.Sleep(500);
      this.C.Logger(`${className} executing taunt #${this.tauntCounter}!`);
      let attempts = 0;
      let tauntLanded = false;
      while ((!Bot.ShouldStop() && (attempts < 15))) {
        if (!Bot.Player.Alive()) {
          break;
        }
        if (!Bot.Player.HasTarget) {
          Bot.Combat.Attack(this.crystalMapId);
        }
        if (Bot.Skills.CanUseSkill(5)) {
          Bot.Skills.UseSkill(5);
        }
        Bot.Sleep(500);
        attempts++;
        if ((Bot.Player.HasTarget && (((__c => __c == null ? null : ((__c => __c == null ? null : (__c || []).some((a => ((a?.Name) === "Focus"))))(__c.Auras)))(Bot.Target)) === true))) {
          this.C.Logger(`Taunt #${this.tauntCounter} landed after ${attempts} attempts`);
          (tauntLanded = true);
          Bot.Sleep(500);
          break;
        }
      }
      if (!tauntLanded) {
        this.C.Logger(`WARNING: Taunt #${this.tauntCounter} FAILED after ${attempts} attempts!`);
        if ((Bot.Player.HasTarget && ((Bot.Target?.Auras) != null))) {
          let auraNames = ((Bot.Target.Auras || []).map((a => ((a?.Name) ?? "null"))) || []).join(", ");
          this.C.Logger(`Target auras present: ${auraNames}`);
        }
      }
      Core.EnableSkills();
      Bot.Sleep(300);
      return;
    }
    let primaryCrystalAlive = (Bot.Monsters.CurrentAvailableMonsters || []).some((x => (((x != null) && x.Alive) && (x.MapID === this.crystalMapId))));
    let targetCrystalMapId = this.crystalMapId;
    if (!primaryCrystalAlive) {
      let otherCrystalMapId = ((this.crystalMapId === 2) ? 3 : 2);
      let otherCrystalAlive = (Bot.Monsters.CurrentAvailableMonsters || []).some((x => (((x != null) && x.Alive) && (x.MapID === otherCrystalMapId))));
      if (otherCrystalAlive) {
        (targetCrystalMapId = otherCrystalMapId);
        this.C.Logger(`Primary crystal down! Switching to other crystal (MapID ${otherCrystalMapId})`);
      }
    }
    let anyCrystalAlive = (Bot.Monsters.CurrentAvailableMonsters || []).some((x => (((x != null) && x.Alive) && (((x.MapID === 2) || (x.MapID === 3))))));
    if (anyCrystalAlive) {
      Bot.Combat.Attack(targetCrystalMapId);
    } else {
      if ((this.gramielFightStartTime === DateTime.MinValue)) {
        (this.gramielFightStartTime = DateTime.Now);
        this.C.Logger("Both crystals down! Starting Gramiel fight timer.");
      }
      Bot.Combat.Attack(gramielMapId);
      let timeSinceFightStart = (DateTime.Now - this.gramielFightStartTime);
      let currentTime = timeSinceFightStart.TotalSeconds;
      let timeInCycle = (((currentTime - this.tauntOffsetSeconds)) % this.TauntIntervalSeconds);
      let inTauntWindow = ((timeInCycle >= 0) && (timeInCycle < this.TauntWindowSeconds));
      let noFocusAura = (Bot.Player.HasTarget && ((((__c => __c == null ? null : ((__c => __c == null ? null : (__c || []).some((a => ((a?.Name) === "Focus"))))(__c.Auras)))(Bot.Target)) !== true)));
      if ((inTauntWindow && noFocusAura)) {
        Core.DisableSkills();
        Bot.Sleep(500);
        this.C.Logger(`Gramiel taunt window (${currentTime}s into fight, offset ${this.tauntOffsetSeconds}s)`);
        let attempts = 0;
        while ((!Bot.ShouldStop() && (attempts < 15))) {
          if (!Bot.Player.Alive()) {
            break;
          }
          if (!Bot.Player.HasTarget) {
            Bot.Combat.Attack(gramielMapId);
          }
          if (Bot.Skills.CanUseSkill(5)) {
            Bot.Skills.UseSkill(5);
          }
          Bot.Sleep(500);
          attempts++;
          if ((Bot.Player.HasTarget && (((__c => __c == null ? null : ((__c => __c == null ? null : (__c || []).some((a => ((a?.Name) === "Focus"))))(__c.Auras)))(Bot.Target)) === true))) {
            this.C.Logger("Gramiel taunt landed - Focus aura detected!");
            Bot.Sleep(500);
            break;
          }
        }
        Core.EnableSkills();
        Bot.Sleep(300);
      }
    }
  }
  GramielMessageListener(packet) {
    try {
      let type = packet["params"].type;
      if ((!(type === "json"))) {
        return;
      }
      if (!Bot.Player.Alive()) {
        return;
      }
      let data = packet["params"].dataObj;
      let cmd = String(data.cmd);
      if ((cmd !== "ct")) {
        return;
      }
      if ((data.anims == null)) {
        return;
      }
      for (const anim of __iter(data.anims)) {
        if (((anim == null) || (anim.msg == null))) {
          continue;
        }
        let message = anim.msg;
        if ((message || []).includes("The Grace Crystal prepares a defense shattering attack!")) {
          let timeSinceLastWarning = (DateTime.Now - this.lastTauntWarningTime);
          if ((timeSinceLastWarning.TotalSeconds < 2)) {
            return;
          }
          (this.lastTauntWarningTime = DateTime.Now);
          this.tauntCounter++;
          this.C.Logger(`Crystal attack warning detected! (Taunt #${this.tauntCounter})`);
          let shouldTaunt = (((this.isT1Taunter && ((this.tauntCounter % 2) === 1))) || ((!this.isT1Taunter && ((this.tauntCounter % 2) === 0))));
          if (shouldTaunt) {
            this.C.Logger(`Taunt #${this.tauntCounter} assigned to ${((this.isT1Taunter ? "T1" : "T2"))}`);
            (this.shouldExecuteTaunt = true);
          }
        }
      }
    } catch (_err) {
    }
  }
};
UltraGramiel.GramielComp = GramielComp;
UltraGramiel.prototype.GramielComp = GramielComp;
UltraGramiel.CustomRole = CustomRole;
UltraGramiel.prototype.CustomRole = CustomRole;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UltraGramiel();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
