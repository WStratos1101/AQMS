// Transpiled by AQMS Roslyn AST Transpiler from Ultras/UltraSpeaker.cs
if (typeof Include === "function") Include("Ultras/CoreEngine.js");
if (typeof Include === "function") Include("Ultras/CoreUltra.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");

var SpeakerComp = globalThis.SpeakerComp = { Unselected: 0, Fast: 1, Safe: 2, SafeV2: 3 };
var UltraSpeaker = globalThis.UltraSpeaker = class UltraSpeaker {
  constructor() {
    this.className = null;
    this.DontPreconfigure = true;
    this.OptionsStorage = "UltraSpeaker";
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
  ScriptMain(bot) {
    if ((((Bot.Config != null) && (Bot.Config.Options || []).includes(this.C.SkipOptions)) && !Bot.Config.Get(this.C.SkipOptions))) {
      Bot.Config.Configure();
    }
    this.C.Logger("This script uses the \u0060corner spam taunt method.. and works ^_^");
    (this.className = ((__c => __c == null ? null : ((__c => __c == null ? null : String(__c || "").toLowerCase())(__c.Name)))(Bot.Player.CurrentClass)));
    Core.Boot();
    this.Prep();
    this.Kill();
    this.C.SetOptions(false);
  }
  Prep() {
    let comp = Bot.Config.Get("DoEquipClasses");
    if ((comp !== SpeakerComp.Unselected)) {
      let classes = ((comp === SpeakerComp.Fast) ? ["ArchPaladin", "Legion Revenant", "Quantum Chronomancer", "Lord of Order"] : ((comp === SpeakerComp.Safe) ? ["Legion Revenant", "ArchPaladin", "Lord of Order", "Verus DoomKnight"] : ((comp === SpeakerComp.SafeV2) ? ["Legion Revenant", "ArchPaladin", "Lord of Order", "StoneCrusher"] : ["ArchPaladin", "Legion Revenant", "Lord of Order", "Verus DoomKnight"])));
      this.Ultra.EquipClassSync(classes, 4, "speaker_class.sync");
    }
    if (Bot.Config.Get("DoEnh")) {
      this.DoEnh();
    }
    this.Ultra.UseAlchemyPotions(this.Ultra.GetBestTonicPotion(), this.Ultra.GetBestElixirPotion());
    this.Ultra.GetScrollOfEnrage();
  }
  Kill() {
    if (!Bot.Quests.IsUnlocked(9173)) {
      Bot.Log("Ultra Quest isn\u0027t unlocked, we\u0027ll fakeunlock it so you can atleast get the quest drop");
    }
    let syncPath = this.Ultra.ResolveSyncPath("UltraItemCheck.sync");
    this.Ultra.ClearSyncFile(syncPath);
    Bot.Sleep(2500);
    (Bot.Options.DisableCollisions = true);
    this.C.EnsureAccept(9173);
    this.C.AddDrop("The First Speaker Silenced");
    if (!Bot.Quests.IsUnlocked(9173)) {
      Bot.Quests.UpdateQuest(9125);
    }
    Core.Join("ultraspeaker");
    this.Ultra.WaitForArmy(3, "ultra_speaker.sync");
    Core.ChooseBestCell("The First Speaker");
    Core.EnableSkills();
    while (!Bot.ShouldStop()) {
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        continue;
      }
      let allComplete = this.Ultra.CheckArmyProgressBool((() => Bot.Inventory.Contains("The First Speaker Silenced", 1)), syncPath);
      if (allComplete) {
        this.C.Jump("Enter", "Spawn");
        this.C.Logger("All players finished farm.");
        if (Bot.Quests.IsDailyComplete(9173)) {
          this.C.Logger("Weekly already complete, try again Friday morning");
          if (Bot.Config.Get("DoEnh")) {
            return;
          }
        } else {
          this.C.EnsureComplete(9173);
        }
        if (Bot.Config.Get("DoEnh")) {
          this.Adv.GearStore(true, true);
        }
        break;
      }
      if ((Bot.Self.Auras || []).some((a => (a.Name === "Stasis")))) {
        Core.DisableSkills();
        Bot.Wait.ForTrue((() => (Bot.Self.Auras || []).some((a => (a.Name === "Stasis")))), 20);
        Core.EnableSkills();
        continue;
      }
      if (((Bot.Player?.Cell) === "Boss")) {
        let minX = 0;
        let maxX = 100;
        let minY = 485;
        let maxY = 500;
        let isInBox = ((((Bot.Player.Position.X >= minX) && (Bot.Player.Position.X <= maxX)) && (Bot.Player.Position.Y >= minY)) && (Bot.Player.Position.Y <= maxY));
        if (!isInBox) {
          let rand = new Random();
          let randomX = rand.Next(minX, (maxX + 1));
          let randomY = rand.Next(minY, (maxY + 1));
          Bot.Player.WalkTo(randomX, randomY);
          Bot.Sleep(500);
        }
      }
      if ((Bot.Monsters.CurrentMonsters || []).some((m => ((m.Name === "The First Speaker") && m.Alive)))) {
        Bot.Combat.Attack("The First Speaker");
        if ((!(Bot.Target.Auras || []).some((a => (a.Name === "Focus"))) && Bot.Skills.CanUseSkill(5))) {
          Bot.Skills.UseSkill(5);
        }
      }
      Bot.Sleep(500);
    }
  }
  DoEnh() {
    let className = ((Bot.Player.CurrentClass?.Name) ?? "");
    if ((!(className) || String(className).trim().length === 0)) {
      return;
    }
    switch (String(className || "").toLowerCase()) {
      case "chrono shadowslayer":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, WeaponSpecial.Valiance, CapeSpecial.Penitence);
        break;
      case "legion revenant":
        this.Adv.EnhanceEquipped(EnhancementType.Wizard, WeaponSpecial.Arcanas_Concerto, CapeSpecial.Vainglory);
        break;
      case "archpaladin":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, WeaponSpecial.Valiance, CapeSpecial.Lament);
        break;
      case "lord of order":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, WeaponSpecial.Valiance, CapeSpecial.Penitence);
        break;
      case "quantum chronomancer":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, WeaponSpecial.Praxis, CapeSpecial.Penitence);
        break;
      case "verus doomknight":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Anima, WeaponSpecial.Ravenous, CapeSpecial.Vainglory);
        break;
      case "sentinel":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Anima, WeaponSpecial.Ravenous, CapeSpecial.Penitence);
        break;
      case "archfiend":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, WeaponSpecial.Ravenous, CapeSpecial.Penitence);
        break;
      case "king\u0027s echo":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Examen, WeaponSpecial.Ravenous, CapeSpecial.Vainglory);
        break;
      case "void highlord":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Anima, WeaponSpecial.Ravenous, CapeSpecial.Vainglory);
        break;
    }
  }
};
UltraSpeaker.SpeakerComp = SpeakerComp;
UltraSpeaker.prototype.SpeakerComp = SpeakerComp;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UltraSpeaker();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
