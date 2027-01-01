// Transpiled by AQMS Roslyn AST Transpiler from Custom/Ultrav4/ArmyFarmVoidAuras.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreEnginev3.js");
if (typeof Include === "function") Include("Custom/Ultrav4/DependenciesUltras/CoreUltrav3.js");
if (typeof Include === "function") Include("Custom/Ultrav4/DependenciesUltras/UltraGeneral.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraEnhancements.js");
if (typeof Include === "function") Include("Ultrasv3/ArmyDependencies/ArmyGeneral.js");

var ArmyFarmVoidAuras = globalThis.ArmyFarmVoidAuras = class ArmyFarmVoidAuras {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "ArmyFarmVoidAuras";
    this.Options = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), CoreBots.Instance.SkipOptions];
    this.EssenceStages = [["timespace", null, "Astral Ephemerite", "Astral Ephemerite Essence"], ["citadel", 21, "Belrot the Fiend", "Belrot the Fiend Essence"], ["greenguardwest", 22, "Black Knight", "Black Knight Essence"], ["mudluk", 18, "Tiger Leech", "Tiger Leech Essence"], ["aqlesson", 17, "Carnax", "Carnax Essence"], ["necrocavern", 5, "Chaos Vordred", "Chaos Vordred Essence"], ["hachiko", 10, "Dai Tengu", "Dai Tengu Essence"], ["timevoid", 12, "Unending Avatar", "Unending Avatar Essence"], ["dragonchallenge", 4, "Void Dragon", "Void Dragon Essence"], ["maul", 17, "Creature Creation", "Creature Creation Essence"]];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Ultra() { return __singleton("CoreUltrav3"); }
  set Ultra(_v) {}
  get Engine() { return __singleton("CoreEnginev3"); }
  set Engine(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Enh() { return __singleton("UltraEnhancements"); }
  set Enh(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    let quant = Bot.Config.Get("Quantity");
    let armySize = Bot.Config.Get("ArmySize");
    let useArmySync = Bot.Config.Get("UseArmySync");
    let enableClassSync = Bot.Config.Get("EnableClassSync");
    if ((useArmySync && (armySize > 1))) {
      this.SetupArmy(armySize, enableClassSync);
    }
    if (Bot.Config.Get("DoEnh")) {
      this.DoEnhs();
    }
    this.VoidAuras(quant, useArmySync);
    Core.SetOptions(false);
  }
  VoidAuras(quant = 7600, useArmySync = false) {
    if ((!useArmySync && Core.CheckInventory("Void Aura", quant))) {
      return;
    }
    Core.AddDrop("Void Aura");
    Core.FarmingLogger("Void Aura", quant);
    this.RetrieveVoidAuras(quant, useArmySync);
  }
  RetrieveVoidAuras(quant = 7600, useArmySync = false) {
    if ((!useArmySync && Core.CheckInventory("Void Aura", quant))) {
      return;
    }
    let essenceQuant = 100;
    let auraSyncFile = "ArmyFarmVoidAuras_VoidAura.sync";
    this.Farm.EvilREP();
    Core.AddDrop(Array.from((this.EssenceStages || []).map((s => s.essence)) || []));
    if (!Core.CheckInventory("Necromancer", false)) {
      Bot.Drops.Add("Creature Shard");
    }
    let stageSyncFile = "ArmyFarmVoidAuras_stage.sync";
    let armySize = Bot.Config.Get("ArmySize");
    if (useArmySync) {
      ArmyGeneral.PrepareSyncFiles(this.Ultra, auraSyncFile, (this.EssenceStages || []).map((s => s.essence)), "ArmyFarmVoidAuras_Essence");
      ArmyGeneral.PrepareStageSync(this.Ultra, stageSyncFile);
    }
    while (!Bot.ShouldStop()) {
      if (Core.CheckInventory("Void Aura", quant)) {
        if ((!useArmySync || this.Ultra.CheckArmyProgressBool((() => Core.CheckInventory("Void Aura", quant)), auraSyncFile))) {
          break;
        }
        Core.Logger("Army members still farming. Helping until all are done.");
      }
      Core.EnsureAccept(4432);
      let ownStage = this.GetOwnStage(essenceQuant);
      let stageIndex = (useArmySync ? ArmyGeneral.PublishAndGetArmyStage(this.Ultra, Bot, ownStage, stageSyncFile, armySize) : ownStage);
      if (useArmySync) {
        Core.Logger(`Own stage ${ownStage}, army stage ${stageIndex}`);
      }
      if ((stageIndex >= this.EssenceStages.length)) {
        let turnIns = this.GetMaxVoidAuraTurnIns();
        Core.Logger(`Turning in quest 4432 ${turnIns} time(s) based on essence stacks.`);
        if ((turnIns > 0)) {
          Core.EnsureCompleteMulti(4432, turnIns);
          Bot.Wait.ForPickup("Void Aura");
        }
        if (useArmySync) {
          this.Ultra.CheckArmyProgress("Void Aura", quant, false, auraSyncFile);
        }
        Core.FarmingLogger("Void Aura", quant);
        continue;
      }
      let stage = this.EssenceStages[stageIndex];
      let syncFile = ArmyGeneral.GetSyncFileForItem("ArmyFarmVoidAuras_Essence", stage.essence);
      let stageComplete = Core.CheckInventory(stage.essence, essenceQuant);
      let isHelper = (useArmySync && stageComplete);
      if (isHelper) {
        Core.Logger(`Army helper active on ${stage.essence}: ${Bot.Inventory.GetQuantity(stage.essence)}/${essenceQuant}`);
      } else {
        Core.Logger(`Army stage ${(stageIndex + 1)}/${this.EssenceStages.length}: ${stage.essence}`);
      }
      while ((!Bot.ShouldStop() && !this.Ultra.CheckArmyProgressBool((() => Core.CheckInventory(stage.essence, essenceQuant)), syncFile))) {
        Core.FarmingLogger(stage.essence, essenceQuant);
        if (!(!(stage.monsterName) || String(stage.monsterName).trim().length === 0)) {
          Core.Join(stage.map);
          Bot.Wait.ForMapLoad(stage.map);
          this.Engine.ChooseBestCell(stage.monsterName);
          if (isHelper) {
            Bot.Combat.Attack(stage.monsterName);
            Bot.Sleep(300);
          } else {
            Core.HuntMonster(stage.map, stage.monsterName, stage.essence, essenceQuant, false);
          }
        } else {
          if ((stage.monsterID != null)) {
            if (isHelper) {
              Bot.Combat.Attack(stage.monsterID.Value);
              Bot.Sleep(300);
            } else {
              Core.HuntMonsterMapID(stage.map, stage.monsterID.Value, stage.essence, essenceQuant, false, false, false);
            }
          } else {
            break;
          }
        }
        Bot.Sleep(100);
      }
    }
  }
  GetOwnStage(quant) {
    for (let i = 0; (i < this.EssenceStages.length); i++) {
      if (!Core.CheckInventory(this.EssenceStages[i].essence, quant)) {
        return i;
      }
    }
    return this.EssenceStages.length;
  }
  GetMaxVoidAuraTurnIns() {
    let minEssenceStacks = this.EssenceStages.Min((stage => Bot.Inventory.GetQuantity(stage.essence)));
    return (minEssenceStacks / 20);
  }
  SetupArmy(armySize, enableClassSync) {
    let readySyncFile = "ArmyFarmVoidAuras.ready.sync";
    this.Ultra.ClearSyncFile(this.Ultra.ResolveSyncPath(readySyncFile));
    Bot.Sleep(2500);
    Core.Logger(`Waiting for army ready (${(armySize - 1)} other players)...`);
    this.Ultra.WaitForArmy((armySize - 1), readySyncFile);
    if (enableClassSync) {
      Core.Logger("Starting army class sync...");
      ArmyGeneral.PrepareClassSync(this.Ultra, Bot, armySize, "ArmyFarmVoidAuras.class.sync");
    }
  }
  DoEnhs() {
    Core.Logger("Applying UltraEnhancements...");
    this.Enh.Apply();
  }
  HuntMonsterBatch(quant, isTemp, publicRoom, log, monsters) {
    Core.AddDrop(Array.from((monsters || []).map((x => x.essence)) || []));
    Core.EquipClass(ClassType.Solo);
    for (const monster of __iter((monsters || []).filter((x => (((x.essence != null) && (x.monster > 0)) && !Core.CheckInventory(x.essence, quant)))))) {
      Core.HuntMonsterMapID(monster.map, monster.monster, monster.essence, quant, isTemp, log, publicRoom);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ArmyFarmVoidAuras();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
