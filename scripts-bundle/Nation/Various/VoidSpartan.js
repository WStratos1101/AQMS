// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/VoidSpartan.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var VoidSpartan = globalThis.VoidSpartan = class VoidSpartan {
  constructor() {
    this.Rewards = ["Void Spartan", "Void Spartan Daggers", "Void Spartan Blade and Shield", "Void Spartan Spear", "Void Spartan Blade", "Void Spartan Banners", "Void Spartan Cape", "Void Spartan Shielded Cape", "Void Spartan Spear and Shield", "Void Spartan Helm", "Void Spartan Helm and Scarf"];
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
    this.GetSpartan();
    Core.SetOptions(false);
  }
  GetSpartan(item = null) {
    Core.AddDrop(Array.from(this.Nation.bagDrops.Concat(this.Rewards).Concat(["Zee\u0027s Red Jasper", "Fiend Cloak of Nulgath"]) || []));
    let QuestData = Core.InitializeWithRetries((() => Core.EnsureLoad(5982)));
    if ((QuestData == null)) {
      Core.Logger("Quest 5982 not found, please report this to the devs.");
      return;
    }
    let Item = Core.EnsureLoad(5982).Rewards.Find((x => (x.Name === item)));
    if ((item == null)) {
      Core.Logger("Farming Void Spartan Set.");
    } else {
      Core.Logger(`Farming ${item}.`);
    }
    let i = 1;
    while ((!Bot.ShouldStop() && (((Item != null) ? !Core.CheckInventory(Item.Name) : !Core.CheckInventory(this.Rewards, false))))) {
      Core.EnsureAccept(5982);
      this.Nation.FarmUni13(1);
      this.Nation.FarmBloodGem(5);
      this.Nation.FarmGemofNulgath(10);
      Bot.Quests.UpdateQuest(4055);
      Core.HuntMonster("pyrewatch", "Flame Soldier", "Zee\u0027s Red Jasper", 1, false);
      Core.JumpWait();
      this.Farm.Gold(500000);
      Core.BuyItem("tercessuinotlim", 68, "Fiend Cloak of Nulgath");
      if ((Item != null)) {
        Core.EnsureComplete(5982, Item.ID);
        Bot.Wait.ForPickup(Item.Name);
      } else {
        Core.EnsureCompleteChoose(5982, Core.QuestRewards(5982));
        for (const thing of __iter(Core.QuestRewards(5982))) {
          if (Bot.Drops.Exists(thing)) {
            Bot.Wait.ForPickup(thing);
          }
        }
      }
      Core.Logger(`Completed ${QuestData.Name}[${QuestData.ID}] x${i++}`);
    }
    (i = 0);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new VoidSpartan();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
