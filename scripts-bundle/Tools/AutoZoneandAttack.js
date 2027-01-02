// Transpiled by AQMS Roslyn AST Transpiler from Tools/AutoZoneandAttack.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var PickYourBoss = globalThis.PickYourBoss = { None: 0, NightmareCarnax: 1, UltraDage: 2, MoreSkulls: 3 };
var AAWithMove = globalThis.AAWithMove = class AAWithMove {
  constructor() {
    this.OptionsStorage = "AutoZoneandAttack";
    this.DontPreconfigure = true;
    this.Options = [({}), ({}), CoreBots.Instance.SkipOptions];
    this.currentZone = "";
    this.lastMove = DateTime.MinValue;
    this.moveCooldown = TimeSpan.FromSeconds(2);
    this.Bot = Bot;
    this.Core = Core;
  }
  get darkCarnaxCts() { return __singleton("CancellationTokenSource"); }
  set darkCarnaxCts(_v) {}
  get moveTask() { return __singleton("Task"); }
  set moveTask(_v) {}
  get ultraDageCts() { return __singleton("CancellationTokenSource"); }
  set ultraDageCts(_v) {}
  get moreSkullsCts() { return __singleton("CancellationTokenSource"); }
  set moreSkullsCts(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions(true);
    this.AutoMove();
    Core.SetOptions(false);
  }
  AutoMove() {
    let boss = Bot.Config.Get("PickYourBoss");
    let AttemptSoloNMCarnax = Bot.Config.Get("AttemptSoloNMCarnax");
    switch (boss) {
      case PickYourBoss.NightmareCarnax:
        this.FarmDarkCarnax(AttemptSoloNMCarnax);
        break;
      case PickYourBoss.UltraDage:
        this.FarmUltraDage();
        break;
      case PickYourBoss.MoreSkulls:
        this.SetupMoreSkulls();
        break;
      default:
        break;
    }
  }
  FarmDarkCarnax(attemptSolo) {
    (this.darkCarnaxCts = []);
    Core.AddDrop("Synthetic Viscera");
    Core.Jump("Boss", "Left");
    Bot.Player.SetSpawnPoint();
    Core.RegisterQuests(8872);
    (Bot.Options.AttackWithoutTarget = true);
    (Bot.Events.RunToArea += this.MoveNightmareCarnax);
    if (attemptSolo) {
      if (Core.CheckInventory("Dragon of Time")) {
        Core.Equip("Dragon of Time");
        Bot.Skills.StartAdvanced("3|2|4|2|1|2", 250, SkillUseMode.WaitForCooldown);
      } else {
        if (Core.CheckInventory("Healer (Rare)")) {
          Bot.Skills.StartAdvanced("Healer (Rare)", true, ClassUseMode.Base);
        } else {
          if (Core.CheckInventory("Healer")) {
            Bot.Skills.StartAdvanced("Healer", true, ClassUseMode.Base);
          } else {
            Core.EquipClass(ClassType.Solo);
          }
        }
      }
      this.Adv.GearStore(true);
      this.Adv.EnhanceEquipped(EnhancementType.Healer, WeaponSpecial.Elysium);
    }
    while (!Bot.ShouldStop()) {
      while ((!Bot.ShouldStop() && !Bot.Player.Alive())) {
        Bot.Sleep(1000);
      }
      if ((Bot.Map.Name() !== "DarkCarnax")) {
        Core.Join("DarkCarnax", "Boss", "Right");
      }
      if ((Bot.Player.Cell() !== "Boss")) {
        Core.Jump("Boss", "Right");
      }
      if (!Bot.Player.HasTarget) {
        Bot.Combat.Attack("*");
      } else {
        Bot.Wait.ForMonsterDeath();
        Bot.Combat.CancelTarget();
      }
    }
    this.darkCarnaxCts.Cancel();
    this.darkCarnaxCts.Dispose();
    (this.darkCarnaxCts = null);
    (Bot.Events.RunToArea -= this.MoveNightmareCarnax);
    Core.CancelRegisteredQuests();
    (Bot.Options.AttackWithoutTarget = false);
    this.Adv.GearStore(true, true);
  }
  MoveNightmareCarnax(zone) {
    if (((this.darkCarnaxCts == null) || this.darkCarnaxCts.IsCancellationRequested)) {
      return;
    }
    let zoneLower = String(zone || "").toLowerCase();
    if ((zoneLower === this.currentZone)) {
      return;
    }
    if (((DateTime.Now - this.lastMove) < this.moveCooldown)) {
      return;
    }
    if ((this.moveTask != null)) {
      return;
    }
    (this.currentZone = zoneLower);
    (this.lastMove = DateTime.Now);
    let token = this.darkCarnaxCts.Token;
    (this.moveTask = Task.Run((() => { try {   Task.Delay(300, token);   let y = Bot.Random.Next(380, 475);   let x = ((zoneLower === "a") ? Bot.Random.Next(600, 931) : ((zoneLower === "b") ? Bot.Random.Next(25, 326) : Bot.Random.Next(325, 601)));   if (!token.IsCancellationRequested) {     Bot.Player.WalkTo(x, y);   }   Task.Delay(2500, token); } catch (_err) { }  }), token));
  }
  FarmUltraDage() {
    (this.ultraDageCts = []);
    Core.AddDrop("Dage the Evil Insignia");
    Core.Jump("Boss", "Right");
    Bot.Player.SetSpawnPoint();
    (Bot.Events.RunToArea += this.MoveUltraDage);
    (Bot.Options.AttackWithoutTarget = true);
    while (!Bot.ShouldStop()) {
      while ((!Bot.ShouldStop() && !Bot.Player.Alive())) {
        Bot.Sleep(1000);
      }
      if ((Bot.Map.Name() !== "UltraDage")) {
        Core.Join("UltraDage", "Boss", "Right");
      }
      if ((Bot.Player.Cell() !== "Boss")) {
        Core.Jump("Boss", "Right");
      }
      if (!Bot.Player.HasTarget) {
        Bot.Combat.Attack("*");
      } else {
        Bot.Wait.ForMonsterDeath();
        Bot.Combat.CancelTarget();
      }
    }
    this.ultraDageCts.Cancel();
    this.ultraDageCts.Dispose();
    (this.ultraDageCts = null);
    (Bot.Events.RunToArea -= this.MoveUltraDage);
    (Bot.Options.AttackWithoutTarget = false);
  }
  MoveUltraDage(zone) {
    if (((this.ultraDageCts == null) || this.ultraDageCts.IsCancellationRequested)) {
      return;
    }
    let zoneLower = String(zone || "").toLowerCase();
    if ((zoneLower === this.currentZone)) {
      return;
    }
    if (((DateTime.Now - this.lastMove) < this.moveCooldown)) {
      return;
    }
    if ((this.moveTask != null)) {
      return;
    }
    (this.currentZone = zoneLower);
    (this.lastMove = DateTime.Now);
    let token = this.ultraDageCts.Token;
    (this.moveTask = Task.Run((() => { try {   Task.Delay(300, token);   let y = ((zoneLower === "a") ? Bot.Random.Next(400, 410) : ((zoneLower === "b") ? Bot.Random.Next(410, 415) : Bot.Random.Next(300, 420)));   let x = ((zoneLower === "a") ? Bot.Random.Next(40, 175) : ((zoneLower === "b") ? Bot.Random.Next(760, 930) : Bot.Random.Next(480, 500)));   if (!token.IsCancellationRequested) {     Bot.Player.WalkTo(x, y);   }   Task.Delay(2500, token); } catch (_err) { }  }), token));
  }
  SetupMoreSkulls() {
    (this.moreSkullsCts = []);
    (Bot.Events.ExtensionPacketReceived += this.Fuckyou);
    Core.AddDrop("Pristine Skull");
    if (Core.isCompletedBefore(10288)) {
      Core.RegisterQuests(10288);
    }
    (Bot.Options.AttackWithoutTarget = true);
    while (!Bot.ShouldStop()) {
      while ((!Bot.ShouldStop() && !Bot.Player.Alive())) {
        Bot.Sleep(1000);
      }
      if ((Bot.Map.Name() !== "MoreSkulls")) {
        Core.Join("MoreSkulls", "r2", "Left");
      }
      if ((Bot.Player.Cell() !== "r2")) {
        Core.Jump("r2");
      }
      if (!Bot.Player.HasTarget) {
        Bot.Combat.Attack("*");
      } else {
        Bot.Wait.ForMonsterDeath();
        Bot.Combat.CancelTarget();
      }
      Bot.Sleep(500);
    }
    this.moreSkullsCts.Cancel();
    this.moreSkullsCts.Dispose();
    (this.moreSkullsCts = null);
    (Bot.Events.ExtensionPacketReceived -= this.Fuckyou);
    (Bot.Options.AttackWithoutTarget = false);
  }
  Fuckyou(packet) {
    if (((this.moreSkullsCts == null) || this.moreSkullsCts.IsCancellationRequested)) {
      return;
    }
    let type = (packet["params"]?.type);
    if ((type !== "json")) {
      return;
    }
    let data = (packet["params"]?.dataObj);
    let cmd = ((__c => __c == null ? null : ((__c => __c == null ? null : String(__c))(__c.cmd)))(data));
    if ((cmd !== "event")) {
      return;
    }
    let args = (data?.args);
    if ((args == null)) {
      return;
    }
    let zone = ((__c => __c == null ? null : ((__c => __c == null ? null : String(__c || "").trim())(String(__c))))(args.zoneSet));
    if ((!(zone) || String(zone).trim().length === 0)) {
      return;
    }
    if ((zone === this.currentZone)) {
      return;
    }
    if (((DateTime.Now - this.lastMove) < this.moveCooldown)) {
      return;
    }
    if ((this.moveTask != null)) {
      return;
    }
    (this.currentZone = zone);
    (this.lastMove = DateTime.Now);
    let token = this.moreSkullsCts.Token;
    (this.moveTask = Task.Run((() => { try {   Task.Delay(300, token);   let x = 0;   let y = 0;   switch (String(zone || "").toUpperCase()) {     case "A":       if (((((Bot.Player.Position.X >= 685) && (Bot.Player.Position.X <= 869)) && (Bot.Player.Position.Y >= 400)) && (Bot.Player.Position.Y <= 409))) {         return;       }       (x = Bot.Random.Next(685, 870));       (y = Bot.Random.Next(400, 410));       break;     case "B":       if (((((Bot.Player.Position.X >= 646) && (Bot.Player.Position.X <= 861)) && (Bot.Player.Position.Y >= 333)) && (Bot.Player.Position.Y <= 367))) {         return;       }       (x = Bot.Random.Next(646, 862));       (y = Bot.Random.Next(333, 368));       break;     default:       return;   }   if (!token.IsCancellationRequested) {     Bot.Player.WalkTo(x, y, 8);   } } catch (_err) { }  }), token));
  }
};
AAWithMove.PickYourBoss = PickYourBoss;
AAWithMove.prototype.PickYourBoss = PickYourBoss;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AAWithMove();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
