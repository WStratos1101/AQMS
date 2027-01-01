// Transpiled by AQMS Roslyn AST Transpiler from Prototypes/FourHarbingers/0DoAllFourHarbingers.cs
if (typeof Include === "function") Include("Prototypes/FourHarbingers/CoreFourHarbingers.js");
if (typeof Include === "function") Include("Prototypes/FourHarbingers/Halosis.js");
if (typeof Include === "function") Include("Prototypes/FourHarbingers/Bello.js");
if (typeof Include === "function") Include("Prototypes/FourHarbingers/Fame.js");
if (typeof Include === "function") Include("Prototypes/FourHarbingers/Mors.js");
if (typeof Include === "function") Include("Prototypes/FourHarbingers/AnethyxosAbsolution.js");

var ClassChoice = globalThis.ClassChoice = { Optimized: 0 };
var GoalChoice = globalThis.GoalChoice = { Complete_Story_Only: 0, Nightstar_Companion: 1, All_Merge_Items: 2, Each_Individual_Merge_Item: 3 };
var DoAllFourHarbingers = globalThis.DoAllFourHarbingers = class DoAllFourHarbingers {
  constructor() {
    this.OptionsStorage = "FourHarbingers_DoAll_v3";
    this.DontPreconfigure = true;
    this.MultiOptions = ["MergeItems"];
    this.MergeItems = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Options = [({}), ({}), ({}), ({}), CoreBots.Instance.SkipOptions];
    this.Bot = Bot;
    this.Core = Core;
  }
  get FH() { return __singleton("CoreFourHarbingers"); }
  set FH(_v) {}
  ScriptMain(bot) {
    Core.SetOptions(true);
    try {
      this.Run(bot);
    } finally {
      Core.SetOptions(false);
    }
  }
  Run(bot) {
    if (!this.CompleteStory(bot)) {
      return;
    }
    let goal = Bot.Config.Get("Goal");
    if ((goal === GoalChoice.Complete_Story_Only)) {
      Core.Logger("Four Harbingers story complete.");
      return;
    }
    if (!this.CompleteFabulaVinculumFracti()) {
      return;
    }
    let selectedItems = this.GetSelectedMergeItems(goal);
    if (!this.FH.CompleteMergeItems(selectedItems, this.FarmScroll.bind(this))) {
      return;
    }
    Core.Logger("Four Harbingers goal complete.");
  }
  CompleteStory(bot) {
    if (!Core.isCompletedBefore(10850)) {
      let halosis = __singleton("Halosis");
      (halosis.DoAllMode = true);
      halosis.ScriptMain(bot);
      if (!Core.isCompletedBefore(10850)) {
        return false;
      }
    }
    if (!Core.isCompletedBefore(10851)) {
      let bello = __singleton("Bello");
      (bello.DoAllMode = true);
      bello.ScriptMain(bot);
      if (!Core.isCompletedBefore(10851)) {
        return false;
      }
    }
    if (!Core.isCompletedBefore(10852)) {
      let fame = __singleton("Fame");
      (fame.DoAllMode = true);
      fame.ScriptMain(bot);
      if (!Core.isCompletedBefore(10852)) {
        return false;
      }
    }
    if (!Core.isCompletedBefore(10853)) {
      let mors = __singleton("Mors");
      (mors.DoAllMode = true);
      mors.ScriptMain(bot);
      if (!Core.isCompletedBefore(10853)) {
        return false;
      }
    }
    if (!Core.isCompletedBefore(10854)) {
      let absolution = __singleton("AnethyxosAbsolution");
      (absolution.DoAllMode = true);
      absolution.ScriptMain(bot);
      if (!Core.isCompletedBefore(10854)) {
        return false;
      }
    }
    return true;
  }
  CompleteFabulaVinculumFracti() {
    if (Core.isCompletedBefore(10855)) {
      return true;
    }
    if (!Core.EnsureAccept(10855)) {
      Core.Logger("WARNING: Fabula Vinculum Fracti [10855] could not be accepted.", true);
      return false;
    }
    if ((((((!this.FarmScroll("Scroll of the Quartet", 1) || !this.FarmScroll("Scroll of the Wanderer", 1)) || !this.FarmScroll("Scroll of the Preacher", 1)) || !this.FarmScroll("Scroll of the Benevolent", 1)) || !this.FarmScroll("Scroll of the Innocent", 1)) || !this.FarmScroll("Scroll of the Heretic", 1))) {
      return false;
    }
    if (!Core.EnsureComplete(10855)) {
      Core.Logger("WARNING: Fabula Vinculum Fracti [10855] could not be completed.", true);
      return false;
    }
    return true;
  }
  GetSelectedMergeItems(goal) {
    if ((goal === GoalChoice.Nightstar_Companion)) {
      return ["Nightstar Companion"];
    }
    if ((goal === GoalChoice.All_Merge_Items)) {
      return Array.from(CoreFourHarbingers.AllMergeItems || []);
    }
    let selectedItems = [];
    this.AddSelectedItem(selectedItems, "CelestialDragonOfTime", "Celestial Dragon of Time");
    this.AddSelectedItem(selectedItems, "InfernalDragonOfTime", "Infernal Dragon of Time");
    this.AddSelectedItem(selectedItems, "HarbingerOfWar", "Harbinger of War");
    this.AddSelectedItem(selectedItems, "HarbingerOfFamine", "Harbinger of Famine");
    this.AddSelectedItem(selectedItems, "HarbingerOfDeath", "Harbinger of Death");
    this.AddSelectedItem(selectedItems, "HarbingerOfConquest", "Harbinger of Conquest");
    this.AddSelectedItem(selectedItems, "BowOfHalosis", "Bow of Halosis");
    this.AddSelectedItem(selectedItems, "HalosisDivineWheel", "Halosis\u0027 Divine Wheel");
    this.AddSelectedItem(selectedItems, "WingsOfMors", "Wings of Mors");
    this.AddSelectedItem(selectedItems, "BelloArmaments", "Bello\u0027s Armaments");
    this.AddSelectedItem(selectedItems, "BelloBraziers", "Bello\u0027s Braziers");
    this.AddSelectedItem(selectedItems, "BelloSanctifiedBraziers", "Bello\u0027s Sanctified Braziers");
    this.AddSelectedItem(selectedItems, "HuntingBowOfHalosis", "Hunting Bow of Halosis");
    this.AddSelectedItem(selectedItems, "PoiseOfHalosis", "Poise of Halosis");
    this.AddSelectedItem(selectedItems, "PoiseOfFames", "Poise of Fames");
    this.AddSelectedItem(selectedItems, "PoiseOfMors", "Poise of Mors");
    this.AddSelectedItem(selectedItems, "PoiseOfBello", "Poise of Bello");
    this.AddSelectedItem(selectedItems, "InfernalDragonOfTimeHood", "Infernal Dragon of Time Hood");
    this.AddSelectedItem(selectedItems, "CelestialDragonOfTimeHood", "Celestial Dragon of Time Hood");
    this.AddSelectedItem(selectedItems, "BelloBrazier", "Bello\u0027s Brazier");
    this.AddSelectedItem(selectedItems, "FamesBarrenScale", "Fames\u0027 Barren Scale");
    this.AddSelectedItem(selectedItems, "BelloSanctifiedBrazier", "Bello\u0027s Sanctified Brazier");
    this.AddSelectedItem(selectedItems, "ScytheOfMors", "Scythe of Mors");
    if (Bot.Config.Get("MergeItems", "NightstarCompanion")) {
      Core.Logger("Nightstar Companion was selected in MergeItems. Use the Nightstar Companion goal instead. Continuing without Nightstar Companion.", true);
    }
    return selectedItems;
  }
  AddSelectedItem(selectedItems, optionName, itemName) {
    if (Bot.Config.Get("MergeItems", optionName)) {
      (selectedItems.push(itemName));
    }
  }
  FarmScroll(itemName, quantity) {
    if (Core.CheckInventory(itemName, quantity, false)) {
      return true;
    }
    if ((itemName.Equals("Scroll of the Quartet", StringComparison.OrdinalIgnoreCase) || itemName.Equals("Scroll of the Wanderer", StringComparison.OrdinalIgnoreCase))) {
      let halosis = __singleton("Halosis");
      this.ConfigureFarm(halosis, itemName, quantity);
      halosis.ScriptMain(Bot);
    } else {
      if (itemName.Equals("Scroll of the Preacher", StringComparison.OrdinalIgnoreCase)) {
        let bello = __singleton("Bello");
        this.ConfigureFarm(bello, itemName, quantity);
        bello.ScriptMain(Bot);
      } else {
        if (itemName.Equals("Scroll of the Benevolent", StringComparison.OrdinalIgnoreCase)) {
          let fame = __singleton("Fame");
          this.ConfigureFarm(fame, itemName, quantity);
          fame.ScriptMain(Bot);
        } else {
          if (itemName.Equals("Scroll of the Innocent", StringComparison.OrdinalIgnoreCase)) {
            let mors = __singleton("Mors");
            this.ConfigureFarm(mors, itemName, quantity);
            mors.ScriptMain(Bot);
          } else {
            if (itemName.Equals("Scroll of the Heretic", StringComparison.OrdinalIgnoreCase)) {
              let absolution = __singleton("AnethyxosAbsolution");
              this.ConfigureFarm(absolution, itemName, quantity);
              absolution.ScriptMain(Bot);
            } else {
              Core.Logger(`WARNING: No Four Harbingers farm is configured for ${itemName}.`, true);
              return false;
            }
          }
        }
      }
    }
    return Core.CheckInventory(itemName, quantity, false);
  }
  __ov_ConfigureFarm_0(bossScript, itemName, quantity) {
    (bossScript.DoAllMode = true);
    (bossScript.FarmModeOverride = CoreFourHarbingers.FarmMode.Item_Quantity);
    (bossScript.FarmQuantityOverride = quantity);
    (bossScript.FarmItemOverride = itemName);
  }
  __ov_ConfigureFarm_1(bossScript, itemName, quantity) {
    (bossScript.DoAllMode = true);
    (bossScript.FarmModeOverride = CoreFourHarbingers.FarmMode.Item_Quantity);
    (bossScript.FarmQuantityOverride = quantity);
    (bossScript.FarmItemOverride = itemName);
  }
  __ov_ConfigureFarm_2(bossScript, itemName, quantity) {
    (bossScript.DoAllMode = true);
    (bossScript.FarmModeOverride = CoreFourHarbingers.FarmMode.Item_Quantity);
    (bossScript.FarmQuantityOverride = quantity);
    (bossScript.FarmItemOverride = itemName);
  }
  __ov_ConfigureFarm_3(bossScript, itemName, quantity) {
    (bossScript.DoAllMode = true);
    (bossScript.FarmModeOverride = CoreFourHarbingers.FarmMode.Item_Quantity);
    (bossScript.FarmQuantityOverride = quantity);
    (bossScript.FarmItemOverride = itemName);
  }
  __ov_ConfigureFarm_4(bossScript, itemName, quantity) {
    (bossScript.DoAllMode = true);
    (bossScript.FarmModeOverride = CoreFourHarbingers.FarmMode.Item_Quantity);
    (bossScript.FarmQuantityOverride = quantity);
    (bossScript.FarmItemOverride = itemName);
  }
  ConfigureFarm(...__a) {
    const __n = __a.length;
    if (__n >= 3 && __n <= 3) return this.__ov_ConfigureFarm_0(...__a);
    if (__n >= 3 && __n <= 3) return this.__ov_ConfigureFarm_1(...__a);
    if (__n >= 3 && __n <= 3) return this.__ov_ConfigureFarm_2(...__a);
    if (__n >= 3 && __n <= 3) return this.__ov_ConfigureFarm_3(...__a);
    if (__n >= 3 && __n <= 3) return this.__ov_ConfigureFarm_4(...__a);
    return this.__ov_ConfigureFarm_0(...__a);
  }
};
DoAllFourHarbingers.ClassChoice = ClassChoice;
DoAllFourHarbingers.prototype.ClassChoice = ClassChoice;
DoAllFourHarbingers.GoalChoice = GoalChoice;
DoAllFourHarbingers.prototype.GoalChoice = GoalChoice;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DoAllFourHarbingers();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
