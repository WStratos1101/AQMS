// Transpiled by AQMS Roslyn AST Transpiler from Tools/BankAllItems.cs

var BankAllItems = globalThis.BankAllItems = class BankAllItems {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "BankAllBlackList";
    this.Options = [({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.BankAll(Bot.Config.Get("Inventory"), Bot.Config.Get("House"), Bot.Config.Get("BanknonAc"), (Bot.Config.Get("BlackList") ?? ""));
    Core.SetOptions(false);
  }
  BankAll(inventory, house, bankNonAc, blackList) {
    const __self = this;
    let bankFullLogged = false;
    let blackListedItems = this.BuildBlackList(blackList);
    Core.Logger(`[${(blackListedItems || []).filter((name => Bot.Inventory.Contains(name))).length}x Bag Spaces used] BlackList: ${(blackListedItems || []).join(", ")}`);
    if (inventory) {
      ProcessItems(Bot.Inventory.Items, false);
    }
    if (house) {
      ProcessItems(Bot.House.Items, true);
    }
    function ProcessItems(items, isHouse) {
      let movedAny = false;
      for (const item of __iter(items)) {
        if ((((((blackListedItems || []).includes(item.Name) || item.Equipped) || item.Wearing) || Bot.Inventory.IsFavorited(item.ID)) || ((!bankNonAc && !item.Coins)))) {
          continue;
        }
        if ((!item.Coins && (Bot.Bank.FreeSlots === 0))) {
          if (!bankFullLogged) {
            Core.Logger(`${Core.Username()}'s Bank is full`);
            (bankFullLogged = true);
          }
          continue;
        }
        __self.BankItem(item, isHouse, bankNonAc);
        (movedAny = true);
      }
      Core.Logger(`${((isHouse ? "House" : "Inventory"))} Items: ${((movedAny ? "\u2705" : "Nothing to bank"))}`);
    }
  }
  BankItem(item, isHouse, bankNonAc) {
    if ((item.Coins && bankNonAc)) {
      if (isHouse) {
        Bot.House.EnsureToBank(item.ID);
      } else {
        Bot.Inventory.EnsureToBank(item.ID);
      }
      Bot.Wait.ForPickup(item.Name);
      return;
    }
    if (isHouse) {
      Core.ToHouseBank(item.ID);
    } else {
      Core.ToBank(item.ID);
    }
  }
  BuildBlackList(blackList) {
    let set = [];
    if (!(!(blackList) || String(blackList).trim().length === 0)) {
      for (const item of __iter(String(blackList || "").split(","))) {
        (set.push(String(item || "").trim()));
      }
    }
    for (const name of __iter([Core.SoloClass, Core.FarmClass, Core.DodgeClass, Core.BossClass, "Treasure Potion"])) {
      (set.push(name));
    }
    set.UnionWith(Core.FarmGear);
    set.UnionWith(Core.SoloGear);
    set.UnionWith(Core.DodgeGear);
    set.UnionWith(Core.BossGear);
    set.UnionWith(Core.BankingBlackList);
    return set;
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BankAllItems();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
