// Transpiled by AQMS Roslyn AST Transpiler from Legion/HeadOfTheLegionBeast.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("Story/Legion/SevenCircles(War).js");

var HeadoftheLegionBeast = globalThis.HeadoftheLegionBeast = class HeadoftheLegionBeast {
  constructor() {
    this.OptionsStorage = "hotlb";
    this.DontPreconfigure = true;
    this.Options = [CoreBots.Instance.SkipOptions, ({})];
    this.HeadLegionBeast = ["Penance", "Essence of Wrath", "Essence of Violence", "Essence of Treachery", "Souls of Heresy", "Indulgence", "Beast Soul", "Helms of the Seven Circles", "Faces of Violence", "Crown of Wrath", "Stare of Greed", "Gluttony\u0027s Maw", "Aspect of Luxuria", "Face of Treachery"];
    this.boxWidth = 44;
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Legion() { return __singleton("CoreLegion"); }
  set Legion(_v) {}
  get Circles() { return __singleton("SevenCircles"); }
  set Circles(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(this.HeadLegionBeast || [])));
    Core.SetOptions();
    this.LegionBeastHead();
    Core.SetOptions(false);
  }
  LegionBeastHead(badge = false) {
    let HeadName = "Head of the Legion Beast";
    let hasHead = Core.CheckInventory(HeadName);
    let wantBadge = (((((__c => __c == null ? null : __c.Get("badge"))(Bot.Config)) ?? false)) || badge);
    let hasBadge = Core.HasWebBadge(HeadName);
    if ((hasHead && ((!wantBadge || hasBadge)))) {
      return;
    }
    if (((hasHead && wantBadge) && !hasBadge)) {
      this.DoBadgeQuest();
      return;
    }
    this.Circles.CirclesWar();
    Core.AddDrop(this.HeadLegionBeast);
    this.HelmSevenCircles();
    this.Penance(30);
    this.Indulgence(30);
    this.Legion.FarmLegionToken(15000);
    this.Adv.GearStore(false, true);
    if (Core.CheckInventory("ArchPaladin")) {
      Core.Equip("ArchPaladin");
    } else {
      Core.EquipClass(ClassType.Solo);
    }
    Core.KillMonster("sevencircleswar", "r17", "Left", "The Beast", "Beast Soul", 15, false, true, false);
    this.Adv.GearStore(true, true);
    this.Adv.BuyItem("sevencircleswar", 1984, HeadName);
    if ((wantBadge && !hasBadge)) {
      this.DoBadgeQuest();
    }
  }
  DoBadgeQuest() {
    Core.Unbank("Head of the Legion Beast");
    Core.EnsureAccept(8082);
    this.Adv.GearStore(false);
    if (Core.CheckInventory("ArchPaladin")) {
      Core.Equip("ArchPaladin");
    } else {
      Core.EquipClass(ClassType.Solo);
    }
    Core.HuntMonster("sevencircleswar", "The Beast", "Beast Slain");
    this.Adv.GearStore(true);
    Core.EnsureComplete(8082);
  }
  HelmSevenCircles() {
    if (Core.CheckInventory(60137)) {
      return;
    }
    Core.AddDrop(this.HeadLegionBeast);
    this.CircleHelm("Aspect of Luxuria");
    this.CircleHelm("Gluttony\u0027s Maw");
    this.CircleHelm("Stare of Greed");
    this.CircleHelm("Crown of Wrath", true);
    this.CircleHelm("Face of Treachery", true);
    this.CircleHelm("Faces of Violence", true);
    this.Adv.BuyItem("sevencircleswar", 1984, "Helms of the Seven Circles");
  }
  EssenceWrath(quant = 300) {
    if (Core.CheckInventory("Essence of Wrath", quant)) {
      Core.Logger(`Already have ${quant}. Skipping.`, "EssenceWrath");
      return;
    }
    Core.Logger(`Starting farm for ${quant}...`, "EssenceWrath");
    Core.AddDrop(this.HeadLegionBeast);
    Core.EquipClass(ClassType.Farm);
    Core.FarmingLogger("Essence of Wrath", quant);
    Core.RegisterQuests(7979);
    Core.KillMonster("sevencircleswar", "Enter", "Spawn", "*", "Essence of Wrath", quant, false, false);
    Bot.Wait.ForDrop("Essence of Wrath");
    Core.CancelRegisteredQuests();
    Core.Logger(`Farm complete!`, "EssenceWrath");
  }
  EssenceViolence(quant = 300) {
    if (Core.CheckInventory("Essence of Violence", quant)) {
      Core.Logger(`Already have ${quant}. Skipping.`, "EssenceViolence");
      return;
    }
    Core.Logger(`Starting farm for ${quant}...`, "EssenceViolence");
    Core.AddDrop(this.HeadLegionBeast);
    Core.EquipClass(ClassType.Farm);
    Core.FarmingLogger("Essence of Violence", quant);
    Core.RegisterQuests(7985);
    Core.KillMonster("sevencircleswar", "r9", "Left", "Violence Guard", "Essence of Violence", quant, false, false);
    Bot.Wait.ForDrop("Essence of Violence");
    Core.CancelRegisteredQuests();
    Core.Logger(`Farm complete!`, "EssenceViolence");
  }
  EssenceTreachery(quant = 300) {
    if (Core.CheckInventory("Essence of Treachery", quant)) {
      Core.Logger(`Already have ${quant}. Skipping.`, "EssenceTreachery");
      return;
    }
    Core.Logger(`Starting farm for ${quant}...`, "EssenceTreachery");
    Core.AddDrop(this.HeadLegionBeast);
    Core.EquipClass(ClassType.Farm);
    Core.FarmingLogger("Essence of Treachery", quant);
    Core.RegisterQuests(7988);
    Core.KillMonster("sevencircleswar", "r13", "Left", "Treachery Guard", "Essence of Treachery", quant, false, false);
    Bot.Wait.ForDrop("Essence of Treachery");
    Core.CancelRegisteredQuests();
    Core.Logger(`Farm complete!`, "EssenceTreachery");
  }
  SoulsHeresy(quant = 300) {
    let SOULS_MAX_STACK = 300;
    (quant = Math.Min(quant, SOULS_MAX_STACK));
    let soulsOnHandStart = Bot.Inventory.GetQuantity("Souls of Heresy");
    if (Core.CheckInventory("Souls of Heresy", quant)) {
      Core.Logger(`Already have ${quant}. Skipping.`, "SoulsHeresy");
      return;
    }
    Core.Logger(`Starting farm for ${quant} souls (capped at max stack ${SOULS_MAX_STACK})`, "SoulsHeresy");
    Core.Logger(`  Starting inventory: ${soulsOnHandStart}/${SOULS_MAX_STACK}`, "SoulsHeresy");
    Core.AddDrop(this.HeadLegionBeast);
    if (!Bot.Quests.IsUnlocked(7983)) {
      Core.Logger(`Quest not unlocked. Running Circles.CirclesWar()...`, "SoulsHeresy");
      this.Circles.CirclesWar(true);
    }
    Core.FarmingLogger("Souls of Heresy", quant);
    Core.RegisterQuests(7983, 7980, 7981);
    Core.EquipClass(ClassType.Farm);
    Core.Logger(`Target this session: ${quant} souls | Collecting souls from heretics...`, "SoulsHeresy");
    let killCount = 0;
    let lastLoggedProgress = soulsOnHandStart;
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Souls of Heresy", quant))) {
      Core.KillMonster("sevencircleswar", "r7", "Left", "*", false);
      Bot.Wait.ForDrop("Souls of Heresy");
      killCount++;
      let currentSouls = Bot.Inventory.GetQuantity("Souls of Heresy");
      if ((((killCount % 25) === 0) || (currentSouls >= (lastLoggedProgress + 50)))) {
        let soulsInThisSession = (currentSouls - soulsOnHandStart);
        Core.Logger(`Collected: ${soulsInThisSession}/${quant} | Inventory: ${currentSouls}/${SOULS_MAX_STACK} | Kills: ${killCount}`, "SoulsHeresy");
        (lastLoggedProgress = currentSouls);
      }
    }
    let soulsAtEnd = Bot.Inventory.GetQuantity("Souls of Heresy");
    let totalCollected = (soulsAtEnd - soulsOnHandStart);
    Core.CancelRegisteredQuests();
    Core.Logger(`✓ Collected ${totalCollected} souls | Final: ${soulsAtEnd}/${SOULS_MAX_STACK} | Kills: ${killCount}`, "SoulsHeresy");
  }
  Penance(quant = 300) {
    if (Core.CheckInventory("Penance", quant)) {
      Core.FarmingLogger("Penance", quant);
      Core.Logger(`Already have ${quant} Penance. Skipping.`, "Penance");
      return;
    }
    Core.AddDrop(this.HeadLegionBeast);
    Core.FarmingLogger("Penance", quant);
    Core.EquipClass(ClassType.Farm);
    let essencePerPenance = 1;
    let soulsPerPenance = 15;
    let soulsMaxStack = 300;
    let maxPenancePerSoulStack = (soulsMaxStack / soulsPerPenance);
    let currentPenance = Bot.Inventory.GetQuantity("Penance");
    let penanceBought = currentPenance;
    let totalSoulsUsed = 0;
    Core.Logger("", "Penance");
    Core.Logger("\u250C\u2500 PHASE 1: Penance Material Farming", "Penance");
    Core.Logger(`│ Target: ${quant} Penance | Existing: ${currentPenance} | Remaining: ${(quant - currentPenance)}`, "Penance");
    Core.Logger(`│ Cost: ${essencePerPenance} of each essence + ${soulsPerPenance} Souls per Penance`, "Penance");
    Core.Logger(`│ Souls max stack: ${soulsMaxStack} (${maxPenancePerSoulStack} Penance)`, "Penance");
    Core.Logger("\u251C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500", "Penance");
    while ((!Bot.ShouldStop() && (penanceBought < quant))) {
      (currentPenance = Bot.Inventory.GetQuantity("Penance"));
      let penanceRemaining = (quant - currentPenance);
      if ((penanceRemaining <= 0)) {
        break;
      }
      let wrath = Bot.Inventory.GetQuantity("Essence of Wrath");
      let violence = Bot.Inventory.GetQuantity("Essence of Violence");
      let treachery = Bot.Inventory.GetQuantity("Essence of Treachery");
      let souls = Bot.Inventory.GetQuantity("Souls of Heresy");
      let craftableFromEssences = Math.Min((wrath / essencePerPenance), Math.Min((violence / essencePerPenance), (treachery / essencePerPenance)));
      let craftableFromSouls = (souls / soulsPerPenance);
      let immediatelyCraftable = Math.Min(penanceRemaining, Math.Min(craftableFromEssences, craftableFromSouls));
      if ((immediatelyCraftable > 0)) {
        let soulsCost = (immediatelyCraftable * soulsPerPenance);
        Core.Logger((`│ → Merging ${immediatelyCraftable} Penance ` + `(${(immediatelyCraftable * essencePerPenance)} each essence + ${soulsCost} souls)...`), "Penance");
        Core.BuyItem("sevencircleswar", 1984, "Penance", immediatelyCraftable);
        Bot.Wait.ForPickup("Penance");
        (currentPenance = Bot.Inventory.GetQuantity("Penance"));
        (penanceBought = currentPenance);
        (totalSoulsUsed += soulsCost);
        Core.Logger((`│ ✓ Penance: ${penanceBought}/${quant} | ` + `Souls remaining: ${Bot.Inventory.GetQuantity("Souls of Heresy")}/${soulsMaxStack}`), "Penance");
        Core.Sleep(500);
        continue;
      }
      let batchSize = Math.Min(penanceRemaining, maxPenancePerSoulStack);
      let essenceTarget = (batchSize * essencePerPenance);
      let soulsTarget = (batchSize * soulsPerPenance);
      (wrath = Bot.Inventory.GetQuantity("Essence of Wrath"));
      if ((wrath < essenceTarget)) {
        Core.Logger((`│ ↓ Farming ${(essenceTarget - wrath)} Essence of Wrath ` + `(${wrath}/${essenceTarget})...`), "Penance");
        this.EssenceWrath(essenceTarget);
        if (Bot.ShouldStop()) {
          break;
        }
      }
      (violence = Bot.Inventory.GetQuantity("Essence of Violence"));
      if ((violence < essenceTarget)) {
        Core.Logger((`│ ↓ Farming ${(essenceTarget - violence)} Essence of Violence ` + `(${violence}/${essenceTarget})...`), "Penance");
        this.EssenceViolence(essenceTarget);
        if (Bot.ShouldStop()) {
          break;
        }
      }
      (treachery = Bot.Inventory.GetQuantity("Essence of Treachery"));
      if ((treachery < essenceTarget)) {
        Core.Logger((`│ ↓ Farming ${(essenceTarget - treachery)} Essence of Treachery ` + `(${treachery}/${essenceTarget})...`), "Penance");
        this.EssenceTreachery(essenceTarget);
        if (Bot.ShouldStop()) {
          break;
        }
      }
      (wrath = Bot.Inventory.GetQuantity("Essence of Wrath"));
      (violence = Bot.Inventory.GetQuantity("Essence of Violence"));
      (treachery = Bot.Inventory.GetQuantity("Essence of Treachery"));
      (souls = Bot.Inventory.GetQuantity("Souls of Heresy"));
      (craftableFromEssences = Math.Min((wrath / essencePerPenance), Math.Min((violence / essencePerPenance), (treachery / essencePerPenance))));
      (craftableFromSouls = (souls / soulsPerPenance));
      (immediatelyCraftable = Math.Min(penanceRemaining, Math.Min(craftableFromEssences, craftableFromSouls)));
      if (((immediatelyCraftable <= 0) && (souls < soulsTarget))) {
        let soulsNeeded = Math.Min((soulsTarget - souls), (soulsMaxStack - souls));
        if ((soulsNeeded > 0)) {
          Core.Logger((`│ ↓ Farming ${soulsNeeded} Souls of Heresy ` + `(${souls}/${soulsMaxStack})...`), "Penance");
          this.SoulsHeresy(soulsTarget);
          (souls = Bot.Inventory.GetQuantity("Souls of Heresy"));
          Core.Logger(`│ ↑ Souls complete: ${souls}/${soulsMaxStack}`, "Penance");
        }
      }
      Core.Sleep(500);
    }
    (penanceBought = Bot.Inventory.GetQuantity("Penance"));
    Core.Logger("Penance: \u251C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500");
    Core.Logger(`Penance: └─ ✓ Phase Complete! ${penanceBought}/${quant} Penance`);
    Core.Logger(`Penance: ✓ Souls used: ${totalSoulsUsed}`);
    Core.Logger("Penance: ");
    Core.Logger(`╔${({})}╗`);
    Core.Logger(`║${this.CenterWithFill("\u2726 PENANCE FARMING SESSION COMPLETE \u2726")}║`);
    Core.Logger(`╚${({})}╝`);
  }
  CenterWithFill(text) {
    let decorated = ` ${text} `;
    if ((decorated.length >= this.boxWidth)) {
      return decorated;
    }
    let fillTotal = (this.boxWidth - decorated.length);
    let left = (fillTotal / 2);
    let right = (fillTotal - left);
    return ((({}) + decorated) + ({}));
  }
  Indulgence(quant = 100) {
    if (Core.CheckInventory("Indulgence", quant)) {
      Core.Logger(`Already have ${quant} Indulgence. Skipping.`, "Indulgence");
      return;
    }
    Core.Logger(`Starting farm for ${quant} Indulgence`, "Indulgence");
    Core.AddDrop(this.HeadLegionBeast);
    Core.EquipClass(ClassType.Farm);
    Core.FarmingLogger("Indulgence", quant);
    let currentQuantity = Bot.Inventory.GetQuantity("Indulgence");
    let deficit = (quant - currentQuantity);
    Core.Logger(`Current: ${currentQuantity} | Deficit: ${deficit} | Target: ${quant}`, "Indulgence");
    let soulsTarget = ((deficit >= 3) ? 75 : ((deficit === 2) ? 50 : 25));
    let essenceTarget = ((deficit >= 3) ? 3 : deficit);
    Core.Logger(`Soul target: ${soulsTarget} | Essence target: ${essenceTarget} per essence`, "Indulgence");
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Indulgence", quant))) {
      Core.Logger(`Starting quest cycle...`, "Indulgence");
      Core.EnsureAccept(7978);
      Core.EquipClass(ClassType.Farm);
      Core.Logger(`Farming ${soulsTarget} Souls of Limbo...`, "Indulgence");
      Core.KillMonster("sevencircles", "r2", "Left", "Limbo Guard", "Souls of Limbo", soulsTarget, false);
      Core.EquipClass(ClassType.Solo);
      Core.Logger(`Farming essences...`, "Indulgence");
      Core.KillMonster("sevencircles", "r4", "Left", "Luxuria", "Essence of Luxuria", essenceTarget, false, false);
      Core.KillMonster("sevencircles", "r6", "Left", "Gluttony", "Essence of Gluttony", essenceTarget, false, false);
      Core.KillMonster("sevencircles", "r8", "Left", "Avarice", "Essence of Avarice", essenceTarget, false, false);
      Core.Logger(`Completing quest...`, "Indulgence");
      Core.EnsureCompleteMulti(7978);
      Bot.Wait.ForPickup("Indulgence");
      (currentQuantity = Bot.Inventory.GetQuantity("Indulgence"));
      Core.Logger(`Progress: ${currentQuantity}/${quant}`, "Indulgence");
    }
    Core.CancelRegisteredQuests();
    Core.Logger(`Farm complete! Got ${Bot.Inventory.GetQuantity("Indulgence")} Indulgence`, "Indulgence");
  }
  CircleHelm(helm, war = false) {
    if (Core.CheckInventory(helm)) {
      Core.Logger(`Already have ${helm}. Skipping.`, "CircleHelm");
      return;
    }
    Core.Logger(`Starting farm for ${helm}`, "CircleHelm");
    Core.FarmingLogger(helm, 1);
    this.Legion.FarmLegionToken(1500);
    if (war) {
      this.Penance(10);
      this.Adv.BuyItem("sevencircleswar", 1984, helm);
    } else {
      this.Indulgence(10);
      this.Adv.BuyItem("sevencircles", 1980, helm);
    }
    Core.Logger(`Farm complete! Got ${helm}`, "CircleHelm");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new HeadoftheLegionBeast();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
