// Transpiled by AQMS Roslyn AST Transpiler from Legion/Various/LegionOverfiendBlade.cs

var LegionBlade = globalThis.LegionBlade = class LegionBlade {
  constructor() {
    this.Pets = ["Paragon Fiend Quest Pet", "Shogun Dage Pet", "Shogun Paragon Pet", "Paragon Ringbearer"];
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.Blade();
    Core.SetOptions(false);
  }
  Blade() {
    const __self = this;
    let item = null;
    let questID = 0;
    let quant1 = 1;
    let quant2 = 1;
    Petcheck();
    let RewardOptions = Core.EnsureLoad(questID).Rewards;
    Core.AddDrop(Array.from((RewardOptions || []).map((x => x.Name)) || []));
    Core.EquipClass(ClassType.Farm);
    for (const RewardOption of __iter(RewardOptions)) {
      while ((!Bot.ShouldStop() && !Core.CheckInventory(RewardOption.Name))) {
        Core.EnsureAccept(questID);
        Core.HuntMonster("styx", "Sullen Soul", "Sullen Soul Received", quant1, false);
        Core.HuntMonster("styx", "Wrathful Soul", "Wrathful Soul Taken", quant2, false);
        Core.EnsureComplete(questID);
      }
      Core.Logger(`${RewardOption.Name} Obtainted.`);
    }
    function Petcheck() {
      for (const Pet of __iter(__self.Pets)) {
        switch (Pet) {
          case "Paragon Fiend Quest Pet":
            if (!Core.CheckInventory(Pet)) {
              break;
            }
            (item = Pet);
            (questID = 6748);
            (quant1 = 1);
            (quant2 = 1);
            Core.Logger(`Using ${Pet} For the Quest.`);
            return;
          case "Shogun Dage Pet":
            if (!Core.CheckInventory(Pet)) {
              break;
            }
            (item = Pet);
            (questID = 5752);
            (quant1 = 1);
            (quant2 = 1);
            Core.Logger(`Using ${Pet} For the Quest.`);
            return;
          case "Paragon Ringbearer":
            if (!Core.CheckInventory(Pet)) {
              break;
            }
            (item = Pet);
            (questID = 7071);
            (quant1 = 1);
            (quant2 = 1);
            Core.Logger(`Using ${Pet} For the Quest.`);
            return;
          case "Shogun Paragon Pet":
            if (!Core.CheckInventory(Pet)) {
              break;
            }
            (item = Pet);
            (questID = 5751);
            (quant1 = 8);
            (quant2 = 10);
            Core.Logger(`Using ${Pet} For the Quest.`);
            return;
        }
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LegionBlade();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
