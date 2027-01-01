// Transpiled by AQMS Roslyn AST Transpiler from Custom/Ultrav4/DependenciesUltras/UltraAsync.cs
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraPulse.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreEnginev3.js");
if (typeof Include === "function") Include("Custom/Ultrav4/DependenciesUltras/CoreUltrav3.js");

var UltraAsync = globalThis.UltraAsync = class UltraAsync {
  constructor() {
  }
  SetFightTime(C, syncPath) {
    let now = DateTime.UtcNow;
    File.WriteAllText(syncPath, String(now.Ticks));
    C.Logger(`[FightTime] Primary set fight start: ${now} UTC`);
    return now;
  }
  GetFightTime(ultra, C, syncPath, timeoutSecs = 60) {
    let ticks = null;
    C.Logger(`[FightTime] Waiting for Primary to set fight start (timeout: ${timeoutSecs}s)...`);
    let start = DateTime.UtcNow;
    while ((((DateTime.UtcNow - start)).TotalSeconds < timeoutSecs)) {
      let lines = ultra.ReadLines(syncPath);
      if ((((lines.length > 0) && long.TryParse(lines[0], null)) && (ticks > 0))) {
        let time = ({});
        let ageSecs = ((DateTime.UtcNow - time)).TotalSeconds;
        if ((ageSecs > 10)) {
          C.Logger(`[FightTime] Skipping stale timestamp (${ageSecs}s old) — waiting for fresh write...`);
          Thread.Sleep(500);
          continue;
        }
        C.Logger(`[FightTime] Read fight start: ${time} UTC`);
        return time;
      }
      Thread.Sleep(500);
    }
    C.Logger("[FightTime] TIMEOUT \u2014 Primary never set fight time. Falling back to UtcNow.");
    return DateTime.UtcNow;
  }
  StartTauntLoop(bot, C, engine, fightStart, taunterIndex, taunterCount = 2, shouldSkipTaunt = null, pulseIntervalSec = 5, cancellationToken = null) {
    let t = __singleton("Thread");
    (t.IsBackground = true);
    t.Start();
  }
  TauntPulseLoop(bot, C, engine, fightStart, taunterIndex, taunterCount, shouldSkipTaunt = null, pulseIntervalSec = 5, cancellationToken = null) {
    let lastPulse = -1;
    let label = this.GetTaunterLabel(taunterIndex);
    let firstPulseSec = (taunterIndex * pulseIntervalSec);
    let intervalSec = (taunterCount * pulseIntervalSec);
    C.Logger(`[${label}] Pulse taunt loop started. Fires every ${intervalSec}s (first at t=${firstPulseSec}s, interval=${pulseIntervalSec}s).${(((shouldSkipTaunt != null) ? " Skip condition enabled." : ""))}`);
    while ((!bot.ShouldExit && !cancellationToken.IsCancellationRequested)) {
      if (!bot.Player.Alive) {
        Thread.Sleep(500);
        continue;
      }
      let currentPulse = UltraPulse.CurrentPulse(fightStart, pulseIntervalSec);
      if ((currentPulse !== lastPulse)) {
        (lastPulse = currentPulse);
        if (((currentPulse % taunterCount) === taunterIndex)) {
          if (((shouldSkipTaunt != null) && shouldSkipTaunt())) {
            let elapsed = ((DateTime.UtcNow - fightStart)).TotalSeconds;
            C.Logger(`[${label}] Pulse ${currentPulse} at t=${elapsed}s — SKIPPED (skip condition met).`);
            continue;
          }
          let elapsed2 = ((DateTime.UtcNow - fightStart)).TotalSeconds;
          C.Logger(`[${label}] Pulse ${currentPulse} — taunting at t=${elapsed2}s.`);
          this.TauntPresses(bot, C, engine, cancellationToken);
        }
      }
      Thread.Sleep(250);
    }
  }
  GetTaunterLabel(index) {
    return ((index === 0) ? "Primary" : ((index === 1) ? "Secondary" : ((index === 2) ? "Tertiary" : ((index === 3) ? "Quaternary" : `Taunter-${index}`))));
  }
  TauntPresses(bot, C, engine, cancellationToken = null) {
    let start = DateTime.UtcNow;
    C.Logger("[Taunt] Starting 60 presses...");
    let pressed = 0;
    for (let i = 0; (((i < 60) && !bot.ShouldExit) && !cancellationToken.IsCancellationRequested); i++) {
      if (!bot.Player.Alive) {
        C.Logger("[Taunt] Died during taunt \u2014 aborting.");
        return;
      }
      if (cancellationToken.IsCancellationRequested) {
        C.Logger("[Taunt] Cancellation requested \u2014 aborting presses.");
        return;
      }
      engine.Cast(5);
      pressed++;
      let nextPressMs = (((DateTime.UtcNow - start)).TotalMilliseconds + 50);
      while (((((DateTime.UtcNow - start)).TotalMilliseconds < nextPressMs) && !cancellationToken.IsCancellationRequested)) {
        Thread.SpinWait(10);
      }
    }
    let took = ((DateTime.UtcNow - start)).TotalSeconds;
    C.Logger(`[Taunt] Done — ${pressed} presses in ${took}s.`);
  }
  PrimaryTauntLoopAsync(bot, C, engine, fightStart, taunterCount = 2, pulseIntervalSec = 5) {
    return Task.Run((() => this.TauntPulseLoop(bot, C, engine, fightStart, 0, taunterCount, null, pulseIntervalSec)));
  }
  SecondaryTauntLoopAsync(bot, C, engine, fightStart, taunterCount = 2, pulseIntervalSec = 5) {
    return Task.Run((() => this.TauntPulseLoop(bot, C, engine, fightStart, 1, taunterCount, null, pulseIntervalSec)));
  }
  TertiaryTauntLoopAsync(bot, C, engine, fightStart, taunterCount = 3, pulseIntervalSec = 5) {
    return Task.Run((() => this.TauntPulseLoop(bot, C, engine, fightStart, 2, taunterCount, null, pulseIntervalSec)));
  }
  QuaternaryTauntLoopAsync(bot, C, engine, fightStart, taunterCount = 4, pulseIntervalSec = 5) {
    return Task.Run((() => this.TauntPulseLoop(bot, C, engine, fightStart, 3, taunterCount, null, pulseIntervalSec)));
  }
  TauntAsync(bot, C, engine) {
    return Task.Run((() => this.TauntPresses(bot, C, engine)));
  }
};
UltraAsync.SetFightTime = (...__a) => __singleton("UltraAsync").SetFightTime(...__a);
UltraAsync.GetFightTime = (...__a) => __singleton("UltraAsync").GetFightTime(...__a);
UltraAsync.StartTauntLoop = (...__a) => __singleton("UltraAsync").StartTauntLoop(...__a);
UltraAsync.TauntPulseLoop = (...__a) => __singleton("UltraAsync").TauntPulseLoop(...__a);
UltraAsync.GetTaunterLabel = (...__a) => __singleton("UltraAsync").GetTaunterLabel(...__a);
UltraAsync.TauntPresses = (...__a) => __singleton("UltraAsync").TauntPresses(...__a);
UltraAsync.PrimaryTauntLoopAsync = (...__a) => __singleton("UltraAsync").PrimaryTauntLoopAsync(...__a);
UltraAsync.SecondaryTauntLoopAsync = (...__a) => __singleton("UltraAsync").SecondaryTauntLoopAsync(...__a);
UltraAsync.TertiaryTauntLoopAsync = (...__a) => __singleton("UltraAsync").TertiaryTauntLoopAsync(...__a);
UltraAsync.QuaternaryTauntLoopAsync = (...__a) => __singleton("UltraAsync").QuaternaryTauntLoopAsync(...__a);
UltraAsync.TauntAsync = (...__a) => __singleton("UltraAsync").TauntAsync(...__a);

