// Transpiled by AQMS Roslyn AST Transpiler from Hollowborn/Materials/GramielsEmblem.cs

var GramielsEmblem = globalThis.GramielsEmblem = class GramielsEmblem {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  GetMax() {
    let quest = Bot.Quests.EnsureLoad(10299);
    if ((quest == null)) {
      return 1;
    }
    let req = ((quest.Requirements || []).find((r => (r.Name === "Gramiel\u0027s Emblem"))) ?? null);
    return ((req?.MaxStack) ?? 1);
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetGramielsEmblem(this.GetMax());
    Core.SetOptions(false);
  }
  GetGramielsEmblem(quant = null) {
    let emblemQuant = (quant ?? this.GetMax());
    let item = "Gramiel\u0027s Emblem";
    if (Core.CheckInventory(item, emblemQuant)) {
      return;
    }
    Core.FarmingLogger(item, emblemQuant);
    Core.AddDrop(item);
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("dawnsanctum", "Celestial Gramiel", item, emblemQuant, false);
    Bot.Wait.ForPickup(item);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GramielsEmblem();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
