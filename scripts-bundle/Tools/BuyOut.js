// Transpiled by AQMS Roslyn AST Transpiler from Tools/BuyOut.cs
if (typeof Include === "function") Include("CoreFarms.js");

var BuyEnums = globalThis.BuyEnums = { all: 0, zero_ac_only: 1, zero_ac_and_gold: 2, gold_only: 3 };
var BuyOut = globalThis.BuyOut = class BuyOut {
  constructor() {
    this.Options = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Buy();
    Core.SetOptions(false);
  }
  Buy() {
    let map_name = null;
    let shop_id = null;
    let id = null;
    let name = null;
    let map_names = (((__c => __c == null ? null : ((__c => __c == null ? null : Array.from(String(__c || "").split(",") || []))(__c.Get("map_names"))))(Bot.Config)) ?? []);
    let shop_ids = (((__c => __c == null ? null : ((__c => __c == null ? null : Array.from((String(__c || "").split(",") || []).map((id => parseInt(id, 10))) || []))(__c.Get("shop_ids"))))(Bot.Config)) ?? []);
    let mode = (((__c => __c == null ? null : __c.Get("mode"))(Bot.Config)) ?? null);
    Core.Logger(`User chose mode ${mode}.`);
    let bought = [];
    for (const _item of __iter(map_names.Zip(shop_ids))) {
      let map = ((map_name === "-") ? Bot.Map.Name() : map_name);
      let shop_items = Core.GetShopItems(map, shop_id);
      let i = 0;
      for (const item of __iter(shop_items)) {
        i++;
        if (Core.CheckInventory(item.ID, false)) {
          Core.Logger(`Already own, skipping item #${i} ${item.Name}`);
        } else {
          if (item.Coins) {
            if ((((mode === BuyEnums.all)) || (((mode <= BuyEnums.zero_ac_and_gold) && (item.Cost === 0))))) {
              Core.BuyItem(map, shop_id, item.ID, item.ShopItemID);
              (bought.push(Tuple.Create(item.ID, item.Name)));
              Core.ToBank(item.Name);
            } else {
              Core.Logger(`Don't wanna buy AC, skipping item #${i} ${item.Name}`);
            }
          } else {
            if ((((mode === BuyEnums.all)) || ((mode >= BuyEnums.zero_ac_and_gold)))) {
              Core.BuyItem(map, shop_id, item.ID, item.ShopItemID);
              (bought.push(Tuple.Create(item.ID, item.Name)));
            } else {
              Core.Logger(`Don't wanna buy gold, skipping ${i} ${item.Name}`);
            }
          }
        }
        Core.Logger(`Processed ${i} / ${shop_items.length} ${item.Name}`);
      }
    }
    Core.Logger(`Bought ${bought.length} items.`);
    for (const _item of __iter(bought)) {
      Core.Logger(`Bought item id ${id} ${name}`);
    }
  }
};
BuyOut.BuyEnums = BuyEnums;
BuyOut.prototype.BuyEnums = BuyEnums;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BuyOut();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
