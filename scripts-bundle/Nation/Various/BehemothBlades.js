// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/BehemothBlades.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var Blade = globalThis.Blade = { Shadow: 0, Light: 1, Both: 2 };
var BehemothBlade = globalThis.BehemothBlade = class BehemothBlade {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "BehemothBlade";
    this.Options = [CoreBots.Instance.SkipOptions, ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["", "Combat Trophy", "Basic War Sword", "Behemoth Blade of Shadow", "Behemoth Blade of Light"] || [])));
    Core.SetOptions();
    this.Blades();
    Core.SetOptions(false);
  }
  Blades() {
    let bladeChoice = (((__c => __c == null ? null : __c.Get("BladeChoice"))(Bot.Config)) ?? null);
    if ((bladeChoice === Blade.Both)) {
      this.BehemothBladeof("Shadow");
      this.BehemothBladeof("Light");
    } else {
      this.BehemothBladeof(String(bladeChoice));
    }
  }
  BehemothBladeof(blade) {
    if (Core.CheckInventory(`Behemoth Blade of ${blade}`)) {
      return;
    }
    Core.FarmingLogger(`Behemoth Blade of ${blade}`, 1);
    Core.EquipClass(ClassType.Solo);
    if (!Core.CheckInventory("Basic War Sword")) {
      this.Farm.BludrutBrawlBoss(50);
      Core.BuyItem("battleon", 222, "Basic War Sword");
    }
    if (!Core.CheckInventory("Steel Afterlife")) {
      this.Farm.BludrutBrawlBoss(50);
      Core.BuyItem("battleon", 222, "Steel Afterlife");
    }
    this.Farm.BludrutBrawlBoss(500);
    Core.BuyItem("battleon", 222, `Behemoth Blade of ${blade}`);
  }
};
BehemothBlade.Blade = Blade;
BehemothBlade.prototype.Blade = Blade;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BehemothBlade();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
