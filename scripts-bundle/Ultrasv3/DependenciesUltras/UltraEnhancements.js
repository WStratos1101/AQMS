// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv3/DependenciesUltras/UltraEnhancements.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var UltraEnhancements = globalThis.UltraEnhancements = class UltraEnhancements {
  constructor() {
    this.Bot = Bot;
    this.C = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  Apply() {
    let className = (((__c => __c == null ? null : (__c.CurrentClass?.Name))(Bot.Player)) ?? "");
    if ((!(className) || String(className).trim().length === 0)) {
      return;
    }
    this.C.Logger(`[UltraEnhancements] Enhancing for: ${className}`);
    switch (className) {
      case "ArchPaladin":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, HelmSpecial.Forge, WeaponSpecial.Valiance, CapeSpecial.Absolution);
        break;
      case "Lord of Order":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, (this.Adv.uArcanasConcerto() ? WeaponSpecial.Arcanas_Concerto : WeaponSpecial.Awe_Blast), CapeSpecial.Absolution);
        break;
      case "StoneCrusher":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, HelmSpecial.Anima, WeaponSpecial.Valiance, CapeSpecial.Absolution);
        break;
      case "Verus DoomKnight":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, HelmSpecial.Forge, WeaponSpecial.Lacerate, CapeSpecial.Lament);
        break;
      case "King\u0027s Echo":
        this.Adv.EnhanceEquipped(EnhancementType.Healer, HelmSpecial.Examen, (this.Adv.uElysium() ? WeaponSpecial.Elysium : WeaponSpecial.Mana_Vamp), CapeSpecial.Lament);
        break;
      case "Dragon of Time":
        this.Adv.EnhanceEquipped(EnhancementType.Healer, WeaponSpecial.Elysium, CapeSpecial.Vainglory);
        break;
      case "Arachnomancer":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, WeaponSpecial.Health_Vamp);
        break;
      case "Void Highlord":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, HelmSpecial.Anima, WeaponSpecial.Ravenous, CapeSpecial.Lament);
        break;
      case "ArchFiend":
        this.Adv.EnhanceEquipped(EnhancementType.Healer, HelmSpecial.Forge, WeaponSpecial.Valiance, CapeSpecial.Lament);
        break;
      case "Scion of Flames":
        this.Adv.EnhanceEquipped(EnhancementType.Healer, WeaponSpecial.Valiance, CapeSpecial.Lament);
        break;
      case "Chaos Avenger":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Anima, WeaponSpecial.Dauntless, CapeSpecial.Vainglory);
        break;
      default:
        this.C.Logger(`[UltraEnhancements] No preset for '${className}', using SmartEnhance.`);
        this.Adv.SmartEnhance(className);
        break;
    }
  }
  ApplyTyndarius() {
    let className = (((__c => __c == null ? null : (__c.CurrentClass?.Name))(Bot.Player)) ?? "");
    if ((!(className) || String(className).trim().length === 0)) {
      return;
    }
    this.C.Logger(`[UltraEnhancements] Tyndarius enhancing for: ${className}`);
    switch (className) {
      case "ArchPaladin":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, WeaponSpecial.Lacerate);
        break;
      case "Lord of Order":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, WeaponSpecial.Awe_Blast, CapeSpecial.Penitence);
        break;
      case "Shaman":
        this.Adv.EnhanceEquipped(EnhancementType.Healer, (this.Adv.uElysium() ? WeaponSpecial.Elysium : WeaponSpecial.Mana_Vamp), CapeSpecial.Lament);
        break;
      case "StoneCrusher":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, HelmSpecial.Forge, WeaponSpecial.Valiance, CapeSpecial.Penitence);
        break;
      case "Arachnomancer":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, WeaponSpecial.Health_Vamp);
        break;
      case "Scion of Flames":
        this.Adv.EnhanceEquipped(EnhancementType.Healer, WeaponSpecial.Valiance);
        break;
      case "Dragon of Time":
        this.Adv.EnhanceEquipped(EnhancementType.Healer, (this.Adv.uElysium() ? WeaponSpecial.Elysium : WeaponSpecial.Mana_Vamp));
        break;
      case "King\u0027s Echo":
        this.Adv.EnhanceEquipped(EnhancementType.Healer, HelmSpecial.Examen, (this.Adv.uElysium() ? WeaponSpecial.Elysium : WeaponSpecial.Mana_Vamp), CapeSpecial.Penitence);
        break;
      case "Verus DoomKnight":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, HelmSpecial.Forge, WeaponSpecial.Lacerate, CapeSpecial.Penitence);
        break;
      case "ArchFiend":
        this.Adv.EnhanceEquipped(EnhancementType.Healer, HelmSpecial.Forge, WeaponSpecial.Valiance);
        break;
      default:
        this.C.Logger(`[UltraEnhancements] No preset for '${className}', using SmartEnhance.`);
        this.Adv.SmartEnhance(className);
        break;
    }
  }
  ApplyDage() {
    let className = (((__c => __c == null ? null : (__c.CurrentClass?.Name))(Bot.Player)) ?? "");
    if ((!(className) || String(className).trim().length === 0)) {
      return;
    }
    this.C.Logger(`[UltraEnhancements] Dage enhancing for: ${className} using fixed Lucky preset`);
    switch (className) {
      case "ArchPaladin":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, HelmSpecial.Anima, WeaponSpecial.Health_Vamp, CapeSpecial.Vainglory);
        break;
      case "Lord of Order":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, WeaponSpecial.Health_Vamp, CapeSpecial.Vainglory);
        break;
      case "StoneCrusher":
        this.Adv.EnhanceEquipped(EnhancementType.Healer, WeaponSpecial.Health_Vamp, CapeSpecial.Vainglory);
        break;
      case "Verus DoomKnight":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, HelmSpecial.Anima, WeaponSpecial.Health_Vamp, CapeSpecial.Lament);
        break;
      case "King\u0027s Echo":
        this.Adv.EnhanceEquipped(EnhancementType.Healer, HelmSpecial.Examen, WeaponSpecial.Health_Vamp, CapeSpecial.Lament);
        break;
      default:
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, WeaponSpecial.Health_Vamp, CapeSpecial.Vainglory);
        break;
    }
  }
  ApplyDrakath() {
    let className = (((__c => __c == null ? null : (__c.CurrentClass?.Name))(Bot.Player)) ?? "");
    if ((!(className) || String(className).trim().length === 0)) {
      return;
    }
    this.C.Logger(`[UltraEnhancements] Dage enhancing for: ${className} using fixed Lucky preset`);
    switch (className) {
      case "Lord of Order":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, WeaponSpecial.Valiance, CapeSpecial.Absolution);
        break;
      case "StoneCrusher":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, HelmSpecial.Anima, WeaponSpecial.Awe_Blast, CapeSpecial.Absolution);
        break;
      case "Shaman":
        this.Adv.EnhanceEquipped(EnhancementType.Healer, HelmSpecial.Forge, (this.Adv.uElysium() ? WeaponSpecial.Elysium : WeaponSpecial.Mana_Vamp), CapeSpecial.Lament);
        break;
      case "ArchPaladin":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, HelmSpecial.Forge, WeaponSpecial.Praxis, CapeSpecial.Lament);
        break;
      default:
        this.C.Logger(`[UltraEnhancements] No preset for '${className}', using SmartEnhance.`);
        this.Adv.SmartEnhance(className);
        break;
    }
  }
  ApplyDarkon() {
    let className = (((__c => __c == null ? null : (__c.CurrentClass?.Name))(Bot.Player)) ?? "");
    if ((!(className) || String(className).trim().length === 0)) {
      return;
    }
    this.C.Logger(`[UltraEnhancements] Dage enhancing for: ${className} using fixed Lucky preset`);
    switch (className) {
      case "Lord of Order":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, WeaponSpecial.Awe_Blast, CapeSpecial.Absolution);
        break;
      case "StoneCrusher":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, HelmSpecial.Anima, WeaponSpecial.Valiance, CapeSpecial.Absolution);
        break;
      case "Verus DoomKnight":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, WeaponSpecial.Lacerate, CapeSpecial.Lament);
        break;
      case "King\u0027s Echo":
        this.Adv.EnhanceEquipped(EnhancementType.Healer, HelmSpecial.Examen, (this.Adv.uElysium() ? WeaponSpecial.Elysium : WeaponSpecial.Mana_Vamp), CapeSpecial.Lament);
        break;
      case "ArchPaladin":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, HelmSpecial.Forge, WeaponSpecial.Lacerate, CapeSpecial.Absolution);
        break;
      default:
        this.C.Logger(`[UltraEnhancements] No preset for '${className}', using SmartEnhance.`);
        this.Adv.SmartEnhance(className);
        break;
    }
  }
  ApplySpeaker() {
    let className = (((__c => __c == null ? null : (__c.CurrentClass?.Name))(Bot.Player)) ?? "");
    if ((!(className) || String(className).trim().length === 0)) {
      return;
    }
    this.C.Logger(`[UltraEnhancements] Dage enhancing for: ${className} using fixed Lucky preset`);
    switch (className) {
      case "ArchPaladin":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, WeaponSpecial.Lacerate);
        break;
      case "Lord of Order":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, WeaponSpecial.Valiance);
        break;
      case "StoneCrusher":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, WeaponSpecial.Valiance, CapeSpecial.Absolution);
        break;
      case "Verus DoomKnight":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, WeaponSpecial.Praxis, CapeSpecial.Penitence);
        break;
      case "Void Highlord":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, WeaponSpecial.Health_Vamp);
        break;
      case "King\u0027s Echo":
        this.Adv.EnhanceEquipped(EnhancementType.Healer, HelmSpecial.Forge, (this.Adv.uElysium() ? WeaponSpecial.Elysium : WeaponSpecial.Mana_Vamp), CapeSpecial.Lament);
        break;
      default:
        this.C.Logger(`[UltraEnhancements] No preset for '${className}', using SmartEnhance.`);
        this.Adv.SmartEnhance(className);
        break;
    }
  }
  ApplyGramiel() {
    let className = (((__c => __c == null ? null : (__c.CurrentClass?.Name))(Bot.Player)) ?? "");
    if ((!(className) || String(className).trim().length === 0)) {
      return;
    }
    this.C.Logger(`[UltraEnhancements] Dage enhancing for: ${className} using fixed Lucky preset`);
    switch (className) {
      case "ArchPaladin":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, HelmSpecial.Forge, WeaponSpecial.Awe_Blast, CapeSpecial.Lament);
        break;
      case "Lord of Order":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, WeaponSpecial.Health_Vamp);
        break;
      case "StoneCrusher":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, HelmSpecial.Forge, (this.Adv.uValiance() ? WeaponSpecial.Valiance : WeaponSpecial.Health_Vamp), CapeSpecial.Absolution);
        break;
      case "ArchFiend":
        this.Adv.EnhanceEquipped(EnhancementType.Healer, WeaponSpecial.Health_Vamp);
        break;
      case "Shaman":
        this.Adv.EnhanceEquipped(EnhancementType.Healer, WeaponSpecial.Mana_Vamp);
        break;
      case "Verus DoomKnight":
        this.Adv.EnhanceEquipped(EnhancementType.Healer, HelmSpecial.Anima, WeaponSpecial.Health_Vamp, CapeSpecial.Lament);
        break;
      default:
        this.C.Logger(`[UltraEnhancements] No preset for '${className}', using SmartEnhance.`);
        this.Adv.SmartEnhance(className);
        break;
    }
  }
  ApplyNulgath() {
    let className = (((__c => __c == null ? null : (__c.CurrentClass?.Name))(Bot.Player)) ?? "");
    if ((!(className) || String(className).trim().length === 0)) {
      return;
    }
    this.C.Logger(`[UltraEnhancements] Nulgath enhancing for: ${className}`);
    switch (className) {
      case "ArchPaladin":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, HelmSpecial.Forge, WeaponSpecial.Lacerate, CapeSpecial.Absolution);
        break;
      case "Lord of Order":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, (this.Adv.uArcanasConcerto() ? WeaponSpecial.Arcanas_Concerto : WeaponSpecial.Valiance), CapeSpecial.Absolution);
        break;
      case "StoneCrusher":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, WeaponSpecial.Valiance, CapeSpecial.Absolution);
        break;
      case "Dragon of Time":
        this.Adv.EnhanceEquipped(EnhancementType.Healer, (this.Adv.uArcanasConcerto() ? WeaponSpecial.Elysium : WeaponSpecial.Valiance), CapeSpecial.Vainglory);
        break;
      case "Void Highlord":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, HelmSpecial.Anima, WeaponSpecial.Valiance, CapeSpecial.Vainglory);
        break;
      case "Scion of Flames":
        this.Adv.EnhanceEquipped(EnhancementType.Healer, (this.Adv.uArcanasConcerto() ? WeaponSpecial.Arcanas_Concerto : WeaponSpecial.Valiance), CapeSpecial.Lament);
        break;
      case "Arachnomancer":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, WeaponSpecial.Health_Vamp);
        break;
      case "Verus DoomKnight":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, HelmSpecial.Forge, WeaponSpecial.Lacerate, CapeSpecial.Lament);
        break;
      case "King\u0027s Echo":
        this.Adv.EnhanceEquipped(EnhancementType.Healer, HelmSpecial.Examen, (this.Adv.uElysium() ? WeaponSpecial.Elysium : WeaponSpecial.Mana_Vamp), CapeSpecial.Lament);
        break;
      default:
        this.C.Logger(`[UltraEnhancements] No preset for '${className}', using SmartEnhance.`);
        this.Adv.SmartEnhance(className);
        break;
    }
  }
  ApplyAstralEmpyrean() {
    let className = (((__c => __c == null ? null : (__c.CurrentClass?.Name))(Bot.Player)) ?? "");
    if ((!(className) || String(className).trim().length === 0)) {
      return;
    }
    this.C.Logger(`[UltraEnhancements] AstralEmpyrean enhancing for: ${className}`);
    switch (className) {
      case "King\u0027s Echo":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Pneuma, (this.Adv.uElysium() ? WeaponSpecial.Elysium : WeaponSpecial.Mana_Vamp), CapeSpecial.Lament);
        break;
      case "ArchPaladin":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Anima, WeaponSpecial.Lacerate, CapeSpecial.Absolution);
        break;
      case "Lord of Order":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Anima, WeaponSpecial.Mana_Vamp, CapeSpecial.Absolution);
        break;
      case "StoneCrusher":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, HelmSpecial.Anima, WeaponSpecial.Valiance, CapeSpecial.Absolution);
        break;
      case "Verus DoomKnight":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Anima, WeaponSpecial.Praxis, CapeSpecial.Lament);
        break;
      case "Scion of Flames":
        this.Adv.EnhanceEquipped(EnhancementType.Wizard, HelmSpecial.Pneuma, WeaponSpecial.Elysium, CapeSpecial.Lament);
        break;
      default:
        this.C.Logger(`[UltraEnhancements] No preset for '${className}', using SmartEnhance.`);
        this.Adv.SmartEnhance(className);
        break;
    }
  }
  ApplyKolr() {
    let className = (((__c => __c == null ? null : (__c.CurrentClass?.Name))(Bot.Player)) ?? "");
    if ((!(className) || String(className).trim().length === 0)) {
      return;
    }
    this.C.Logger(`[UltraEnhancements] Kolr enhancing for: ${className}`);
    switch (className) {
      case "Verus DoomKnight":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Anima, WeaponSpecial.Ravenous, CapeSpecial.Lament);
        break;
      case "Void Highlord":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, HelmSpecial.Anima, WeaponSpecial.Health_Vamp);
        break;
      case "Lord of Order":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, WeaponSpecial.Health_Vamp, CapeSpecial.Penitence);
        break;
      case "ArchPaladin":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, HelmSpecial.Anima, (this.Adv.uPraxis() ? WeaponSpecial.Praxis : WeaponSpecial.Lacerate), CapeSpecial.Lament);
        break;
      case "King\u0027s Echo":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Examen, WeaponSpecial.Mana_Vamp, CapeSpecial.Lament);
        break;
      default:
        this.C.Logger(`[UltraEnhancements] No preset for '${className}', using SmartEnhance.`);
        this.Adv.SmartEnhance(className);
        break;
    }
  }
  ApplyNoVainglory() {
    this.Apply();
    let className = (((__c => __c == null ? null : (__c.CurrentClass?.Name))(Bot.Player)) ?? "");
    if ((!(className) || String(className).trim().length === 0)) {
      return;
    }
    let cape = Bot.Inventory.Items.Find((i => (i.Equipped && (i.Category === ItemCategory.Cape))));
    if ((cape == null)) {
      this.C.Logger(`[UltraEnhancements] No equipped cape found for Nulgath override (${className}).`);
      return;
    }
    this.C.Logger(`[UltraEnhancements] NoVainglory enhancing for: ${className} and forcing Forge cape`);
    this.Adv.EnhanceItem(cape.Name, EnhancementType.Lucky, CapeSpecial.Absolution);
  }
};

