// Transpiled by AQMS Roslyn AST Transpiler from Other/AstravianOracleSet.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var AstravianOracleSet = globalThis.AstravianOracleSet = class AstravianOracleSet {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.DoQuests();
    Core.SetOptions(true);
  }
  DoQuests() {
    this.ExtinguishedEridanus(9208);
    this.MourningCygnus(9209);
  }
  ExtinguishedEridanus(questID = 0, quant = 1) {
    let RewardOptions = Core.EnsureLoad(questID).Rewards;
    for (const item of __iter(RewardOptions)) {
      Core.AddDrop(item.Name);
    }
    Core.EquipClass(ClassType.Farm);
    for (const item of __iter(RewardOptions)) {
      while ((!Bot.ShouldStop() && !Core.CheckInventory(item.ID, quant))) {
        Core.EnsureAccept(questID);
        Core.KillMonster("eridani", "r6", "Left", "*", "Extinguished Shard", 15, false);
        Core.EnsureComplete(questID, item.ID);
      }
      Core.ToBank(item.ID);
    }
  }
  MourningCygnus(questID = 0, quant = 1) {
    let RewardOptions = Core.EnsureLoad(questID).Rewards;
    for (const item of __iter(RewardOptions)) {
      Core.AddDrop(item.Name);
    }
    Core.EquipClass(ClassType.Farm);
    for (const item of __iter(RewardOptions)) {
      while ((!Bot.ShouldStop() && !Core.CheckInventory(item.ID, quant))) {
        Core.EnsureAccept(questID);
        Core.KillMonster("astravia", "r6", "Top", "*", "Broken Astravia Shards", 15, false);
        Core.EnsureComplete(questID, item.ID);
      }
      Core.ToBank(item.ID);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AstravianOracleSet();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
