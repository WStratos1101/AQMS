// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/JuggernautItems.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var RewardsSelection = globalThis.RewardsSelection = { Oblivion_of_Nulgath: 2232, Ungodly_Reavers_of_Nulgath: 4939, Warlord_of_Nulgath: 5527, Arcane_of_Nulgath: 5530, Dimensional_Championof_Nulgath: 5531, Crystal_Phoenix_Blade_of_Nulgath: 6137, Overfiend_Blade_of_Nulgath: 6138, Battlefiend_Blade_of_Nulgath: 6141, Dark_Makaiof_Nulgath: 6142, Nulgath_Armor: 6375, Polish_Hussar: 42596, Polish_Hussar_Helm: 42597, Polish_Hussar_Spear: 42598, Polish_Hussar_Wings: 42599, Void_Cowboy: 52799, Void_CowboyHat: 52800, Void_CowboyMorph: 52801, Void_Cowboys_Mask_Locks: 52802, Void_Cowboy_Pistol: 52803, Dual_Void_Cowboy_Pistols: 52818, All: 52819 };
var JuggernautItemsofNulgath = globalThis.JuggernautItemsofNulgath = class JuggernautItemsofNulgath {
  constructor() {
    this.OptionsStorage = "JuggernautItemsofNulgath";
    this.DontPreconfigure = true;
    this.Options = [CoreBots.Instance.SkipOptions, ({})];
    this.Rewards = ["Oblivion of Nulgath", "Ungodly Reavers of Nulgath", "Warlord of Nulgath", "Arcane of Nulgath", "Dimensional Champion of Nulgath", "Crystal Phoenix Blade of Nulgath", "Overfiend Blade of Nulgath", "Battlefiend Blade of Nulgath", "Dark Makai of Nulgath", "Nulgath Armor", "Polish Hussar", "Polish Hussar Helm", "Polish Hussar Spear", "Polish Hussar Wings", "Void Cowboy", "Void Cowboy Hat", "Void Cowboy Morph", "Void Cowboy\u0027s Mask \u002B Locks", "Void Cowboy\u0027s Pistol", "Dual Void Cowboy Pistols"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(this.Nation.bagDrops || [])));
    (Core.BankingBlackList.push(...(this.Rewards || [])));
    Core.SetOptions();
    this.JuggItems((((__c => __c == null ? null : __c.Get("RewardsSelection"))(Bot.Config)) ?? null));
    Core.SetOptions(false);
  }
  JuggItems(reward = RewardsSelection.All) {
    Core.AddDrop(this.Nation.bagDrops);
    let Count = 0;
    let x = 1;
    let RewardOptions = Core.EnsureLoad(837).Rewards;
    let RewardsList = [];
    for (const Item of __iter(RewardOptions)) {
      Bot.Drops.Add(Item.ID);
      (RewardsList.push(Item.Name));
    }
    (Count = RewardsList.length);
    let rewards = Core.EnsureLoad(837).Rewards;
    let item = (rewards.Find((x => (x.ID === reward))) ?? null);
    let defaultId = 0;
    let itemId = ((item?.ID) ?? defaultId);
    while ((!Bot.ShouldStop() && (((reward === RewardsSelection.All) ? !Core.CheckInventory(Array.from((rewards || []).map((x => x.Name)) || []), false) : !Core.CheckInventory(itemId, false))))) {
      if ((reward === RewardsSelection.All)) {
        Core.Logger(`Farming All ${x++}/${Count}`);
      } else {
        Core.Logger(`... ${reward} ...`);
      }
      this.Nation.FarmUni13(1);
      Core.EnsureAccept(837);
      this.Nation.FarmDiamondofNulgath(13);
      this.Nation.FarmDarkCrystalShard(50);
      this.Nation.FarmTotemofNulgath(3);
      this.Nation.FarmGemofNulgath(20);
      this.Nation.FarmVoucher(false);
      this.Nation.FarmTaintedGem(50);
      Core.HuntMonster("underworld", "Undead Bruiser", "Undead Bruiser Rune");
      if ((((__c => __c == null ? null : __c.Get("RewardsSelection"))(Bot.Config)) === RewardsSelection.All)) {
        Core.EnsureCompleteChoose(837);
      } else {
        Core.EnsureComplete(837, reward);
      }
    }
  }
};
JuggernautItemsofNulgath.RewardsSelection = RewardsSelection;
JuggernautItemsofNulgath.prototype.RewardsSelection = RewardsSelection;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new JuggernautItemsofNulgath();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
