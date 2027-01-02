// Transpiled by AQMS Roslyn AST Transpiler from Hollowborn/Materials/GraceOrb.cs

var GraceOrb = globalThis.GraceOrb = class GraceOrb {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  GetMax() {
    let quest = Bot.Quests.EnsureLoad(9291);
    if ((quest == null)) {
      return 1;
    }
    let req = ((quest.Rewards || []).find((r => (r.Name === "Grace Orb"))) ?? null);
    return ((req?.MaxStack) ?? 1);
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetGraceOrb(this.GetMax());
    Core.SetOptions(false);
  }
  GetGraceOrb(quant = null) {
    let orbQuant = (quant ?? this.GetMax());
    if (Core.CheckInventory("Grace Orb", orbQuant)) {
      return;
    }
    Core.RegisterQuests((Core.IsMember ? 10297 : 9291));
    Core.AddDrop("Grace Orb", "Grace Extracted");
    Core.FarmingLogger("Grace Orb", orbQuant);
    Core.EquipClass(ClassType.Farm);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Grace Orb", orbQuant))) {
      Core.HuntMonster("neofortress", "Vindicator Recruit", "Grace Extracted", 20, false);
      Bot.Wait.ForPickup("Grace Orb");
    }
    Core.CancelRegisteredQuests();
    Bot.Wait.ForPickup("Grace Orb");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GraceOrb();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
