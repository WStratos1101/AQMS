// Transpiled by AQMS Roslyn AST Transpiler from Ultras/ChampionDrakath.cs
if (typeof Include === "function") Include("Ultras/CoreEngine.js");
if (typeof Include === "function") Include("Ultras/CoreUltra.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");

var HowManyTaunts = globalThis.HowManyTaunts = { One: 1, Two: 2, Three: 3, Four: 4 };
var ChampionDrakath = globalThis.ChampionDrakath = class ChampionDrakath {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "ChampionDrakathTauntSelect";
    this.a = "";
    this.b = "";
    this.c = "";
    this.d = "";
    this.previousHP = 0;
    this.hpThresholds = [18100000, 16100000, 14100000, 12100000, 10100000, 8100000, 6100000, 4100000];
    this.Options = [({}), ({}), ({}), ({}), ({}), ({}), ({}), CoreBots.Instance.SkipOptions];
    this.SoloTaunt = false;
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
    if ((((Bot.Config != null) && (Bot.Config.Options || []).includes(this.C.SkipOptions)) && !Bot.Config.Get(this.C.SkipOptions))) {
      Bot.Config.Configure();
    }
    (this.a = String(((Bot.Config.Get("a") ?? "")) || "").trim());
    (this.b = String(((Bot.Config.Get("b") ?? "")) || "").trim());
    (this.c = String(((Bot.Config.Get("c") ?? "")) || "").trim());
    (this.d = String(((Bot.Config.Get("d") ?? "")) || "").trim());
    (this.SoloTaunt = Bot.Config.Get("SoloTaunt"));
    if ((((this.SoloTaunt && (!(this.a) || String(this.a).trim().length === 0))) || (((!this.SoloTaunt && (!(this.a) || String(this.a).trim().length === 0)) && (!(this.b) || String(this.b).trim().length === 0))))) {
      Core.Log("Setup", "Primary taunter required.");
      Bot.StopSync();
      return;
    }
    if (this.SoloTaunt) {
      (this.b = "");
      (this.c = "");
      (this.d = "");
    }
    Core.Boot();
    this.Prep();
    this.Fight();
    this.C.JumpWait();
    this.C.SetOptions(false);
  }
  IsTaunter() {
    let currentClass = ((Bot.Player.CurrentClass?.Name) ?? "");
    if ((!(currentClass) || String(currentClass).trim().length === 0)) {
      return false;
    }
    let taunterCount = Bot.Config.Get("HowManyTaunts");
    if ((((taunterCount >= 1) && !(!(this.a) || String(this.a).trim().length === 0)) && (currentClass || []).includes(this.a))) {
      return true;
    }
    if ((((taunterCount >= 2) && !(!(this.b) || String(this.b).trim().length === 0)) && (currentClass || []).includes(this.b))) {
      return true;
    }
    if ((((taunterCount >= 3) && !(!(this.c) || String(this.c).trim().length === 0)) && (currentClass || []).includes(this.c))) {
      return true;
    }
    if ((((taunterCount >= 4) && !(!(this.d) || String(this.d).trim().length === 0)) && (currentClass || []).includes(this.d))) {
      return true;
    }
    return false;
  }
  Prep() {
    if (Bot.Config.Get("DoEnh")) {
      this.DoEnhs();
    }
    this.Ultra.UseAlchemyPotions(this.Ultra.GetBestTonicPotion(), this.Ultra.GetBestElixirPotion());
    if (this.IsTaunter()) {
      this.Ultra.GetScrollOfEnrage();
    }
  }
  Fight() {
    let map = "championdrakath";
    let boss = "Champion Drakath";
    let syncPath = this.Ultra.ResolveSyncPath("UltraItemCheck.sync");
    this.Ultra.ClearSyncFile(syncPath);
    Bot.Sleep(2500);
    this.C.EnsureAccept(8300);
    this.C.AddDrop("Champion Drakath Insignia");
    Core.Join(map);
    this.Ultra.WaitForArmy(3, "champion_drakath.sync");
    void (Core.ChooseBestCell(boss));
    Bot.Player.SetSpawnPoint();
    Core.EnableSkills();
    let tauntFired = [];
    (this.previousHP = 0);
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
      if (this.Ultra.CheckArmyProgressBool((() => Bot.TempInv.Contains("Champion Drakath Defeated")), syncPath)) {
        Bot.Sleep(2500);
        this.C.Jump("Enter", "Spawn");
        if (!Bot.Quests.IsDailyComplete(8300)) {
          this.C.EnsureComplete(8300);
        } else {
          Bot.Log("Daily already Complete");
        }
        if (Bot.Config.Get("DoEnh")) {
          this.Adv.GearStore(true, true);
        }
        break;
      }
      Bot.Combat.Attack("*");
      Bot.Sleep(500);
      if ((((this.IsTaunter() && Bot.Player.HasTarget) && !(Bot.Target.Auras || []).some((x => ((x != null) && (x.Name === "Focus"))))) && ((Bot.Player.Target?.HP) > 0))) {
        Core.DisableSkills();
        Bot.Sleep(500);
        if (((Bot.Player.Target?.HP) > (this.previousHP + 1000000))) {
          this.C.Logger("Boss HP reset detected - clearing taunt flags");
          for (let j = 0; (j < tauntFired.length); j++) {
            (tauntFired[j] = false);
          }
        }
        (this.previousHP = ((Bot.Player.Target?.HP) ?? 0));
        for (let i = 0; (i < this.hpThresholds.length); i++) {
          if (((!tauntFired[i] && Bot.Player.HasTarget) && ((Bot.Player.Target?.HP) <= this.hpThresholds[i]))) {
            this.C.Logger(`${(this.hpThresholds[i] / 1000000)}M - Taunting at HP ${(Bot.Player.Target?.HP)}`);
            while (!Bot.ShouldStop()) {
              if (!Bot.Player.Alive()) {
                Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
                for (let j = i; (j < tauntFired.length); j++) {
                  (tauntFired[j] = false);
                }
                break;
              }
              if (!Bot.Player.HasTarget) {
                break;
              }
              if (Bot.Skills.CanUseSkill(5)) {
                Bot.Skills.UseSkill(5);
              }
              Bot.Sleep(500);
              if ((Bot.Player.HasTarget && (Bot.Target.Auras || []).some((x => ((x != null) && (x.Name === "Focus")))))) {
                (tauntFired[i] = true);
                Bot.Sleep(500);
                break;
              }
            }
            Bot.Sleep(300);
            break;
          }
        }
        if (((Bot.Player.HasTarget && ((Bot.Player.Target?.HP) <= 2100000)) && Bot.Skills.CanUseSkill(5))) {
          this.C.Logger(`HP is < 2M, Taunting at HP ${(Bot.Player.Target?.HP)}`);
          while (!Bot.ShouldStop()) {
            if (Bot.Skills.CanUseSkill(5)) {
              Bot.Skills.UseSkill(5);
            }
            Bot.Sleep(500);
            if ((Bot.Player.HasTarget && (Bot.Target.Auras || []).some((x => ((x != null) && (x.Name === "Focus")))))) {
              Core.EnableSkills();
              break;
            }
          }
          Bot.Sleep(300);
        }
      }
    }
    this.C.JumpWait();
  }
  DoEnhs() {
    let className = ((Bot.Player.CurrentClass?.Name) ?? "");
    if ((!(className) || String(className).trim().length === 0)) {
      return;
    }
    switch (className) {
      case "ArchPaladin":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, WeaponSpecial.Valiance, CapeSpecial.Lament);
        break;
      case "LightCaster":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Pneuma, WeaponSpecial.Ravenous, CapeSpecial.Penitence);
        break;
      case "Legion Revenant":
        this.Adv.EnhanceEquipped(EnhancementType.Healer, HelmSpecial.None, WeaponSpecial.Valiance, CapeSpecial.Vainglory);
        break;
      case "Lord of Order":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, WeaponSpecial.Valiance, CapeSpecial.Absolution);
        break;
      case "StoneCrusher":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, HelmSpecial.Anima, WeaponSpecial.Valiance, CapeSpecial.Absolution);
        break;
      case "Chrono ShadowSlayer":
      case "Chrono ShadowHunter":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, WeaponSpecial.Valiance, CapeSpecial.Vainglory);
        break;
      case "Paladin Chronomancer":
      case "Obsidian Paladin Chronomancer":
        this.Adv.EnhanceEquipped(EnhancementType.Healer, HelmSpecial.Pneuma, WeaponSpecial.Mana_Vamp, CapeSpecial.Absolution);
        break;
      case "Alpha Omega":
      case "Alpha DOOMmega":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Vim, WeaponSpecial.Praxis, CapeSpecial.Avarice);
        break;
      case "Arcana Invoker":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Examen, WeaponSpecial.Ravenous, CapeSpecial.Lament);
        break;
      case "Lich":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Examen, WeaponSpecial.Ravenous, CapeSpecial.Penitence);
        break;
      case "Hollowborn VIndicator":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, WeaponSpecial.Dauntless, CapeSpecial.Penitence);
        break;
      case "King\u0027s Echo":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Examen, WeaponSpecial.Ravenous, CapeSpecial.Lament);
        break;
      case "Chaos Slayer":
      case "Chaos Slayer Berserker":
      case "Chaos Slayer Cleric":
      case "Chaos Slayer Mystic":
      case "Chaos Slayer Thief":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, WeaponSpecial.Ravenous, CapeSpecial.Lament);
        break;
    }
  }
};
ChampionDrakath.HowManyTaunts = HowManyTaunts;
ChampionDrakath.prototype.HowManyTaunts = HowManyTaunts;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ChampionDrakath();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
