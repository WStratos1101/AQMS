// Transpiled by AQMS Roslyn AST Transpiler from Enhancement/ItemEnhancementManager.cs
if (typeof Include === "function") Include("CoreAdvanced.js");

var WeaponEnhancement = globalThis.WeaponEnhancement = { None: 0, Forge: 1, Lacerate: 2, Smite: 3, Valiance: 4, Arcanas_Concerto: 5, Acheron: 6, Elysium: 7, Praxis: 8, Dauntless: 9, Ravenous: 10, Spiral_Carve: 11, Awe_Blast: 12, Health_Vamp: 13, Mana_Vamp: 14, Powerword_Die: 15, Fighter: 16, Thief: 17, Hybrid: 18, Wizard: 19, Healer: 20, SpellBreaker: 21, Lucky: 22 };
var HelmEnhancement = globalThis.HelmEnhancement = { None: 0, Forge: 1, Vim: 2, Examen: 3, Anima: 4, Pneuma: 5, Hearty: 6, Fighter: 7, Thief: 8, Hybrid: 9, Wizard: 10, Healer: 11, SpellBreaker: 12, Lucky: 13 };
var CapeEnhancement = globalThis.CapeEnhancement = { None: 0, Forge: 1, Absolution: 2, Avarice: 3, Vainglory: 4, Penitence: 5, Lament: 6, Fighter: 7, Thief: 8, Hybrid: 9, Wizard: 10, Healer: 11, SpellBreaker: 12, Lucky: 13 };
var ItemEnhancementManager = globalThis.ItemEnhancementManager = class ItemEnhancementManager {
  constructor() {
    this.OptionsStorage = "ItemEnhancementPrototype";
    this.DontPreconfigure = true;
    this.MultiOptions = ["Weapon", "Helm", "Cape", "Skip_Options"];
    this.Skip_Options = [CoreBots.Instance.SkipOptions];
    this.Weapon = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Helm = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Cape = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    if (!bot.Config.Get(Core.SkipOptions)) {
      bot.Config.Configure();
    }
    if (Bot.ShouldStop()) {
      return;
    }
    let itemNames = Array.from((((this.Weapon.Concat(this.Helm).Concat(this.Cape) || []).filter((option => (option.Type === "string"))) || []).map((option => String(((Bot.Config.Get(option) ?? "")) || "").trim())) || []).filter((name => (name.length > 0))) || []);
    (Core.BankingBlackList.push(...(itemNames || [])));
    (Core.BankingBlackList.push(...(((Bot.Inventory.Items || []).filter((item => (itemNames || []).some((name => (String(((__c => __c == null ? null : String(__c || "").trim())(item.Name)) || "").toLowerCase() === String(name || "").toLowerCase()))))) || []).map((item => item.Name)) || [])));
    Core.SetOptions(true);
    try {
      this.Run();
    } finally {
      Core.SetOptions(false);
    }
  }
  Run() {
    let type = null;
    for (const category of __iter(this.MultiOptions)) {
      if ((category === "Skip_Options")) {
        continue;
      }
      for (let index = 1; (index <= 5); index++) {
        if (Bot.ShouldStop()) {
          return;
        }
        let itemName = String(((Bot.Config.Get(category, ((category + "Item") + index)) ?? "")) || "").trim();
        if ((itemName.length === 0)) {
          continue;
        }
        let selection = "";
        if ((category === "Weapon")) {
          (selection = String(Bot.Config.Get(category, ((category + "Enhancement") + index))));
        } else {
          if ((category === "Helm")) {
            (selection = String(Bot.Config.Get(category, ((category + "Enhancement") + index))));
          } else {
            (selection = String(Bot.Config.Get(category, ((category + "Enhancement") + index))));
          }
        }
        if ((selection === "None")) {
          continue;
        }
        let item = ((Bot.Inventory.Items.Concat(Bot.Bank.Items) || []).find((candidate => ((candidate != null) && (String(((__c => __c == null ? null : String(__c || "").trim())(candidate.Name)) || "").toLowerCase() === String(itemName || "").toLowerCase())))) ?? null);
        let logName = ({});
        if ((item == null)) {
          Core.Logger(`${category} item ${index} - ${logName} was not found in inventory or bank. Check the configured name.`);
          continue;
        }
        if ((((((category === "Weapon") && (item.ItemGroup !== "Weapon"))) || (((category === "Helm") && (item.Category !== ItemCategory.Helm)))) || (((category === "Cape") && (item.Category !== ItemCategory.Cape))))) {
          Core.Logger(`${category} item ${index} - ${logName} [ID ${item.ID}] is in the wrong equipment section. Skipping.`);
          continue;
        }
        let regular = (Enum.TryParse(selection, null) && Enum.IsDefined("EnhancementType", type));
        let weapon = WeaponSpecial.None;
        let helm = HelmSpecial.None;
        let cape = CapeSpecial.None;
        if (!regular) {
          (type = EnhancementType.Lucky);
          if ((category === "Weapon")) {
            if (!Enum.TryParse(selection, weapon)) {
              continue;
            }
            if ((weapon === WeaponSpecial.Forge)) {
              Core.Logger(`Weapon item ${index} - ${logName} [ID ${item.ID}]: Forge is not supported by the current Core enhancement route. Skipping.`);
              continue;
            }
            if ((((weapon >= 2) && (weapon <= 6)) && !this.Adv.uAwe())) {
              Core.Logger(`Weapon item ${index} - ${logName} [ID ${item.ID}] requires unlocked Awe enhancements. Skipping.`);
              continue;
            }
            if (Enum.IsDefined("EnhancementType", item.EnhancementPatternID)) {
              (type = item.EnhancementPatternID);
            }
          } else {
            if ((category === "Helm")) {
              if (!Enum.TryParse(selection, helm)) {
                continue;
              }
            } else {
              if (!Enum.TryParse(selection, cape)) {
                continue;
              }
            }
          }
        }
        (Core.BankingBlackList.push(item.Name));
        let itemID = item.ID;
        Core.Unbank(itemID);
        (item = ((Bot.Inventory.Items || []).find((candidate => (candidate.ID === itemID))) ?? null));
        if ((item == null)) {
          Core.Logger(`${category} item ${index} - ${logName} [ID ${itemID}] could not be moved into inventory. Skipping.`);
          continue;
        }
        Core.Logger(`Applying ${String(selection || "").replaceAll("_", " ")} to ${category} item ${index} - ${logName} [ID ${itemID}].`);
        this.Adv.EnhanceItem(item.Name, type, cape, helm, weapon, true, true);
        let applied = Bot.Wait.ForTrue((() => { let updated = ((Bot.Inventory.Items || []).find((candidate => (candidate.ID === itemID))) ?? null); if (((updated == null) || (updated.EnhancementLevel <= 0))) {   return false; } if ((weapon !== WeaponSpecial.None)) {   return (Core.GetItemProperty(updated, "ProcID") === weapon); } if ((helm !== HelmSpecial.None)) {   return (updated.EnhancementPatternID === helm); } if ((cape !== CapeSpecial.None)) {   return (updated.EnhancementPatternID === cape); } return (updated.EnhancementPatternID === type);  }), 10);
        if (applied) {
          Core.Logger(`Verified ${category} item ${index} - ${logName} [ID ${itemID}]. The item remains in inventory.`);
        } else {
          Core.Logger(`Could not verify the selected enhancement for ${category} item ${index} - ${logName} [ID ${itemID}]. Check the Core enhancement logs.`);
        }
      }
    }
    Core.Logger("Item enhancement pass finished.");
  }
};
ItemEnhancementManager.WeaponEnhancement = WeaponEnhancement;
ItemEnhancementManager.prototype.WeaponEnhancement = WeaponEnhancement;
ItemEnhancementManager.HelmEnhancement = HelmEnhancement;
ItemEnhancementManager.prototype.HelmEnhancement = HelmEnhancement;
ItemEnhancementManager.CapeEnhancement = CapeEnhancement;
ItemEnhancementManager.prototype.CapeEnhancement = CapeEnhancement;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ItemEnhancementManager();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
