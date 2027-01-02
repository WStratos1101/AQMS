// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/TalkLikeaPirateDay/MergeShops/NavalTopHatMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var NavalTopHatMerge = globalThis.NavalTopHatMerge = class NavalTopHatMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Facial Hair", "Blue Skull", "Top Hat", "Stardust", "Gears", "Pink Cloth", "Zombie Flesh", "Red Cloth", "Nugget of Platinum", "Shard of Ice", "Chaos Eye", "Breath of Flame", "Scrap of Cloth", "Toxic Gas Mask "] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("pirates", 723, findIngredients, buyOnlyThis, buyMode);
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
        case "Facial Hair":
        case "Blue Skull":
        case "Stardust":
        case "Gears":
        case "Pink Cloth":
        case "Zombie Flesh":
        case "Red Cloth":
        case "Nugget of Platinum":
        case "Shard of Ice":
        case "Chaos Eye":
        case "Breath of Flame":
        case "Toxic Gas Mask":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.BuyItem("Pirates", 724, req.Name, quant);
          break;
        case "Top Hat":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("Pirates", "Fishman Soldier", req.Name, quant, false);
          break;
        case "Scrap of Cloth":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            for (const mon of __iter([3, 7, 15, 10])) {
              let M = ((Bot.Monsters.MapMonsters || []).find((x => ((x != null) && (x.MapID === mon)))) ?? null);
              if ((M == null)) {
                continue;
              }
              if ((Bot.Map.Name() !== "tlapd")) {
                Core.Join("tlapd");
              }
              if ((Bot.Player.Cell() !== M.Cell)) {
                Core.Jump(M.Cell);
              }
              if (((M != null) && (M.HP >= 0))) {
                Bot.Combat.Hunt(M.MapID);
              }
              if (Core.CheckInventory(req.Name, quant)) {
                break;
              }
            }
          }
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new NavalTopHatMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
