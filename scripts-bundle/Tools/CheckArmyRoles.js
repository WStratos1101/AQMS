// Transpiled by AQMS Roslyn AST Transpiler from Tools/CheckArmyRoles.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var CheckArmyRoles = globalThis.CheckArmyRoles = class CheckArmyRoles {
  constructor() {
    this.dpsClasses = ["Dragon of Time", "Glacial Berserker", "Guardian", "Legion DoomKnight", "Legion Revenant", "LightCaster", "Lycan", "Psionic MindBreaker", "Void HighLord"];
    this.farmerClasses = ["Abyssal Angel", "ArchMage", "Blaze Binder", "Daimon", "Dragon of Time", "Eternal Inversionist", "Firelord Summoner", "Legion Revenant", "Dark Master of Moglins", "Master of Moglins", "NCM", "Scarlet Sorceress", "ShadowScythe General", "Shaman"];
    this.supportClasses = ["ArchFiend", "ArchPaladin", "Frostval Barbarian", "Infinity Titan", "Dark Legendary Hero", "Legendary Hero", "Legion Revenant", "LightCaster", "Lord of Order", "NorthLands Monk", "Quantum Chronomancer", "Continuum Chronomancer", "StoneCrusher"];
    this.rareIDs = [21, 68, 35, 40, 55, 60, 65, 70, 75, 80, 90, 95];
    this.houseCat = ["Floor Item", "Wall Item", "House"];
    this.forgeEnhIDs = [8738, 8739, 8740, 8741, 8742, 8743, 8745, 8758, 8821, 8820, 8822, 8823, 8824, 8825, 8826, 8827, 9172, 9171];
    this.ForgeQuests = [["Forge Weapon Enhancement", 8738], ["Lacerate", 8739], ["Smite", 8740], ["Hero\u0027s Valiance", 8741], ["Arcana\u0027s Concerto", 8742], ["Absolution", 8743], ["Avarice", 8745], ["Praxis", 9171], ["Acheron", 8820], ["Elysium", 8821], ["Penitence", 8822], ["Lament", 8823], ["Vim, Ether", 8824], ["Anima", 8826], ["Pneuma", 8827], ["Dauntless", 9172], ["Forge Cape Enhancement", 8758], ["Examen", 8825]];
    this.HeroMartClasses = ["Chronomancer", "Chronomancer Prime", "Timeless Chronomancer", "Continuum Chronomancer", "Quantum Chronomancer", "Nechronomancer", "Necrotic Chronomancer", "Corrupted Chronomancer", "Underworld Chronomancer", "Overworld Chronomancer", "Empyrean Chronomancer", "Eternal Chronomancer", "Immortal Chronomancer", "Obsidian Paladin Chronomancer", "Paladin Chronomancer", "Chrono Chaorruptor", "Chrono Commandant", "Chrono DataKnight", "Chrono DragonKnight", "Chrono ShadowHunter", "Chrono ShadowSlayer", "ChronoCorruptor", "ChronoCommander", "Phantom Chronomancer", "Phantasm Chronomancer", "Draconic Chronomancer", "CardClasher", "Classic Guardian", "Guardian", "Classic Dragonlord", "Dragonlord", "Dragon Knight", "Classic Defender", "Defender", "DoomKnight OverLord", "Legion Paladin", "Paladin Highlord", "PaladinSlayer", "Master of Moglins", "Dark Master of Moglins", "Heavy Metal Necro", "Heavy Metal Rockstar", "Nu Metal Necro", "Unchained Rocker", "ShadowStalker of Time", "ShadowWalker of Time", "ShadowWeaver of Time", "TimeKeeper", "TimeKiller", "Interstellar Knight", "Infinity Knight", "Star Captain", "StarLord", "Flame Dragon Warrior", "Great Thief", "NOT A MOD"];
    this.ApostleWeapons = ["Exalted Penultima", "Exalted Unity", "Exalted Apotheosis"];
    this.Apostleinsignias = ["Ezrajal Insignia", "Warden Insignia", "Engineer Insignia"];
    this.BishopClasses = ["Chaos Avenger", "ArchMage", "Legion Revenant", "Void HighLord", "Dragon of Time", "Verus DoomKnight", "Arcana Invoker", "Sovereign of Storms"];
    this.NulgathItems = ["Nulgath Insignia", "Sin of the Abyss", "Sin of Revontheus", "Empowered Overfiend Blade", "Empowered Ungodly Reavers", "Empowered Shadow Spear", "Empowered Bloodletter", "Empowered Prismatic Manslayers", "Empowered Prismatic Manslayer", "Empowered Legacy of Nulgath", "Empowered Worshipper of Nulgath", "Empowered Evolved Fiend", "Empowered Evolved Void", "Empowered Evolved Blood", "Empowered Evolved Hex", "Empowered Evolved Shadow"];
    this.DageItems = ["Dage the Evil Insignia", "Necrotic Blade of the Underworld", "Empowered Caladbolg", "Empowered Dual Caladbolgs", "Empowered Lich King", "Empowered Undead Champion", "Empowered Bonfire Altar", "Empowered Forge Spawn", "Empowered Paragon Plate", "Empowered BladeMaster", "Empowered BladeMaster\u0027s Katana", "Empowered Dual Katanas", "Empowered Dark Caster", "Empowered Prismatic Paragon"];
    this.FiftyOneWeapons = ["Necrotic Sword of Doom", "Hollowborn Sword of Doom", "Necrotic Blade of the Underworld", "Necrotic Sword of the Abyss", "Providence", "Sin of the Abyss", "Exalted Apotheosis", "Dual Exalted Apotheosis", "Greatblade of the Entwined Eclipse", "Star Light of the Empyrean"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get racialGears() { return Enum.GetValues().Except(RacialGearBoost.None, RacialGearBoost.Drakath, RacialGearBoost.Orc); }
  set racialGears(_v) {}
  ScriptMain(Bot) {
    this.Evaluate();
  }
  Evaluate() {
    const __self = this;
    while ((!Bot.ShouldStop() && !Bot.Player.IsLoggedIn())) {
      Core.Sleep();
    }
    if ((Bot.House.Items || []).some((h => h.Equipped))) {
      Bot.Send.Packet(`%xt%zm%house%1%${Core.Username()}%`);
      Bot.Wait.ForMapLoad("house");
    }
    Bot.Bank.Open();
    Bot.Quests.Load(Array.from(this.forgeEnhIDs.Concat([793, 2937, 8042]) || []));
    Bot.Wait.ForTrue((() => ((Bot.Bank.Items || []).length > 0)), 20);
    let dmgAll51Items = 0;
    let racial75Items = Array.from((this.racialGears || []).map((x => [x, false])) || []);
    Core.Logger("\uD83D\uDDC2\uFE0F Checking Player Inventory Items...");
    processItems("world.myAvatar.items");
    Core.Logger("\uD83C\uDFE6 Reviewing Player Bank Items...");
    processItems("world.bankinfo.items");
    Core.Logger("\uD83C\uDFE0 Evaluating Player House Items...");
    processItems("world.myAvatar.houseitems");
    Core.Logger("\uD83D\uDCDD Compiling and formatting all data for the final output...");
    Bot.ShowMessageBox((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((`Evaluation ID: ${this.GenerateEvaluationID()}\n` + `Extra Secutity: Account Item Count: ${(Bot.Inventory.Items.Concat(Bot.Bank.Items).Concat(Bot.House.Items) || []).length}\n`) + `Ｅｎｈａｎｃｅｍｅｎｔｓ\n`) + `(Victor of War) Valiance:				${this.Checkbox(Core.isCompletedBefore(8741))}\n`) + `(Conductor of War) Arcana:				${this.Checkbox(Core.isCompletedBefore(8741))}\n`) + `(Conductor of War) Arcana's Concerto:		${this.Checkbox(Core.isCompletedBefore(8742))}\n`) + `(Deliverance of War) Elysium:			${this.Checkbox(Core.isCompletedBefore(8821))}\n`) + `(Reflectionist of War) Examen:			${this.Checkbox(Core.isCompletedBefore(8825))}\n`) + `(Penitent of War) Pentience:			${this.Checkbox(Core.isCompletedBefore(8822))}\n`) + `(Miltonious of War) Ravenous:			${this.Checkbox(Core.isCompletedBefore(9560))}\n`) + `(Shadow of War) Dauntless:			${this.Checkbox(Core.isCompletedBefore(9172))}\n`) + `Ｃｌａｓｓｅｓ\n`) + "(Avenger of War) ") + this.importantItemCheckbox(3, "Chaos Avenger")) + "(ArchMage of War) ") + this.importantItemCheckbox(3, "ArchMage")) + "(Revenant of War) ") + this.importantItemCheckbox(3, "Legion Revenant")) + "(Highlord of War) ") + this.importantItemCheckbox(3, "Void Highlord", "Void Highlord (IoDA)")) + "(Vera of War) ") + this.importantItemCheckbox(3, "Verus DoomKnight")) + "(Eternal Dragon of War) ") + this.importantItemCheckbox(2, "Dragon of Time")) + "(Diviner of War) ") + this.importantItemCheckbox(3, "Arcana Invoker")) + "(Tempest of War) ") + this.importantItemCheckbox(2, "Sovereign of Storms")) + "(Autist Of War) ") + this.importantItemCheckbox(3, "Martial Artist")) + "(Vindicator of War) ") + this.importantItemCheckbox(2, "Hollowborn Vindicator")) + `Ｗｅａｐｏｎｓ\n`) + "(Prisoner of War) ") + this.importantItemCheckbox(1, "Hollowborn Reaper\u0027s Scythe")) + "(Primordial of War) ") + this.importantItemCheckbox(2, "Necrotic Sword of Doom")) + "(Wraith of War) ") + this.importantItemCheckbox(2, "Hollowborn Sword of Doom")) + "(Legatus of War) ") + this.importantItemCheckbox(1, "Necrotic Blade of the Underworld")) + "(Chauvinist of War) ") + this.importantItemCheckbox(1, "Necrotic Sword of the Abyss")) + "(Prudence of War) ") + this.importantItemCheckbox(3, "Providence")) + "(Sinner of War) ") + this.importantItemCheckbox(3, "Sin of the Abyss")) + "(Deacon of War) ") + this.importantItemCheckbox(2, "Exalted Apotheosis")) + "(Deacon of War) ") + this.importantItemCheckbox(2, "Dual Exalted Apotheosis")) + "(Celestial of War) ") + this.importantItemCheckbox(1, "Greatblade of the Entwined Eclipse")) + "(Starlight of War) ") + this.importantItemCheckbox(2, "Star Light of Destiny", "Star Lights of Destiny")) + "(Mysteries of War) ") + this.importantItemCheckbox(2, "Sin of the Underworld")) + "(Enoch of War)") + this.importantItemCheckbox(1, "Gramiel\u0027s Divine Enoch")) + `Ａｒｍｏｒ\n`) + `(Ascendant of War) Awescended:			${this.Checkbox(Core.isCompletedBefore(8042))}\n`) + "(Radiant Goddess of War) ") + this.importantItemCheckbox(1, "Radiant Goddess of War")) + `Ｃｈｒｏｎｏ Ｃｈｅｃｋ\n`) + `(Time Lord of War) Chronomancer			${this.Checkbox(this.ChronoOwned())}\n`) + `Ｅｎｄ Ｃｈｅｃｋｓ\n`) + `Apprentice of War:				${this.Checkbox(this.ApprenticeOfWar())}\n`) + `Master of War:					${this.Checkbox(this.MasterofWar())}\n`) + `Apostle of War:					${this.Checkbox(this.Apostleofwar())}\n`) + `Bishop of War:					${this.Checkbox(this.BishopofWar())}\n`) + `Cardinal of War:					${this.Checkbox(this.CardinalofWar())}\n`) + `51% DMG All Weapons:				${dmgAll51Items} out of 30\n\n`) + "\n") + "\n") + `Ｉｎｆｏ  Ｆｏｒ  Ｐｌａｙｅｒ\n`) + this.GetStatusReport()), "Evaluation Complete");
    Core.Logger("\u2705 All processes complete! Ready for final review.");
    function processItems(prop) {
      let list = Bot.Flash.GetGameObject(prop);
      if ((list != null)) {
        for (let i = 0; (i < racial75Items.length); i++) {
          if ((!racial75Items[i].Item2 && (list || []).some((item => ((item.sMeta != null) && ((item.sMeta) || []).includes(`${racial75Items[i].Item1}:1.75`)))))) {
            (racial75Items[i].Item2 = true);
          }
        }
        (dmgAll51Items += (list || []).filter((item => ((item.sMeta != null) && ((item.sMeta) || []).includes("dmgAll:1.51")))).length);
      }
    }
  }
  ApprenticeOfWar() {
    return ((((Bot.Player.Level() >= 100) && (Bot.Inventory.Items.Concat(Bot.Bank.Items) || []).some((item => (this.dpsClasses || []).includes(item.Name)))) && (Bot.Inventory.Items.Concat(Bot.Bank.Items) || []).some((item => (this.farmerClasses || []).includes(item.Name)))) && (Bot.Inventory.Items.Concat(Bot.Bank.Items) || []).some((item => (this.supportClasses || []).includes(item.Name))));
  }
  MasterofWar() {
    let dmgAllValue = null;
    let value = null;
    let boostTypes = ["dmgAll", "Dragonkin", "Elemental", "Human", "Undead", "Chaos"];
    let HasThirtyPerceptArmor = (Bot.Inventory.Items.Concat(Bot.Bank.Items) || []).some((item => ((((item != null) && (item.Meta != null)) && (((double.TryParse(String(Core.GetBoostFloat(item, "dmgAll")), null) && (dmgAllValue >= 1.3)) || (boostTypes.Skip(1) || []).every((boostType => (double.TryParse(String(Core.GetBoostFloat(item, boostType)), null) && (value >= 1.3))))))) && !this.IsNonWeapon(item))));
    return ((this.ApprenticeOfWar() && HasThirtyPerceptArmor) && this.MasterofWarMeta());
  }
  Apostleofwar() {
    return (this.MasterofWar() && (this.ApostleWeapons.Concat(this.Apostleinsignias) || []).some((item => Core.CheckInventory([item], true, false))));
  }
  BishopofWar() {
    return (((((this.Apostleofwar() && (Bot.Inventory.Items.Concat(Bot.Bank.Items) || []).some((item => ((item != null) && (Core.GetBoostFloat(item, "dmgAll") >= 1.5))))) && Core.CheckInventory(this.BishopClasses, true, false)) && Core.CheckInventory(this.NulgathItems, true, false)) && Core.CheckInventory(this.DageItems, true, false)) && Core.CheckInventory(this.FiftyOneWeapons, true, false));
  }
  CardinalofWar() {
    let hasEnhancements = ((([8738, 8739, 8740, 8741, 8742, 8758, 8821, 8820, 9560, 8744] || []).some((id => Core.isCompletedBefore(id))) && ([8826, 8825, 8758, 8827, 8824] || []).some((id => Core.isCompletedBefore(id)))) && ([8743, 8745, 8758, 8823, 8822, 8744] || []).some((id => Core.isCompletedBefore(id))));
    let FiftyOneWeaponsOwned = (this.FiftyOneWeapons || []).filter((weapon => (Bot.Inventory.Items.Concat(Bot.Bank.Items) || []).some((item => (item.Name === weapon))))).length;
    let bishopClassesOwned = (this.BishopClasses || []).filter((cls => (Bot.Inventory.Items.Concat(Bot.Bank.Items) || []).some((item => (item.Name === cls))))).length;
    return ((((this.BishopofWar() && (bishopClassesOwned >= 4)) && (FiftyOneWeaponsOwned >= 4)) && hasEnhancements) && ((Core.isCompletedBefore(8918) || Core.CheckInventory("ArchMage", false))));
  }
  importantItemCheckbox(tabs = 0, items) {
    let _tabs = ({});
    let check = Core.CheckInventory(items, 1, true, false);
    return `${items[0]}:${_tabs}${this.Checkbox(check)}\n`;
  }
  Checkbox(check) {
    return `[ ${((check ? "\u2705" : "\u274C"))} ]`;
  }
  CheckForgeQuests(incompleteQuests) {
    (incompleteQuests = []);
    let unlockedQuests = 0;
    for (const [Name, ID] of __iter(this.ForgeQuests)) {
      let quest = Core.InitializeWithRetries((() => Bot.Quests.EnsureLoad(ID)));
      if ((quest != null)) {
        if (Core.isCompletedBefore(quest.ID)) {
          unlockedQuests++;
        } else {
          (incompleteQuests.push(`'${Name}' (ID: ${ID}) is not completed.`));
        }
      } else {
        (incompleteQuests.push(`Failed to load quest '${Name}' (ID: ${ID}).`));
      }
    }
    return unlockedQuests;
  }
  ChronoOwned() {
    let ChronoClasses = Array.from((this.HeroMartClasses || []).filter((x => ((x || []).includes("Chrono") || (x || []).includes("Time")))) || []);
    return (Bot.Inventory.Items.Concat(Bot.Bank.Items) || []).some((x => (ChronoClasses || []).includes(x.Name)));
  }
  GenerateEvaluationID() {
    let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let random = new Random();
    let randomString = ({});
    let usernameHex = String(String(BitConverter) || "").replaceAll("-", "");
    let combinedString = (randomString + usernameHex);
    return ({});
  }
  GetStatusReport() {
    let incompleteQuests = null;
    let unlockedQuests = this.CheckForgeQuests(null);
    let reportBuilder = __singleton("StringBuilder");
    reportBuilder.AppendLine(`Number of unlocked quests: ${unlockedQuests}`);
    if ((incompleteQuests.length > 0)) {
      reportBuilder.AppendLine("Incomplete quests:");
      for (const quest of __iter(incompleteQuests)) {
        reportBuilder.AppendLine(quest);
      }
    } else {
      reportBuilder.AppendLine("All Forge Quests are completed!");
    }
    return String(reportBuilder);
  }
  IsNonWeapon(x) {
    return (((((((((((((x.Category !== ItemCategory.Sword) && (x.Category !== ItemCategory.Axe)) && (x.Category !== ItemCategory.Dagger)) && (x.Category !== ItemCategory.Gun)) && (x.Category !== ItemCategory.HandGun)) && (x.Category !== ItemCategory.Rifle)) && (x.Category !== ItemCategory.Bow)) && (x.Category !== ItemCategory.Mace)) && (x.Category !== ItemCategory.Gauntlet)) && (x.Category !== ItemCategory.Polearm)) && (x.Category !== ItemCategory.Staff)) && (x.Category !== ItemCategory.Wand)) && (x.Category !== ItemCategory.Whip));
  }
  IsNumeric(str) {
    return int.TryParse(str, _);
  }
  MasterofWarMeta() {
    let value = null;
    let unwantedMetaTypes = ["AutoAdd", "Drakath", "anim", "chance", "Necromancer", "NoSell"];
    let hasValidItem = false;
    for (const item of __iter((Bot.Inventory.Items.Concat(Bot.Bank.Items) || []).filter((item => (((item != null) && (item.Meta != null)) && (((item.Category === ItemCategory.Armor) || (item.Category === ItemCategory.Pet)))))))) {
      let cleanedMeta = unwantedMetaTypes.Aggregate(item.Meta, ((currentMeta, unwanted) => String(String(String(currentMeta || "").replaceAll((unwanted + ","), "") || "").replaceAll(("," + unwanted), "") || "").replaceAll(unwanted, "")));
      (cleanedMeta = ((String(cleanedMeta || "").split(["\n"]).SelectMany((line => String(line || "").split(","))) || []).filter((entry => ((!(!(entry) || String(entry).trim().length === 0) && !this.IsNumeric(String(entry || "").split(":")[0])) && (entry || []).includes(":")))) || []).join(","));
      let validMetaCount = ((String(cleanedMeta || "").split([","]) || []).map((metaEntry => String(metaEntry || "").split(":"))) || []).filter((metaPair => (((metaPair.length === 2) && double.TryParse(metaPair[1], null)) && (value >= 1.3)))).length;
      if ((validMetaCount >= 4)) {
        (hasValidItem = true);
        break;
      }
    }
    return hasValidItem;
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CheckArmyRoles();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
