// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/DoomMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Evil/SDKA/CoreSDKA.js");

var DoomMerge = globalThis.DoomMerge = class DoomMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get SDKA() { return __singleton("CoreSDKA"); }
  set SDKA(_v) {}
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Dark Daimyo Armor", "Dark Energy", "DoomSquire Weapon Kit", "Accursed Arsenic of Doom", "Baneful Beryllium of Doom", "Calamitous Chromium of Doom", "Pernicious Palladium of Doom", "Undead Energy", "Reprehensible Rhodium of Doom", "DoomSoldier Weapon Kit", "DoomKnight Weapon Kit", "Legion Daimyo Armor"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    if (!Core.IsMember) {
      Core.Logger("Membership Required for any item here...", "Membership Warning", true);
    }
    this.Adv.StartBuyAllMerge("necropolis", 423, findIngredients, buyOnlyThis, buyMode);
    function findIngredients() {
      let req = __self.Adv.externalItem;
      let quant = __self.Adv.externalQuant;
      if ((req == null)) {
        Core.Logger("req is NULL");
        return;
      }
      switch (req.Name) {
        default:
          let shouldStop = (!__self.Adv.matsOnly || !__self.dontStopMissingIng);
          Core.Logger((`The bot hasn't been taught how to get ${req.Name}.` + ((shouldStop ? " Please report the issue." : " Skipping"))), shouldStop, shouldStop);
          break;
        case "Accursed Arsenic of Doom":
        case "Baneful Beryllium of Doom":
        case "Calamitous Chromium of Doom":
        case "Pernicious Palladium of Doom":
        case "Reprehensible Rhodium of Doom":
          __self.SDKA.UpgradeMetal(Enum.Parse("HardCoreMetalsEnum", String(req.Name || "").split(" ")[1]));
          Bot.Wait.ForPickup(req.Name);
          break;
        case "Diabolical Aura":
          __self.SDKA.PinpointBroadsword(quant);
          break;
        case "Corrupt Spirit Orb":
        case "Ominous Aura":
          __self.SDKA.DoomKnightWK(req.Name, quant);
          break;
        case "Dark Spirit Orb":
          __self.SDKA.DSO(quant);
          break;
        case "Dark Energy":
          Core.FarmingLogger(req.Name, quant);
          let sellAmount = Math.Max(0, (Bot.Inventory.GetQuantity("Dark Energy") - quant));
          if ((sellAmount > 0)) {
            Core.Logger(`Selling ${sellAmount} Dark Energy to prevent errors... Hopefully.`, "Sell");
            Core.SellItem("Dark Energy", sellAmount);
          }
          Core.EquipClass(ClassType.Farm);
          Core.KillMonster("dwarfhold", "r2", "Left", "Chaos Drow", req.Name, quant, false);
          break;
        case "Undead Energy":
          __self.Farm.BattleUnderB("Undead Energy", quant);
          break;
        case "DoomKnight Weapon Kit":
          __self.SDKA.DoomKnightWK(quant);
          break;
        case "DoomSoldier Weapon Kit":
          __self.SDKA.DoomSoldierWK(quant);
          break;
        case "DoomSquire Weapon Kit":
          __self.SDKA.DoomSquireWK(quant);
          break;
        case "Legion Daimyo Armor":
          Core.AddDrop(req.Name);
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(2951);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("ruins", "Dark Elemental", "Heart of Darkness", 15);
            Core.HuntMonster("bludrut4", "Shadow Serpent", "Shadow Essence", 4);
            Core.HuntMonster("GreenguardWest", "Black Knight", "Black Metal Armor");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Dark Daimyo Armor":
          Core.AddDrop(req.Name);
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(2080);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.HuntMonster("ruins", "Dark Elemental", "Heart of Darkness", 15);
            Core.HuntMonster("bludrut4", "Shadow Serpent", "Shadow Essence", 4);
            Core.HuntMonster("GreenguardWest", "Black Knight", "Black Metal Armor");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DoomMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
