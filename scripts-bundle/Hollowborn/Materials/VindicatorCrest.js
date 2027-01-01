// Transpiled by AQMS Roslyn AST Transpiler from Hollowborn/Materials/VindicatorCrest.cs

var VindicatorCrest = globalThis.VindicatorCrest = class VindicatorCrest {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  GetMax() {
    let quest = Bot.Quests.EnsureLoad(9865);
    if ((quest == null)) {
      return 1;
    }
    let req = ((quest.Rewards || []).find((r => (r.Name === "Vindicator Crest"))) ?? null);
    return ((req?.MaxStack) ?? 1);
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetVindicatorCrest(this.GetMax());
    Core.SetOptions(false);
  }
  GetVindicatorCrest(quant = null) {
    let crestQuant = (quant ?? this.GetMax());
    let item = "Vindicator Crest";
    if (Core.CheckInventory(item, crestQuant)) {
      return;
    }
    Core.FarmingLogger(item, crestQuant);
    Core.AddDrop(item, "Vindicated Blades", "Vindicated Chain", "Vindicated Scripture");
    Core.EquipClass(ClassType.Farm);
    Core.RegisterQuests((Core.IsMember ? 10298 : 9865));
    while ((!Bot.ShouldStop() && !Core.CheckInventory(item, crestQuant))) {
      Core.HuntMonsterMapID("neotower", 12, "Vindicated Blades", false);
      Core.HuntMonsterMapID("neotower", 17, "Vindicated Chain", false);
      Core.HuntMonsterMapID("neotower", 28, "Vindicated Scripture", false);
      Bot.Wait.ForPickup(item);
    }
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new VindicatorCrest();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
