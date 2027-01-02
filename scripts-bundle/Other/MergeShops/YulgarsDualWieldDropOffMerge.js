// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/YulgarsDualWieldDropOffMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("Other/WeaponReflection.js");
if (typeof Include === "function") Include("Nation/Various/JuggernautItems.js");
if (typeof Include === "function") Include("Nation/Various/DragonBlade[mem].js");
if (typeof Include === "function") Include("Other/Weapons/ShadowReaperOfDoom.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");
if (typeof Include === "function") Include("Nation/Various/TheLeeryContract[Member].js");
if (typeof Include === "function") Include("Other/Weapons/GoldenBladeOfFate.js");
if (typeof Include === "function") Include("Hollowborn/CoreHollowborn.js");
if (typeof Include === "function") Include("Hollowborn/HollowbornOblivionBlade.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Good/BLoD/CoreBLOD.js");
if (typeof Include === "function") Include("Nation/Various/TarosManslayer.js");
if (typeof Include === "function") Include("Nation/Various/PurifiedClaymoreOfDestiny.js");
if (typeof Include === "function") Include("Nation/MergeShops/NulgathDiamondMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/SpiritHunterMerge[Mem].js");
if (typeof Include === "function") Include("Story/Bludrut.js");
if (typeof Include === "function") Include("Other/MergeShops/YulgarsDualWieldMerge.js");

var YulgarsDualWieldDropOffMerge = globalThis.YulgarsDualWieldDropOffMerge = class YulgarsDualWieldDropOffMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get YDWM() { return __singleton("YulgarsDualWieldMerge"); }
  set YDWM(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Dual Boom Went The Dynamite", "Dual TheWicked", "Dual Overlord\u0027s DoomBlade", "Dual Blessed Coffee Cup", "Dual Party Slasher Birthday Sword", "Dual Rapier of Skulls", "Dual Frostbite", "Dual Rocks", "Dual Phoenix Blade of Nulgath", "Dual Shadow Spear of Nulgath", "Dual Guardian of Virtue", "Dual Leviasea Sword", "Dual Iron Dreadsaw", "Dual Blood Axe Of Destruction", "Dual PainSaw of Eidolon", "Dual Hanzamune Dragon Koi Blade", "Dual Ugly Stick", "Dual Balrog Blade", "Dual Legendary Magma Sword", "Dual Dragon Saw", "Dual Overfiend Blade of Nulgath", "Dual Bone Sword", "Dual Honor Guard\u0027s Blade", "Dual Ceremonial Legion Blade", "Dual Alteon\u0027s Pride", "Dual Ddog Sea Serpent Sword", "Dual Eternity Blade", "Dual Blinding Light of Destiny", "Dual Crystal Claymore", "Dual Dark Crystal Claymore", "Dual Soulreaper of Nulgath", "Dual Grumpy Warhammer", "Dual Crystal Phoenix Blade of Nulgath", "Dual Maximillian\u0027s Whip", "Dual WarpForce War Shovel 20K", "Dual Godly Mace of the Ancients", "Dual Mace of the Grand Inquisitor", "Dual KneeCappers", "Dual Morning Stars", "Dual Axe of the Black Knight", "Dual Cruel Axe of Midnight", "Dual Platinum Axe of Destiny", "Dual Star Sword", "Dual Big 100K", "Dual Golden Phoenix Sword", "Dual Hydra Blades", "Dual Crusader Sword", "Dual Bloodrivers", "Dual Star Sword Breaker", "Dual ReignBringers", "Dual Balor\u0027s Cruelty", "Dual Default Sword", "Dual Iron Spears", "Dual Mighty Sword Of The Dragons", "Butcher Knife", "Dual Pencil of Endless Scribbles", "Dual Krom\u0027s Brutalities", "Dual Abaddon\u0027s Terrors", "Dual Blades of Awe", "Dual Burning Blades Of Abezeth", "Dual Necrotic Swords of Doom", "Dual Burn it Down Staves", "Phoenix Blades", "Dual Shadow Terror Axes", "Dual DragonBlades of Nulgath", "Dual ShadowReapers Of Doom", "Cysero\u0027s Potatoes", "Dual Kuro\u0027s Wrath", "Dual Lilith Katana", "Dual Mammoth Crusher Blade", "Dual Light Prismatic Katana", "Dual Corpse Maker of Nulgath", "Dual Excavated Glaive: Sword", "Dual Golden Blade of Fate", "Dual Hex Blade of Nulgath", "Dual Shadowworn", "Dual Bane of Nulgath", "Dual Hollowborn Oblivion Blade", "Dual Katana of Revontheus"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("nostalgiaquest", 1312, findIngredients, buyOnlyThis, buyMode);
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
        case "Dual Boom Went The Dynamite":
        case "Dual TheWicked":
        case "Dual Overlord\u0027s DoomBlade":
        case "Dual Blessed Coffee Cup":
        case "Dual Party Slasher Birthday Sword":
        case "Dual Rapier of Skulls":
        case "Dual Frostbite":
        case "Dual Rocks":
        case "Dual Phoenix Blade of Nulgath":
        case "Dual Shadow Spear of Nulgath":
        case "Dual Guardian of Virtue":
        case "Dual Leviasea Sword":
        case "Dual Iron Dreadsaw":
        case "Dual Blood Axe Of Destruction":
        case "Dual PainSaw of Eidolon":
        case "Dual Hanzamune Dragon Koi Blade":
        case "Dual Ugly Stick":
        case "Dual Balrog Blade":
        case "Dual Legendary Magma Sword":
        case "Dual Dragon Saw":
        case "Dual Overfiend Blade of Nulgath":
        case "Dual Bone Sword":
        case "Dual Honor Guard\u0027s Blade":
        case "Dual Ceremonial Legion Blade":
        case "Dual Alteon\u0027s Pride":
        case "Dual Ddog Sea Serpent Sword":
        case "Dual Eternity Blade":
        case "Dual Blinding Light of Destiny":
        case "Dual Crystal Claymore":
        case "Dual Dark Crystal Claymore":
        case "Dual Soulreaper of Nulgath":
        case "Dual Grumpy Warhammer":
        case "Dual Crystal Phoenix Blade of Nulgath":
        case "Dual Maximillian\u0027s Whip":
        case "Dual WarpForce War Shovel 20K":
        case "Dual Godly Mace of the Ancients":
        case "Dual Mace of the Grand Inquisitor":
        case "Dual KneeCappers":
        case "Dual Morning Stars":
        case "Dual Axe of the Black Knight":
        case "Dual Cruel Axe of Midnight":
        case "Dual Platinum Axe of Destiny":
        case "Dual Star Sword":
        case "Dual Big 100K":
        case "Dual Golden Phoenix Sword":
        case "Dual Hydra Blades":
        case "Dual Crusader Sword":
        case "Dual Bloodrivers":
        case "Dual Star Sword Breaker":
        case "Dual ReignBringers":
        case "Dual Balor\u0027s Cruelty":
        case "Dual Default Sword":
        case "Dual Iron Spears":
        case "Dual Mighty Sword Of The Dragons":
        case "Butcher Knife":
        case "Dual Pencil of Endless Scribbles":
        case "Dual Krom\u0027s Brutalities":
        case "Dual Abaddon\u0027s Terrors":
        case "Dual Blades of Awe":
        case "Dual Burning Blades Of Abezeth":
        case "Dual Necrotic Swords of Doom":
        case "Dual Burn it Down Staves":
        case "Phoenix Blades":
        case "Dual Shadow Terror Axes":
        case "Dual DragonBlades of Nulgath":
        case "Dual ShadowReapers Of Doom":
        case "Cysero\u0027s Potatoes":
        case "Dual Kuro\u0027s Wrath":
        case "Dual Mammoth Crusher Blade":
        case "Dual Lilith Katana":
        case "Dual Light Prismatic Katana":
        case "Dual Corpse Maker of Nulgath":
        case "Dual Excavated Glaive: Sword":
        case "Dual Golden Blade of Fate":
        case "Dual Hex Blade of Nulgath":
        case "Dual Shadowworn":
        case "Dual Bane of Nulgath":
        case "Dual Hollowborn Oblivion Blade":
        case "Dual Katana of Revontheus":
          __self.YDWM.BuyAllMerge(req.Name);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new YulgarsDualWieldDropOffMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
