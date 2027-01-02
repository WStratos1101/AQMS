// Transpiled by AQMS Roslyn AST Transpiler from Prototypes/MoreSkullsBoss.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var MoreSkullsWorldBoss = globalThis.MoreSkullsWorldBoss = class MoreSkullsWorldBoss {
  constructor() {
    this.lastZoneChange = DateTime.MinValue;
    this.ZoneChangeCooldown = TimeSpan.FromSeconds(2);
    this.currentZone = "";
    this.Bot = Bot;
    this.Core = Core;
  }
  get moveTokenSource() { return __singleton("CancellationTokenSource"); }
  set moveTokenSource(_v) {}
  get zoneMovementTask() { return __singleton("Task"); }
  set zoneMovementTask(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  GetMaxPristineSkull() {
    let quest = Bot.Quests.EnsureLoad(10288);
    if ((quest == null)) {
      return 1;
    }
    let reward = ((quest.Rewards || []).find((r => (r.Name === "Pristine Skull"))) ?? null);
    return ((reward?.MaxStack) ?? 1);
  }
  ScriptMain(bot) {
    (Core.BankingBlackList.push("Pristine Skull"));
    Core.SetOptions(true);
    Core.OneTimeMessage("WARNING", "During the script, when it Does the zone bit, there will be a momentary Freeze (blame flash), dw about it itll continue", true, true);
    this.Setup(this.GetMaxPristineSkull());
    Core.SetOptions(false);
  }
  Setup(quant = null) {
    this.LichWar();
    if ((!Bot.Player.IsMember() && !Core.isSeasonalMapActive("MoreSkulls"))) {
      return;
    }
    let target = (quant ?? this.GetMaxPristineSkull());
    if (Core.CheckInventory("Pristine Skull", target)) {
      return;
    }
    Core.EquipClass(ClassType.Solo);
    (this.moveTokenSource = __singleton("CancellationTokenSource"));
    (Bot.Events.ExtensionPacketReceived += this.Fuckyou);
    Core.AddDrop("Pristine Skull");
    (Bot.Options.AttackWithoutTarget = true);
    Core.FarmingLogger("Pristine Skull", target);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Pristine Skull", target))) {
      Core.EnsureAccept((!Core.isCompletedBefore(10288) ? 10287 : (Core.IsMember ? 10289 : 10288)));
      while ((!Bot.ShouldStop() && !Bot.Player.Alive())) {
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
      if (Bot.Quests.CanCompleteFullCheck((!Core.isCompletedBefore(10288) ? 10287 : (Core.IsMember ? 10289 : 10288)))) {
        Core.EnsureComplete((!Core.isCompletedBefore(10288) ? 10287 : (Core.IsMember ? 10289 : 10288)));
      }
      Bot.Sleep(500);
    }
    ((__c => __c == null ? null : __c.Cancel())(this.moveTokenSource));
    ((__c => __c == null ? null : __c.Dispose())(this.moveTokenSource));
    (this.moveTokenSource = null);
    (Bot.Events.ExtensionPacketReceived -= this.Fuckyou);
    (Bot.Options.AttackWithoutTarget = false);
  }
  Fuckyou(packet) {
    if (((this.moveTokenSource?.IsCancellationRequested) ?? true)) {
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
    let zone = ((__c => __c == null ? null : ((__c => __c == null ? null : ((__c => __c == null ? null : String(__c || "").trim())(String(__c))))(__c.zoneSet)))(args));
    if (((!(zone) || String(zone).trim().length === 0) || (zone === this.currentZone))) {
      return;
    }
    if (((DateTime.Now - this.lastZoneChange) < this.ZoneChangeCooldown)) {
      return;
    }
    (this.currentZone = zone);
    (this.lastZoneChange = DateTime.Now);
    if ((this.zoneMovementTask != null)) {
      return;
    }
    let token = this.moveTokenSource.Token;
    (this.zoneMovementTask = Task.Run((() => { Task.Delay(Bot.Random.Next(500, 1500), token); let x = 0; let y = 0; switch (zone) {   case "A":     if (((((Bot.Player.Position.X >= 741) && (Bot.Player.Position.X <= 832)) && (Bot.Player.Position.Y >= 402)) && (Bot.Player.Position.Y <= 446))) {       return;     }     (x = Bot.Random.Next(741, 833));     (y = Bot.Random.Next(402, 447));     break;   case "B":     if (((((Bot.Player.Position.X >= 721) && (Bot.Player.Position.X <= 819)) && (Bot.Player.Position.Y >= 330)) && (Bot.Player.Position.Y <= 371))) {       return;     }     (x = Bot.Random.Next(721, 820));     (y = Bot.Random.Next(330, 372));     break;   default:     return; } if ((token.IsCancellationRequested || (((Bot.Player.Position.X === x) && (Bot.Player.Position.Y === y))))) {   return; } Bot.Player.WalkTo(x, y); Task.Delay(500, token);  }), token));
  }
  WaitForTrueAsync(condition, checkIntervalMs = 100, token = null) {
    while (!condition()) {
      if (((token?.IsCancellationRequested) === true)) {
        return;
      }
      Task.Delay(checkIntervalMs, (token ?? CancellationToken.None));
    }
  }
  LichWar() {
    this.Story.PreLoad(this);
    if (Core.isCompletedBefore(10287)) {
      return;
    }
    this.Adv.GearStore(true);
    Core.EquipClass(ClassType.Farm);
    if (!this.Story.QuestProgression(10284)) {
      Core.EnsureAcceptmultiple(10282, 10283);
      Core.KillMonster("lichwar", "r6", "Left", "*", "Grimskull War Medal", 5);
      Core.EnsureComplete(10282);
    }
    Core.EnsureAccept(10284);
    Core.HuntMonster("lichwar", "Noxus Giant", "Noxus Giant Slain", 5);
    Core.EnsureComplete(10284);
    Core.EnsureAccept(10281);
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("lichwar", "Rax-goreless", "Rax-goreless Defeated");
    Core.HuntMonster("lichwar", "Armadeddon", "Armadeddon Defeated");
    Core.EnsureComplete(10281);
    this.Adv.GearStore(true, true);
  }
  GetMonsterHP(monMapID) {
    try {
      let jsonData = Bot.Flash.Call("availableMonsters");
      if ((!(jsonData) || String(jsonData).trim().length === 0)) {
        return 0;
      }
      for (const mon of __iter(JArray.Parse(jsonData))) {
        if ((((__c => __c == null ? null : ((__c => __c == null ? null : String(__c))(__c["MonMapID"])))(mon)) === monMapID)) {
          return (((__c => __c == null ? null : __c.ToObject())(mon["intHP"])) ?? 0);
        }
      }
    } catch (_err) {
      Core.Logger(`Failed to get HP for monster with MapID ${monMapID}. Returning 0.`);
      return 0;
    }
    return 0;
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MoreSkullsWorldBoss();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
