// Transpiled by AQMS Roslyn AST Transpiler from Other/DragonLordGrandMasterSet.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/VasalkarLairWar.js");

var DragonLordGrandMasterSet = globalThis.DragonLordGrandMasterSet = class DragonLordGrandMasterSet {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get War() { return __singleton("LairWar"); }
  set War(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetSet();
    Core.SetOptions(false);
  }
  GetSet() {
    const __self = this;
    let rewards = Array.from((Core.EnsureLoad(6689).Rewards || []).map((i => i.Name)) || []);
    if (Core.CheckInventory(rewards)) {
      return;
    }
    let count = 0;
    Core.CheckSpaces(count, rewards);
    Core.AddDrop(rewards);
    this.War.Defend();
    Core.RegisterQuests(6689);
    (Bot.Events.ItemDropped += ItemDropped);
    Core.Logger((`Farm for the DragonLord GrandMaster set started. Farming to get ${(rewards.length - count)} more item` + (((((rewards.length - count)) > 1) ? "s" : ""))));
    while (!Core.CheckInventory(rewards)) {
      Core.KillMonster("lairdefend", "Eggs", "Left", "Flame Dragon General", false);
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
  const __inst = new DragonLordGrandMasterSet();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
