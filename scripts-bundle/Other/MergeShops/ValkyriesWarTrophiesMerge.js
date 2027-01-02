// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/ValkyriesWarTrophiesMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");
if (typeof Include === "function") Include("Evil/SDKA/CoreSDKA.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Story/AgeOfRuin/CoreAOR.js");
if (typeof Include === "function") Include("Other/Weapons/ShadowReaperOfDoom.js");
if (typeof Include === "function") Include("Story/Oasis/CoreOasis.js");
if (typeof Include === "function") Include("Other/MergeShops/DoomMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/MirrorRealmMerge.js");
if (typeof Include === "function") Include("Seasonal/Friday13th/MergeShops/ShadowMerge.js");

var ValkyriesWarTrophiesMerge = globalThis.ValkyriesWarTrophiesMerge = class ValkyriesWarTrophiesMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get SRoD() { return __singleton("SRoD"); }
  set SRoD(_v) {}
  get SDKA() { return __singleton("CoreSDKA"); }
  set SDKA(_v) {}
  get MRM() { return __singleton("MirrorRealmMerge"); }
  set MRM(_v) {}
  get ShadowMerge() { return __singleton("ShadowMerge"); }
  set ShadowMerge(_v) {}
  get Oasis() { return __singleton("CoreOasis"); }
  set Oasis(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["A Revelation", "Fabled Doom Blade", "ShadowReaper Of Doom", "Doom Aura", "True Doomknight Helm", "Twin Blades of Doom", "SkullStaff of Doom"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("carcossacourt", 2737, findIngredients, buyOnlyThis, buyMode);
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
        case "A Revelation":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.AddDrop(req.ID);
          Core.RegisterQuests(10778, 10779);
          Core.KillMonster("carcossacourt", "r5", "Left", "*", req.Name, req.Quantity, req.Temp);
          Bot.Wait.ForPickup(req.Name);
          Core.CancelRegisteredQuests();
          break;
        case "Doom Aura":
          let ptp = ({});
          let weapon = null;
          for (const item of __iter(ptp.Keys)) {
            if (!Core.CheckInventory(item)) {
              continue;
            }
            (weapon = item);
            break;
          }
          if ((weapon == null)) {
            Core.Logger(`Missing any valid Necrotic weapon to acquire ${req.Name}`);
            return;
          }
          __self.SDKA.PinpointthePieces(ptp[weapon], ["Doom Aura"], [req.Quantity]);
          break;
        case "Fabled Doom Blade":
          __self.ShadowMerge.BuyAllMerge(req.Name);
          break;
        case "True Doomknight Helm":
          __self.Adv.BuyItem("terminatemple", 2343, req.Name);
          break;
        case "Twin Blades of Doom":
        case "SkullStaff of Doom":
          __self.MRM.BuyAllMerge(req.Name);
          break;
        case "ShadowReaper Of Doom":
          __self.SRoD.ShadowReaperOfDoom();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ValkyriesWarTrophiesMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
