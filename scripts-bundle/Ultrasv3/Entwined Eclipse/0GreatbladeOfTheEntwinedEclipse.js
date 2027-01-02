// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv3/Entwined Eclipse/0GreatbladeOfTheEntwinedEclipse.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Army/CoreArmyLite.js");
if (typeof Include === "function") Include("Ultrasv3/Entwined Eclipse/CoreUltra.js");
if (typeof Include === "function") Include("Ultrasv3/Entwined Eclipse/VictorMatsuriStory.js");
if (typeof Include === "function") Include("Ultrasv3/Entwined Eclipse/Masakado.js");
if (typeof Include === "function") Include("Ultrasv3/Entwined Eclipse/MidnightSun.js");
if (typeof Include === "function") Include("Ultrasv3/Entwined Eclipse/SolsticeMoon.js");
if (typeof Include === "function") Include("Ultrasv3/Entwined Eclipse/AscensionoftheEclipse.js");

var GreatbladeOfTheEntwinedEclipse = globalThis.GreatbladeOfTheEntwinedEclipse = class GreatbladeOfTheEntwinedEclipse {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "GreatbladeEntwinedEclipse";
    this.Options = [({}), ({}), ({}), ({}), this.sArmy.packetDelay, CoreBots.Instance.SkipOptions, ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.VictorOfTheFestival = "Victor of the Festival";
    this.SliverSunlight = "Sliver of Sunlight";
    this.SliverMoonlight = "Sliver of Moonlight";
    this.EclipticOffering = "Ecliptic Offering";
    this.RiteOfAscension = "Rite of Ascension";
    this.Solarbrand = "Solarbrand";
    this.Lunarbrand = "Lunarbrand";
    this.Umbrabrand = "Umbrabrand";
    this.BladeBurningSun = "Blade of the Burning Sun";
    this.BladeGlowingMoon = "Blade of the Glowing Moon";
    this.BladeBoundEclipse = "Blade of the Bound Eclipse";
    this.GreatMidnightSun = "Greatblade of the Midnight Sun";
    this.GreatSolsticeMoon = "Greatblade of the Solstice Moon";
    this.GreatEntwinedEclipse = "Greatblade of the Entwined Eclipse";
    this.MergeMap = "templeshrine";
    this.MergeShop = 2303;
    this.ID_RiteOfAscension = 10741;
    this.ID_Solarbrand = 10744;
    this.ID_Lunarbrand = 10745;
    this.ID_Umbrabrand = 10746;
    this.ID_BladeBurningSun = 10747;
    this.ID_BladeGlowingMoon = 10748;
    this.ID_BladeBoundEclipse = 10749;
    this.ID_GreatMidnightSun = 10750;
    this.ID_GreatSolsticeMoon = 10751;
    this.ID_GreatEntwinedEclipse = 10752;
    this.Bot = Bot;
    this.Core = Core;
  }
  get Ultra() { return __singleton("CoreUltra"); }
  set Ultra(_v) {}
  get sArmy() { return __singleton("CoreArmyLite"); }
  set sArmy(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    try {
      if (Core.CheckInventory(this.GreatEntwinedEclipse)) {
        Core.Logger(`${Core.Username()} already owns ${this.GreatEntwinedEclipse} — nothing to do.`);
        return;
      }
      Core.AddDrop(this.VictorOfTheFestival, this.SliverSunlight, this.SliverMoonlight, this.EclipticOffering);
      this.Phase1_VictorOfTheFestival();
      if (Bot.ShouldStop()) {
        return;
      }
      this.Phase2_FarmSlivers();
      if (Bot.ShouldStop()) {
        return;
      }
      this.Phase3_MergeRiteOfAscension();
      if (Bot.ShouldStop()) {
        return;
      }
      this.Phase4_FarmEclipticOfferings();
      if (Bot.ShouldStop()) {
        return;
      }
      this.Phase5_MergeFinalBlade();
      Core.Logger(`Done — ${Core.Username()} now owns ${this.GreatEntwinedEclipse}.`);
    } finally {
      Core.SetOptions(false);
    }
  }
  Phase1_VictorOfTheFestival() {
    if (Bot.Config.Get("skipVictorMatsuri")) {
      Core.Logger("[Phase 1] Skipping Victor Matsuri storyline by user option.");
      return;
    }
    Core.Logger("[Phase 1a] Running Victor Matsuri storyline (quests 10290\u201310294)...");
    __singleton("VictorMatsuriStory").Storyline();
    let anyoneNeeds = this.ArmyAnyoneMissing(this.VictorOfTheFestival, "phase1_victor_needs.sync");
    if (!anyoneNeeds) {
      Core.Logger(`[Phase 1] Every account already owns ${this.VictorOfTheFestival}; skipping Masakado for the whole army.`);
      return;
    }
    Core.Logger(`[Phase 1b] At least one account is missing ${this.VictorOfTheFestival}; whole army fights Masakado (quest 10295 is repeatable).`);
    ({ SkipSetOptions: true }).ScriptMain(Bot);
    if (!Core.CheckInventory(this.VictorOfTheFestival)) {
      Core.Logger("[Phase 1] Masakado did not produce Victor of the Festival; stopping.", true);
    }
  }
  ArmyAnyoneMissing(item, syncFile) {
    let ts = null;
    let partySize = this.sArmy.Players().length;
    if ((partySize <= 1)) {
      return !Core.CheckInventory(item);
    }
    let path = this.Ultra.ResolveSyncPath(`GreatbladeEntwined_${Core.PrivateRoomNumber}_${syncFile}`);
    let username = String(Core.Username() || "").toLowerCase();
    let status = (Core.CheckInventory(item) ? "has" : "needs");
    let writeNow = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
    let pruneCutoff = (writeNow - 120);
    let lines = Array.from(((this.ReadSyncLines(path) || []).filter((l => !String(l || "").toLowerCase().startsWith(String(`${username}:` || "").toLowerCase()))) || []).filter((l => { let p = String(l || "").split(":"); return (((p.length < 3) || !long.TryParse(p[2], null)) || (ts >= pruneCutoff));  })) || []);
    this.WriteSyncLines(path, Array.from(lines.Append(`${username}:${status}:${writeNow}`) || []));
    while (!Bot.ShouldStop()) {
      let now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
      let fresh = Array.from((((this.ReadSyncLines(path) || []).map((l => String(l || "").split(":"))) || []).filter((p => (((p.length >= 3) && long.TryParse(p[2], null)) && ((now - ts) <= 120)))).GroupBy((p => String(p[0] || "").toLowerCase())) || []).map((g => g.Last())) || []);
      if ((fresh.length >= partySize)) {
        return (fresh || []).some((p => (String(p[1] || "").toLowerCase() === String("needs" || "").toLowerCase())));
      }
      Bot.Sleep(250);
    }
    return false;
  }
  ReadSyncLines(path) {
    try {
      return (File.Exists(path) ? Array.from((File.ReadAllLines(path) || []).filter((l => !(!(l) || String(l).trim().length === 0))) || []) : Array.Empty());
    } catch (_err) {
      Bot.Sleep(100);
      return Array.Empty();
    }
  }
  WriteSyncLines(path, lines) {
    try {
      let dir = Path.GetDirectoryName(path);
      if (!(!(dir) || String(dir).trim().length === 0)) {
        Directory.CreateDirectory(dir);
      }
      File.WriteAllLines(path, lines);
    } catch (_err) {
      Bot.Sleep(100);
    }
  }
  Phase2_FarmSlivers() {
    let plan = this.BuildRemainingCraftPlan();
    let sunlightNeeded = plan.Sunlight;
    let moonlightNeeded = plan.Moonlight;
    if ((sunlightNeeded <= 0)) {
      Core.Logger(`[Phase 2] No additional ${this.SliverSunlight} needed for the remaining chain.`);
    } else {
      if (Core.CheckInventory(this.SliverSunlight, sunlightNeeded)) {
        Core.Logger(`[Phase 2] Already have ≥${sunlightNeeded} ${this.SliverSunlight}; skipping MidnightSun farm.`);
      } else {
        Core.Logger(`[Phase 2] Farming ${this.SliverSunlight} in /midnightsun until inventory ≥ ${sunlightNeeded}.`);
        let ms = ({ TargetSliverCount: sunlightNeeded, SkipSetOptions: true });
        ms.ScriptMain(Bot);
      }
    }
    if (Bot.ShouldStop()) {
      return;
    }
    if ((moonlightNeeded <= 0)) {
      Core.Logger(`[Phase 2] No additional ${this.SliverMoonlight} needed for the remaining chain.`);
    } else {
      if (Core.CheckInventory(this.SliverMoonlight, moonlightNeeded)) {
        Core.Logger(`[Phase 2] Already have ≥${moonlightNeeded} ${this.SliverMoonlight}; skipping SolsticeMoon farm.`);
      } else {
        Core.Logger(`[Phase 2] Farming ${this.SliverMoonlight} in /solsticemoon until inventory ≥ ${moonlightNeeded}.`);
        let sm = ({ TargetSliverCount: moonlightNeeded, SkipSetOptions: true });
        sm.ScriptMain(Bot);
      }
    }
  }
  Phase3_MergeRiteOfAscension() {
    if (Core.CheckInventory(this.RiteOfAscension)) {
      Core.Logger(`[Phase 3] ${this.RiteOfAscension} already owned; skipping merge.`);
      return;
    }
    Core.Logger(`[Phase 3] Merging ${this.RiteOfAscension} at /${this.MergeMap} shop ${this.MergeShop}.`);
    Core.BuyItem(this.MergeMap, this.MergeShop, this.RiteOfAscension, 1, this.ID_RiteOfAscension);
    if (!Core.CheckInventory(this.RiteOfAscension)) {
      Core.Logger(`[Phase 3] Failed to obtain ${this.RiteOfAscension}; stopping.`, true);
    }
  }
  Phase4_FarmEclipticOfferings() {
    let eclipticOfferingNeeded = this.BuildRemainingCraftPlan().EclipticOffering;
    if ((eclipticOfferingNeeded <= 0)) {
      Core.Logger(`[Phase 4] No additional ${this.EclipticOffering} needed for the remaining chain.`);
      return;
    }
    if (Core.CheckInventory(this.EclipticOffering, eclipticOfferingNeeded)) {
      Core.Logger(`[Phase 4] Already have ≥${eclipticOfferingNeeded} ${this.EclipticOffering}; skipping AscensionEclipse farm.`);
      return;
    }
    Core.Logger(`[Phase 4] Farming ${this.EclipticOffering} in /ascendeclipse until inventory ≥ ${eclipticOfferingNeeded}.`);
    let ae = ({ TargetEclipticOfferingCount: eclipticOfferingNeeded, SkipSetOptions: true });
    ae.ScriptMain(Bot);
  }
  Phase5_MergeFinalBlade() {
    let plan = this.BuildRemainingCraftPlan();
    Core.Logger(`[Phase 5] Merging remaining blade chain at /${this.MergeMap} shop ${this.MergeShop}.`);
    this.MergeCrafts(plan, this.Solarbrand, this.ID_Solarbrand);
    this.MergeCrafts(plan, this.Lunarbrand, this.ID_Lunarbrand);
    this.MergeCrafts(plan, this.BladeBurningSun, this.ID_BladeBurningSun);
    this.MergeCrafts(plan, this.BladeGlowingMoon, this.ID_BladeGlowingMoon);
    this.MergeCrafts(plan, this.GreatMidnightSun, this.ID_GreatMidnightSun);
    this.MergeCrafts(plan, this.GreatSolsticeMoon, this.ID_GreatSolsticeMoon);
    this.MergeCrafts(plan, this.Umbrabrand, this.ID_Umbrabrand);
    this.MergeCrafts(plan, this.BladeBoundEclipse, this.ID_BladeBoundEclipse);
    this.MergeCrafts(plan, this.GreatEntwinedEclipse, this.ID_GreatEntwinedEclipse);
  }
  MergeCrafts(plan, itemName, shopItemID) {
    let count = null;
    let toCraft = (plan.Crafts.TryGetValue(itemName, null) ? count : 0);
    if ((toCraft <= 0)) {
      Core.Logger(`[Phase 5] ${itemName}: no missing craft needed.`);
      return;
    }
    let before = Bot.Inventory.GetQuantity(itemName);
    Core.Logger(`[Phase 5] Merging ${toCraft}× ${itemName} (${before} currently owned)...`);
    for (let i = 0; (i < toCraft); i++) {
      Core.BuyItem(this.MergeMap, this.MergeShop, itemName, 1, shopItemID);
    }
    let after = Bot.Inventory.GetQuantity(itemName);
    if ((after < (before + toCraft))) {
      Core.Logger(`[Phase 5] Failed to merge ${toCraft}× ${itemName} (had ${before}, now have ${after}); stopping.`, true);
    }
  }
  BuildRemainingCraftPlan() {
    let plan = __singleton("CraftPlan");
    this.RequireItem(this.GreatEntwinedEclipse, 1, plan);
    if (!Core.CheckInventory(this.RiteOfAscension)) {
      (plan.Sunlight += 1);
      (plan.Moonlight += 1);
    }
    Core.Logger((`[Planner] Remaining materials: ${plan.Sunlight} ${this.SliverSunlight}, ` + `${plan.Moonlight} ${this.SliverMoonlight}, ${plan.EclipticOffering} ${this.EclipticOffering}.`));
    return plan;
  }
  RequireItem(itemName, quantityNeeded, plan) {
    let cached = null;
    if ((quantityNeeded <= 0)) {
      return;
    }
    let available = (plan.Available.TryGetValue(itemName, null) ? cached : Bot.Inventory.GetQuantity(itemName));
    let usedFromInventory = Math.Min(available, quantityNeeded);
    (plan.Available[itemName] = (available - usedFromInventory));
    let toCraft = (quantityNeeded - usedFromInventory);
    if ((toCraft <= 0)) {
      return;
    }
    this.AddCraft(plan, itemName, toCraft);
    this.AddRecipeRequirements(itemName, toCraft, plan);
  }
  AddCraft(plan, itemName, count) {
    if (!plan.Crafts.ContainsKey(itemName)) {
      (plan.Crafts[itemName] = 0);
    }
    (plan.Crafts[itemName] += count);
  }
  AddRecipeRequirements(itemName, count, plan) {
    switch (itemName) {
      case this.Solarbrand:
        (plan.Sunlight += (5 * count));
        break;
      case this.Lunarbrand:
        (plan.Moonlight += (5 * count));
        break;
      case this.BladeBurningSun:
        this.RequireItem(this.Solarbrand, count, plan);
        (plan.Sunlight += (50 * count));
        break;
      case this.BladeGlowingMoon:
        this.RequireItem(this.Lunarbrand, count, plan);
        (plan.Moonlight += (50 * count));
        break;
      case this.GreatMidnightSun:
        this.RequireItem(this.BladeBurningSun, count, plan);
        (plan.Sunlight += (100 * count));
        break;
      case this.GreatSolsticeMoon:
        this.RequireItem(this.BladeGlowingMoon, count, plan);
        (plan.Moonlight += (100 * count));
        break;
      case this.Umbrabrand:
        this.RequireItem(this.Solarbrand, count, plan);
        this.RequireItem(this.Lunarbrand, count, plan);
        (plan.EclipticOffering += (5 * count));
        break;
      case this.BladeBoundEclipse:
        this.RequireItem(this.BladeBurningSun, count, plan);
        this.RequireItem(this.BladeGlowingMoon, count, plan);
        this.RequireItem(this.Umbrabrand, count, plan);
        (plan.EclipticOffering += (50 * count));
        break;
      case this.GreatEntwinedEclipse:
        this.RequireItem(this.GreatMidnightSun, count, plan);
        this.RequireItem(this.GreatSolsticeMoon, count, plan);
        this.RequireItem(this.BladeBoundEclipse, count, plan);
        (plan.EclipticOffering += (100 * count));
        break;
    }
  }
};

var CraftPlan = globalThis.CraftPlan = class CraftPlan {
  constructor() {
    this.Sunlight = 0;
    this.Moonlight = 0;
    this.EclipticOffering = 0;
    this.Crafts = [];
    this.Available = [];
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GreatbladeOfTheEntwinedEclipse();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
