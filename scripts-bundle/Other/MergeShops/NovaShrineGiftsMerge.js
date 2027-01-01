// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/NovaShrineGiftsMerge.cs
if (typeof Include === "function") Include("Chaos/AscendedDrakathGear.js");
if (typeof Include === "function") Include("Chaos/DrakathsArmor.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Evil/NSoD/CoreNSOD.js");
if (typeof Include === "function") Include("Evil/SDKA/CoreSDKA.js");
if (typeof Include === "function") Include("Evil/SepulchuresOriginalHelm.js");
if (typeof Include === "function") Include("Good/BLoD/CoreBLOD.js");
if (typeof Include === "function") Include("Good/BLoD/1SanctifiedLightofDestiny.js");
if (typeof Include === "function") Include("Good/BLoD/2UltimateBlindingLightofDestiny.js");
if (typeof Include === "function") Include("Hollowborn/CoreHollowborn.js");
if (typeof Include === "function") Include("Hollowborn/HollowbornPaladin/CoreHollowbornPaladin.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Nation/Various/DragonBlade[mem].js");
if (typeof Include === "function") Include("Nation/Various/PurifiedClaymoreOfDestiny.js");
if (typeof Include === "function") Include("Nation/Various/TarosManslayer.js");
if (typeof Include === "function") Include("Nation/Various/VoidPaladin.js");
if (typeof Include === "function") Include("Other/Classes/Necromancer.js");
if (typeof Include === "function") Include("Other/Materials/DarknessShard.js");
if (typeof Include === "function") Include("Other/MergeShops/DreadspaceReplicatorMerge.js");
if (typeof Include === "function") Include("Other/Weapons/CyseroItemUpgradeQuests.js");
if (typeof Include === "function") Include("Other/Weapons/ObsidianLightofDestiny.js");
if (typeof Include === "function") Include("Story/Artixpointe.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Story/Doomwood/CoreDoomwood.js");
if (typeof Include === "function") Include("Story/DragonsOfYokai/CoreDOY.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");
if (typeof Include === "function") Include("Story/Summer2015AdventureMap/CoreSummer.js");
if (typeof Include === "function") Include("Story/ThroneofDarkness/CoreToD.js");
if (typeof Include === "function") Include("Story/TowerOfDoom.js");
if (typeof Include === "function") Include("ShadowsOfWar/CoreSoWMats.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("ShadowsOfWar/MergeShops/StreamwarMerge.js");

var NovaShrineGiftsMerge = globalThis.NovaShrineGiftsMerge = class NovaShrineGiftsMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get ADG() { return __singleton("AscendedDrakathGear"); }
  set ADG(_v) {}
  get DRM() { return __singleton("DreadspaceReplicatorMerge"); }
  set DRM(_v) {}
  get VP() { return __singleton("VoidPaladin"); }
  set VP(_v) {}
  get CIU() { return __singleton("CyseroItemUpgrade"); }
  set CIU(_v) {}
  get CHP() { return __singleton("CoreHollowbornPaladin"); }
  set CHP(_v) {}
  get ObsidianLightofDestiny() { return __singleton("ObsidianLightofDestiny"); }
  set ObsidianLightofDestiny(_v) {}
  get UltimateBLoD() { return __singleton("UltimateBLoD"); }
  set UltimateBLoD(_v) {}
  get SanctifiedLightofDestiny() { return __singleton("SanctifiedLightofDestiny"); }
  set SanctifiedLightofDestiny(_v) {}
  get DBoN() { return __singleton("DragonBladeofNulgath"); }
  set DBoN(_v) {}
  get BLOD() { return __singleton("CoreBLOD"); }
  set BLOD(_v) {}
  get CoreDOY() { return __singleton("CoreDOY"); }
  set CoreDOY(_v) {}
  get StreamwarMerge() { return __singleton("StreamwarMerge"); }
  set StreamwarMerge(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Star Piece", "Ascended Light of Destiny", "Blackhole Light of Dread Space", "Void Light of Destiny", "Polished Blinding Light of Destiny", "Hollowborn Shadow of Fate", "Obsidian Light of Destiny", "Ultimate Blinding Light of Destiny", "Sanctified Light of Destiny", "DragonBlade of Nulgath", "Star of the Empyrean", "ArchPaladin Armor", "Blinding Aura", "Cosmic Stardust", "Nova Empyrean Tail"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.CoreDOY.NovaShrine();
    (this.Adv.MergeItemisinShopExceptions = ["Green Dragon Slayer\u0027s Halberd"]);
    this.Adv.StartBuyAllMerge("novashrine", 2458, findIngredients, buyOnlyThis, buyMode);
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
        case "Star Piece":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Farm);
          Core.KillMonster("starfield", "r3", "bottom", "*", req.Name, quant, req.Temp, false);
          break;
        case "Ascended Light of Destiny":
          __self.ADG.AscendedGear("Ascended Light of Destiny");
          break;
        case "Blackhole Light of Dread Space":
          __self.DRM.BuyAllMerge(req.Name);
          break;
        case "Void Light of Destiny":
          __self.VP.Sacrifice();
          break;
        case "Polished Blinding Light of Destiny":
          __self.CIU.GetPolishedBLoD();
          break;
        case "Hollowborn Shadow of Fate":
          __self.CHP.HBShadowOfFate();
          break;
        case "Obsidian Light of Destiny":
          __self.ObsidianLightofDestiny.Axe();
          break;
        case "Ultimate Blinding Light of Destiny":
          __self.UltimateBLoD.UltimateBlindingLightofDestiny();
          break;
        case "Sanctified Light of Destiny":
          __self.SanctifiedLightofDestiny.GetSanctifiedLightofDestiny();
          break;
        case "DragonBlade of Nulgath":
        case "Dark Dragon Slayer\u0027s Halberd":
          if (!Bot.Player.IsMember()) {
            __self.StreamwarMerge.BuyAllMerge("Dark Dragon Slayer\u0027s Halberd");
          } else {
            __self.DBoN.GetDragonBlade(true);
          }
          Core.BuyItem("novashrine", 2458, "Star Light of Destiny", 1, (!Bot.Player.IsMember() ? 13334 : 13333));
          break;
        case "Star of the Empyrean":
          Core.Logger(`Cannot Obtain ${req.Name} as its from an "Ultra", and Skua cannot do ultras. Please Wait until InsertCreates/adds this ultra to his Bot Collecetion (and update grim li to 1.5.2 for the newest handler)`);
          break;
        case "ArchPaladin Armor":
          __self.Adv.BuyItem("darkthronehub", 1303, req.Name);
          break;
        case "Blinding Aura":
          __self.BLOD.BlindingAura(quant);
          break;
        case "Cosmic Stardust":
        case "Nova Empyrean Tail":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.RegisterQuests(9802);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            Core.KillMonster("novashrine", "r2", "left", "Nova Empyrean", req.Name, quant, req.Temp);
          }
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new NovaShrineGiftsMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
