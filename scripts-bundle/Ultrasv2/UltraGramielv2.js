// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv2/UltraGramielv2.cs
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreEnginev3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreUltrav3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraPotions.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraGeneral.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraEnhancements.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");

var UltraGramielv2 = globalThis.UltraGramielv2 = class UltraGramielv2 {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "UltraGramiel-v2";
    this.crystalMapId = 2;
    this.isT1Taunter = false;
    this.isTaunter = false;
    this.fightStartTime = DateTime.MinValue;
    this.gramielFightStartTime = DateTime.MinValue;
    this.lastCrystalTauntTime = DateTime.MinValue;
    this.lastGramielTauntTime = DateTime.MinValue;
    this.CrystalTauntCycleSeconds = 28;
    this.CrystalTauntWindowSeconds = 14;
    this.GramielTauntIntervalSeconds = 12;
    this.GramielTauntWindowSeconds = 3;
    this.crystalTauntOffsetSeconds = 0;
    this.gramielTauntOffsetSeconds = 0;
    this.tauntCounter = 0;
    this.lastTauntWarningTime = DateTime.MinValue;
    this.shouldExecuteTaunt = false;
    this.timerPrimedByChat = false;
    this.nextWarningTime = DateTime.MinValue;
    this.ChatWarningIntervalSeconds = 14;
    this.Options = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), CoreBots.Instance.SkipOptions];
    this.C = Core;
    this.Bot = Bot;
  }
  get _tauntSignal() { return __singleton("ManualResetEventSlim"); }
  set _tauntSignal(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Core() { return __singleton("CoreEnginev3"); }
  set Core(_v) {}
  get Ultra() { return __singleton("CoreUltrav3"); }
  set Ultra(_v) {}
  get Pots() { return __singleton("UltraPotions"); }
  set Pots(_v) {}
  get Enh() { return __singleton("UltraEnhancements"); }
  set Enh(_v) {}
  IsTaunter() {
    return this.isTaunter;
  }
  ScriptMain(bot) {
    this.C.Logger("Ultra Gramiel loaded.");
    this.C.SetOptions();
    Core.Boot();
    try {
      (Bot.Events.ExtensionPacketReceived += this.GramielMessageListener);
      try {
        this.Prep();
        this.Fight();
      } finally {
        (Bot.Events.ExtensionPacketReceived -= this.GramielMessageListener);
      }
    } finally {
      Core.DisableSkills();
      this.C.SetOptions(false);
      Bot.StopSync();
    }
  }
  ApplyTaunterClasses() {
    let leftT1Class = String(((Bot.Config.Get("LeftCrystalT1") ?? "")) || "").trim();
    let rightT1Class = String(((Bot.Config.Get("RightCrystalT1") ?? "")) || "").trim();
    let leftT2Class = String(((Bot.Config.Get("LeftCrystalT2") ?? "")) || "").trim();
    let rightT2Class = String(((Bot.Config.Get("RightCrystalT2") ?? "")) || "").trim();
    let className = ((Bot.Player.CurrentClass?.Name) ?? "");
    if (className.Equals(leftT1Class, StringComparison.OrdinalIgnoreCase)) {
      (this.crystalMapId = 2);
      (this.isTaunter = true);
      (this.isT1Taunter = true);
      (this.crystalTauntOffsetSeconds = 0);
      (this.gramielTauntOffsetSeconds = 0);
      this.C.Logger(`Assigned to taunt LEFT crystal (mapId=2) - T1 (crystal offset: 0s, Gramiel offset: 0s)`);
    } else {
      if (className.Equals(leftT2Class, StringComparison.OrdinalIgnoreCase)) {
        (this.crystalMapId = 2);
        (this.isTaunter = true);
        (this.isT1Taunter = false);
        (this.crystalTauntOffsetSeconds = 14);
        (this.gramielTauntOffsetSeconds = 6);
        this.C.Logger(`Assigned to taunt LEFT crystal (mapId=2) - T2 (crystal offset: 14s, Gramiel offset: 6s)`);
      } else {
        if (className.Equals(rightT1Class, StringComparison.OrdinalIgnoreCase)) {
          (this.crystalMapId = 3);
          (this.isTaunter = true);
          (this.isT1Taunter = true);
          (this.crystalTauntOffsetSeconds = 0);
          (this.gramielTauntOffsetSeconds = 3);
          this.C.Logger(`Assigned to taunt RIGHT crystal (mapId=3) - T1 (crystal offset: 0s, Gramiel offset: 3s)`);
        } else {
          if (className.Equals(rightT2Class, StringComparison.OrdinalIgnoreCase)) {
            (this.crystalMapId = 3);
            (this.isTaunter = true);
            (this.isT1Taunter = false);
            (this.crystalTauntOffsetSeconds = 14);
            (this.gramielTauntOffsetSeconds = 9);
            this.C.Logger(`Assigned to taunt RIGHT crystal (mapId=3) - T2 (crystal offset: 14s, Gramiel offset: 9s)`);
          } else {
            (this.crystalMapId = 2);
            (this.isTaunter = false);
            (this.isT1Taunter = true);
            (this.crystalTauntOffsetSeconds = 0);
            (this.gramielTauntOffsetSeconds = 0);
            this.C.Logger(`Class '${className}' not found in config, defaulting to LEFT crystal (mapId=2) - T1 (crystal offset: 0s, Gramiel offset: 0s)`);
          }
        }
      }
    }
  }
  EquipPresetClasses() {
    UltraGeneral.EquipPresetClasses(this.Ultra, Bot, "gramiel_class-v2.sync");
  }
  Prep() {
    this.EquipPresetClasses();
    this.ApplyTaunterClasses();
    (this.timerPrimedByChat = false);
    (this.tauntCounter = 0);
    (this.nextWarningTime = DateTime.MinValue);
    (this.lastTauntWarningTime = DateTime.MinValue);
    (this.shouldExecuteTaunt = false);
    (this.fightStartTime = DateTime.MinValue);
    this.C.Logger(`Current class: ${((Bot.Player.CurrentClass?.Name) ?? "None")} | IsTaunter: ${this.IsTaunter()}`);
    if (Bot.Config.Get("DoEnh")) {
      this.DoEnhs();
    }
    let usePotions = Bot.Config.Get("UsePotions");
    let potionQuant = Bot.Config.Get("PotionQuantity");
    if (usePotions) {
      this.Pots.EnsureRecommendedPotions(potionQuant, this.IsTaunter());
    }
    this.EquipPresetClasses();
    if (usePotions) {
      this.Pots.UseRecommendedPotions(potionQuant, this.IsTaunter(), false);
    }
    if (this.IsTaunter()) {
      this.Ultra.GetScrollOfEnrage();
    }
    Bot.Sleep(2500);
  }
  Fight() {
    let syncPath = this.Ultra.ResolveSyncPath("UltraItemCheck.sync");
    this.Ultra.ClearSyncFile(syncPath);
    Bot.Sleep(2500);
    let map = "ultragramiel";
    let gramielMapId = 1;
    this.C.AddDrop("Gramiel the Graceful Vanquished");
    this.C.EnsureAccept(10301);
    Core.Join(map);
    let armySize = Math.Max(1, Bot.Config.Get("ArmySize"));
    this.Ultra.WaitForArmy((armySize - 1), "ultra_gramiel.sync");
    Core.ChooseBestCell("*");
    Bot.Player.SetSpawnPoint();
    Core.EnableSkills();
    (this.fightStartTime = DateTime.Now);
    while (!Bot.ShouldStop()) {
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        Bot.Sleep(250);
        continue;
      }
      if (this.Ultra.CheckArmyProgressBool((() => this.C.CheckInventory("Gramiel the Graceful Vanquished", 1)), syncPath)) {
        Core.DisableSkills();
        this.C.Jump("Enter", "Spawn");
        this.C.Logger("All players finished farm.");
        if (!Bot.Quests.IsDailyComplete(10301)) {
          this.C.EnsureComplete(10301);
        }
        this.Ultra.JoinHouse();
        break;
      }
      let anyCrystalAlive = (Bot.Monsters.CurrentAvailableMonsters || []).some((x => (((x != null) && x.Alive) && (((x.MapID === 2) || (x.MapID === 3))))));
      if (anyCrystalAlive) {
        let targetCrystalMapId = this.GetAliveCrystalTarget(this.crystalMapId);
        if (((this.timerPrimedByChat && !this.shouldExecuteTaunt) && (DateTime.Now >= this.nextWarningTime))) {
          this.tauntCounter++;
          let currentlyT1Turn = ((this.tauntCounter % 2) === 1);
          this.C.Logger(`[GramielWarning] ${DateTime.Now} timer warning, turn=${((currentlyT1Turn ? "T1" : "T2"))}, counter=${this.tauntCounter}`);
          (this.nextWarningTime = DateTime.Now.AddSeconds(this.ChatWarningIntervalSeconds));
          let shouldTauntNow = (((this.isT1Taunter && currentlyT1Turn)) || ((!this.isT1Taunter && !currentlyT1Turn)));
          if (shouldTauntNow) {
            (this.shouldExecuteTaunt = true);
            this._tauntSignal.Set();
          }
        }
        if (this.shouldExecuteTaunt) {
          (this.shouldExecuteTaunt = false);
          this._tauntSignal.Reset();
          this.ExecuteCrystalTaunt(targetCrystalMapId);
          continue;
        }
        if ((targetCrystalMapId === 0)) {
          this.C.Logger("Alive crystals exist but no valid target resolved; attacking Gramiel as fallback.");
          Bot.Combat.Attack(gramielMapId);
          Bot.Sleep(250);
          continue;
        }
        if ((targetCrystalMapId !== this.crystalMapId)) {
          this.C.Logger(`Primary crystal ${this.crystalMapId} is down; switching to crystal ${targetCrystalMapId}.`);
        } else {
          let otherCrystalMapId = ((this.crystalMapId === 2) ? 3 : 2);
          let myHP = ((((Bot.Monsters.CurrentAvailableMonsters || []).filter((x => (((x != null) && x.Alive) && (x.MapID === this.crystalMapId)))) || []).map((x => x.HP)) || [])[0] ?? null);
          let otherHP = ((((Bot.Monsters.CurrentAvailableMonsters || []).filter((x => (((x != null) && x.Alive) && (x.MapID === otherCrystalMapId)))) || []).map((x => x.HP)) || [])[0] ?? null);
          if ((((otherHP > 0) && (myHP > 0)) && (myHP < (otherHP - 30)))) {
            this.C.Logger(`Retargeting from crystal ${this.crystalMapId} to crystal ${otherCrystalMapId} for HP balance.`);
            (targetCrystalMapId = otherCrystalMapId);
          }
        }
        Bot.Combat.Attack(targetCrystalMapId);
        if (this.timerPrimedByChat) {
          let elapsedSeconds = ((DateTime.Now - this.fightStartTime)).TotalSeconds;
          let crystalTimeInCycle = (((elapsedSeconds - this.crystalTauntOffsetSeconds)) % this.CrystalTauntCycleSeconds);
          if ((crystalTimeInCycle < 0)) {
            (crystalTimeInCycle += this.CrystalTauntCycleSeconds);
          }
          let crystalInTauntWindow = ((crystalTimeInCycle >= 0) && (crystalTimeInCycle < this.CrystalTauntWindowSeconds));
          let crystalCooldownExpired = (((DateTime.Now - this.lastCrystalTauntTime)).TotalSeconds >= (this.CrystalTauntCycleSeconds - 1));
          if (((crystalInTauntWindow && crystalCooldownExpired) && Bot.Player.HasTarget)) {
            (this.lastCrystalTauntTime = DateTime.Now);
            this.C.Logger(`Crystal taunt window (${((this.isT1Taunter ? "T1" : "T2"))}) reached (offset ${this.crystalTauntOffsetSeconds}s, current=${elapsedSeconds}s).`);
            for (let i = 0; ((i < 60) && !Bot.ShouldStop()); i++) {
              if (!Bot.Player.Alive()) {
                break;
              }
              if (!Bot.Player.HasTarget) {
                Bot.Combat.Attack(targetCrystalMapId);
              }
              Core.Cast(5);
              Bot.Sleep(50);
            }
            this.C.Logger("Crystal taunt executed.");
          }
        }
        Bot.Sleep(250);
        continue;
      }
      if ((this.gramielFightStartTime === DateTime.MinValue)) {
        (this.gramielFightStartTime = DateTime.Now);
        this.C.Logger("All crystals dead. Beginning Gramiel taunt rotation.");
      }
      Bot.Combat.Attack(gramielMapId);
      let timeSinceFightStart = (DateTime.Now - this.gramielFightStartTime);
      let currentTime = timeSinceFightStart.TotalSeconds;
      let gramielTimeInCycle = (((currentTime - this.gramielTauntOffsetSeconds)) % this.GramielTauntIntervalSeconds);
      if ((gramielTimeInCycle < 0)) {
        (gramielTimeInCycle += this.GramielTauntIntervalSeconds);
      }
      let gramielInTauntWindow = ((gramielTimeInCycle >= 0) && (gramielTimeInCycle < this.GramielTauntWindowSeconds));
      let gramielCooldownExpired = (((DateTime.Now - this.lastGramielTauntTime)).TotalSeconds >= (this.GramielTauntIntervalSeconds - 1));
      if (((gramielInTauntWindow && gramielCooldownExpired) && Bot.Player.HasTarget)) {
        (this.lastGramielTauntTime = DateTime.Now);
        this.C.Logger(`Gramiel taunt window reached (offset ${this.gramielTauntOffsetSeconds}s, current=${currentTime}s).`);
        for (let i = 0; ((i < 60) && !Bot.ShouldStop()); i++) {
          if (!Bot.Player.Alive()) {
            break;
          }
          if (!Bot.Player.HasTarget) {
            Bot.Combat.Attack(gramielMapId);
          }
          Core.Cast(5);
          Bot.Sleep(50);
        }
        this.C.Logger("Gramiel taunt executed.");
      }
      Bot.Sleep(100);
    }
  }
  DoEnhs() {
    return this.Enh.ApplyGramiel();
  }
  GetAliveCrystalTarget(preferredCrystalMapId) {
    let otherCrystalMapId = ((preferredCrystalMapId === 2) ? 3 : 2);
    let preferredAlive = (Bot.Monsters.CurrentAvailableMonsters || []).some((x => (((x != null) && x.Alive) && (x.MapID === preferredCrystalMapId))));
    if (preferredAlive) {
      return preferredCrystalMapId;
    }
    let otherAlive = (Bot.Monsters.CurrentAvailableMonsters || []).some((x => (((x != null) && x.Alive) && (x.MapID === otherCrystalMapId))));
    return (otherAlive ? otherCrystalMapId : 0);
  }
  ExecuteCrystalTaunt(targetCrystalMapId) {
    if ((targetCrystalMapId === 0)) {
      this.C.Logger("No alive crystal available for taunt. Skipping this taunt.");
      return;
    }
    if ((targetCrystalMapId !== this.crystalMapId)) {
      this.C.Logger(`Primary crystal ${this.crystalMapId} is down, switching to crystal ${targetCrystalMapId}.`);
    }
    Bot.Combat.Attack(targetCrystalMapId);
    let acquireAttempts = 0;
    while (((!Bot.Player.HasTarget && (acquireAttempts < 5)) && !Bot.ShouldStop())) {
      Bot.Combat.Attack(targetCrystalMapId);
      acquireAttempts++;
    }
    if (!Bot.Player.HasTarget) {
      this.C.Logger("Failed to acquire crystal target for taunt. Skipping this taunt.");
      return;
    }
    let className = ((Bot.Player.CurrentClass?.Name) ?? "");
    this.C.Logger(`${className} executing crystal taunt!`);
    let attempts = 0;
    while ((!Bot.ShouldStop() && (attempts < 40))) {
      if (!Bot.Player.Alive()) {
        break;
      }
      if ((((!Bot.Player.HasTarget || (Bot.Player.Target == null)) || !Bot.Player.Target.Alive) || (Bot.Player.Target.MapID !== targetCrystalMapId))) {
        let newTargetCrystalId = this.GetAliveCrystalTarget(this.crystalMapId);
        if ((newTargetCrystalId === 0)) {
          this.C.Logger("All crystals are dead during taunt. Aborting crystal taunt.");
          break;
        }
        if ((newTargetCrystalId !== targetCrystalMapId)) {
          this.C.Logger(`Crystal target died mid-taunt. Switching from crystal ${targetCrystalMapId} to crystal ${newTargetCrystalId}.`);
          (targetCrystalMapId = newTargetCrystalId);
        }
        Bot.Combat.Attack(targetCrystalMapId);
        Bot.Sleep(25);
        attempts++;
        continue;
      }
      Core.Cast(5);
      Bot.Sleep(25);
      attempts++;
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
          if ((timeSinceLastWarning.TotalMilliseconds < 3000)) {
            return;
          }
          (this.lastTauntWarningTime = DateTime.Now);
          if (!this.timerPrimedByChat) {
            (this.timerPrimedByChat = true);
            (this.fightStartTime = DateTime.Now);
            this.tauntCounter++;
            let currentlyT1Turn = ((this.tauntCounter % 2) === 1);
            let shouldTauntNow = (((this.isT1Taunter && currentlyT1Turn)) || ((!this.isT1Taunter && !currentlyT1Turn)));
            (this.nextWarningTime = DateTime.Now.AddSeconds(this.ChatWarningIntervalSeconds));
            this.C.Logger(`[GramielWarning] first warning received; timer primed, next warning expected at ${this.nextWarningTime}`);
            this.C.Logger(`[GramielWarning] first warning count=${this.tauntCounter}, turn=${((currentlyT1Turn ? "T1" : "T2"))}, shouldTauntNow=${shouldTauntNow}`);
            if (shouldTauntNow) {
              (this.shouldExecuteTaunt = true);
              this._tauntSignal.Set();
            }
          }
        }
      }
    } catch (_err) {
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UltraGramielv2();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
