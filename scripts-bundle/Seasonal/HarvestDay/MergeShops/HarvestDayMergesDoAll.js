// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/HarvestDay/MergeShops/HarvestDayMergesDoAll.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Seasonal/HarvestDay/MergeShops/AutumnMerge.js");
if (typeof Include === "function") Include("Seasonal/HarvestDay/MergeShops/EbilCorpCafeMerge.js");
if (typeof Include === "function") Include("Seasonal/HarvestDay/MergeShops/EbilCorpHQMerge.js");
if (typeof Include === "function") Include("Seasonal/HarvestDay/MergeShops/FreeasaBirdMerge.js");
if (typeof Include === "function") Include("Seasonal/HarvestDay/MergeShops/HarvestDayParadeMerge.js");
if (typeof Include === "function") Include("Seasonal/HarvestDay/MergeShops/HarvestMerge.js");
if (typeof Include === "function") Include("Seasonal/HarvestDay/MergeShops/ManaHarvestMerge.js");
if (typeof Include === "function") Include("Seasonal/HarvestDay/MergeShops/MoglinFeastMerge.js");
if (typeof Include === "function") Include("Seasonal/HarvestDay/MergeShops/NightmareHarvestMerge.js");
if (typeof Include === "function") Include("Seasonal/HarvestDay/MergeShops/NightmareHarvestWarMerge.js");
if (typeof Include === "function") Include("Seasonal/HarvestDay/MergeShops/RobinasHarvestMerge.js");
if (typeof Include === "function") Include("Seasonal/HarvestDay/MergeShops/HarvestMenuShop.js");
if (typeof Include === "function") Include("Seasonal/HarvestDay/CoreHarvestDay.js");

var HarvestDayMergesDoAllMode = globalThis.HarvestDayMergesDoAllMode = { all: 0, acOnly: 1, mergeMats: 2, select: 3 };
var HarvestDayMergesDoAll = globalThis.HarvestDayMergesDoAll = class HarvestDayMergesDoAll {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "HarvestDayMergesDoAll";
    this.MultiOptions = ["Generic", "Select"];
    this.Generic = this.BuildGenericOptions();
    this.Select = this.BuildSelectOptions();
    this.Bot = Bot;
    this.Core = Core;
  }
  get HarvestDay() { return __singleton("CoreHarvestDay"); }
  set HarvestDay(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Fallen Leaf", "Gold Flake", "Gnarled Wood", "Blight Bone", "Turdraken Carver", "Harvest Rifle", "Turdraken Carvers", "Vintage Shotgun", "Cranberry Shoulder Imp", "Nightmare Medal ", "Earplug ", "Golden Leaves", "Persimmon Branch", "Fall Fruit Basket", "Fae Dust", "Fall Fae Assassin Morph", "Fall Fae Assassin Visage", "Emergency Rations", "Glossly Chestnut Waves", "Glossy Chestnut Locks", "Goredon\u0027s Zard Sauce", "Harvest Golem Parfait", "Ultra Turdrakogiblet", "Wretched Rider Meat", "Overgourd Seed", "Autumnal Civilian", "Maple Leaf", "Burnt Feather", "Autumnal Civilian Hair", "Autumnal Locks", "Scarbucks Pumpkin Spice Latte", "Scarbucks Pumpkin Pie", "Iron Ore", "TurKing Claw", "Guncraft Shadowslayer Big Iron", "Guncraft Shadowslayer Big Irons ", "Pink Balloon Scrap", "Green Balloon Scrap", "Red Balloon Scrap ", "Stymphalian\u0027s Bronze Feather", "Tin Can of ???", "PACVEC Mach 1.0", "PACVEC Helm", "PACVEC Visor", "PACVEC Guard", "PACVEC Battle Wings", "PACVEC Battle Hammer", "PACVEC Railgun", "PACVEC Alien", "EbilCoin", "Ebil Operative", "Ebil Operative Hair \u002B Mask", "Ebil Operative Protective Gear", "Ebil Operative Hair \u002B Muffler", "Ebil Operative Hair \u002B Scarf", "Ebil Operative Edgy Hair \u002B Mask", "Ebil Operative Edgy Protective Gear", "Ebil Operative Edgy Hair \u002B Scarf", "Ebil Operative Edgy Hair \u002B Muffler", "Ebil Operative Mask Helm", "Ebil Operative Helm \u002B Scarf", "Ebil Operative Hood \u002B Mask", "Ebil Operative Crossed Baton Blades", "Ebil Operative Cape", "Ebil Operative Baton Blade", "Ebil Operative Death Blade", "Ebil Operative Long Baton", "Ebil Operative Tactical Rifle", "Bone Harvester Eye", "Bone Harvester Morph", "Hans\u0027 Chore Voucher"] || [])));
    Core.SetOptions();
    this.HarvestDay.DoAll();
    for (const buy of __iter(this.GetMergeShopActions())) {
      if (Bot.ShouldStop()) {
        break;
      }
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
  }
  GetBuyMode() {
    return this.ToBuyMode((((__c => __c == null ? null : __c.Get("Generic", "mode"))(Bot.Config)) ?? HarvestDayMergesDoAllMode.all));
  }
  ToBuyMode(mode) {
    return ((mode === HarvestDayMergesDoAllMode.acOnly) ? mergeOptionsEnum.acOnly : ((mode === HarvestDayMergesDoAllMode.mergeMats) ? mergeOptionsEnum.mergeMats : ((mode === HarvestDayMergesDoAllMode.select) ? mergeOptionsEnum.select : mergeOptionsEnum.all)));
  }
  BuildGenericOptions() {
    return [CoreBots.Instance.SkipOptions, ({})];
  }
  BuildSelectOptions() {
    let options = [];
    this.AddMergeShopSelectOptions(options, "Autumn", __singleton("AutumnMerge").Select);
    this.AddMergeShopSelectOptions(options, "Ebil Corp Cafe", __singleton("EbilCorpCafeMerge").Select);
    this.AddMergeShopSelectOptions(options, "Ebil Corp HQ", __singleton("EbilHQMerge").Select);
    this.AddMergeShopSelectOptions(options, "Free as a Bird", __singleton("FreeasaBirdMerge").Select);
    this.AddMergeShopSelectOptions(options, "Harvest Day Parade", __singleton("HarvestDayParadeMerge").Select);
    this.AddMergeShopSelectOptions(options, "Harvest", __singleton("HarvestMerge").Select);
    this.AddMergeShopSelectOptions(options, "Mana Harvest", __singleton("ManaHarvestMerge").Select);
    this.AddMergeShopSelectOptions(options, "Moglin Feast", __singleton("MoglinFeastMerge").Select);
    this.AddMergeShopSelectOptions(options, "Nightmare Harvest", __singleton("NightmareHarvestMerge").Select);
    this.AddMergeShopSelectOptions(options, "Nightmare Harvest War", __singleton("NightmareHarvestWarMerge").Select);
    this.AddMergeShopSelectOptions(options, "Robina\u0027s Harvest", __singleton("RobinasHarvestMerge").Select);
    this.AddMergeShopSelectOptions(options, "Harvest Menu", __singleton("HarvestMenuShop").Select);
    return options;
  }
  AddMergeShopSelectOptions(options, shopName, selectOptions) {
    (options.push(({})));
    (options.push(...(selectOptions || [])));
  }
};
HarvestDayMergesDoAll.ToBuyMode = (...__a) => __singleton("HarvestDayMergesDoAll").ToBuyMode(...__a);
HarvestDayMergesDoAll.BuildGenericOptions = (...__a) => __singleton("HarvestDayMergesDoAll").BuildGenericOptions(...__a);
HarvestDayMergesDoAll.BuildSelectOptions = (...__a) => __singleton("HarvestDayMergesDoAll").BuildSelectOptions(...__a);
HarvestDayMergesDoAll.AddMergeShopSelectOptions = (...__a) => __singleton("HarvestDayMergesDoAll").AddMergeShopSelectOptions(...__a);

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new HarvestDayMergesDoAll();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
