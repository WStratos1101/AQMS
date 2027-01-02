// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Frostvale/TinselGifts.cs

var TinselGifts = globalThis.TinselGifts = class TinselGifts {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(Bot) {
    Core.SetOptions();
    this.GetAll();
    Core.SetOptions(false);
  }
  GetAll() {
    this.TinselWeapon();
    this.TinselHelm();
    this.TinselArmor();
    this.TinselCape();
  }
  TinselWeapon() {
    return this.ProcessSeasonalMap("frostdeep", 914, "Ancient Maggot", "Tinsel\u0027s Sword Bow");
  }
  TinselHelm() {
    return this.ProcessSeasonalMap("icevolcano", 915, "Ice Symbiote", "Tinsel\u0027s Helm Bow");
  }
  TinselArmor() {
    return this.ProcessSeasonalMap("goldenruins", 1517, "Golden Warrior", "Tinsel\u0027s Armor Bow");
  }
  TinselCape() {
    return this.ProcessSeasonalMap("icerise", 2554, "Arctic Direwolf", "Tinsel\u0027s Cape Bow");
  }
  ProcessSeasonalMap(mapName, questId, monsterName, itemBow) {
    if (!Core.isSeasonalMapActive(mapName)) {
      return;
    }
    let rewards = Core.QuestRewards(questId);
    if (Core.CheckInventory(rewards)) {
      return;
    }
    Core.AddDrop(rewards);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(rewards))) {
      Core.EnsureAccept(questId);
      Core.HuntMonster(mapName, monsterName, itemBow, false);
      Core.EnsureCompleteChoose(questId, rewards);
    }
    Core.ToBank(rewards);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TinselGifts();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
