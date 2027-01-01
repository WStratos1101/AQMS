// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv3/DependenciesUltras/UltraPotions.cs
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreEnginev3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreUltrav3.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/GetPotions.js");

var UltraPotions = globalThis.UltraPotions = class UltraPotions {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get C() { return __singleton("CoreEnginev3"); }
  set C(_v) {}
  get Ultra() { return __singleton("CoreUltrav3"); }
  set Ultra(_v) {}
  get Pots() { return __singleton("PotionBuyerv2"); }
  set Pots(_v) {}
  NormalizeString(s) {
    return ((!(s) || String(s).trim().length === 0) ? "" : String(String(s || "").replaceAll(" ", "") || "").toLowerCase());
  }
  HasAssignedClass(assignedClass) {
    return (this.NormalizeString((Bot.Player.CurrentClass?.Name)) === this.NormalizeString(assignedClass));
  }
  GetHonorOrMalicePotion() {
    if ((Bot.Inventory.GetQuantity("Potent Malice Potion") > 30)) {
      return "Potent Malice Potion";
    }
    return "Potent Honor Potion";
  }
  GetRecommendedPotions(context = "") {
    if (context.Equals("Dage", StringComparison.OrdinalIgnoreCase)) {
      return ["Body Tonic", "Potent Destruction Elixir", this.GetHonorOrMalicePotion()];
    }
    if (context.Equals("Kolr", StringComparison.OrdinalIgnoreCase)) {
      if (this.HasAssignedClass("Lord of Order")) {
        return ["Fate Tonic", "Unstable Divine Elixir", "Felicitous Philtre"];
      }
      if (this.HasAssignedClass("King\u0027s Echo")) {
        return ["Fate Tonic", "Potent Destruction Elixir", "Felicitous Philtre"];
      }
      return ["Fate Tonic", "Potent Destruction Elixir", "Felicitous Philtre"];
    }
    if (context.Equals("AstralEmpyrean", StringComparison.OrdinalIgnoreCase)) {
      if (this.HasAssignedClass("ArchPaladin")) {
        return ["Might Tonic", "Unstable Divine Elixir", this.GetHonorOrMalicePotion()];
      }
      if (this.HasAssignedClass("StoneCrusher")) {
        return ["Might Tonic", "Unstable Divine Elixir", this.GetHonorOrMalicePotion()];
      }
      if (this.HasAssignedClass("Lord of Order")) {
        return ["Might Tonic", "Unstable Divine Elixir", this.GetHonorOrMalicePotion()];
      }
      if (this.HasAssignedClass("Verus DoomKnight")) {
        return ["Might Tonic", "Potent Destruction Elixir", this.GetHonorOrMalicePotion()];
      }
      if (this.HasAssignedClass("King\u0027s Echo")) {
        return ["Fate Tonic", "Potent Destruction Elixir", this.GetHonorOrMalicePotion()];
      }
      return [this.Ultra.GetBestTonicPotion(), this.Ultra.GetBestElixirPotion(), this.GetHonorOrMalicePotion()];
    }
    if (context.Equals("Speaker", StringComparison.OrdinalIgnoreCase)) {
      if (this.HasAssignedClass("ArchPaladin")) {
        return ["Body Tonic", "Potent Destruction Elixir", this.GetHonorOrMalicePotion()];
      }
      if (this.HasAssignedClass("StoneCrusher")) {
        return ["Body Tonic", "Unstable Divine Elixir", this.GetHonorOrMalicePotion()];
      }
      if (this.HasAssignedClass("Lord of Order")) {
        return ["Body Tonic", "Unstable Divine Elixir", this.GetHonorOrMalicePotion()];
      }
      if (this.HasAssignedClass("Verus DoomKnight")) {
        return ["Body Tonic", "Potent Destruction Elixir", this.GetHonorOrMalicePotion()];
      }
      if (this.HasAssignedClass("Void Highlord")) {
        return ["Body Tonic", "Potent Destruction Elixir", this.GetHonorOrMalicePotion()];
      }
      if (this.HasAssignedClass("King\u0027s Echo")) {
        return ["Fate Tonic", "Potent Destruction Elixir", this.GetHonorOrMalicePotion()];
      }
      return ["Body Tonic", "Potent Destruction Elixir", this.GetHonorOrMalicePotion()];
    }
    if (this.HasAssignedClass("ArchPaladin")) {
      return ["Body Tonic", "Potent Destruction Elixir", this.GetHonorOrMalicePotion()];
    }
    if (this.HasAssignedClass("StoneCrusher")) {
      return ["Body Tonic", "Unstable Divine Elixir", this.GetHonorOrMalicePotion()];
    }
    if (this.HasAssignedClass("Lord of Order")) {
      return ["Body Tonic", "Unstable Divine Elixir", this.GetHonorOrMalicePotion()];
    }
    if (this.HasAssignedClass("King\u0027s Echo")) {
      return ["Body Tonic", "Potent Destruction Elixir", this.GetHonorOrMalicePotion()];
    }
    if (this.HasAssignedClass("Arcana Invoker")) {
      return ["Fate Tonic", "Potent Destruction Elixir", this.GetHonorOrMalicePotion()];
    }
    if (this.HasAssignedClass("Verus DoomKnight")) {
      return ["Body Tonic", "Potent Destruction Elixir", this.GetHonorOrMalicePotion()];
    }
    if (this.HasAssignedClass("Shaman")) {
      return ["Body Tonic", "Potent Destruction Elixir", "Felicitous Philtre"];
    }
    if (this.HasAssignedClass("ArchFiend")) {
      return ["Body Tonic", "Potent Revitalize Elixir", "Felicitous Philtre"];
    }
    return [this.Ultra.GetBestTonicPotion(), this.Ultra.GetBestElixirPotion(), this.GetHonorOrMalicePotion()];
  }
  ActivateEquippedPotion() {
    let hasPotion = ((((Bot.Inventory.IsEquipped("Potent Honor Potion") || Bot.Inventory.IsEquipped("Potent Malice Potion")) || Bot.Inventory.IsEquipped("Potent Life Potion")) || Bot.Inventory.IsEquipped("Felicitous Philtre")) || Bot.Inventory.IsEquipped("Endurance Draught"));
    if ((hasPotion && Bot.Skills.CanUseSkill(5))) {
      this.C.Cast(5);
    }
  }
  HasSelfAura(auraName) {
    if ((!(auraName) || String(auraName).trim().length === 0)) {
      return false;
    }
    try {
      return (((__c => __c == null ? null : ((__c => __c == null ? null : ((__c => __c == null ? null : (__c || []).some((a => (((a?.Name) != null) && auraName.Equals(a.Name, StringComparison.OrdinalIgnoreCase)))))(__c.Auras)))(__c.Self)))(Bot)) === true);
    } catch (_err) {
      return false;
    }
  }
  UseRecommendedPotions(desiredQuant = 10, skipThird = false, context = "", ensureStock = false) {
    let potions = this.GetRecommendedPotions(context);
    if ((potions.length === 0)) {
      return;
    }
    if ((skipThird && (potions.length >= 3))) {
      (potions = (potions || []).slice(0, 2));
    }
    if (ensureStock) {
      this.EnsurePotions(desiredQuant, skipThird, context);
    }
    for (const potion of __iter(potions)) {
      Core.Logger(`Equipping ${potion}...`);
      for (let attempt = 0; ((attempt < 2) && !Bot.Inventory.IsEquipped(potion)); attempt++) {
        this.C.EquipConsumable(potion);
        Bot.Sleep(500);
      }
      if (this.HasSelfAura(potion)) {
        Core.Logger(`${potion} successfully applied.`);
        continue;
      }
      if (!Bot.Inventory.IsEquipped(potion)) {
        Core.Logger(`Failed to equip ${potion}.`);
        Bot.Sleep(200);
        continue;
      }
      Core.Logger(`Using ${potion}...`);
      Core.UsePotion();
      Bot.Sleep(500);
    }
  }
  EnsurePotions(desiredQuant = 10, skipThird = false, context = "") {
    let potions = this.GetRecommendedPotions(context);
    if ((potions.length === 0)) {
      return;
    }
    if ((skipThird && (potions.length >= 3))) {
      (potions = (potions || []).slice(0, 2));
    }
    let missing = [];
    for (const potion of __iter(potions)) {
      let current = Bot.Inventory.GetQuantity(potion);
      if ((current < desiredQuant)) {
        let needed = (desiredQuant - current);
        Core.Logger(`Need ${needed}x more ${potion}.`);
        (missing.push(potion));
      }
    }
    if ((missing.length === 0)) {
      Core.Logger("All recommended potions already stocked.");
      return;
    }
    this.Pots.INeedYourStrongestPotions(Array.from(missing || []), desiredQuant, true, true);
    (missing = Array.from((missing || []).filter((potion => (Bot.Inventory.GetQuantity(potion) < desiredQuant))) || []));
    if ((missing.length > 0)) {
      Core.Logger((`Potion purchase ended with missing items: ${(missing || []).join(", ")}. ` + "No further purchase retries are performed to avoid infinite loops."), false);
      return;
    }
    Core.Logger("Potion purchase complete.");
  }
  EnsureRecommendedPotions(desiredQuant = 10, skipThird = false, context = "") {
    return this.EnsurePotions(desiredQuant, skipThird, context);
  }
  PreparePotions(desiredQuant = 10, skipThird = false, context = "") {
    let potions = ["Fate Tonic", "Body Tonic", "Sage Tonic", "Might Tonic", "Wise Tonic", "Potent Destruction Elixir", "Divine Elixir", "Unstable Divine Elixir", "Potent Malevolence Elixir", "Potent Battle Elixir", "Potent Revitalize Elixir", "Potent Honor Potion", "Endurance Draught"];
    if ((skipThird && (potions.length >= 3))) {
      (potions = Array.from(potions.Take(2) || []));
    }
    Core.Logger(`Preparing potions: ${(potions || []).join(", ")}`);
    this.Pots.INeedYourStrongestPotions(Array.from(potions || []), desiredQuant, true, true);
  }
};

