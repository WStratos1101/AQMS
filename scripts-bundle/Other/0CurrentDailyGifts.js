// Transpiled by AQMS Roslyn AST Transpiler from Other/0CurrentDailyGifts.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("CoreStory.js");

var Month = globalThis.Month = { January: 1, February: 2, March: 3, April: 4, May: 5, June: 6, July: 7, August: 8, September: 9, October: 10, November: 11, December: 12 };
var DailyGiftsMode = globalThis.DailyGiftsMode = { All_Chronological: 0, Rare_first_then_Permanent: 1, Permanent_first_then_Rare: 2, Permanent_only: 3, Rare_only: 4 };
var CurrentDailyGifts = globalThis.CurrentDailyGifts = class CurrentDailyGifts {
  constructor() {
    this.OptionsStorage = "CurrentDailyGifts";
    this.DontPreconfigure = true;
    this.Options = [CoreBots.Instance.SkipOptions, ({})];
    this.Permanent = DateTime.MaxValue;
    this.formatInfo = CultureInfo.CurrentUICulture.DateTimeFormat;
    this.mode = DailyGiftsMode.All_Chronological;
    this.secondHalf = false;
    this.Bot = Bot;
    this.Core = Core;
    this.sCore = Core;
  }
  get formatInfo() { return __singleton("DateTimeFormatInfo"); }
  set formatInfo(_v) {}
  get mode() { return __singleton("DailyGiftsMode"); }
  set mode(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetAllGifts(Bot.Config.Get("mode"));
    Core.SetOptions(false);
  }
  GetAllGifts(mode) {
    let Day = 29;
    let Month = 3;
    let Year = 2023;
    let lastUpdate = ({});
    Core.Logger(("Last update to this bot was on: " + (String(lastUpdate) || []).slice(0, 10)));
    (this.mode = mode);
    Core.Logger(("Selected mode: " + String(String(mode) || "").replaceAll("_", " ")));
    for (let i = 0; (i < 2); i++) {
      this.GetGift(this.Permanent, "legionarena", "Blade Master", "Soulfire Scarf", "Soulfire Sheath", "Soulfire Sheath \u002B Scarf");
      this.GetGift(this.Permanent, "maul", "Vending Machine", "Carmel Sandwich Cookie", "Carmel Sandwich Cookies", "Chocolate Sandwich Cookie", "Dual Sandwich Cookies", "Grilled Provolone Sandwich", "Milanesa And Mashed Potatoes", "Sweet Tart", "Sweet Tart with Coconut");
      this.GetGift(this.Permanent, "garden", "Fa", "Re and Fa House Guest Duo");
      this.GetGift(this.Permanent, "garden", "Creature 83", "Creature 83 Bat", "Bag of Creature 83 Fluffles", "Creature 83 Bats", "Creature 83 Hoodie", "Creature 83 Hood \u002B Locks", "Creature 83 Hood");
      this.GetGift(this.Permanent, "eden", "Klawaii Machine", "Apa\u0027s Tour Guide Morph", "Crystallis Megaphone", "Eden City Tour Flag", "Eden Tour Guide\u0027s Vest", "Eta\u0027s Tour Guide Morph", "Furled Eden City Umbrella", "Key to Eden City", "Keys to Eden City", "Rainy Day Tour Guide");
      this.GetGift(this.Permanent, "garden", "Creature 83", "Chibi Darkon\u0027s Shag", "Chibi Darkon\u0027s Twintails", "Chibi Drago\u0027s Shag", "Chibi Drago\u0027s Twintails", "Chibi Fa\u0027s Shag", "Chibi Fa\u0027s Twintails", "Chibi La\u0027s Shag", "Chibi La\u0027s Twintails", "Chibi Mi\u0027s Shag", "Chibi Mi\u0027s Twintails", "Chibi Re\u0027s Shag", "Chibi Re\u0027s Twintails", "Chibi So\u0027s Shag", "Chibi So\u0027s Twintails", "Chibi Suki\u0027s Shag", "Chibi Suki\u0027s Twintails", "Chibi Ti\u0027s Shag", "Chibi Ti\u0027s Twintails");
      this.GetGift(this.Permanent, "garden", "Creature 72", "Chibi Darkon\u0027s Pillow", "Chibi Drago\u0027s Pillow", "Chibi Fa\u0027s Pillow", "Chibi La\u0027s Pillow", "Chibi Mi\u0027s Pillow", "Chibi Re\u0027s Pillow", "Chibi So\u0027s Pillow", "Chibi Suki\u0027s Pillow", "Chibi Ti\u0027s Pillow");
      this.GetGift(this.Permanent, "falcontower", "Alteon", "Alteon\u0027s Dragon Sword", "Alteon\u0027s Polished Dragon Sword");
      this.GetGift(this.Permanent, "aqlesson", "Carnax", "Guardian Blade Evolution", "Sanctified Guardian Blade");
      this.GetGift(this.Permanent, "superdeath", "Super Death", "HeroSmash Electina Guard", "HeroSmash General Smash Guard", "HeroSmash Hottica Guard", "HeroSmash Rider Guard", "HeroSmash Ultimate Good Guard", "HeroSmash Ultimate Evil Guard");
      this.GetGift(this.Permanent, "dflesson", "Fluffy the Dracolich", "Zurvana\u0027s Blessing", "Zurvana\u0027s Wrath", "Zurvana\u0027s Wrath", "Zurvana\u0027s Pity", "Zurvana\u0027s Pity");
      this.GetGift(this.Permanent, "mqlesson", "Dragonoid", "Dragonoid Edge", "Dragonoid Edges");
      this.GetGift(this.Permanent, "aqw3d", "Trolluk", "Underworld Anguish Scythe");
      this.GetGift(this.Permanent, "twilightzone", "Leviathan", "Fallen Leviathan\u0027s Spear", "Staff of the Twilight Sea God", "Sea Dragon\u0027s Scimitars", "Sea Dragon\u0027s Scimitar");
      this.GetGift(this.Permanent, "brokenwoods", "Eldritch Amalgamation", "Diabolical Warden\u0027s Katana", "Diabolical Warden\u0027s Katanas", "Possessed Diabolical Blade", "Inflamed Diabolical Tail", "Diabolical Banner", "Diabolical Bed", "Diablocal BookShelf", "Diabolical Torch");
      if ((DateTime.Now <= this.AvailableUntil(31, 12))) {
        if (!Core.CheckInventory("Darkest BladeMaster Assassin", false)) {
          if (!Core.CheckInventory("Legion Token", 6666)) {
            this.Legion.FarmLegionToken(6666);
          }
          Core.BuyItem("underworld", 238, "Darkest BladeMaster Assassin");
        }
      }
      if ((DateTime.Now <= this.AvailableUntil(31, 12))) {
        if (!Core.CheckInventory("CyberStrike Achievement Blade", false)) {
          Core.BuyItem("ebilmegamall", 2641, "CyberStrike Achievement Blade");
        }
        if (!Core.CheckInventory("CyberStrike Achievement Blades", false)) {
          Core.BuyItem("ebilmegamall", 2641, "CyberStrike Achievement Blades");
        }
        if (!Core.CheckInventory("CyberStrike Blade Pet", false)) {
          Core.BuyItem("ebilmegamall", 2641, "CyberStrike Blade Pet");
        }
      }
      this.GetGift(this.AvailableUntil(31, 12), "ebilmegamall", "Black BOGOdrone Prime", "Cyber Hacker Ninja", "Umbra Cobra\u0027s Serpentine Staff");
      this.GetGift(this.AvailableUntil(31, 12), "shinkansen", "Saint Apa", "Crystallis Saint\u0027s Hair", "Crystallis Sovereign\u0027s Locks");
      this.GetGift(this.AvailableUntil(31, 12), "shinkansen", "Saint Eta", "Brilliant Hood of The Anomaly", "Radiant Hood of the Anomaly");
      (this.secondHalf = true);
      if (((mode === 0) || (mode >= 3))) {
        break;
      }
    }
  }
  __ov_GetGift_0(expiresAt, map, monster, items) {
    if ((expiresAt === this.Permanent)) {
      switch (this.mode) {
        case DailyGiftsMode.Permanent_first_then_Rare:
          if (this.secondHalf) {
            return;
          }
          break;
        case DailyGiftsMode.Rare_first_then_Permanent:
          if (!this.secondHalf) {
            return;
          }
          break;
        case DailyGiftsMode.Rare_only:
          return;
      }
    } else {
      if ((expiresAt.AddDays(1) < DateTime.Now)) {
        return;
      }
      switch (this.mode) {
        case DailyGiftsMode.Permanent_first_then_Rare:
          if (!this.secondHalf) {
            return;
          }
          break;
        case DailyGiftsMode.Rare_first_then_Permanent:
          if (this.secondHalf) {
            return;
          }
          break;
        case DailyGiftsMode.Permanent_only:
          return;
      }
    }
    if (!Core.isSeasonalMapActive(map)) {
      return;
    }
    if (Core.CheckInventory(items, false)) {
      return;
    }
    Bot.Drops.Add(items);
    Core.Logger(((((`Daily Gift from ${monster} in /${String(map || "").toLowerCase()}, ` + (((expiresAt === this.Permanent) ? "they\u0027re permanent. " : `available untill ${(String(expiresAt) || []).slice(0, 10)}. `))) + `This monster drops the following items:\n[${DateTime.Now}] (GetGift) "`) + (items || []).join("\u0022 | \u0022")) + "\u0022"));
    for (const item of __iter(items)) {
      Core.HuntMonster(map, monster, item, 1, false, false);
      Core.ToBank(item);
    }
  }
  __ov_GetGift_1(expiresAt, map, monsterMapID, items) {
    if ((expiresAt === this.Permanent)) {
      switch (this.mode) {
        case DailyGiftsMode.Permanent_first_then_Rare:
          if (this.secondHalf) {
            return;
          }
          break;
        case DailyGiftsMode.Rare_first_then_Permanent:
          if (!this.secondHalf) {
            return;
          }
          break;
        case DailyGiftsMode.Rare_only:
          return;
      }
    } else {
      if ((expiresAt.AddDays(1) < DateTime.Now)) {
        return;
      }
      switch (this.mode) {
        case DailyGiftsMode.Permanent_first_then_Rare:
          if (!this.secondHalf) {
            return;
          }
          break;
        case DailyGiftsMode.Rare_first_then_Permanent:
          if (this.secondHalf) {
            return;
          }
          break;
        case DailyGiftsMode.Permanent_only:
          return;
      }
    }
    if (!Core.isSeasonalMapActive(map)) {
      return;
    }
    let monster = Bot.Monsters.MapMonsters.Find((m => (m.MapID === monsterMapID)));
    if ((monster == null)) {
      Core.Logger(`Something went wrong, the bot could not find any monster by the MapID of ${monsterMapID} in ${map}. Please report.`);
      return;
    }
    if (Core.CheckInventory(items, false)) {
      return;
    }
    Bot.Drops.Add(items);
    Core.Logger(((((`Daily Gift from ${monster.Name} in /${String(map || "").toLowerCase()}, ` + (((expiresAt === this.Permanent) ? "they\u0027re permanent. " : `available untill ${(String(expiresAt) || []).slice(0, 10)}. `))) + `This monster drops the following items:\n[${DateTime.Now}] (GetGift) "`) + (items || []).join("\u0022 | \u0022")) + "\u0022"));
    for (const item of __iter(items)) {
      Core.HuntMonsterMapID(map, monster.MapID, item, 1, false, false);
      Core.ToBank(item);
    }
  }
  GetGift(...__a) {
    const __n = __a.length;
    if (__n >= 3 && __n <= 99) return this.__ov_GetGift_0(...__a);
    if (__n >= 3 && __n <= 99) return this.__ov_GetGift_1(...__a);
    return this.__ov_GetGift_0(...__a);
  }
  __ov_AvailableUntil_0(Day, Month, Year = 2025) {
    return [];
  }
  __ov_AvailableUntil_1(Day, Month, Year = 2025) {
    return [];
  }
  AvailableUntil(...__a) {
    const __n = __a.length;
    if (__n >= 2 && __n <= 3 && typeof __a[0] === "number") return this.__ov_AvailableUntil_0(...__a);
    if (__n >= 2 && __n <= 3 && typeof __a[0] === "number") return this.__ov_AvailableUntil_1(...__a);
    if (__n >= 2 && __n <= 3) return this.__ov_AvailableUntil_0(...__a);
    if (__n >= 2 && __n <= 3) return this.__ov_AvailableUntil_1(...__a);
    return this.__ov_AvailableUntil_0(...__a);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CurrentDailyGifts();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
