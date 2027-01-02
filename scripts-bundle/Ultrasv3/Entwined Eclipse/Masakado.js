// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv3/Entwined Eclipse/Masakado.cs
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Ultrasv3/Entwined Eclipse/CoreUltra.js");
if (typeof Include === "function") Include("Ultrasv3/Entwined Eclipse/CoreEngine.js");
if (typeof Include === "function") Include("Army/CoreArmyLite.js");

var MasakadoKingsEchoArmy = globalThis.MasakadoKingsEchoArmy = class MasakadoKingsEchoArmy {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "MasakadoKingsEchoArmy";
    this.Options = [({}), ({}), ({}), ({}), this.sArmy.packetDelay, CoreBots.Instance.SkipOptions, ({}), ({}), ({}), ({}), ({})];
    this.QuestID = 10295;
    this.Map = "victormatsuri";
    this.Cell = "r8";
    this.Pad = "Left";
    this.Monster = "Masakado";
    this.KingsEcho = "King\u0027s Echo";
    this.LegionRevenant = "Legion Revenant";
    this.ArchMage = "ArchMage";
    this.ArchPaladin = "ArchPaladin";
    this.StoneCrusher = "StoneCrusher";
    this.LordOfOrder = "Lord of Order";
    this.LightCaster = "LightCaster";
    this.FallbackClasses = [this.LegionRevenant, this.ArchMage, "Chaos Avenger", "Void HighLord", "Dragon of Time", "Arcana Invoker", this.LightCaster, this.ArchPaladin, this.LordOfOrder, this.StoneCrusher, "Verus DoomKnight", "Verus Doomknight", "Cavern Celestite", "Elemental Warrior", "Shaman"];
    this.Revitalize = "Potent Revitalize Elixir";
    this.RevitalizeTarget = 20;
    this.RevitalizeBuyClicks = 4;
    this.armyMode = false;
    this.autoEnhance = false;
    this.allowFallbackClass = false;
    this.useRevitalize = false;
    this.buyRevitalize = false;
    this.SkipSetOptions = false;
    this.activeClass = this.KingsEcho;
    this.usingUnknownFallback = false;
    this.openedWithPraxis = false;
    this.openedWithDefense = false;
    this.syncCount = 0;
    this.lastPotionUse = DateTime.MinValue;
    this.lastRoyalResolve = DateTime.MinValue;
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Ultra() { return __singleton("CoreUltra"); }
  set Ultra(_v) {}
  get sArmy() { return __singleton("CoreArmyLite"); }
  set sArmy(_v) {}
  ScriptMain(bot) {
    if (!this.SkipSetOptions) {
      Core.SetOptions(true);
    }
    try {
      (this.armyMode = Bot.Config.Get("armyMode"));
      (this.autoEnhance = Bot.Config.Get("autoEnhance"));
      (this.allowFallbackClass = Bot.Config.Get("allowFallbackClass"));
      (this.useRevitalize = Bot.Config.Get("useRevitalize"));
      (this.buyRevitalize = Bot.Config.Get("buyRevitalize"));
      if (this.armyMode) {
        if ((this.sArmy.Players().length < 4)) {
          Core.Logger("Add 4 account names in the script options before starting Army Mode.");
          return;
        }
        (Core.PrivateRooms = true);
        if (((Core.PrivateRoomNumber < 1000) || (Core.PrivateRoomNumber > 99999))) {
          (Core.PrivateRoomNumber = this.sArmy.getRoomNr());
        }
        Core.Logger(`Masakado army mode enabled: ${this.sArmy.Players().length} accounts, private room #${Core.PrivateRoomNumber}.`);
      } else {
        (Core.PrivateRooms = false);
        Core.Logger("Masakado solo mode enabled.");
      }
      this.EquipFightClass();
      if (this.autoEnhance) {
        this.ApplyClassEnhancements();
      }
      if (this.useRevitalize) {
        this.EquipRevitalize();
      }
      Core.EnsureAccept(this.QuestID);
      let quest = Core.EnsureLoad(this.QuestID);
      let item = String(quest.Requirements[0]);
      let isTemp = quest.Requirements[0].Temp;
      let quant = 1;
      if (!isTemp) {
        Core.AddDrop(item);
      }
      this.SyncArmy("masakado_ready.sync");
      Core.Logger(`Fighting ${this.Monster} for quest ${this.QuestID}: ${item}.`);
      while ((!Bot.ShouldStop() && !this.HasRequirement(item, isTemp, quant))) {
        this.EnsureAtMasakado();
        if (!Bot.Player.Alive()) {
          Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
          Bot.Sleep(500);
          this.EnsureAtMasakado();
          continue;
        }
        if (((Bot.Player.Target == null) || !(String(Bot.Player.Target.Name || "").toLowerCase() === String(this.Monster || "").toLowerCase()))) {
          Bot.Combat.Attack(this.Monster);
        }
        this.OpenWithPraxis();
        this.OpenWithDefense();
        if (this.AvoidCounterAttack()) {
          Bot.Sleep(500);
          continue;
        }
        this.UseRevitalizeIfReady();
        this.KeepRoyalResolveUp();
        Bot.Sleep(500);
      }
      this.SyncArmy("masakado_done.sync");
      if (this.HasRequirement(item, isTemp, quant)) {
        Core.EnsureComplete(this.QuestID);
      }
    } finally {
      if (!this.SkipSetOptions) {
        Core.SetOptions(false);
      }
    }
  }
  EquipFightClass() {
    (this.activeClass = this.SelectFightClass());
    if ((!(this.activeClass) || String(this.activeClass).trim().length === 0)) {
      Core.Logger(`${Core.Username()} does not have ${this.KingsEcho} or a known fallback class, and no class is currently equipped.`, true);
      return;
    }
    if (!(String((Bot.Player.CurrentClass?.Name) || "").toLowerCase() === String(this.activeClass || "").toLowerCase())) {
      Core.Equip(this.activeClass);
      Bot.Wait.ForItemEquip(this.activeClass);
      Bot.Sleep(1000);
    }
    Bot.Skills.StartAdvanced((this.usingUnknownFallback ? this.activeClass : this.SkillRotation(this.activeClass)), 250, SkillUseMode.WaitForCooldown);
  }
  SelectFightClass() {
    if (this.armyMode) {
      return this.SelectArmyClass();
    }
    if (Core.CheckInventory(this.KingsEcho)) {
      return this.KingsEcho;
    }
    if (!this.allowFallbackClass) {
      Core.Logger(`${Core.Username()} does not have ${this.KingsEcho}. Enable fallback if you want LR/ArchMage used instead.`, true);
      return "";
    }
    for (const className of __iter(this.FallbackClasses)) {
      if (Core.CheckInventory(className)) {
        return className;
      }
    }
    let equippedClass = ((Bot.Player.CurrentClass?.Name) ?? "");
    if (!(!(equippedClass) || String(equippedClass).trim().length === 0)) {
      (this.usingUnknownFallback = true);
      Core.Logger(`${Core.Username()} has no known fallback class; using currently equipped class: ${equippedClass}.`);
      return equippedClass;
    }
    return "";
  }
  SelectArmyClass() {
    let username = Core.Username();
    let p1 = Bot.Config.Get("player1");
    let p2 = Bot.Config.Get("player2");
    let p3 = Bot.Config.Get("player3");
    let p4 = Bot.Config.Get("player4");
    if (username.Equals(p1, StringComparison.OrdinalIgnoreCase)) {
      return this.FirstOwned(this.KingsEcho, this.LegionRevenant, "Arcana Invoker", this.ArchMage);
    }
    if (username.Equals(p2, StringComparison.OrdinalIgnoreCase)) {
      return this.FirstOwned(this.StoneCrusher, this.ArchPaladin, this.LordOfOrder, this.LegionRevenant);
    }
    if (username.Equals(p3, StringComparison.OrdinalIgnoreCase)) {
      return this.FirstOwned(this.LegionRevenant, this.ArchPaladin, this.LordOfOrder, this.LightCaster);
    }
    if (username.Equals(p4, StringComparison.OrdinalIgnoreCase)) {
      return this.FirstOwned(this.LightCaster, this.LordOfOrder, this.ArchPaladin, this.LegionRevenant);
    }
    Core.Logger(`${username} was not matched to an army slot; using solo fallback selection.`);
    return this.FirstOwned(this.KingsEcho, this.LegionRevenant, this.ArchMage, "Arcana Invoker", this.ArchPaladin, this.LightCaster, this.LordOfOrder);
  }
  FirstOwned(classNames) {
    for (const className of __iter(classNames)) {
      if (Core.CheckInventory(className)) {
        return className;
      }
    }
    if (!this.allowFallbackClass) {
      return "";
    }
    for (const className of __iter(this.FallbackClasses)) {
      if (Core.CheckInventory(className)) {
        return className;
      }
    }
    let equippedClass = ((Bot.Player.CurrentClass?.Name) ?? "");
    if (!(!(equippedClass) || String(equippedClass).trim().length === 0)) {
      (this.usingUnknownFallback = true);
      Core.Logger(`${Core.Username()} has none of the comp classes; using currently equipped class: ${equippedClass}.`);
      return equippedClass;
    }
    return "";
  }
  SkillRotation(className) {
    return ((String(className || "").toLowerCase() === "king\u0027s echo") ? "3|4|2|5|4|3|2|4|5" : ((String(className || "").toLowerCase() === "legion revenant") ? "4|3|2|5|4|2|3|4|2" : ((String(className || "").toLowerCase() === "archmage") ? "4|2|3|5|4|2|3|4|5" : ((String(className || "").toLowerCase() === "chaos avenger") ? "2|3|5|4|2|3|4|5" : ((String(className || "").toLowerCase() === "void highlord") ? "3|2|4|5|3|2|4" : ((String(className || "").toLowerCase() === "dragon of time") ? "3|2|4|2|1|2" : ((String(className || "").toLowerCase() === "arcana invoker") ? "4|3|5|3|5|3|5" : ((String(className || "").toLowerCase() === "lightcaster") ? "4|2|3|5|2|3|4|5" : ((String(className || "").toLowerCase() === "archpaladin") ? "4|2|3|5|2|4|3" : ((String(className || "").toLowerCase() === "Lord of Order") ? "2|3|4|5|2|3|4" : ((String(className || "").toLowerCase() === "stonecrusher") ? "3|4|2|5|3|4|2" : ((String(className || "").toLowerCase() === "verus doomknight") ? "2|3|4|5|2|3|4" : ((String(className || "").toLowerCase() === "cavern celestite") ? "2|3|4|5|2|3|4" : ((String(className || "").toLowerCase() === "elemental warrior") ? "2|3|4|5|2|3|4" : ((String(className || "").toLowerCase() === "shaman") ? "2|3|4|5|2|3|4" : "4|2|3|5")))))))))))))));
  }
  ApplyClassEnhancements() {
    if (this.usingUnknownFallback) {
      Core.Logger(`${Core.Username()} using unknown fallback class '${this.activeClass}' - skipping auto-enhancements.`);
      return;
    }
    switch (String(this.activeClass || "").toLowerCase()) {
      case "king\u0027s echo":
        Core.Logger(`${Core.Username()} applying King's Echo enhancements: Ravenous, Examen, Absolution.`);
        this.Adv.EnhanceEquipped(EnhancementType.Healer, CapeSpecial.Absolution, HelmSpecial.Examen, WeaponSpecial.Ravenous);
        break;
      case "legion revenant":
        Core.Logger(`${Core.Username()} applying Legion Revenant Masakado enhancements: Praxis, Pneuma.`);
        this.Adv.EnhanceEquipped(EnhancementType.Wizard, HelmSpecial.Pneuma, WeaponSpecial.Praxis);
        break;
      case "archmage":
        Core.Logger(`${Core.Username()} applying ArchMage Masakado enhancements: Praxis, Pneuma, Absolution.`);
        this.Adv.EnhanceEquipped(EnhancementType.Wizard, CapeSpecial.Absolution, HelmSpecial.Pneuma, WeaponSpecial.Praxis);
        break;
      case "arcana invoker":
        Core.Logger(`${Core.Username()} applying Arcana Invoker Masakado enhancements: Praxis.`);
        this.Adv.EnhanceEquipped(EnhancementType.Wizard, WeaponSpecial.Praxis);
        break;
      case "stonecrusher":
        Core.Logger(`${Core.Username()} applying StoneCrusher support enhancements.`);
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, (this.Adv.uAbsolution() ? CapeSpecial.Absolution : CapeSpecial.None), (this.Adv.uAnima() ? HelmSpecial.Anima : HelmSpecial.None), (this.Adv.uRavenous() ? WeaponSpecial.Ravenous : WeaponSpecial.Awe_Blast));
        break;
      case "archpaladin":
        Core.Logger(`${Core.Username()} applying ArchPaladin support enhancements.`);
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, (this.Adv.uAbsolution() ? CapeSpecial.Absolution : CapeSpecial.None), (this.Adv.uForgeHelm() ? HelmSpecial.Forge : HelmSpecial.None), (this.Adv.uRavenous() ? WeaponSpecial.Ravenous : WeaponSpecial.Awe_Blast));
        break;
      case "lord of order":
        Core.Logger(`${Core.Username()} applying Lord of Order support enhancements.`);
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, (this.Adv.uPenitence() ? CapeSpecial.Penitence : CapeSpecial.None), (this.Adv.uForgeHelm() ? HelmSpecial.Forge : HelmSpecial.None), (this.Adv.uArcanasConcerto() ? WeaponSpecial.Arcanas_Concerto : WeaponSpecial.Awe_Blast));
        break;
      case "lightcaster":
        Core.Logger(`${Core.Username()} applying LightCaster support enhancements.`);
        this.Adv.EnhanceEquipped(EnhancementType.Wizard, (this.Adv.uAbsolution() ? CapeSpecial.Absolution : CapeSpecial.None), (this.Adv.uPneuma() ? HelmSpecial.Pneuma : HelmSpecial.None), (this.Adv.uPraxis() ? WeaponSpecial.Praxis : WeaponSpecial.Awe_Blast));
        break;
      default:
        Core.Logger(`${Core.Username()} applying generic fallback enhancements for ${this.activeClass}: Lucky, Ravenous if available.`);
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, (this.Adv.uRavenous() ? WeaponSpecial.Ravenous : WeaponSpecial.Awe_Blast));
        break;
    }
  }
  EquipRevitalize() {
    if (this.buyRevitalize) {
      this.StockRevitalize();
    }
    if (!Core.CheckInventory(this.Revitalize)) {
      Core.Logger(`${Core.Username()} does not have ${this.Revitalize}; continuing without it.`);
      return;
    }
    if (!Bot.Inventory.IsEquipped(this.Revitalize)) {
      Bot.Inventory.EquipUsableItem(this.Revitalize);
    }
  }
  UseRevitalizeIfReady() {
    if ((!this.useRevitalize || !Core.CheckInventory(this.Revitalize))) {
      return;
    }
    if (!Bot.Inventory.IsEquipped(this.Revitalize)) {
      Bot.Inventory.EquipUsableItem(this.Revitalize);
    }
    if ((((DateTime.Now - this.lastPotionUse)).TotalSeconds < 30)) {
      return;
    }
    Core.UsePotion();
    (this.lastPotionUse = DateTime.Now);
  }
  StockRevitalize() {
    let voucher = "Gold Voucher 500k";
    let map = "alchemyacademy";
    let shop = 2036;
    if ((Bot.Inventory.GetQuantity(this.Revitalize) >= this.RevitalizeTarget)) {
      return;
    }
    let neededVouchers = (this.RevitalizeBuyClicks * 2);
    let missingVouchers = Math.Max(0, (neededVouchers - Bot.Inventory.GetQuantity(voucher)));
    if ((missingVouchers > 0)) {
      Core.Logger(`Buying ${missingVouchers}x ${voucher} for ${this.Revitalize}...`);
      Core.BuyItem(map, shop, voucher, missingVouchers);
    }
    Core.Logger(`Stocking ${this.Revitalize}: buying ${this.RevitalizeBuyClicks} times from Gebo's merge shop.`);
    Core.BuyItem(map, shop, this.Revitalize, this.RevitalizeTarget);
  }
  KeepRoyalResolveUp() {
    if (!(String(this.activeClass || "").toLowerCase() === String(this.KingsEcho || "").toLowerCase())) {
      return;
    }
    if ((((DateTime.Now - this.lastRoyalResolve)).TotalSeconds < 5)) {
      return;
    }
    Bot.Skills.UseSkill(4);
    (this.lastRoyalResolve = DateTime.Now);
  }
  OpenWithPraxis() {
    if ((this.openedWithPraxis || !this.IsPlayer1())) {
      return;
    }
    Core.Logger(`${Core.Username()} opening Masakado with Praxis on AQW button 2 / Skua skill 1 using ${this.activeClass}.`);
    Bot.Skills.UseSkill(1);
    (this.openedWithPraxis = true);
    Bot.Sleep(1000);
  }
  OpenWithDefense() {
    if ((this.openedWithDefense || !Bot.Player.HasTarget)) {
      return;
    }
    Bot.Sleep(1800);
    let className = String(this.activeClass || "").toLowerCase();
    let skill = ((className === "king\u0027s echo") ? 4 : ((className === "archpaladin") ? 4 : ((className === "Lord of Order") ? 4 : ((className === "lightcaster") ? 4 : ((className === "stonecrusher") ? 3 : 0)))));
    if ((skill > 0)) {
      Bot.Skills.UseSkill(skill);
    }
    (this.openedWithDefense = true);
    Bot.Sleep(800);
  }
  AvoidCounterAttack() {
    if ((!Bot.Player.HasTarget || ((Bot.Target?.Auras) == null))) {
      return false;
    }
    let countering = (Bot.Target.Auras || []).some((a => ((a != null) && (String(a.Name || "").toLowerCase() === String("Counter Attack" || "").toLowerCase()))));
    if (!countering) {
      return false;
    }
    Core.Logger(`${Core.Username()} detected Counter Attack - pausing damage.`);
    Bot.Combat.CancelAutoAttack();
    let end = (Environment.TickCount64 + 4500);
    while (((!Bot.ShouldStop() && Bot.Player.Alive()) && (Environment.TickCount64 < end))) {
      this.UseSupportDuringCounter();
      Bot.Sleep(600);
    }
    return true;
  }
  UseSupportDuringCounter() {
    switch (String(this.activeClass || "").toLowerCase()) {
      case "archpaladin":
        Bot.Skills.UseSkill(2);
        break;
      case "lord of order":
        Bot.Skills.UseSkill(1);
        Bot.Sleep(250);
        Bot.Skills.UseSkill(2);
        Bot.Sleep(250);
        Bot.Skills.UseSkill(3);
        break;
      case "lightcaster":
        Bot.Skills.UseSkill(3);
        break;
      case "stonecrusher":
        Bot.Skills.UseSkill(3);
        Bot.Sleep(250);
        Bot.Skills.UseSkill(4);
        break;
      case "king\u0027s echo":
        Bot.Skills.UseSkill(4);
        break;
    }
  }
  IsPlayer1() {
    let p1 = Bot.Config.Get("player1");
    return (!(!(p1) || String(p1).trim().length === 0) && Core.Username().Equals(p1, StringComparison.OrdinalIgnoreCase));
  }
  EnsureAtMasakado() {
    let target = (this.armyMode ? `${this.Map}-${Core.PrivateRoomNumber}` : this.Map);
    if (!Bot.Map.Name().Equals(this.Map, StringComparison.OrdinalIgnoreCase)) {
      Core.Join(target, this.Cell, this.Pad);
      Bot.Wait.ForMapLoad(this.Map);
      Bot.Sleep(1000);
    }
    if (!Bot.Player.Cell().Equals(this.Cell, StringComparison.OrdinalIgnoreCase)) {
      Bot.Map.Jump(this.Cell, this.Pad, false);
      Bot.Wait.ForCellChange(this.Cell);
      Bot.Sleep(500);
    }
    Bot.Player.SetSpawnPoint();
  }
  HasRequirement(item, isTemp, quant) {
    return (isTemp ? Bot.TempInv.Contains(item, quant) : (Bot.Inventory.Contains(item, quant) || Bot.Bank.Contains(item, quant)));
  }
  SyncArmy(syncFile) {
    let ts = null;
    let partySize = this.sArmy.Players().length;
    if ((!this.armyMode || (partySize <= 1))) {
      return;
    }
    let path = this.Ultra.ResolveSyncPath(`Masakado_${Core.PrivateRoomNumber}_${++this.syncCount}_${syncFile}`);
    let username = String(Core.Username() || "").toLowerCase();
    while (!Bot.ShouldStop()) {
      let lines = this.ReadSyncLines(path);
      (lines = Array.from((lines || []).filter((line => !String(line || "").toLowerCase().startsWith(String(`${username}:` || "").toLowerCase()))) || []));
      this.WriteSyncLines(path, Array.from(lines.Append(`${username}:ready:${DateTimeOffset.UtcNow.ToUnixTimeSeconds()}`) || []));
      let now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
      let ready = ((((this.ReadSyncLines(path) || []).map((line => String(line || "").split(":"))) || []).filter((parts => (((parts.length >= 3) && long.TryParse(parts[2], null)) && ((now - ts) <= 120)))) || []).map((parts => parts[0])).Distinct(StringComparer.OrdinalIgnoreCase) || []).length;
      if ((ready >= partySize)) {
        return;
      }
      Bot.Sleep(250);
    }
  }
  ReadSyncLines(path) {
    try {
      return (File.Exists(path) ? Array.from((File.ReadAllLines(path) || []).filter((line => !(!(line) || String(line).trim().length === 0))) || []) : Array.Empty());
    } catch (_err) {
      Bot.Sleep(100);
      return Array.Empty();
    }
  }
  WriteSyncLines(path, lines) {
    try {
      let directory = Path.GetDirectoryName(path);
      if (!(!(directory) || String(directory).trim().length === 0)) {
        Directory.CreateDirectory(directory);
      }
      File.WriteAllLines(path, lines);
    } catch (_err) {
      Bot.Sleep(100);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MasakadoKingsEchoArmy();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
