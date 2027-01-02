// Transpiled by AQMS Roslyn AST Transpiler from Other/Various/TheDarkBox.cs
if (typeof Include === "function") Include("CoreFarms.js");

var TheDarkBox = globalThis.TheDarkBox = class TheDarkBox {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Example();
    Core.SetOptions(false);
  }
  Example() {
    let RewardOptions = Core.EnsureLoad(8375).Rewards;
    let RewardsList = [];
    for (const Item of __iter(RewardOptions)) {
      (RewardsList.push(Item.Name));
    }
    let Rewards = Array.from(RewardsList || []);
    Bot.Drops.Add(Rewards);
    if ((Core.CheckInventory(Rewards, false) || !Core.CheckInventory(["Dark Box", "Dark Key"]))) {
      return;
    }
    Core.RegisterQuests(5710);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(Rewards, false))) {
      if (Core.IsMember) {
        Core.HuntMonster("ruins", "Dark Elemental", "Dark Gem", false);
      } else {
        Core.HuntMonster("darkfortress", "Dark Elemental", "Dark Gem", false);
      }
      Core.JumpWait();
      Core.ToBank(Rewards);
    }
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TheDarkBox();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
