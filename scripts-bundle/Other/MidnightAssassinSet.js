// Transpiled by AQMS Roslyn AST Transpiler from Other/MidnightAssassinSet.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/BloodMoon.js");

var MidnightAssassinSet = globalThis.MidnightAssassinSet = class MidnightAssassinSet {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get BloodMoon() { return __singleton("BloodMoon"); }
  set BloodMoon(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetAll();
    Core.SetOptions(false);
  }
  GetAll() {
    const __self = this;
    let rewards = ["Midnight Assassin Daggers", "Midnight Assassin Dirk", "Midnight Assassin", "Midnight Assassin Helm"];
    if (Core.CheckInventory(rewards)) {
      return;
    }
    let count = 0;
    Core.CheckSpaces(count, rewards);
    Core.AddDrop(rewards);
    this.BloodMoon.BloodMoonSaga();
    Core.RegisterQuests(6070, 6071);
    (Bot.Events.ItemDropped += ItemDropped);
    Core.Logger((`Farm for the Midnight Assassin set started. Farming to get ${(rewards.length - count)} more item` + (((((rewards.length - count)) > 1) ? "s" : ""))));
    while ((!Bot.ShouldStop() && !Core.CheckInventory(rewards))) {
      Core.HuntMonster("bloodwarlycan", "Vampiric Knight", "Vampire Medal", 5);
      Core.HuntMonster("bloodwarlycan", "Vampiric Knight", "Mega Vampire Medal", 3);
      Bot.Wait.ForPickup("*");
    }
    (Bot.Events.ItemDropped -= ItemDropped);
    Core.CancelRegisteredQuests();
    function ItemDropped(item, addedToInv, quantityNow) {
      if ((rewards || []).includes(item.Name)) {
        count++;
        Core.Logger(`Got ${item.Name}, ${(rewards.length - count)} items to go`);
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MidnightAssassinSet();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
