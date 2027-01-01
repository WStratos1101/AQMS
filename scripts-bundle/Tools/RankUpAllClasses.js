// Transpiled by AQMS Roslyn AST Transpiler from Tools/RankUpAllClasses.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var RankUpAll = globalThis.RankUpAll = class RankUpAll {
  constructor() {
    this.OptionsStorage = "RankUpAll";
    this.DontPreconfigure = true;
    this.Options = [({}), CoreBots.Instance.SkipOptions];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.RankUpAllClasses(Bot.Config.Get("inclBank"));
    Core.SetOptions(false);
  }
  RankUpAllClasses(includeBank = false) {
    let InitialClass = Bot.Player.CurrentClass.Name;
    let excludedClasses = ["Hobo Highlord", "No Class", "Obsidian No Class", "Hollowborn No-Class", InitialClass];
    let SelectedClasses = Array.from(((Bot.Inventory.Items || []).filter((c => (((((c.Category === ItemCategory.Class) && (c.Quantity < 302500)) && !(excludedClasses || []).includes(c.Name)) && ((Core.IsMember || !c.Upgrade))) && (c.EnhancementLevel > 0)))) || []).map((x => x.Name)) || []);
    let bankClasses = [];
    if (includeBank) {
      (bankClasses = Array.from(((Bot.Bank.Items || []).filter((c => ((((((c.Category === ItemCategory.Class) && (c.Quantity < 302500)) && !(excludedClasses || []).includes(c.Name)) && ((Core.IsMember || !c.Upgrade))) && (c.EnhancementLevel > 0)) && (c.EnhancementPatternID > 0)))) || []).map((x => x.Name)) || []));
      (SelectedClasses.push(...(bankClasses || [])));
    }
    Core.Logger(("Classes to Rank: " + (SelectedClasses || []).join(", ")));
    for (const Class of __iter(SelectedClasses.Except(InitialClass))) {
      if (Core.CheckInventory(Class)) {
        this.Adv.RankUpClass(Class, false);
        Core.Equip(InitialClass);
        if ((bankClasses || []).includes(Class)) {
          Core.ToBank(Class);
        }
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new RankUpAll();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
