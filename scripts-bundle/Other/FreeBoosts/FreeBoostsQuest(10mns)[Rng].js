// Transpiled by AQMS Roslyn AST Transpiler from Other/FreeBoosts/FreeBoostsQuest(10mns)[Rng].cs
if (typeof Include === "function") Include("CoreFarms.js");

var Booster = globalThis.Booster = { Gold: 7140, Class: 8877, Reputation: 8879 };
var FreeBoosts = globalThis.FreeBoosts = class FreeBoosts {
  constructor() {
    this.OptionsStorage = "Booster";
    this.DontPreconfigure = true;
    this.Options = [CoreBots.Instance.SkipOptions, ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetBoostsSelect(Bot.Config.Get("GoldBoostQuant"), Bot.Config.Get("ClassBoostQuant"), Bot.Config.Get("RepBoostQuant"));
    Core.SetOptions(false);
  }
  GetBoostsSelect(GoldBoostQuant = 9999, ClassBoostQuant = 9999, RepBoostQuant = 9999) {
    Core.AddDrop("GOLD Boost! (10 min)", "CLASS Boost! (10 min)", "REPUTATION Boost! (10 min)");
    Core.OneTimeMessage("RNG Quest Rewards", "Drops are \u0022randomly\u0022 received, and may take a while... be prepared if quantities are high.");
    if (!Core.CheckInventory("GOLD Boost! (10 min)", GoldBoostQuant)) {
      Core.FarmingLogger("GOLD Boost! (10 min)", GoldBoostQuant);
    }
    if (!Core.CheckInventory("CLASS Boost! (10 min)", ClassBoostQuant)) {
      Core.FarmingLogger("CLASS Boost! (10 min)", ClassBoostQuant);
    }
    if (!Core.CheckInventory("REPUTATION Boost! (10 min)", RepBoostQuant)) {
      Core.FarmingLogger("REPUTATION Boost! (10 min)", RepBoostQuant);
    }
    Core.EquipClass(ClassType.Farm);
    let allQuantitiesMet = ((Core.CheckInventory("GOLD Boost! (10 min)", GoldBoostQuant) && Core.CheckInventory("CLASS Boost! (10 min)", ClassBoostQuant)) && Core.CheckInventory("REPUTATION Boost! (10 min)", RepBoostQuant));
    while ((!Bot.ShouldStop() && !allQuantitiesMet)) {
      Core.Unbank(11469, 11476, 42837);
      Core.EnsureAccept(6208);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("bloodtusk", "Trollola Plant", "Trollola Nectar", 2, false);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("cloister", "Acornent", "Nimblestem", 1, false);
      Core.HuntMonster("nibbleon", "Dark Makai", "Moglinberries", 3, false);
      Core.EnsureComplete(6208);
      if (allQuantitiesMet) {
        break;
      }
      let goldItem = ((Bot.Inventory.Items || []).find((x => (x.Name === "GOLD Boost! (10 min)"))) ?? null);
      let classItem = ((Bot.Inventory.Items || []).find((x => (x.Name === "CLASS Boost! (10 min)"))) ?? null);
      let repItem = ((Bot.Inventory.Items || []).find((x => (x.Name === "REPUTATION Boost! (10 min)"))) ?? null);
      if ((goldItem != null)) {
        (goldItem.Quantity = Math.Min(GoldBoostQuant, goldItem.MaxStack));
      }
      if ((classItem != null)) {
        (classItem.Quantity = Math.Min(ClassBoostQuant, classItem.MaxStack));
      }
      if ((repItem != null)) {
        (repItem.Quantity = Math.Min(RepBoostQuant, repItem.MaxStack));
      }
    }
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FreeBoosts();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
