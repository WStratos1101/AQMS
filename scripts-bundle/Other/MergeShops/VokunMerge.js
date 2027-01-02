// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/VokunMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var VokunMerge = globalThis.VokunMerge = class VokunMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Unitas Fragment"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge() {
    const __self = this;
    this.Adv.StartBuyAllMerge("underworld", 980, findIngredients);
    function findIngredients() {
      let req = __self.Adv.externalItem;
      let quant = __self.Adv.externalQuant;
      let currentQuant = (req.Temp ? Bot.TempInv.GetQuantity(req.Name) : Bot.Inventory.GetQuantity(req.Name));
      if ((req == null)) {
        Core.Logger("req is NULL");
        return;
      }
      switch (req.Name) {
        default:
          let shouldStop = (!__self.Adv.matsOnly || !__self.dontStopMissingIng);
          Core.Logger((`The bot hasn't been taught how to get ${req.Name}.` + ((shouldStop ? " Please report the issue." : " Skipping"))), shouldStop, shouldStop);
          break;
        case "Unitas Fragment":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          if (!Core.IsMember) {
            Core.RegisterQuests(3760);
            while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
              Core.HuntMonster("battleundera", "Undead Berserker", "Warrior Claymore Blade", false, false);
              Core.HuntMonster("maul", "SlimeSkull", "Dark Crown Axe", false, false);
              __self.Farm.BattleUnderB("Undead Energy", 50);
              Bot.Wait.ForPickup(req.Name);
            }
          } else {
            Core.RegisterQuests(3763);
            while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
              Core.HuntMonster("graveyard", "Big Jack Sprat", "Bone Axe", false, false);
              if ((Core.HeroAlignment !== 2)) {
                Core.ChangeAlignment(Alignment.Evil);
              }
              Core.BuyItem("shadowfall", 47, "Helm of the Dark Lord");
              Bot.Wait.ForPickup(req.Name);
            }
          }
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new VokunMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
