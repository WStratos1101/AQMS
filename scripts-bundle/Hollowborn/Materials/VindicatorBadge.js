// Transpiled by AQMS Roslyn AST Transpiler from Hollowborn/Materials/VindicatorBadge.cs

var VindicatorBadge = globalThis.VindicatorBadge = class VindicatorBadge {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  GetMax() {
    let quest = Bot.Quests.EnsureLoad(10299);
    if ((quest == null)) {
      return 1;
    }
    let req = ((quest.Requirements || []).find((r => (r.Name === "Vindicator Badge"))) ?? null);
    return ((req?.MaxStack) ?? 1);
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetVindicatorBadge(this.GetMax());
    Core.SetOptions(false);
  }
  GetVindicatorBadge(quant = null) {
    let badgeQuant = (quant ?? this.GetMax());
    let item = "Vindicator Badge";
    if (Core.CheckInventory(item, badgeQuant)) {
      return;
    }
    Bot.Quests.UpdateQuest(8297);
    Core.FarmingLogger(item, badgeQuant);
    Core.AddDrop(item, "Eagle Heart", "Boar Heart", "Vindicator Seal");
    Core.EquipClass(ClassType.Farm);
    Core.RegisterQuests((Core.IsMember ? 10296 : 8299));
    while ((!Bot.ShouldStop() && !Core.CheckInventory(item, badgeQuant))) {
      Core.EquipClass(ClassType.Farm);
      Core.KillMonster("trygve", "r3", "Left", "Blood Eagle", "Eagle Heart", 8, false);
      Core.KillMonster("trygve", "r4", "Left", "Rune Boar", "Boar Heart", 8, false);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("trygve", "Gramiel", "Vindicator Seal", false);
      Bot.Wait.ForPickup(item);
    }
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new VindicatorBadge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
