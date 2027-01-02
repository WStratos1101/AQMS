// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv3/DependenciesUltras/UltraPulse.cs

var UltraPulse = globalThis.UltraPulse = class UltraPulse {
  constructor() {
  }
  CurrentPulse(fightStart, pulseIntervalSec = 5) {
    return ((((DateTime.UtcNow - fightStart)).TotalSeconds / pulseIntervalSec));
  }
};
UltraPulse.CurrentPulse = (...__a) => __singleton("UltraPulse").CurrentPulse(...__a);

