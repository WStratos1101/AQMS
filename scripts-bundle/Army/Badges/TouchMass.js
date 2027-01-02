// Transpiled by AQMS Roslyn AST Transpiler from Army/Badges/TouchMass.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Army/CoreArmyLite.js");
if (typeof Include === "function") Include("Ultrasv3/Entwined Eclipse/CoreEngine.js");
if (typeof Include === "function") Include("Ultrasv3/Entwined Eclipse/CoreUltra.js");

var TouchMass = globalThis.TouchMass = class TouchMass {
  constructor() {
    this.OptionsStorage = "Starfield Badge";
    this.DontPreconfigure = true;
    this.Options = [this.sArmy.player1, this.sArmy.player2, this.sArmy.player3, this.sArmy.player4, this.sArmy.player5, this.sArmy.packetDelay, CoreBots.Instance.SkipOptions];
    this.badge = "Touch Mass";
    this.Bot = Bot;
    this.C = Core;
    this.sCore = Core;
  }
  get Core() { return __singleton("CoreEngine"); }
  set Core(_v) {}
  get Ultra() { return __singleton("CoreUltra"); }
  set Ultra(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  get Army() { return __singleton("CoreArmyLite"); }
  set Army(_v) {}
  get sArmy() { return __singleton("CoreArmyLite"); }
  set sArmy(_v) {}
  ScriptMain(bot) {
    this.C.SetOptions(true);
    this.SetAdditonOptions();
    this.StupidQuest();
    this.C.SetOptions(false);
  }
  StupidQuest() {
    if (this.C.HasWebBadge(this.badge)) {
      this.C.Logger(`Already have the ${this.badge} badge`);
      return;
    }
    if ((this.sArmy.Players().length <= 0)) {
      this.C.Logger("Players empty, please add players to the options ( scripts botton \u003E edit scripts option \u003E insert account names exactly as is)");
      return;
    }
    this.C.EquipClass(ClassType.Farm);
    let map = "starfield";
    let syncPath = this.Ultra.ResolveSyncPath("UltraItemCheck.sync");
    Bot.Sleep(2500);
    this.C.Logger(`Players in Army: ${this.sArmy.Players().length}`);
    (this.C.PrivateRooms = true);
    (this.C.PrivateRoomNumber = this.Army.getRoomNr());
    this.C.Logger("Setting Additional options to try and mitigate some lag.");
    this.C.AddDrop(86808);
    this.C.EnsureAccept(9818);
    Core.Join(map);
    this.C.Jump("r3", "Left");
    if ((this.sArmy.Players().length > 1)) {
      this.Ultra.WaitForArmy((this.sArmy.Players().length - 1), "StupidQuest.sync");
    }
    Bot.Player.SetSpawnPoint();
    Bot.Sleep(1500);
    (Bot.Options.AggroMonsters = true);
    while (!Bot.ShouldStop()) {
      if (this.Ultra.CheckArmyProgressBool((() => this.C.HasWebBadge(this.badge)), syncPath)) {
        (Bot.Options.AggroMonsters = false);
        this.C.Jump("Enter", "Spawn");
        this.C.Logger("All players finished farm.");
        break;
      }
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        continue;
      }
      Bot.Combat.Attack("*");
      Bot.Sleep(500);
    }
  }
  SetAdditonOptions() {
    this.C.Logger("Enabling LagKiller");
    Bot.Options.LagKiller(true);
    this.C.Sleep();
    this.C.Logger("Setting FPS to 10");
    (Bot.Options.SetFPS = 10);
    this.C.Sleep();
    this.C.Logger("Setting Custom Name to \u0027AE made this quest for botters\u0027");
    (Bot.Options.CustomName = "AE made this quest for botters");
    (Bot.Options.CustomGuild = `🖕`);
    this.C.Sleep();
    this.C.Logger("Accepting AC Drops");
    (Bot.Options.AcceptACDrops = true);
    this.C.Sleep();
    this.C.Logger("Freezing monster positions");
    (Bot.Lite.FreezeMonsterPosition = true);
    this.C.Sleep();
    this.C.Logger("Enabling Custom Drops UI");
    (Bot.Lite.CustomDropsUI = true);
    this.C.Sleep();
    this.C.Logger("Disabling Red Warning");
    (Bot.Lite.DisableRedWarning = true);
    this.C.Sleep();
    this.C.Logger("Disabling Self Animation");
    (Bot.Lite.DisableSelfAnimation = true);
    this.C.Sleep();
    this.C.Logger("Disabling Skill Animation");
    (Bot.Lite.DisableSkillAnimation = true);
    this.C.Sleep();
    this.C.Logger("Disabling Weapon Animation");
    (Bot.Lite.DisableWeaponAnimation = true);
    this.C.Sleep();
    this.C.Logger("Disabling Monster Animation");
    (Bot.Lite.DisableMonsterAnimation = true);
    this.C.Sleep();
    this.C.Logger("Disabling Damage Strobe");
    (Bot.Lite.DisableDamageStrobe = true);
    this.C.Sleep();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TouchMass();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
