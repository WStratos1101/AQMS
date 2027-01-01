// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/HarvestDay/PineAppleSlayerSet.cs
if (typeof Include === "function") Include("CoreStory.js");

var PineappleSlayerSet = globalThis.PineappleSlayerSet = class PineappleSlayerSet {
  constructor() {
    this.OptionsStorage = "PineappleSlayerSet";
    this.DontPreconfigure = true;
    this.Options = [({}), CoreBots.Instance.SkipOptions];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Example();
    Core.SetOptions(false);
  }
  Example() {
    if ((!Core.isSeasonalMapActive("foulfarm") || Core.CheckInventory(Core.QuestRewards(9486), false))) {
      Core.Logger((Core.CheckInventory(Core.QuestRewards(9486)) ? "All rewards owned." : "seasonal map not available."));
      return;
    }
    this.PreReqs();
    let RewardOptions = Core.EnsureLoad(9486).Rewards;
    for (const item of __iter(RewardOptions)) {
      Core.AddDrop(item.ID);
    }
    Core.EquipClass(ClassType.Solo);
    for (const Reward of __iter(RewardOptions)) {
      if (Core.CheckInventory(Reward.ID, false)) {
        continue;
      }
      Core.FarmingLogger(Reward.Name, 1);
      Core.EnsureAccept(9486);
      Core.HuntMonster("freakitiki", "Spineapple", "Fresh Pineapple", 10, false);
      Core.EnsureComplete(9486, Reward.ID);
      Bot.Wait.ForPickup(Reward.Name);
      if ((Bot.Config.Get("BankAfter") && Bot.Inventory.Contains(Reward.ID))) {
        Core.ToBank(Reward.Name);
      }
    }
  }
  PreReqs() {
    if (Core.isCompletedBefore(9486)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(9484)) {
      Core.EnsureAccept(9484);
      Core.HuntMonster("foulfarm", "Foul Wishbone", "Wishbone", 10);
      Core.HuntMonster("foulfarm", "Foul Fowl", "Foul Turkey");
      Core.HuntMonster("harvest", "Turdraken", "Turdraken");
      Core.EnsureComplete(9484);
    }
    if (!this.Story.QuestProgression(9485)) {
      Core.EnsureAccept(9485);
      if (!Core.CheckInventory("Boar\u0027s Feet in Salted-Butter Sauce")) {
        Core.AddDrop("Boar\u0027s Feet recipe");
        Core.EnsureAccept(1183);
        Core.HuntMonster("bloodtusk", "Rhison", "Quart of Rhison Milk", 7);
        Core.HuntMonster("bloodtusk", "Rhison", "Rhison Tears");
        Core.HuntMonster("bloodtusk", "Horc Boar Scout", "Boar\u0027s Foot", 12);
        Core.EnsureComplete(1183);
        Bot.Wait.ForPickup("Boar\u0027s Feet recipe");
        Core.BuyItem("bloodtusk", 304, "Boar\u0027s Feet in Salted-Butter Sauce");
        Bot.Wait.ForPickup("Boar\u0027s Feet in Salted-Butter Sauce");
      }
      Core.HuntMonster("grams", "Wereboar", "Wereboar Captured");
      Core.HuntMonster("trygve", "Rune Boar", "Rune Boar Captured", 10);
      Core.EnsureComplete(9485);
    }
    this.Story.KillQuest(9486, "freakitiki", "Spineapple");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new PineappleSlayerSet();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
