// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/HarvestDay/MergeShops/CryptFeastShop.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Seasonal/HarvestDay/CoreHarvestDay.js");
if (typeof Include === "function") Include("Seasonal/HarvestDay/MergeShops/HarvestMenuShop.js");

var CryptFeastShop = globalThis.CryptFeastShop = class CryptFeastShop {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get HarvestDay() { return __singleton("CoreHarvestDay"); }
  set HarvestDay(_v) {}
  get HarvestMenu() { return __singleton("HarvestMenuShop"); }
  set HarvestMenu(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Autumnal Wonder Blade", "Autumnal Wonder Bow", "Autumnal Wonder Sword", "Bone Harvester", "Bone Harvester Eye", "Bone Harvester Gaze", "Bone Harvester Jaw", "Bone Harvester Mask", "Bone Harvester Skull", "Bone Harvester\u0027s Stare", "Bone Meridian", "Undying Slasher Hair", "Undying Slasher Locks", "Va[]tr[][]h Bones"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.HarvestDay.CharityFeast();
    this.HarvestDay.CryptFeast();
    this.Adv.StartBuyAllMerge("cryptfeast", 2814, findIngredients, buyOnlyThis, buyMode);
    function findIngredients() {
      let req = __self.Adv.externalItem;
      let quant = __self.Adv.externalQuant;
      if ((req == null)) {
        return;
      }
      switch (req.Name) {
        case "Autumnal Wonder Blade":
        case "Autumnal Wonder Bow":
        case "Autumnal Wonder Sword":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("cryptfeast", "Fall Unseelie Queen", req.Name, quant, req.Temp);
          break;
        case "Bone Harvester Eye":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("charityfeast", "Fall Fae Queen", req.Name, quant, req.Temp);
          break;
        case "Bone Harvester Gaze":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("charityfeast", "Sluagh King", req.Name, quant, req.Temp);
          break;
        case "Bone Harvester":
        case "Bone Harvester Jaw":
        case "Bone Harvester Mask":
        case "Bone Harvester Skull":
        case "Bone Harvester\u0027s Stare":
        case "Bone Meridian":
          __self.HarvestMenu.BuyAllMerge(req.Name);
          break;
        case "Undying Slasher Hair":
        case "Undying Slasher Locks":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("cryptfeast", "The Last Lady", req.Name, quant, req.Temp);
          break;
        case "Va[]tr[][]h Bones":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests((Core.IsMember ? 10963 : 10962));
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("cryptfeast", "The Last Lady", "Last Lady\u0027s Mask", 1);
            Core.HuntMonster("cryptfeast", "Sluagh Warrior", "Sluagh\u0027s Core", 6);
            Core.HuntMonster("cryptfeast", "Masked Warriors", "Warrior\u0027s Carving", 6);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        default:
          let shouldStop = (!__self.Adv.matsOnly || !__self.dontStopMissingIng);
          Core.Logger(`The bot hasn't been taught how to get ${req.Name}.`, shouldStop, shouldStop);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CryptFeastShop();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
