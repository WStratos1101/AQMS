// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/BlackFriday/CamlanMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Seasonal/BlackFriday/ShadowofDoom/CoreShadowofDoom.js");

var CamlanMerge = globalThis.CamlanMerge = class CamlanMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get CoreSoD() { return __singleton("CoreShadowofDoom"); }
  set CoreSoD(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Ouroboros Scale", "Advent Darkness Axe", "Advent Darkness Blade", "Dark Eons Broadsword", "Dark Eons Sword", "Shrouded Carnage Maw Cleaver"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.CoreSoD.DoAll(true);
    this.Adv.StartBuyAllMerge("camlan", 2349, findIngredients, buyOnlyThis, buyMode);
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
        case "Ouroboros Scale":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          let bellona = null;
          let sleih = null;
          Core.RegisterQuests(9443);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, req.Quantity))) {
            if ((Bot.Map.Name() !== "camlan")) {
              Core.Join("camlan");
            }
            if ((Bot.Player.Cell() !== "r9")) {
              Core.Jump("r9", "Let");
            }
            (bellona = ((__c => __c == null ? null : ((__c || []).find((m => (((m?.Alive) === true) && (m.MapID === 22)))) ?? null))(Bot.Monsters.CurrentAvailableMonsters)));
            (sleih = ((__c => __c == null ? null : ((__c || []).find((m => (((m?.Alive) === true) && (m.MapID === 23)))) ?? null))(Bot.Monsters.CurrentAvailableMonsters)));
            if ((Bot.TempInv.Contains("Bellona\u0027s Edict of War") && (bellona != null))) {
              Bot.Combat.Attack(22);
            } else {
              if ((Bot.TempInv.Contains("Sleih\u0027s Changeling Records") && (sleih != null))) {
                Bot.Combat.Attack(23);
              } else {
                if ((bellona != null)) {
                  Bot.Combat.Attack(22);
                } else {
                  if ((sleih != null)) {
                    Bot.Combat.Attack(23);
                  }
                }
              }
            }
            Bot.Sleep(200);
            if ((Bot.TempInv.Contains("Bellona\u0027s Edict of War") && Bot.TempInv.Contains("Sleih\u0027s Changeling Records"))) {
              Core.HuntMonster("camlan", "Metamorphosis Maw", "Alchemic Snake Scale", false);
            }
            Bot.Wait.ForQuestComplete(9443);
            Bot.Wait.ForPickup(req.ID);
          }
          Bot.Wait.ForPickup(req.Name);
          Core.CancelRegisteredQuests();
          break;
        case "Advent Darkness Axe":
        case "Advent Darkness Blade":
        case "Shrouded Carnage Maw Cleaver":
        case "Dark Eons Sword":
        case "Dark Eons Broadsword":
          Core.EquipClass(ClassType.Solo);
          Core.FarmingLogger(req.Name, quant);
          Core.HuntMonster("camlan", "Metamorphosis Maw", req.Name, quant, req.Temp);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CamlanMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
