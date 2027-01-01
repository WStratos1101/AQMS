// Transpiled by AQMS Roslyn AST Transpiler from Other/Badges/YouMadBroBadge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var YouMadBroBadge = globalThis.YouMadBroBadge = class YouMadBroBadge {
  constructor() {
    this.OptionsStorage = "YouMadBro";
    this.DontPreconfigure = true;
    this.Options = [({}), CoreBots.Instance.SkipOptions];
    this.badge = "You mad bro?";
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Dragon Runestone", "Ice Vapor"] || [])));
    Core.SetOptions();
    this.Badge();
    Core.SetOptions(false);
  }
  Badge(useGold = true, FromAllBadge = false) {
    if (!FromAllBadge) {
      (useGold = Bot.Config.Get("Use Gold"));
    }
    if (Core.HasWebBadge(this.badge)) {
      Core.Logger(`Already have the ${this.badge} badge`);
      return;
    }
    (useGold = (FromAllBadge || useGold));
    while ((!Bot.ShouldStop() && !Core.HasWebBadge(this.badge))) {
      Core.AddDrop("Ice Vapor");
      Core.AddDrop(11475);
      if (!useGold) {
        Core.EquipClass(ClassType.Farm);
        Core.FarmingLogger("Dragon Scale", 30);
        while (!Core.CheckInventory(11475, 30)) {
          Core.KillMonster("lair", "Hole", "Center", "*", false, false);
        }
        Core.KillMonster("lair", "Enter", "Spawn", "*", "Ice Vapor", 30, false);
      } else {
        this.Farm.DragonRunestone(11);
        Core.BuyItem("alchemy", 397, 11475, 10, 1232);
        Core.BuyItem("alchemy", 397, 11478, 10, 1235);
      }
      this.Farm.AlchemyPacket("Dragon Scale", "Ice Vapor", ((this.Farm.FactionRank("Alchemy") < 5) ? AlchemyRunes.Jera : ((this.Farm.FactionRank("Alchemy") < 8) ? AlchemyRunes.Fehu : AlchemyRunes.Gebo)), CoreFarms.AlchemyTraits.hOu);
    }
    Core.TrashCan("Dragon Scale", "Ice Vapor");
    Core.ToBank("Dragon Runestone", "Gold Voucher 100k");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new YouMadBroBadge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
