// Transpiled by AQMS Roslyn AST Transpiler from Other/Various/BringTheCheer.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Seasonal/Frostvale/Story/CoreFrostvale.js");
if (typeof Include === "function") Include("Story/Glacera.js");

var RewardsSelection = globalThis.RewardsSelection = { All: 9999, CheerCaster_Armor: 46144, Cheery_Hat: 46145, Cheery_Locks: 46146, Cheery_Hat_Scarf: 46147, Cheery_Locks_Scarf: 46148, Stars_of_Joy: 46149, Stars_of_the_North: 46150, Wand_of_Joy: 46151, Dark_CheerCaster: 57791, Dark_CheerCaster_Hat: 57792, Dark_CheerCaster_Hat_Locks: 57793, Dark_CheerCaster_Accessories: 57794, Dark_CheerCaster_Accessories_Locks: 57795, Midnight_CheerCaster_Stars: 57796, Dark_CheerCaster_Wand: 57797 };
var BringTheCheer = globalThis.BringTheCheer = class BringTheCheer {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "BringTheCheer";
    this.Options = [CoreBots.Instance.SkipOptions, ({})];
    this.Rewards = ["CheerCaster Armor", "Cheery Hat", "Cheery Locks", "Cheery Hat \u002B Scarf", "Cheery Locks \u002B Scarf", "Stars of Joy", "Stars of the North", "Wand of Joy", "Dark CheerCaster", "Dark CheerCaster Hat", "Dark CheerCaster Hat \u002B Locks", "Dark CheerCaster Accessories", "Dark CheerCaster Accessories \u002B Locks", "Midnight CheerCaster Stars", "Dark CheerCaster Wand"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Frostvale() { return __singleton("CoreFrostvale"); }
  set Frostvale(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    (Core.BankingBlackList.push(...(this.Rewards || [])));
    this.QuestItems();
    Core.SetOptions(false);
  }
  QuestItems(reward = RewardsSelection.All) {
    if (!Core.isSeasonalMapActive("frostvalfuture")) {
      Core.Logger(`it is Currently ${String(DateTime.Now)}, The Maps Will Be out In December, as per the Design Notes.`);
      return;
    }
    this.Frostvale.FrostvalPastPresentandFuture();
    let RewardOptions = Array.from((Core.EnsureLoad(6651).Rewards || []).map((x => x.Name)) || []);
    Core.AddDrop(RewardOptions);
    let getAll = (((((__c => __c == null ? null : __c.Get("RewardSelect"))(Bot.Config)) ?? null)) === 9999);
    let item = null;
    if (!getAll) {
      (item = Core.EnsureLoad(6651).Rewards.Find((x => (x.ID === ((((__c => __c == null ? null : __c.Get("RewardSelect"))(Bot.Config)) ?? null))))));
      if ((item == null)) {
        Core.Logger(`${((item?.Name) ?? "Item")} not found in Quest Rewards`);
        return;
      }
      if (Core.CheckInventory(item.Name)) {
        return;
      }
      Core.FarmingLogger(item.Name, 1);
    }
    Core.EquipClass(ClassType.Solo);
    while ((getAll ? !Core.CheckInventory(RewardOptions) : !Core.CheckInventory(((item?.Name) ?? "")))) {
      Core.EnsureAccept(6651);
      Core.HuntMonster("frostvalfuture", "Wargoth the Frozen", "Wrapped Parcel", false);
      Core.HuntMonster("frostvalpresent", "Time Wraith", "Time Ribbon", false);
      Core.HuntMonster("frostvalnext", "Xanta Claus", "Burning Bow", false);
      Core.HuntMonster("frostvalpast", "Ice Master Yeti", "Yeti Fur", false);
      if (!getAll) {
        Core.EnsureComplete(6651, ((item?.ID) ?? null));
      } else {
        Core.EnsureCompleteChoose(6651);
      }
    }
  }
};
BringTheCheer.RewardsSelection = RewardsSelection;
BringTheCheer.prototype.RewardsSelection = RewardsSelection;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BringTheCheer();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
