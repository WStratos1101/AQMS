// Transpiled by AQMS Roslyn AST Transpiler from Other/WorldBoss/WorldBoss[Template].cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");

var KillWorldBoss = globalThis.KillWorldBoss = class KillWorldBoss {
  constructor() {
    this.Drops = ({});
    this.Map = "Map";
    this.Cell = "WB Cell";
    this.Pad = "WB Pad";
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(Bot) {
    Core.SetOptions(true);
    this.WorldBoss();
    Core.SetOptions(false);
  }
  WorldBoss() {
    Core.RegisterQuests(10702);
    Core.AddDrop(Array.from(this.Drops.Keys || []));
    for (const d of __iter(this.Drops)) {
      Core.FarmingLogger(d.Key, d.Value);
    }
    if (!(!(Core.BossClass) || String(Core.BossClass).trim().length === 0)) {
      Core.EquipClass(ClassType.Boss);
    } else {
      Bot.Log("BossClass is empty/unselected in CBO, we\u0027ll use the Solo class or if that\u0027s empty, the currently equipped class.");
      Core.EquipClass(ClassType.Solo);
    }
    (Bot.Events.ExtensionPacketReceived += this.Listener);
    (Bot.Options.AttackWithoutTarget = true);
    while ((!Bot.ShouldStop() && !(this.Drops || []).every((d => Core.CheckInventory(d.Key, d.Value))))) {
      if ((Bot.Map.Name() !== this.Map)) {
        Core.Join(this.Map);
      }
      if ((Bot.Player.Cell() !== this.Cell)) {
        Core.Jump(this.Cell, this.Pad);
      }
      Bot.Combat.Attack("*");
      Bot.Sleep(200);
      if ((this.Drops || []).every((d => Core.CheckInventory(d.Key, d.Value)))) {
        break;
      }
    }
    (Bot.Options.AttackWithoutTarget = false);
    (Bot.Events.ExtensionPacketReceived -= this.Listener);
  }
  Listener(packet) {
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
    let px = Bot.Player.X;
    let py = Bot.Player.Y;
    if ((String(zoneSet || "").toLowerCase() === String("A" || "").toLowerCase())) {
      if (((((px >= 550) && (px <= 678)) && (py >= 339)) && (py <= 465))) {
        return;
      }
      let randX = Random.Shared.Next(550, 678);
      let randY = Random.Shared.Next(339, 465);
      void (Task.Run((() => Bot.Player.WalkTo(randX, randY))));
      return;
    }
    if ((String(zoneSet || "").toLowerCase() === String("B" || "").toLowerCase())) {
      if (((((px >= 211) && (px <= 426)) && (py >= 359)) && (py <= 445))) {
        return;
      }
      let randX = Random.Shared.Next(211, 426);
      let randY = Random.Shared.Next(359, 445);
      void (Task.Run((() => Bot.Player.WalkTo(randX, randY))));
      return;
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new KillWorldBoss();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
