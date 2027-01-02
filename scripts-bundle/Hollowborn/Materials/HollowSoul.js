// Transpiled by AQMS Roslyn AST Transpiler from Hollowborn/Materials/HollowSoul.cs

var HollowSoul = globalThis.HollowSoul = class HollowSoul {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  GetMax(QuestID, item) {
    let quest = Bot.Quests.EnsureLoad(QuestID);
    if ((quest == null)) {
      return 1;
    }
    let req = ((quest.Requirements || []).find((r => (r.Name === item))) ?? null);
    return ((req?.MaxStack) ?? 1);
  }
  ScriptMain(bot) {
    (Core.BankingBlackList.push("Hollow Soul"));
    Core.SetOptions();
    this.GetYaSoulsHeeeere();
    Core.SetOptions(false);
  }
  GetYaSoulsHeeeere(quant = 6000) {
    let HSQuant = (quant ?? this.GetMax(10299, "Hollow Soul"));
    if (Core.CheckInventory("Hollow Soul", HSQuant)) {
      return;
    }
    Core.FarmingLogger("Hollow Soul", HSQuant);
    Core.EquipClass(ClassType.Solo);
    Core.KillMonster("shadowrealm", "r9", "Left", "*", "Hollow Soul", HSQuant, false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new HollowSoul();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
