// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv3/DependenciesUltras/UltraCounterAttack.cs

var UltraCounterAttack = globalThis.UltraCounterAttack = class UltraCounterAttack {
  constructor() {
    this._enabled = false;
    this._counterActive = false;
    this._savedTarget = null;
    this._timerCts = null;
    this.Bot = Bot;
    this.C = Core;
  }
  get _timerCts() { return __singleton("CancellationTokenSource"); }
  set _timerCts(_v) {}
  get IsEnabled() { return this._enabled; }
  set IsEnabled(_v) {}
  get IsActive() { return this._counterActive; }
  set IsActive(_v) {}
  Enable() {
    if (this._enabled) {
      return;
    }
    (this._enabled = true);
    (this._counterActive = false);
    (this._savedTarget = null);
    (this._timerCts = null);
    (Bot.Events.ExtensionPacketReceived += this.OnExtensionPacket);
    this.C.Logger("[UltraCounterAttack] Enabled.");
  }
  Disable() {
    if (!this._enabled) {
      return;
    }
    (this._enabled = false);
    (this._counterActive = false);
    (this._savedTarget = null);
    ((__c => __c == null ? null : __c.Cancel())(this._timerCts));
    (this._timerCts = null);
    (Bot.Events.ExtensionPacketReceived -= this.OnExtensionPacket);
    (Bot.Combat.StopAttacking = false);
    this.C.Logger("[UltraCounterAttack] Disabled.");
  }
  OnExtensionPacket(packet) {
    try {
      let auraNow = ((((Bot.Player?.Alive) === true) && Bot.Player.HasTarget) && (((__c => __c == null ? null : ((__c => __c == null ? null : (__c || []).some((a => ((a != null) && (a.Name === "Counter Attack")))))(__c.Auras)))(Bot.Target)) === true));
      if ((auraNow && !this._counterActive)) {
        this.StartCounterAttackTimer("aura");
      } else {
        if ((!auraNow && this._counterActive)) {
          (this._counterActive = false);
        }
      }
    } catch (_err) {
    }
  }
  StartCounterAttackTimer(source) {
    (this._counterActive = true);
    (this._savedTarget = (Bot.Player.Target?.Name));
    (Bot.Combat.StopAttacking = true);
    this.C.Logger(`[UltraCounterAttack] Counter Attack aura detected (${source}) — stopping attacks for 4s.`);
    ((__c => __c == null ? null : __c.Cancel())(this._timerCts));
    (this._timerCts = []);
    let token = this._timerCts.Token;
    void (Task.Run((() => { try {   Task.Delay(4000, token); } catch (_err) {   return; } if (token.IsCancellationRequested) {   return; } (this._timerCts = null); (Bot.Combat.StopAttacking = false); if (!(!(this._savedTarget) || String(this._savedTarget).trim().length === 0)) {   Bot.Combat.Attack(this._savedTarget); } (this._savedTarget = null); this.C.Logger("[UltraCounterAttack] Counter Attack window expired \u2014 resuming attacks.");  })));
  }
};
UltraCounterAttack.Enable = (...__a) => __singleton("UltraCounterAttack").Enable(...__a);
UltraCounterAttack.Disable = (...__a) => __singleton("UltraCounterAttack").Disable(...__a);
UltraCounterAttack.OnExtensionPacket = (...__a) => __singleton("UltraCounterAttack").OnExtensionPacket(...__a);
UltraCounterAttack.StartCounterAttackTimer = (...__a) => __singleton("UltraCounterAttack").StartCounterAttackTimer(...__a);

