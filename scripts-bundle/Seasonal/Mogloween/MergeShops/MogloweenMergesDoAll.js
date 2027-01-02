// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Mogloween/MergeShops/MogloweenMergesDoAll.cs
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Seasonal/Mogloween/MergeShops/AlnswickCastleMerge.js");
if (typeof Include === "function") Include("Seasonal/Mogloween/MergeShops/CandiedCostumesMerge.js");
if (typeof Include === "function") Include("Seasonal/Mogloween/MergeShops/ChromaCandyMerge.js");
if (typeof Include === "function") Include("Seasonal/Mogloween/MergeShops/CrescentMerge.js");
if (typeof Include === "function") Include("Seasonal/Mogloween/MergeShops/ElodeasCandyHaulMerge.js");
if (typeof Include === "function") Include("Seasonal/Mogloween/MergeShops/FeastoftheDepthsMerge.js");
if (typeof Include === "function") Include("Seasonal/Mogloween/MergeShops/HuntersReward.js");
if (typeof Include === "function") Include("Seasonal/Mogloween/MergeShops/Mog-GLOW-weenMerge.js");
if (typeof Include === "function") Include("Seasonal/Mogloween/MergeShops/MogloweenSeasonalMerge.js");
if (typeof Include === "function") Include("Seasonal/Mogloween/MoonlightKhopeshMerge.js");
if (typeof Include === "function") Include("Seasonal/Mogloween/MergeShops/TricktownMerge.js");
if (typeof Include === "function") Include("Seasonal/Mogloween/MergeShops/UngourdlyGearMerge.js");
if (typeof Include === "function") Include("Seasonal/Mogloween/MergeShops/VampireLordMerge.js");
if (typeof Include === "function") Include("Seasonal/Mogloween/MergeShops/WalpurgaWitchWares.js");
if (typeof Include === "function") Include("Seasonal/Mogloween/MergeShops/WitchsCharms.js");

var MogloweenMergesDoAllMode = globalThis.MogloweenMergesDoAllMode = { all: 0, acOnly: 1, mergeMats: 2, select: 3 };
var MogloweenMergesDoAll = globalThis.MogloweenMergesDoAll = class MogloweenMergesDoAll {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "MogloweenMergesDoAll";
    this.MultiOptions = ["Generic", "Select"];
    this.Generic = this.BuildGenericOptions();
    this.Select = this.BuildSelectOptions();
    this.Bot = Bot;
    this.Core = Core;
  }
  get _CoreMogloween() { return __singleton("CoreMogloween"); }
  set _CoreMogloween(_v) {}
  get Mog() { return __singleton("CoreMogloween"); }
  set Mog(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Candy Dragon Egg", "Jiangshi", "Jiangshi Hair", "Jiangshi Locks", "Jiangshi Hat", "Jiangshi Cap", "Jiangshi Talisman Hair", "Jiangshi Talisman Locks", "Jiangshi Bandages", "MarshMeowllows", "Horehound Bits", "Kitty Cordials", "Gummy Brains", "Gold Voucher 25k", "Tactical Agent Alpha", "Tactical Agent Bravo", "Tactical Agent Bravo Beard", "Tactical Agent Bravo Locks", "Tactical Alpha Rifle", "Tactical Alpha Rifles", "Backup Ol Reliable Zombie Buster", "Orange Dye", "Green Dye", "Yellow Dye", "Black Dye", "Purple Dye", "Pink Dye ", "Royce\u0027s Direclaw", "Spectral Lycan", "Spectral Lycan\u0027s Hood", "Spectral Lycan\u0027s Morph", "Spectral Lycan\u0027s Backfur", "Howling Spectral Lycan", "Spectral Ground Flames", "Spectral Lycan\u0027s Spear", "Spectral Lycan\u0027s Claws ", "Nudibranch Roe", "Barnacle Rash", "Shrimp Noodle Pack", "Dzeza Welcome Pack", "Dzeza Coconuts", "Desiccated Bulbs", "Head of Hair", "Bucket of Molars", "Thok\u0027s War Armor", "Arcana\u0027s Vesture", "Metrea\u0027s Garb", "Juvania\u0027s Robes", "Great Calabaza Blade", "Great Calabaza Blades", "Pumpkin King\u0027s Revenge", "Dual Pumpkin King\u0027s Revenge", "Pumpkin Fever Staff", "Kabocha King Naginata", "Pumpkin King\u0027s Wrath", "Dual Pumpkin King\u0027s Wrath", "Pumpkin Fever Axe", "Pumpkin Fever Axes", "Thok\u0027s Hair", "Arcana\u0027s Locks", "Metrea\u0027s Locks", "Juvania\u0027s Locks", "Acromegalia Seed", "Depths Scale", "Darkovian Nobility Hair", "Darkovian Nobility Locks", "Darkovian Pup Hair", "Darkovian Pup Locks", "Silver Stake", "Glowball ", "Candy Corn", "Box-o-Chocolates", "Lol-E-Pop", "Ghostly Cape", "Cursed Bone Club", "Ivy Blade", "Blister\u0027s Chainsaw", "Medusa Curse", "Sinister Pumpkin Sickles", "Great Pumpkin King Sword", "Legion Token", "Diamond of Nulgath ", "Treats", "Ghastly Gummy ", "Blood Moon Token ", "Gothic Guest Hair", "Gothic Guest Locks", "Hollyhock Brew", "Owl\u0027s Dark Guise", "Poltergeistcorn Snack", "Poltergeistcorn Snacks", "Roosting Owl", "Rufous Wisdom Staff", "Sinema Snack", "Sinema Snacks", "Stikini Witch Visage", "Strikini Witch Morph", "Tiny Pink Princess Cupcake", "Tiny Pink Princess Cupcakes", "Upsizer", "Luna Dial", "Silverblood Blade", "Sventura", "Witch Princess\u0027 Hat"] || [])));
    if (((Bot.Config != null) && !Bot.Config.Get(Core.SkipOptions))) {
      Bot.Config.Configure();
    }
    Core.SetOptions();
    this.Mog.DoAll();
    for (const buy of __iter(this.GetMergeShopActions())) {
      buy();
    }
    Core.SetOptions(false);
  }
  GetMergeShopActions() {
    let buyMode = this.GetBuyMode();
    /* [skipped: YieldReturnStatement] */
    /* [skipped: YieldReturnStatement] */
    /* [skipped: YieldReturnStatement] */
    /* [skipped: YieldReturnStatement] */
    /* [skipped: YieldReturnStatement] */
    /* [skipped: YieldReturnStatement] */
    /* [skipped: YieldReturnStatement] */
    /* [skipped: YieldReturnStatement] */
    /* [skipped: YieldReturnStatement] */
    /* [skipped: YieldReturnStatement] */
    /* [skipped: YieldReturnStatement] */
    /* [skipped: YieldReturnStatement] */
    /* [skipped: YieldReturnStatement] */
    /* [skipped: YieldReturnStatement] */
    /* [skipped: YieldReturnStatement] */
  }
  GetBuyMode() {
    return this.ToBuyMode((((__c => __c == null ? null : __c.Get("Generic", "mode"))(Bot.Config)) ?? MogloweenMergesDoAllMode.all));
  }
  ToBuyMode(mode) {
    return ((mode === MogloweenMergesDoAllMode.acOnly) ? mergeOptionsEnum.acOnly : ((mode === MogloweenMergesDoAllMode.mergeMats) ? mergeOptionsEnum.mergeMats : ((mode === MogloweenMergesDoAllMode.select) ? mergeOptionsEnum.select : mergeOptionsEnum.all)));
  }
  BuildGenericOptions() {
    let options = [CoreBots.Instance.SkipOptions];
    (options.push(({})));
    (options.push(({})));
    return options;
  }
  BuildSelectOptions() {
    let options = [];
    this.AddMergeShopSelectOptions(options, "Alnswick Castle", __singleton("AlnswickCastleMerge").Select);
    this.AddMergeShopSelectOptions(options, "Candied Costumes", __singleton("CandiedCostumesMerge").Select);
    this.AddMergeShopSelectOptions(options, "Chroma Candy", __singleton("ChromaCandyMerge").Select);
    this.AddMergeShopSelectOptions(options, "Crescent", __singleton("CrescentMerge").Select);
    this.AddMergeShopSelectOptions(options, "Elodea\u0027s Candy Haul", __singleton("ElodeasCandyHaulMerge").Select);
    this.AddMergeShopSelectOptions(options, "Feast of the Depths", __singleton("FeastoftheDepths").Select);
    this.AddMergeShopSelectOptions(options, "Hunter\u0027s Reward", __singleton("HuntersReward").Select);
    this.AddMergeShopSelectOptions(options, "Mog-GLOW-ween", __singleton("MogGLOWweenMerge").Select);
    this.AddMergeShopSelectOptions(options, "Mogloween Seasonal", __singleton("MogloweenSeasonalMerge").Select);
    this.AddMergeShopSelectOptions(options, "Moonlight Khopesh", __singleton("MoonlightKhopeshMerge").Select);
    this.AddMergeShopSelectOptions(options, "Tricktown", __singleton("TricktownMerge").Select);
    this.AddMergeShopSelectOptions(options, "Ungourdly Gear", __singleton("UngourdlyGearMerge").Select);
    this.AddMergeShopSelectOptions(options, "Vampire Lord", __singleton("VampireLordMerge").Select);
    this.AddMergeShopSelectOptions(options, "Walpurga Witch Wares", __singleton("WalpurgaWitchWares").Select);
    this.AddMergeShopSelectOptions(options, "Witch\u0027s Charms", __singleton("WitchsCharms").Select);
    return options;
  }
  AddMergeShopSelectOptions(options, shopName, selectOptions) {
    (options.push(({})));
    (options.push(...(selectOptions || [])));
  }
};
MogloweenMergesDoAll.ToBuyMode = (...__a) => __singleton("MogloweenMergesDoAll").ToBuyMode(...__a);
MogloweenMergesDoAll.BuildGenericOptions = (...__a) => __singleton("MogloweenMergesDoAll").BuildGenericOptions(...__a);
MogloweenMergesDoAll.BuildSelectOptions = (...__a) => __singleton("MogloweenMergesDoAll").BuildSelectOptions(...__a);
MogloweenMergesDoAll.AddMergeShopSelectOptions = (...__a) => __singleton("MogloweenMergesDoAll").AddMergeShopSelectOptions(...__a);

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MogloweenMergesDoAll();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
