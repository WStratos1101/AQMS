// Transpiled by AQMS Roslyn AST Transpiler from Tools/EvaluateAccount.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var EvalAcc = globalThis.EvalAcc = class EvalAcc {
  constructor() {
    this.rareIDs = [21, 68, 35, 40, 55, 60, 65, 70, 75, 80, 90, 95];
    this.houseCat = ["Floor Item", "Wall Item", "House"];
    this.forgeEnhIDs = [8738, 8739, 8740, 8741, 8742, 8743, 8745, 8758, 8821, 8820, 8822, 8823, 8824, 8825, 8826, 8827, 9172, 9171];
    this.hmClasses = ["CardClasher", "Chrono Chaorruptor", "Chrono Commandant", "Chrono DataKnight", "Chrono DragonKnight", "ChronoCommander", "ChronoCorruptor", "Chronomancer", "Chronomancer Prime", "Classic Defender", "Classic Dragonlord", "Classic Guardian", "Continuum Chronomancer", "Corrupted Chronomancer", "Dark Master of Moglins", "Defender", "Dragonlord", "DoomKnight OverLord", "Dragon Knight", "Empyrean Chronomancer", "Eternal Chronomancer", "Flame Dragon Warrior", "Great Thief", "Guardian", "Heavy Metal Rockstar", "Heavy Metal Necro", "Immortal Chronomancer", "Infinity Knight", "Interstellar Knight", "Legion Paladin", "Master of Moglins", "Nechronomancer", "Necrotic Chronomancer", "NOT A MOD", "Nu Metal Necro", "Obsidian Paladin Chronomancer", "Overworld Chronomancer", "Paladin Chronomancer", "Paladin Highlord", "PaladinSlayer", "Quantum Chronomancer", "ShadowStalker of Time", "ShadowWalker of Time", "ShadowWeaver of Time", "Star Captain", "StarLord", "TimeKeeper", "TimeKiller", "Timeless Chronomancer", "Underworld Chronomancer", "Unchained Rocker"];
    this.racialGears = Enum.GetValues().Except(RacialGearBoost.None, RacialGearBoost.Drakath, RacialGearBoost.Orc);
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(Bot) {
    this.Evaluate();
  }
  Evaluate() {
    const __self = this;
    Bot.Bank.Open();
    Bot.Quests.Load(Array.from(this.forgeEnhIDs.Concat([793, 2937, 8042]) || []));
    Bot.Wait.ForTrue((() => ((Bot.Bank.Items || []).length > 0)), 20);
    let inv = Bot.Flash.GetGameObject("world.myAvatar.items");
    let bank = Bot.Flash.GetGameObject("world.bankinfo.items");
    let house = Bot.Flash.GetGameObject("world.myAvatar.houseitems");
    let usedACs = 0;
    let equipment = 0;
    let classes = 0;
    let hmClasses = 0;
    let miscItems = 0;
    let houseItems = 0;
    let dmgAll51Items = 0;
    let racial75Items = Array.from((this.racialGears || []).map((x => [x, false])) || []);
    let onePercentItems = 0;
    let rareItems = 0;
    let seasonalItems = 0;
    processItems("world.myAvatar.items");
    processItems("world.bankinfo.items");
    processItems("world.myAvatar.houseitems");
    let extraSlots = 0;
    processSlot("world.myAvatar.objData.iBagSlots", 60);
    processSlot("world.myAvatar.objData.iBankSlots", 50);
    processSlot("world.myAvatar.objData.iHouseSlots", 30);
    let accAge = accountAge(Bot.Flash.GetGameObject("world.myAvatar.objData.dCreated"));
    let gender = Bot.Flash.GetGameObject("world.myAvatar.objData.strGender");
    let ACs = Bot.Flash.GetGameObject("world.myAvatar.objData.intCoins");
    let badges = Core.Badges;
    if (Core.isCompletedBefore(793)) {
      (usedACs += 1200);
    }
    Bot.ShowMessageBox(((((((((((((((((((((((((((((((((((((`Level:				${Bot.Player.Level()}\n` + (((accAge != null) ? `Account Age:			${((accAge.Value.TotalDays / 365.2425))} years, ${(((accAge.Value.TotalDays - ((((accAge.Value.TotalDays / 365.2425)) * 365.2425)))) / 30)} months\n` : ""))) + (((badges != null) ? `Beta Tester:			${checkbox((badges || []).includes(2))}\n` : ""))) + (((badges != null) ? `Founder:				${checkbox((badges || []).includes(1))}\n` : ""))) + (((gender != null) ? `Gender:				${(((gender[1] === "M") ? "Male" : "Female"))}\n` : ""))) + `\nMaxed Factions:			${(Bot.Reputation.FactionList || []).filter((f => (f.Rank === 10))).length} out of ${Bot.Reputation.FactionList.length}\n`) + `Joined Legion:			${checkbox(Core.isCompletedBefore(793))}\n`) + `Treasure Potion Count:		${Bot.Inventory.GetQuantity(18927)}\n\n`) + `Current Gold:			${ToKMB((Math.Round((Bot.Player.Gold() / 100000)) * 100000))}\n`) + `Current ACs:			${ToKMB((Math.Floor((ACs / 1000)) * 1000))}${(((ACs > 0) ? "\u002B" : ""))}\n`) + `Spent ACs:			${ToKMB((Math.Floor((usedACs / 1000)) * 1000))}${(((usedACs > 0) ? "\u002B" : ""))}\n`) + `Extra Slots:			${extraSlots} slots worth ${(extraSlots * 200)} ACs\n\n`) + `Total Badge Count:		${(badges?.Count)}\n`) + `Support Badge Count:		${((__c => __c == null ? null : (__c || []).filter((b => (b.Category === BadgeCategory.Support))).length)(badges))}\n`) + `HeroMart Badge Count:		${((__c => __c == null ? null : (__c || []).filter((b => (b.Category === BadgeCategory.HeroMart))).length)(badges))}\n`) + `Exclusive Badge Count:		${((__c => __c == null ? null : (__c || []).filter((b => (b.Category === BadgeCategory.Exclusive))).length)(badges))}\n\n`) + `Equipment Count:			${equipment}\n`) + `Class Count:			${classes}\n`) + `HeroMart Class Count:		${hmClasses}\n`) + `Misc Item Count:			${miscItems}\n`) + `House Item Count:		${houseItems}\n`) + `Rare Item Count:			${rareItems}\n`) + `Seasonal Item Count:		${seasonalItems}\n`) + `1% Drop Item Count:		${onePercentItems}\n`) + `Collection Chest Count:		${((Bot.Inventory.Items || []).filter((x => isCollectionChest(x))).length + (Bot.Bank.Items || []).filter((x => isCollectionChest(x))).length)}\n\n`) + importantItemCheckbox(3, "Void Highlord", "Void Highlord (IoDA)")) + importantItemCheckbox(3, "Legion Revenant")) + importantItemCheckbox(3, "ArchMage")) + importantItemCheckbox(3, "Dragon of Time")) + importantItemCheckbox(3, "Lord of Order")) + importantItemCheckbox(3, "ArchPaladin")) + importantItemCheckbox(2, "Radiant Goddess of War")) + `Awescended:			${checkbox(Core.isCompletedBefore(8042))}\n`) + `75% Race DMG Weapons:		${(racial75Items || []).filter((x => x.Item2)).length} of the 5 Races\n`) + `51% DMG All Weapons:		${dmgAll51Items} out of 22\n\n`) + `Awe    Enhancements Unlocked:	${checkbox(Core.isCompletedBefore(2937))}\n`) + `Forge Enhancements Unlocked:	${(this.forgeEnhIDs || []).filter((q => Core.isCompletedBefore(q))).length} out of ${this.forgeEnhIDs.length}`), "Evaluation Complete");
    function processItems(prop) {
      let list = Bot.Flash.GetGameObject(prop);
      if ((list != null)) {
        (usedACs += (list || []).filter((item => (item.bCoins === 1))).Sum((x => x.iCost)));
        (onePercentItems += (list || []).filter((item => (item.iRty === 14))).length);
        (rareItems += (list || []).filter((item => (__self.rareIDs || []).includes(item.iRty))).length);
        (seasonalItems += (list || []).filter((item => (item.iRty === 50))).length);
        let _classes = 0;
        (classes += (_classes = (list || []).filter((item => (item.sIcon === "iiclass"))).length));
        let _miscItems = 0;
        (miscItems += (_miscItems = (list || []).filter((item => (item.sIcon === "iibag"))).length));
        let _houseItems = 0;
        (houseItems += (_houseItems = (list || []).filter((item => (__self.houseCat || []).includes(item.sType))).length));
        (equipment += (((list.length - _miscItems) - _houseItems) - _classes));
        (hmClasses += (list || []).filter((item => ((item.sIcon === "iiclass") && (__self.hmClasses || []).includes(item.sName)))).length);
        for (let i = 0; (i < racial75Items.length); i++) {
          if ((!racial75Items[i].Item2 && (list || []).some((item => ((item.sMeta != null) && ((item.sMeta) || []).includes(`${racial75Items[i].Item1}:1.75`)))))) {
            (racial75Items[i].Item2 = true);
          }
        }
        (dmgAll51Items += (list || []).filter((item => ((item.sMeta != null) && ((item.sMeta) || []).includes("dmgAll:1.51")))).length);
      }
    }
    function processSlot(prop, baseCount) {
      let slots = Bot.Flash.GetGameObject(prop);
      if ((slots > baseCount)) {
        (extraSlots += (slots - baseCount));
      }
    }
    function accountAge(input) {
      if ((input == null)) {
        return null;
      }
      let Months = ({});
      let output = String((input || []).slice(1, -(1)) || "").split(" ");
      let time = String(output[3] || "").split(":");
      return DateTime.Now.Subtract(({}));
    }
    function ToKMB(num) {
      if (((num > 999999999) || (num < -999999999))) {
        return String(num);
      } else {
        if (((num > 999999) || (num < -999999))) {
          return String(num);
        } else {
          if (((num > 999) || (num < -999))) {
            return String(num);
          } else {
            return String(num);
          }
        }
      }
    }
    function importantItemCheckbox(tabs, items) {
      let _tabs = "";
      for (let t = 0; (t < tabs); t++) {
        (_tabs += "\t");
      }
      return `${items[0]}:${_tabs}${checkbox(Core.CheckInventory(items, 1, true, false))}\n`;
    }
    function checkbox(check) {
      return `[ ${((check ? "\uD83D\uDDF8" : "\u200AX\u200A"))} ]`;
    }
    function isCollectionChest(item) {
      return ((item.Category === ItemCategory.Pet) && (((item.Name || []).includes("Chest") || (item.Name || []).includes("Collection"))));
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EvalAcc();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
