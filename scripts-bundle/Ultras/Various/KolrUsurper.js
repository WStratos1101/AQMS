// Transpiled by AQMS Roslyn AST Transpiler from Ultras/Various/KolrUsurper.cs
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Ultras/CoreUltra.js");

var UsurperPhase = globalThis.UsurperPhase = { None: 0, Phase1: 1, Phase2: 2, Phase3: 3, Phase4: 4, Phase5: 5 };
var DpsClass = globalThis.DpsClass = { VerusDoomKnight: 0, LegionRevenant: 1, KingsEcho: 2, VoidHighlord: 3, HollowbornVindicator: 4, ChaosAvenger: 5, ArchPaladin: 6 };
var PlayerRole = globalThis.PlayerRole = { Unselected: 0, Player1: 1, Player2: 2 };
var LoneWolf_UltraUsurper = globalThis.LoneWolf_UltraUsurper = class LoneWolf_UltraUsurper {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "LoneWolf_UltraUsurper";
    this.LogPrefix = "[Ultra Usurper]";
    this.BossMap = "flameusurper";
    this.BossCell = "r2";
    this.BossPad = "Bottom";
    this.SafeCell = "Enter";
    this.SafePad = "Spawn";
    this.BossName = "Kolr, Usurper of Flames";
    this.BossMapId = 1;
    this.FightLoopSleepMs = 25;
    this.HealRequestPollMs = 100;
    this.BossRespawnTimeoutSeconds = 30;
    this.AccessQuestId = 10714;
    this.AccessQuestName = "Wave Goodbye";
    this.DailyQuestId = 10715;
    this.DefeatItem = "Choronzonite";
    this.RewardItem = "Cinders of a Champion";
    this.BossDropItem = "Great Flame of Yew";
    this.BossDropMaxStack = 100;
    this.MaxNoProgressKills = 3;
    this.LegionRevenantClass = "Legion Revenant";
    this.KingsEchoClass = "King\u0027s Echo";
    this.VoidHighlordClass = "Void Highlord";
    this.VerusDoomKnightClass = "Verus DoomKnight";
    this.HollowbornVindicatorClass = "Hollowborn Vindicator";
    this.ChaosAvengerClass = "Chaos Avenger";
    this.ArchPaladinClass = "ArchPaladin";
    this.Player2Class = "Lord of Order";
    this.ScrollName = "Scroll of Enrage";
    this.HonorPotionName = "Potent Honor Potion";
    this.HonorAuraName = "Potent Honor Malice";
    this.FelicitousPhiltreName = "Felicitous Philtre";
    this.UnleashedDoomAura = "Unleashed Doom";
    this.HollowAura = "Hollow";
    this.PutrefactionAura = "Putrefaction";
    this.SyncFilePrefix = "LoneWolf_UltraUsurper";
    this.SyncMutexPrefix = "AQW_LoneWolf_UltraUsurper";
    this.SyncPollMs = 250;
    this.SyncTimeoutMs = 120000;
    this.StartupSignalFreshnessSeconds = 120;
    this.DeathsRequiredForReset = 2;
    this.ExpectedPlayers = ["Player1", "Player2"];
    this.role = PlayerRole.Unselected;
    this.selectedDpsClass = DpsClass.VerusDoomKnight;
    this.skillIndex = 0;
    this.syncFileName = "";
    this.syncFilePath = "";
    this.runId = "";
    this.pairId = "";
    this.player1Username = "";
    this.player2Username = "";
    this.privateRoomNumber = 0;
    this.lastHandledResetCycle = 0;
    this.encounterAttempt = 0;
    this.bossSeenAlive = false;
    this.fightActive = false;
    this.nextDeathCountCheckAt = DateTime.MinValue;
    this.currentPhase = UsurperPhase.None;
    this.phase1OpeningSkill4Used = false;
    this.phase2OpeningTauntDone = false;
    this.phase2FocusSeen = false;
    this.phase2PostFocusSkill4Done = false;
    this.mechanicUsedSkillThisLoop = false;
    this.fatalFailureReported = false;
    this.phaseFiveStarted = false;
    this.lastPublishedLrHealRequest = null;
    this.cachedLrNeedsHeal = false;
    this.nextHealRequestPollAt = DateTime.MinValue;
    this.farmGreatFlame = false;
    this.killCycle = 0;
    this.consecutiveNoProgressKills = 0;
    this.kingsEchoStrictIndex = 0;
    this.kingsEchoSkill3Pending = false;
    this.vdkSkillIndex = 0;
    this.lrSkills = [3, 4, 1, 2];
    this.kingsEchoSkills = [1, 2, 1, 2, 1, 2, 1, 2, 4];
    this.vhlPhase1Skills = [2, 4];
    this.vhlCombatSkills = [1, 2, 4];
    this.vdkSkills = [1, 2, 3, 4, 1, 2, 3, 1, 2, 3, 4, 1, 2, 3, 1, 2, 4, 3, 1, 2, 3];
    this.hbvSkills = [1, 2, 3, 4];
    this.cavSkills = [3, 4, 2, 1];
    this.archPaladinSkills = [2, 3, 1, 4];
    this.looHeldSkills = [3, 1];
    this.looCombatSkills = [4, 3, 1];
    this.looPreparationSkills = [4, 2, 3, 1];
    this.Options = [({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Ultra() { return __singleton("CoreUltrav1"); }
  set Ultra(_v) {}
  get syncMutex() { return __singleton("Mutex"); }
  set syncMutex(_v) {}
  get role() { return __singleton("PlayerRole"); }
  set role(_v) {}
  get selectedDpsClass() { return __singleton("DpsClass"); }
  set selectedDpsClass(_v) {}
  get currentPhase() { return __singleton("UsurperPhase"); }
  set currentPhase(_v) {}
  ScriptMain(bot) {
    ((__c => __c == null ? null : __c.Configure())(Bot.Config));
    this.RunUltra(true);
  }
  RunFromMaster() {
    return this.RunUltra(false);
  }
  RunUltra(stopBotWhenFinished) {
    (Bot.Options.InfiniteRange = true);
    Bot.Skills.Stop();
    (this.fatalFailureReported = false);
    try {
      if (!this.Initialize()) {
        return false;
      }
      if (!this.ValidateSharedConfiguration()) {
        return false;
      }
      if (!this.Setup()) {
        return false;
      }
      return this.RunConfiguredFlow();
    } catch (ex) {
      return this.Fail(`Unexpected script error: ${ex.Message}`);
    } finally {
      (this.fightActive = false);
      Bot.Combat.CancelAutoAttack();
      Bot.Combat.CancelTarget();
      Bot.Skills.Stop();
      if (stopBotWhenFinished) {
        Bot.StopAsync();
      }
    }
  }
  Initialize() {
    let configuredPlayers = [(((__c => __c == null ? null : ((__c => __c == null ? null : String(__c || "").trim())(__c.Get("player1"))))(Bot.Config)) ?? ""), (((__c => __c == null ? null : ((__c => __c == null ? null : String(__c || "").trim())(__c.Get("player2"))))(Bot.Config)) ?? "")];
    if ((configuredPlayers || []).some(string.IsNullOrWhiteSpace)) {
      return this.Fail("Both player slots must be configured.");
    }
    if (((configuredPlayers.Distinct(StringComparer.OrdinalIgnoreCase) || []).length !== this.ExpectedPlayers.length)) {
      return this.Fail("Each account must be assigned to exactly one player slot.");
    }
    let username = (((__c => __c == null ? null : String(__c || "").trim())(Bot.Player.Username())) ?? "");
    if (username.Equals(configuredPlayers[0], StringComparison.OrdinalIgnoreCase)) {
      (this.role = PlayerRole.Player1);
    } else {
      if (username.Equals(configuredPlayers[1], StringComparison.OrdinalIgnoreCase)) {
        (this.role = PlayerRole.Player2);
      }
    }
    if ((this.role === PlayerRole.Unselected)) {
      return this.Fail("This account is not assigned to a player slot.");
    }
    (this.selectedDpsClass = (((__c => __c == null ? null : __c.Get("dpsClass"))(Bot.Config)) ?? DpsClass.VerusDoomKnight));
    (this.player1Username = configuredPlayers[0]);
    (this.player2Username = configuredPlayers[1]);
    this.ConfigurePairIdentity(this.player1Username, this.player2Username);
    let assignedClass = ((this.role === PlayerRole.Player1) ? this.GetDpsClassName() : this.Player2Class);
    Core.Logger(`${this.LogPrefix} Assigned role: ${this.role} (${assignedClass}).`);
    Core.Logger(`${this.LogPrefix} Pair identity: ${this.pairId}; private room: ${this.privateRoomNumber}.`);
    Core.Logger(`${this.LogPrefix} One death will respawn and rejoin. If both players die, the encounter will reset.`);
    return this.InitializeSync();
  }
  ConfigurePairIdentity(lrUsername, looUsername) {
    let normalizedPlayers = [String(String(lrUsername || "").trim() || "").toLowerCase(), String(String(looUsername || "").trim() || "").toLowerCase()];
    Array.Sort(normalizedPlayers, StringComparer.Ordinal);
    let identity = (this.BossMap || []).join("|");
    let sha256 = SHA256.Create();
    let hash = sha256.ComputeHash(Encoding.UTF8.GetBytes(identity));
    let roomSeed = (((((hash[0] << 24)) | ((hash[1] << 16))) | ((hash[2] << 8))) | hash[3]);
    (this.privateRoomNumber = (1000 + ((roomSeed % 99000))));
    (this.pairId = String(String(BitConverter) || "").replaceAll("-", ""));
    (this.syncFileName = `${this.SyncFilePrefix}_${this.pairId}.sync`);
    let syncMutexName = `${this.SyncMutexPrefix}_${this.pairId}_Sync`;
    (this.syncMutex = __singleton("Mutex"));
    (Core.PrivateRooms = true);
    (Core.PrivateRoomNumber = this.privateRoomNumber);
  }
  ValidateSharedConfiguration() {
    const __self = this;
    let accessValue = null;
    let modeValue = null;
    let classValue = null;
    let value = null;
    let publishedRole = null;
    let publishedRoom = null;
    let username = (((__c => __c == null ? null : String(__c || "").trim())(Bot.Player.Username())) ?? "");
    let identityValue = (this.runId || []).join("|");
    if (!this.UpdateSyncEntry(`${this.role}.Identity`, identityValue)) {
      return this.Fail(`${this.role} could not publish its pair identity.`);
    }
    if (!this.WaitForPhase("PairIdentity")) {
      return false;
    }
    let identityEntries = this.ReadSyncEntries();
    if ((!ValidateIdentityEntry(identityEntries, "Player1", this.player1Username, PlayerRole.Player1) || !ValidateIdentityEntry(identityEntries, "Player2", this.player2Username, PlayerRole.Player2))) {
      return this.Fail(("The two clients do not agree on the Player 1/Player 2 assignment. " + "Configure both clients with the same player1 and player2 usernames."));
    }
    let accessComplete = Core.isCompletedBefore(this.AccessQuestId);
    let selectedFarmMode = (((__c => __c == null ? null : __c.Get("farmGreatFlame"))(Bot.Config)) ?? false);
    if (!this.UpdateSyncEntry(`${this.role}.AccessQuest`, `${this.runId}|${((accessComplete ? 1 : 0))}`)) {
      return this.Fail(`${this.role} could not publish the access-quest result.`);
    }
    if (!this.UpdateSyncEntry(`${this.role}.FarmMode`, `${this.runId}|${((selectedFarmMode ? 1 : 0))}`)) {
      return this.Fail(`${this.role} could not publish the farming option.`);
    }
    if (!this.UpdateSyncEntry(`${this.role}.DpsClass`, `${this.runId}|${this.selectedDpsClass}`)) {
      return this.Fail(`${this.role} could not publish the DPS class selection.`);
    }
    if (!this.WaitForPhase("Configuration")) {
      return false;
    }
    let entries = this.ReadSyncEntries();
    let requiredAccess = `${this.runId}|1`;
    let expectedMode = `${this.runId}|${((selectedFarmMode ? 1 : 0))}`;
    let expectedDpsClass = `${this.runId}|${this.selectedDpsClass}`;
    for (const player of __iter(this.ExpectedPlayers)) {
      if ((!entries.TryGetValue(`${player}.AccessQuest`, null) || !accessValue.Equals(requiredAccess, StringComparison.Ordinal))) {
        return this.Fail(`Both players must have completed ${this.AccessQuestName} (quest ${this.AccessQuestId}) before this script can start.`);
      }
      if ((!entries.TryGetValue(`${player}.FarmMode`, null) || !modeValue.Equals(expectedMode, StringComparison.Ordinal))) {
        return this.Fail("Both players must use the same Farm Great Flame of Yew option.");
      }
      if ((!entries.TryGetValue(`${player}.DpsClass`, null) || !classValue.Equals(expectedDpsClass, StringComparison.Ordinal))) {
        return this.Fail("Both players must select the same Player 1 DPS class.");
      }
    }
    Core.Logger(`${this.LogPrefix} Access prerequisite complete: ${this.AccessQuestName} [${this.AccessQuestId}].`);
    (this.farmGreatFlame = selectedFarmMode);
    Core.Logger((this.farmGreatFlame ? `${this.LogPrefix} Great Flame farming is enabled.` : `${this.LogPrefix} Great Flame farming is disabled; running one kill.`));
    Core.Logger(`${this.LogPrefix} Player1 DPS class: ${this.GetDpsClassName()}.`);
    return true;
    function ValidateIdentityEntry(entries, player, expectedUsername, expectedRole) {
      if (!entries.TryGetValue(`${player}.Identity`, null)) {
        return false;
      }
      let parts = String(value || "").split("|");
      return ((((((((parts.length === 5) && parts[0].Equals(__self.runId, StringComparison.Ordinal)) && parts[1].Equals(expectedUsername, StringComparison.OrdinalIgnoreCase)) && int.TryParse(parts[2], null)) && (publishedRole === expectedRole)) && int.TryParse(parts[3], null)) && (publishedRoom === __self.privateRoomNumber)) && parts[4].Equals(__self.pairId, StringComparison.Ordinal));
    }
  }
  Setup() {
    (this.skillIndex = 0);
    (this.lastHandledResetCycle = 0);
    (this.encounterAttempt = 0);
    (this.killCycle = 0);
    (this.consecutiveNoProgressKills = 0);
    this.ResetEncounterState();
    this.UnbankTrackedItems();
    this.PrepareQuest();
    if (!this.PrepareRequiredClass()) {
      return false;
    }
    this.ApplyEnhancements();
    this.RestockScrolls();
    this.EnsurePotionStock();
    Core.Join(this.BossMap);
    Bot.Wait.ForMapLoad(this.BossMap);
    if ((Bot.ShouldStop() || !(String(Bot.Map.Name() || "").toLowerCase() === String(this.BossMap || "").toLowerCase()))) {
      return this.Fail(`Failed to join ${this.BossMap}.`);
    }
    if (!this.MoveTo(this.SafeCell, this.SafePad)) {
      return this.Fail(`Could not reach ${this.SafeCell}, ${this.SafePad} during setup.`);
    }
    Bot.Player.SetSpawnPoint();
    Bot.Sleep(500);
    Core.Logger(`${this.LogPrefix} Joined ${this.BossMap} and prepared at ${this.SafeCell}, ${this.SafePad}.`);
    if (!this.WaitForPhase("Setup")) {
      return false;
    }
    this.UsePreparedPotions();
    if (!this.PrepareSkill5Item()) {
      return false;
    }
    return this.WaitForPhase("FightReady");
  }
  UnbankTrackedItems() {
    const __self = this;
    Bot.Bank.Open();
    Bot.Bank.Load();
    Bot.Sleep(500);
    UnbankItem(this.RewardItem);
    UnbankItem(this.BossDropItem);
    function UnbankItem(itemName) {
      let bankItem = ((Bot.Bank.Items || []).find((item => ((item != null) && item.Name.Equals(itemName, StringComparison.OrdinalIgnoreCase)))) ?? null);
      if ((bankItem == null)) {
        return;
      }
      let itemId = bankItem.ID;
      let quantityBefore = (Bot.Inventory.Items || []).filter((item => ((item != null) && (item.ID === itemId)))).Sum((item => item.Quantity));
      Bot.Bank.ToInventory(itemId);
      if (Bot.Wait.ForTrue((() => ((Bot.Inventory.Items || []).filter((item => ((item != null) && (item.ID === itemId)))).Sum((item => item.Quantity)) > quantityBefore)), 50)) {
        Core.Logger(`${__self.LogPrefix} Unbanked ${itemName}.`);
        return;
      }
      __self.Warn(`${itemName} is still in the bank and needs to be unbanked manually.`);
    }
  }
  PrepareQuest() {
    Core.AddDrop(this.DefeatItem);
    Core.AddDrop(this.RewardItem);
    Core.AddDrop(this.BossDropItem);
    if (Bot.Quests.IsInProgress(this.DailyQuestId)) {
      Core.Logger(`${this.LogPrefix} Quest ${this.DailyQuestId} is already active.`);
      return;
    }
    if (Bot.Quests.IsDailyComplete(this.DailyQuestId)) {
      Core.Logger(`${this.LogPrefix} Quest ${this.DailyQuestId} is already complete. Continuing as party support.`);
      return;
    }
    let accepted = Core.EnsureAccept(this.DailyQuestId);
    if ((accepted && Bot.Wait.ForTrue((() => Bot.Quests.IsInProgress(this.DailyQuestId)), 20))) {
      Core.Logger(`${this.LogPrefix} Quest ${this.DailyQuestId} accepted.`);
      return;
    }
    this.Warn(`Quest ${this.DailyQuestId} could not be accepted. Continuing as party support only.`);
  }
  PrepareRequiredClass() {
    let requiredClass = ((this.role === PlayerRole.Player1) ? this.GetDpsClassName() : this.Player2Class);
    let classItem = ((Bot.Inventory.Items || []).find((item => (((item != null) && (item.Category === ItemCategory.Class)) && item.Name.Equals(requiredClass, StringComparison.OrdinalIgnoreCase)))) ?? null);
    if ((classItem == null)) {
      Bot.Bank.Open();
      Bot.Bank.Load();
      Bot.Sleep(500);
      (classItem = ((Bot.Bank.Items || []).find((item => (((item != null) && (item.Category === ItemCategory.Class)) && item.Name.Equals(requiredClass, StringComparison.OrdinalIgnoreCase)))) ?? null));
      if ((classItem != null)) {
        let classItemId = classItem.ID;
        Bot.Bank.ToInventory(classItemId);
        Bot.Wait.ForTrue((() => Bot.Inventory.Contains(classItemId)), 20);
        (classItem = ((Bot.Inventory.Items || []).find((item => ((item != null) && (item.ID === classItemId)))) ?? null));
      }
    }
    if ((classItem == null)) {
      return this.Fail(`${this.role} does not own the required class: ${requiredClass}.`);
    }
    if (!Bot.Inventory.IsEquipped(classItem.ID)) {
      Core.Equip(classItem.ID);
      Bot.Wait.ForTrue((() => Bot.Inventory.IsEquipped(classItem.ID)), 20);
    }
    if (!(String((Bot.Player.CurrentClass?.Name) || "").toLowerCase() === String(requiredClass || "").toLowerCase())) {
      return this.Fail(`Failed to equip ${requiredClass} for ${this.role}.`);
    }
    Core.Logger(`${this.LogPrefix} ${this.role} equipped ${requiredClass}.`);
    return true;
  }
  ApplyEnhancements() {
    const __self = this;
    if (!((((__c => __c == null ? null : __c.Get("applyEnhancements"))(Bot.Config)) ?? true))) {
      return;
    }
    try {
      if ((this.role === PlayerRole.Player2)) {
        if (!this.Adv.uPenitence()) {
          this.Warn("Player2 has not unlocked Penitence. Applying the available enhancements and continuing.");
        }
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.None, WeaponSpecial.Health_Vamp, CapeSpecial.Penitence);
        Core.Logger(`${this.LogPrefix} Player2 enhancement setup: Lucky / Lucky / Health Vamp / Penitence.`);
        return;
      }
      function WarnMissing(className) {
        __self.Warn(`${className} is missing one or more requested enhancement unlocks. Applying what is available and continuing.`);
      }
      switch (this.selectedDpsClass) {
        case DpsClass.VerusDoomKnight:
          if ((!this.Adv.uForgeHelm() || ((!this.Adv.uRavenous() && !this.Adv.uValiance())))) {
            WarnMissing(this.VerusDoomKnightClass);
          }
          this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, (this.Adv.uRavenous() ? WeaponSpecial.Ravenous : WeaponSpecial.Valiance), CapeSpecial.Vainglory);
          Core.Logger(`${this.LogPrefix} VDK enhancement setup: Lucky / Forge / Ravenous or Valiance / Vainglory.`);
          break;
        case DpsClass.LegionRevenant:
          if (((!this.Adv.uForgeHelm() || !this.Adv.uPenitence()) || !this.Adv.uRavenous())) {
            WarnMissing(this.LegionRevenantClass);
          }
          this.Adv.EnhanceEquipped(EnhancementType.Wizard, HelmSpecial.Forge, WeaponSpecial.Ravenous, CapeSpecial.Penitence);
          Core.Logger(`${this.LogPrefix} Legion Revenant enhancement setup: Wizard / Forge / Ravenous / Penitence.`);
          break;
        case DpsClass.KingsEcho:
          if ((!this.Adv.uRavenous() && !this.Adv.uValiance())) {
            WarnMissing(this.KingsEchoClass);
          }
          this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Examen, (this.Adv.uRavenous() ? WeaponSpecial.Ravenous : WeaponSpecial.Valiance), CapeSpecial.Vainglory);
          Core.Logger(`${this.LogPrefix} King's Echo enhancement setup: Lucky / Examen / Ravenous or Valiance / Vainglory.`);
          break;
        case DpsClass.VoidHighlord:
          if ((!this.Adv.uForgeHelm() || ((!this.Adv.uRavenous() && !this.Adv.uValiance())))) {
            WarnMissing(this.VoidHighlordClass);
          }
          this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, (this.Adv.uRavenous() ? WeaponSpecial.Ravenous : WeaponSpecial.Valiance), CapeSpecial.Vainglory);
          Core.Logger(`${this.LogPrefix} Void Highlord enhancement setup: Lucky / Forge / Ravenous or Valiance / Vainglory.`);
          break;
        case DpsClass.HollowbornVindicator:
          if ((!this.Adv.uForgeHelm() || (((!this.Adv.uRavenous() && !this.Adv.uValiance()) && !this.Adv.uPraxis())))) {
            WarnMissing(this.HollowbornVindicatorClass);
          }
          this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, (this.Adv.uRavenous() ? WeaponSpecial.Ravenous : (this.Adv.uValiance() ? WeaponSpecial.Valiance : WeaponSpecial.Praxis)), CapeSpecial.Vainglory);
          Core.Logger(`${this.LogPrefix} HBV enhancement setup: Lucky / Forge / Ravenous, Valiance, or Praxis / Vainglory.`);
          break;
        case DpsClass.ChaosAvenger:
          if ((!this.Adv.uForgeHelm() || !this.Adv.uValiance())) {
            WarnMissing(this.ChaosAvengerClass);
          }
          this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, WeaponSpecial.Valiance, CapeSpecial.Vainglory);
          Core.Logger(`${this.LogPrefix} CAV enhancement setup: Lucky / Forge / Valiance / Vainglory.`);
          break;
        case DpsClass.ArchPaladin:
          if (((!this.Adv.uForgeHelm() || !this.Adv.uValiance()) || !this.Adv.uLament())) {
            WarnMissing(this.ArchPaladinClass);
          }
          this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Forge, WeaponSpecial.Valiance, CapeSpecial.Lament);
          Core.Logger(`${this.LogPrefix} AP enhancement setup: Lucky / Forge / Valiance / Lament.`);
          break;
      }
    } catch (ex) {
      this.Warn(`Enhancement setup failed: ${ex.Message}. Continuing with the current gear.`);
    }
  }
  RestockScrolls(logOnly = false) {
    if ((this.role !== PlayerRole.Player2)) {
      return;
    }
    let restockThreshold = 80;
    let restockQuantity = 100;
    let parchment = "Mystic Parchment";
    let ink = "Zealous Ink";
    if (Core.CheckInventory(this.ScrollName, restockThreshold)) {
      Core.Logger(`${this.LogPrefix} Player2 already has at least ${restockThreshold} ${this.ScrollName}.`);
      return;
    }
    let hasSpellCraftingRank5 = (((__c => __c == null ? null : ((__c => __c == null ? null : (__c || []).some((faction => (((faction != null) && (String(faction.Name || "").toLowerCase() === String("SpellCrafting" || "").toLowerCase())) && (faction.Rank >= 5)))))(__c.FactionList)))(Bot.Reputation)) === true);
    if (!hasSpellCraftingRank5) {
      this.Warn(`SpellCrafting rank 5 is required to restock ${this.ScrollName}. Continuing with the current inventory.`, logOnly);
      return;
    }
    Core.Logger(`${this.LogPrefix} Player2 has fewer than ${restockThreshold} ${this.ScrollName}. Restocking to ${restockQuantity}.`);
    try {
      Core.AddDrop(parchment);
      Core.Join("underworld");
      Bot.Wait.ForMapLoad("underworld");
      if (Bot.ShouldStop()) {
        return;
      }
      if (!(String(Bot.Map.Name() || "").toLowerCase() === String("underworld" || "").toLowerCase())) {
        this.Warn(`Failed to join underworld while restocking ${this.ScrollName}. Continuing with the current inventory.`, logOnly);
        return;
      }
      let parchmentFarmDeadline = DateTime.UtcNow.AddMinutes(5);
      while (((!Bot.ShouldStop() && !Core.CheckInventory(parchment, 2)) && (DateTime.UtcNow < parchmentFarmDeadline))) {
        if (!Bot.Player.Alive()) {
          Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
          continue;
        }
        let monster = ((__c => __c == null ? null : ((__c => __c == null ? null : ((__c || []).find((m => (((m != null) && (m.HP > 0)) && (String(m.Name || "").toLowerCase() === String("Undead Infantry" || "").toLowerCase())))) ?? null))(__c.MapMonsters)))(Bot.Monsters));
        if ((monster == null)) {
          Bot.Sleep(250);
          continue;
        }
        if (!(String(Bot.Player.Cell() || "").toLowerCase() === String(monster.Cell || "").toLowerCase())) {
          Core.Jump(monster.Cell, "Left");
          Bot.Wait.ForCellChange(monster.Cell);
        }
        if (((!Bot.Player.HasTarget || ((Bot.Player.Target?.MapID) !== monster.MapID)) || ((Bot.Player.Target?.HP) <= 0))) {
          Bot.Combat.Attack(monster.MapID);
        }
        this.CustomSkillEngine();
        if (Bot.Drops.Exists(parchment)) {
          Bot.Drops.Pickup(parchment);
          Bot.Wait.ForPickup(parchment);
        }
      }
      Bot.Combat.CancelTarget();
      if (!Core.CheckInventory(parchment, 2)) {
        if (!Bot.ShouldStop()) {
          this.Warn(`Timed out while obtaining 2 ${parchment}. Continuing without restocking ${this.ScrollName}.`, logOnly);
        }
        return;
      }
      Core.BuyItem("dragonrune", 549, ink, 5);
      if (!Core.CheckInventory(ink, 5)) {
        this.Warn(`Failed to obtain 5 ${ink}. The account may not have enough gold. Continuing without restocking.`, logOnly);
        return;
      }
      Core.Join("spellcraft");
      Bot.Wait.ForMapLoad("spellcraft");
      Core.AddDrop(this.ScrollName);
      Bot.Send.Packet("%xt%zm%crafting%1%spellOnStart%7%1555%Spell%");
      Bot.Sleep(5000);
      Bot.Send.Packet("%xt%zm%crafting%1%spellComplete%7%2330%Enrage%");
      Bot.Wait.ForTrue((() => (Core.CheckInventory(this.ScrollName, restockQuantity) || Bot.Drops.Exists(this.ScrollName))), 20);
      if (Bot.Drops.Exists(this.ScrollName)) {
        Bot.Drops.Pickup(this.ScrollName);
        Bot.Wait.ForPickup(this.ScrollName);
      }
      if (!Core.CheckInventory(this.ScrollName, restockQuantity)) {
        this.Warn(`Failed to restock ${this.ScrollName} to ${restockQuantity}. Continuing with the current inventory.`, logOnly);
        return;
      }
      Core.Logger(`${this.LogPrefix} Player2 restocked ${this.ScrollName} to ${restockQuantity}.`);
    } catch (ex) {
      Bot.Combat.CancelTarget();
      this.Warn(`Scroll restocking failed: ${ex.Message}. Continuing with the current inventory.`, logOnly);
    }
  }
  UsesHonorPotion() {
    return ((this.selectedDpsClass === DpsClass.LegionRevenant) || (this.selectedDpsClass === DpsClass.VerusDoomKnight));
  }
  GetRequiredPotions() {
    if (!((((__c => __c == null ? null : __c.Get("usePotions"))(Bot.Config)) ?? true))) {
      return Array.Empty();
    }
    if ((this.role === PlayerRole.Player2)) {
      return ["Fate Tonic", "Potent Battle Elixir"];
    }
    if ((this.role !== PlayerRole.Player1)) {
      return Array.Empty();
    }
    return (this.UsesHonorPotion() ? ["Fate Tonic", "Potent Battle Elixir", this.HonorPotionName] : ["Fate Tonic", "Potent Battle Elixir", this.FelicitousPhiltreName]);
  }
  EnsurePotionStock(logOnly = false) {
    const __self = this;
    let potions = this.GetRequiredPotions();
    if ((potions.length === 0)) {
      return;
    }
    Core.Logger(`${this.LogPrefix} ${this.role} potion stock: ${(potions || []).join(" / ")}.`);
    let failures = [];
    for (const potion of __iter(potions)) {
      if (!EnsurePotionAvailable(potion)) {
        (failures.push(potion));
      }
    }
    if ((failures.length > 0)) {
      this.Warn(`Could not stock: ${(failures || []).join(", ")}. The account may not have enough gold. Continuing with the available inventory.`, logOnly);
    }
    function EnsurePotionAvailable(itemName) {
      let shopId = 2036;
      let shopMap = "alchemyacademy";
      if (Core.CheckInventory(itemName, 1)) {
        return true;
      }
      let isTonic = itemName.Equals("Fate Tonic", StringComparison.OrdinalIgnoreCase);
      if (isTonic) {
        let hasAlchemyRank8 = (((__c => __c == null ? null : ((__c => __c == null ? null : (__c || []).some((faction => (((faction != null) && (String(faction.Name || "").toLowerCase() === String("Alchemy" || "").toLowerCase())) && (faction.Rank >= 8)))))(__c.FactionList)))(Bot.Reputation)) === true);
        if (!hasAlchemyRank8) {
          return false;
        }
      }
      let voucher = "";
      let voucherQuantity = 0;
      let potionQuantity = 0;
      switch (itemName) {
        case "Fate Tonic":
          (voucher = "Gold Voucher 500k");
          (voucherQuantity = 4);
          (potionQuantity = 10);
          break;
        case "Potent Battle Elixir":
          (voucher = "Gold Voucher 500k");
          (voucherQuantity = 4);
          (potionQuantity = 8);
          break;
        case "Potent Honor Potion":
          (voucher = "Gold Voucher 500k");
          (voucherQuantity = 1);
          (potionQuantity = 5);
          break;
        case "Felicitous Philtre":
          (voucher = "Gold Voucher 100k");
          (voucherQuantity = 2);
          (potionQuantity = 25);
          break;
        default:
          return false;
      }
      if (!Core.CheckInventory(voucher, voucherQuantity)) {
        Core.BuyItem(shopMap, shopId, voucher, voucherQuantity);
      }
      if (!Core.CheckInventory(voucher, voucherQuantity)) {
        return false;
      }
      Core.BuyItem(shopMap, shopId, itemName, potionQuantity);
      return Core.CheckInventory(itemName, 1);
    }
  }
  UsePreparedPotions(logOnly = false) {
    const __self = this;
    let potions = this.GetRequiredPotions();
    if ((potions.length === 0)) {
      return;
    }
    Core.Logger(`${this.LogPrefix} ${this.role} applying prepared potions: ${(potions || []).join(" / ")}.`);
    let failures = [];
    for (const potion of __iter(potions)) {
      if (!UsePotion(potion)) {
        (failures.push(potion));
      } else {
        Bot.Sleep(1000);
      }
    }
    if ((failures.length > 0)) {
      this.Warn(`Could not apply: ${(failures || []).join(", ")}. Continuing with the available effects.`, logOnly);
    }
    function UsePotion(itemName) {
      let auraName = ((itemName === "Fate Tonic") ? "Fate" : ((itemName === "Potent Honor Potion") ? __self.HonorAuraName : itemName));
      function HasAura() {
        return __self.SelfHasAura(auraName);
      }
      if (HasAura()) {
        Core.Logger(`${__self.LogPrefix} ${__self.role} already has ${auraName}.`);
        return true;
      }
      if (!Core.CheckInventory(itemName, 1)) {
        return false;
      }
      if (!Bot.Inventory.IsEquipped(itemName)) {
        Bot.Inventory.EquipUsableItem(itemName);
        Bot.Wait.ForTrue((() => Bot.Inventory.IsEquipped(itemName)), 20);
      }
      if (!Bot.Inventory.IsEquipped(itemName)) {
        return false;
      }
      Bot.Sleep(1000);
      for (let attempt = 1; ((attempt <= 3) && !Bot.ShouldStop()); attempt++) {
        if (HasAura()) {
          break;
        }
        Core.UsePotion();
        if (Bot.Wait.ForTrue(HasAura, 5)) {
          break;
        }
      }
      if (!HasAura()) {
        return false;
      }
      Core.Logger(`${__self.LogPrefix} ${__self.role} applied ${auraName}.`);
      return true;
    }
  }
  PrepareSkill5Item(logOnly = false) {
    let itemName = ((this.role === PlayerRole.Player1) ? (this.UsesHonorPotion() ? this.HonorPotionName : this.FelicitousPhiltreName) : this.ScrollName);
    let required = (this.role === PlayerRole.Player2);
    if (((this.role === PlayerRole.Player1) && !((((__c => __c == null ? null : __c.Get("usePotions"))(Bot.Config)) ?? true)))) {
      return true;
    }
    if (!Core.CheckInventory(itemName, 1)) {
      if (required) {
        return this.Fail(`Player2 does not have ${this.ScrollName}.`);
      }
      this.Warn(`Player1 does not have ${itemName}. Continuing without Skill 5 potion maintenance.`, logOnly);
      return true;
    }
    if (!Bot.Inventory.IsEquipped(itemName)) {
      Bot.Inventory.EquipUsableItem(itemName);
      Bot.Wait.ForTrue((() => Bot.Inventory.IsEquipped(itemName)), 20);
    }
    if (!Bot.Inventory.IsEquipped(itemName)) {
      if (required) {
        return this.Fail(`Failed to equip ${this.ScrollName} for Player2.`);
      }
      this.Warn(`Failed to equip ${itemName} for Player1. Continuing without Skill 5 potion maintenance.`, logOnly);
      return true;
    }
    Core.Logger(`${this.LogPrefix} ${this.role} equipped ${itemName} in skill 5.`);
    return true;
  }
  RunConfiguredFlow() {
    let player1Quantity = null;
    let player2Quantity = null;
    let player1DailyComplete = null;
    let player2DailyComplete = null;
    let player1NoProgress = null;
    let player2NoProgress = null;
    if (!this.PublishFarmProgress()) {
      return false;
    }
    if (!this.WaitForPhase("FarmStart")) {
      return false;
    }
    if (!this.TryReadFarmProgress(null, null, null, null, _, _)) {
      return this.Fail("Could not read the starting Great Flame progress.");
    }
    Core.Logger(`${this.LogPrefix} Great Flame progress: Player1 ${player1Quantity}/${this.BossDropMaxStack}, Player2 ${player2Quantity}/${this.BossDropMaxStack}.`);
    let bothAtMax = ((player1Quantity >= this.BossDropMaxStack) && (player2Quantity >= this.BossDropMaxStack));
    if ((((this.farmGreatFlame && bothAtMax) && player1DailyComplete) && player2DailyComplete)) {
      Core.Logger(`${this.LogPrefix} Both players already own the maximum ${this.BossDropItem} and have completed the daily quest.`);
      return this.Finish(0);
    }
    let successfulKills = 0;
    while (!Bot.ShouldStop()) {
      this.killCycle++;
      let quantityBeforeKill = this.GetBossDropQuantity();
      if (!this.Fight()) {
        return false;
      }
      successfulKills++;
      let dropIncreased = this.CollectBossDrop(quantityBeforeKill);
      let quantityAfterKill = this.GetBossDropQuantity();
      if ((((quantityBeforeKill < this.BossDropMaxStack) && (quantityAfterKill <= quantityBeforeKill)) && !dropIncreased)) {
        this.consecutiveNoProgressKills++;
      } else {
        (this.consecutiveNoProgressKills = 0);
      }
      this.HandleQuestCompletion();
      if (!this.PublishFarmProgress()) {
        return false;
      }
      if (!this.WaitForPhase(`Kill${this.killCycle}Progress`)) {
        return false;
      }
      if (!this.TryReadFarmProgress(player1Quantity, player2Quantity, _, _, null, null)) {
        return this.Fail(`Could not read Great Flame progress after kill ${this.killCycle}.`);
      }
      Core.Logger(`${this.LogPrefix} Great Flame progress after kill ${this.killCycle}: Player1 ${player1Quantity}/${this.BossDropMaxStack}, Player2 ${player2Quantity}/${this.BossDropMaxStack}.`);
      if (!this.farmGreatFlame) {
        return this.Finish(successfulKills);
      }
      if (((player1Quantity >= this.BossDropMaxStack) && (player2Quantity >= this.BossDropMaxStack))) {
        return this.Finish(successfulKills);
      }
      if (((player1NoProgress >= this.MaxNoProgressKills) || (player2NoProgress >= this.MaxNoProgressKills))) {
        return this.Fail(`Great Flame farming made no progress for ${this.MaxNoProgressKills} consecutive kills on at least one player.`);
      }
      if (!this.PrepareNextKill()) {
        return false;
      }
    }
    return false;
  }
  PrepareNextKill() {
    Bot.Combat.CancelTarget();
    if (!this.MoveTo(this.SafeCell, this.SafePad)) {
      return this.Fail(`Could not reach ${this.SafeCell}, ${this.SafePad} between kills.`);
    }
    if (!this.WaitForPhase(`Kill${this.killCycle}Safe`)) {
      return false;
    }
    this.RestockScrolls(true);
    this.EnsurePotionStock(true);
    Core.Join(this.BossMap);
    Bot.Wait.ForMapLoad(this.BossMap);
    if (!this.MoveTo(this.SafeCell, this.SafePad)) {
      return this.Fail(`Could not return to ${this.BossMap} after restocking.`);
    }
    this.UsePreparedPotions(true);
    if (!this.PrepareSkill5Item(true)) {
      return false;
    }
    if (!this.WaitForPhase(`Kill${this.killCycle}NextReady`)) {
      return false;
    }
    Core.Logger(`${this.LogPrefix} Both players are ready for kill ${(this.killCycle + 1)}.`);
    return true;
  }
  GetBossDropQuantity() {
    return Math.Min(this.BossDropMaxStack, (Bot.Inventory.Items.Concat(Bot.Bank.Items) || []).filter((item => ((item != null) && item.Name.Equals(this.BossDropItem, StringComparison.OrdinalIgnoreCase)))).Sum((item => item.Quantity)));
  }
  PublishFarmProgress() {
    let quantity = this.GetBossDropQuantity();
    let dailyComplete = Bot.Quests.IsDailyComplete(this.DailyQuestId);
    return this.UpdateSyncEntry(`${this.role}.FarmProgress`, `${this.runId}|${quantity}|${((dailyComplete ? 1 : 0))}|${this.consecutiveNoProgressKills}`);
  }
  TryReadFarmProgress(player1Quantity, player2Quantity, player1DailyComplete, player2DailyComplete, player1NoProgress, player2NoProgress) {
    const __self = this;
    let value = null;
    (player1Quantity = 0);
    (player2Quantity = 0);
    (player1DailyComplete = false);
    (player2DailyComplete = false);
    (player1NoProgress = 0);
    (player2NoProgress = 0);
    let entries = this.ReadSyncEntries();
    function TryParse(player, quantity, dailyComplete, noProgress) {
      (quantity = 0);
      (dailyComplete = false);
      (noProgress = 0);
      if (!entries.TryGetValue(`${player}.FarmProgress`, null)) {
        return false;
      }
      let parts = String(value || "").split("|");
      if (((((parts.length !== 4) || !parts[0].Equals(__self.runId, StringComparison.Ordinal)) || !int.TryParse(parts[1], quantity)) || !int.TryParse(parts[3], noProgress))) {
        return false;
      }
      (dailyComplete = parts[2].Equals("1", StringComparison.Ordinal));
      return true;
    }
    return (TryParse("Player1", player1Quantity, player1DailyComplete, player1NoProgress) && TryParse("Player2", player2Quantity, player2DailyComplete, player2NoProgress));
  }
  Fight() {
    let resetCycle = null;
    while (!Bot.ShouldStop()) {
      this.encounterAttempt++;
      this.ResetEncounterState();
      if (this.RunEncounter(null)) {
        return this.WaitForPhase(`Kill${this.killCycle}BossComplete`);
      }
      if ((resetCycle <= 0)) {
        if ((Bot.ShouldStop() || this.fatalFailureReported)) {
          return false;
        }
        return this.Fail(`Encounter ended without defeating ${this.BossName}.`);
      }
      if (!this.HandleFightReset(resetCycle)) {
        return false;
      }
    }
    return false;
  }
  RunEncounter(resetCycle) {
    (resetCycle = 0);
    (this.skillIndex = 0);
    if (!this.SetDeathStatus(false)) {
      return this.Fail(`Failed to clear the death status for ${this.role}.`);
    }
    if (!this.MoveTo(this.BossCell, this.BossPad)) {
      return this.Fail(`Could not reach ${this.BossCell}, ${this.BossPad}.`);
    }
    if ((this.killCycle > 1)) {
      Core.Logger(`${this.LogPrefix} Waiting up to ${this.BossRespawnTimeoutSeconds} seconds for ${this.BossName} to respawn.`);
    }
    if (!Bot.Wait.ForTrue((() => (this.GetBossHp() > 0)), (this.BossRespawnTimeoutSeconds * 10))) {
      return this.Fail(`Could not find ${this.BossName} MapID ${this.BossMapId} after waiting ${this.BossRespawnTimeoutSeconds} seconds.`);
    }
    if (!this.WaitForPhase(`EncounterReady${this.encounterAttempt}`)) {
      return false;
    }
    (this.bossSeenAlive = (this.GetBossHp() > 0));
    (this.fightActive = true);
    Core.Logger(`${this.LogPrefix} Fight attempt ${this.encounterAttempt} started against ${this.BossName}.`);
    while (!Bot.ShouldStop()) {
      if (this.EncounterResetRequested(resetCycle)) {
        (this.fightActive = false);
        return false;
      }
      let bossHp = this.GetBossHp();
      if ((bossHp > 0)) {
        (this.bossSeenAlive = true);
      }
      if ((this.bossSeenAlive && (bossHp <= 0))) {
        (this.fightActive = false);
        Bot.Combat.CancelTarget();
        Core.Logger(`${this.LogPrefix} ${this.BossName} was defeated.`);
        return true;
      }
      this.HandleFightMechanics(bossHp);
      this.MaintainCombat();
      Bot.Sleep(this.FightLoopSleepMs);
    }
    (this.fightActive = false);
    return false;
  }
  MoveTo(cell, pad) {
    if (!(String(Bot.Map.Name() || "").toLowerCase() === String(this.BossMap || "").toLowerCase())) {
      Core.Join(this.BossMap);
      Bot.Wait.ForMapLoad(this.BossMap);
    }
    if (!(String(Bot.Map.Name() || "").toLowerCase() === String(this.BossMap || "").toLowerCase())) {
      return false;
    }
    if (!(String(Bot.Player.Cell() || "").toLowerCase() === String(cell || "").toLowerCase())) {
      Core.Jump(cell, pad);
      Bot.Wait.ForCellChange(cell);
    }
    return (String(Bot.Player.Cell() || "").toLowerCase() === String(cell || "").toLowerCase());
  }
  CollectBossDrop(quantityBeforeKill) {
    let currentQuantity = this.GetBossDropQuantity();
    if ((currentQuantity >= this.BossDropMaxStack)) {
      Core.Logger(`${this.LogPrefix} ${this.role} already owns ${this.BossDropMaxStack} ${this.BossDropItem}.`);
      return true;
    }
    let timeout = DateTime.UtcNow.AddSeconds(15);
    while ((!Bot.ShouldStop() && (DateTime.UtcNow < timeout))) {
      if (Bot.Drops.Exists(this.BossDropItem)) {
        Bot.Drops.Pickup(this.BossDropItem);
        Bot.Wait.ForPickup(this.BossDropItem);
      }
      (currentQuantity = this.GetBossDropQuantity());
      if (((currentQuantity > quantityBeforeKill) || (currentQuantity >= this.BossDropMaxStack))) {
        Core.Logger(`${this.LogPrefix} ${this.role} now owns ${currentQuantity}/${this.BossDropMaxStack} ${this.BossDropItem}.`);
        return true;
      }
      Bot.Sleep(250);
    }
    this.Warn(`${this.BossDropItem} did not increase after kill ${this.killCycle}. Continuing to the synchronized progress check.`, true);
    return false;
  }
  Finish(successfulKills) {
    Bot.Combat.CancelTarget();
    if (!this.MoveTo(this.SafeCell, this.SafePad)) {
      this.Warn(`${this.role} could not reach ${this.SafeCell}, ${this.SafePad} at the end of the run.`);
    }
    if (!this.WaitForPhase("Finish")) {
      return false;
    }
    if (((this.role === PlayerRole.Player1) && !this.UpdateSyncEntry("Run.Completed", this.runId))) {
      this.Warn("The run-completed marker could not be saved.");
    }
    Core.Logger((this.farmGreatFlame ? `${this.LogPrefix} Farming complete after ${successfulKills} successful kill(s).` : `${this.LogPrefix} Run complete. ${this.BossName} was defeated.`));
    return true;
  }
  HandleQuestCompletion() {
    const __self = this;
    function HasDefeatItem() {
      return (Bot.TempInv.Contains(__self.DefeatItem, 1) || Core.CheckInventory(__self.DefeatItem, 1, false));
    }
    if (Bot.Quests.IsDailyComplete(this.DailyQuestId)) {
      Core.Logger(`${this.LogPrefix} Quest ${this.DailyQuestId} was already completed. Skipping turn-in.`);
      return;
    }
    if (!Bot.Quests.IsInProgress(this.DailyQuestId)) {
      this.Warn(`Quest ${this.DailyQuestId} is not active, so this account cannot turn it in.`);
      return;
    }
    let itemTimeout = DateTime.UtcNow.AddSeconds(20);
    while (((!Bot.ShouldStop() && !HasDefeatItem()) && (DateTime.UtcNow < itemTimeout))) {
      if (Bot.Drops.Exists(this.DefeatItem)) {
        Bot.Drops.Pickup(this.DefeatItem);
        Bot.Wait.ForPickup(this.DefeatItem);
      }
      Bot.Sleep(250);
    }
    if (!HasDefeatItem()) {
      this.Warn(`${this.DefeatItem} was not received, so quest ${this.DailyQuestId} could not be completed.`);
      return;
    }
    for (let attempt = 1; ((attempt <= 3) && !Bot.ShouldStop()); attempt++) {
      Core.EnsureComplete(this.DailyQuestId);
      if (Bot.Wait.ForTrue((() => (Bot.Quests.IsDailyComplete(this.DailyQuestId) || !Bot.Quests.IsInProgress(this.DailyQuestId))), 20)) {
        Core.Logger(`${this.LogPrefix} Quest ${this.DailyQuestId} completed.`);
        if (Bot.Drops.Exists(this.RewardItem)) {
          Bot.Drops.Pickup(this.RewardItem);
          Bot.Wait.ForPickup(this.RewardItem);
        }
        if (!Core.CheckInventory(this.RewardItem, 1, false)) {
          this.Warn(`Quest ${this.DailyQuestId} completed, but ${this.RewardItem} was not detected in inventory.`);
        }
        return;
      }
      if ((attempt < 3)) {
        Bot.Sleep(1000);
      }
    }
    this.Warn(`Quest ${this.DailyQuestId} could not be completed after three attempts.`);
  }
  EncounterResetRequested(resetCycle) {
    let sharedResetCycle = null;
    (resetCycle = 0);
    if ((this.TryGetResetCycle(null) && (sharedResetCycle > this.lastHandledResetCycle))) {
      (resetCycle = sharedResetCycle);
      return true;
    }
    if (!Bot.Player.Alive()) {
      return this.HandleLocalDeath(resetCycle);
    }
    if ((DateTime.UtcNow < this.nextDeathCountCheckAt)) {
      return false;
    }
    (this.nextDeathCountCheckAt = DateTime.UtcNow.AddMilliseconds(this.SyncPollMs));
    if ((this.CountDeadPlayers() < this.DeathsRequiredForReset)) {
      return false;
    }
    (resetCycle = this.GetOrCreateResetCycle());
    if ((resetCycle <= 0)) {
      this.Fail("Failed to publish the two-player reset signal.");
      (resetCycle = 0);
      return true;
    }
    Core.Logger(`${this.LogPrefix} Both players are dead. Triggered reset cycle ${resetCycle}.`);
    return true;
  }
  HandleLocalDeath(resetCycle) {
    let sharedResetCycle = null;
    let respawnResetCycle = null;
    (resetCycle = 0);
    Bot.Combat.CancelTarget();
    if (!this.SetDeathStatus(true)) {
      this.Fail(`Failed to publish the death status for ${this.role}.`);
      return true;
    }
    Core.Logger(`${this.LogPrefix} ${this.role} died. Waiting to see if a second player dies.`);
    while ((!Bot.ShouldStop() && !Bot.Player.Alive())) {
      Bot.Combat.CancelTarget();
      if ((this.TryGetResetCycle(null) && (sharedResetCycle > this.lastHandledResetCycle))) {
        (resetCycle = sharedResetCycle);
        return true;
      }
      if ((this.CountDeadPlayers() >= this.DeathsRequiredForReset)) {
        (resetCycle = this.GetOrCreateResetCycle());
        if ((resetCycle <= 0)) {
          this.Fail("Failed to publish the two-player reset signal.");
          (resetCycle = 0);
          return true;
        }
        Core.Logger(`${this.LogPrefix} Both players are dead. Triggered reset cycle ${resetCycle}.`);
        return true;
      }
      Bot.Sleep(this.SyncPollMs);
    }
    if (Bot.ShouldStop()) {
      return true;
    }
    if ((this.TryGetResetCycle(null) && (respawnResetCycle > this.lastHandledResetCycle))) {
      (resetCycle = respawnResetCycle);
      return true;
    }
    if (!this.SetDeathStatus(false)) {
      this.Fail(`Failed to clear the death status for ${this.role}.`);
      return true;
    }
    Core.Logger(`${this.LogPrefix} ${this.role} respawned. Resuming the current attempt.`);
    if (!this.MoveTo(this.BossCell, this.BossPad)) {
      this.Fail(`${this.role} could not return to ${this.BossCell}, ${this.BossPad} after respawning.`);
      return true;
    }
    return false;
  }
  HandleFightReset(resetCycle) {
    (this.lastHandledResetCycle = resetCycle);
    (this.fightActive = false);
    Bot.Combat.CancelTarget();
    Core.Logger(`${this.LogPrefix} Handling reset cycle ${resetCycle}. Retreating to ${this.SafeCell}, ${this.SafePad}.`);
    while ((!Bot.ShouldStop() && !Bot.Player.Alive())) {
      Bot.Combat.CancelTarget();
      Bot.Sleep(250);
    }
    if (Bot.ShouldStop()) {
      return false;
    }
    if (!this.MoveTo(this.SafeCell, this.SafePad)) {
      return this.Fail("Could not reach the configured reset room.");
    }
    if (!this.WaitForPhase(`Reset${resetCycle}`)) {
      return false;
    }
    this.ResetEncounterState();
    let logOnlyResourceFailure = (this.farmGreatFlame && (this.killCycle > 0));
    this.UsePreparedPotions(logOnlyResourceFailure);
    if (!this.PrepareSkill5Item(logOnlyResourceFailure)) {
      return false;
    }
    if (!this.MoveTo(this.SafeCell, this.SafePad)) {
      return this.Fail(`Could not return to ${this.BossMap} after reset preparation.`);
    }
    if (!this.WaitForPhase(`RetryReady${resetCycle}`)) {
      return false;
    }
    Core.Logger(`${this.LogPrefix} Reset cycle ${resetCycle} complete. Starting a new encounter attempt.`);
    return true;
  }
  ResetEncounterState() {
    (this.skillIndex = 0);
    (this.bossSeenAlive = false);
    (this.fightActive = false);
    (this.nextDeathCountCheckAt = DateTime.MinValue);
    (this.currentPhase = UsurperPhase.None);
    (this.phase1OpeningSkill4Used = false);
    (this.phase2OpeningTauntDone = false);
    (this.phase2FocusSeen = false);
    (this.phase2PostFocusSkill4Done = false);
    (this.mechanicUsedSkillThisLoop = false);
    (this.phaseFiveStarted = false);
    (this.lastPublishedLrHealRequest = null);
    (this.cachedLrNeedsHeal = false);
    (this.nextHealRequestPollAt = DateTime.MinValue);
    (this.kingsEchoStrictIndex = 0);
    (this.kingsEchoSkill3Pending = false);
    (this.vdkSkillIndex = 0);
    Bot.Combat.CancelTarget();
  }
  SetDeathStatus(isDead) {
    if (((!(this.runId) || String(this.runId).trim().length === 0) || (this.encounterAttempt <= 0))) {
      return false;
    }
    return this.UpdateSyncEntry(`${this.role}.Dead`, `${this.runId}|${this.encounterAttempt}|${((isDead ? "1" : "0"))}`);
  }
  CountDeadPlayers() {
    let value = null;
    if (((!(this.runId) || String(this.runId).trim().length === 0) || (this.encounterAttempt <= 0))) {
      return 0;
    }
    let entries = this.ReadSyncEntries();
    let deadValue = `${this.runId}|${this.encounterAttempt}|1`;
    return (this.ExpectedPlayers || []).filter((player => (entries.TryGetValue(`${player}.Dead`, null) && value.Equals(deadValue, StringComparison.Ordinal)))).length;
  }
  TryGetResetCycle(resetCycle) {
    let value = null;
    (resetCycle = 0);
    return ((this.TryGetBossSignal("Reset", null) && int.TryParse(value, resetCycle)) && (resetCycle > 0));
  }
  GetOrCreateResetCycle() {
    let storedValue = null;
    let savedValue = null;
    return this.WithSyncLock((() => { let entries = this.ReadSyncEntriesUnlocked(); let currentCycle = 0; if (entries.TryGetValue("Boss.Reset", null)) {   let prefix = (this.runId + "|");   if (String(storedValue || "").toLowerCase().startsWith(String(prefix || "").toLowerCase())) {     int.TryParse((storedValue || []).slice(prefix.length), currentCycle);   } } if ((currentCycle > this.lastHandledResetCycle)) {   return currentCycle; } let nextCycle = (Math.Max(currentCycle, this.lastHandledResetCycle) + 1); this.Ultra.UpdateEntry(this.syncFilePath, "Boss.Reset", `${this.runId}|${nextCycle}`); let updatedEntries = this.ReadSyncEntriesUnlocked(); if ((!updatedEntries.TryGetValue("Boss.Reset", null) || !savedValue.Equals(`${this.runId}|${nextCycle}`, StringComparison.Ordinal))) {   return -1; } return nextCycle;  }), -1);
  }
  HandleFightMechanics(bossHp) {
    (this.mechanicUsedSkillThisLoop = false);
    if ((bossHp <= 0)) {
      return;
    }
    this.TargetBoss();
    if ((this.role === PlayerRole.Player1)) {
      this.UpdateDpsHealRequest();
      this.MaintainDpsPotion();
      if ((this.selectedDpsClass !== DpsClass.LegionRevenant)) {
        this.UpdatePhase();
      }
      return;
    }
    this.UpdatePhase();
    this.HandleLooMechanics();
  }
  UpdatePhase() {
    let detectedPhase = (this.TargetHasAura("Invulnerable") ? UsurperPhase.Phase5 : (this.TargetHasAura("Flames of Rubedo") ? UsurperPhase.Phase4 : (this.TargetHasAura("Flames of Citrinitas") ? UsurperPhase.Phase3 : (this.TargetHasAura("Flames of Albedo") ? UsurperPhase.Phase2 : (this.TargetHasAura("Flames of Maleno") ? UsurperPhase.Phase1 : UsurperPhase.None)))));
    if (((detectedPhase === UsurperPhase.None) || (detectedPhase <= this.currentPhase))) {
      return;
    }
    (this.currentPhase = detectedPhase);
    if (((this.role === PlayerRole.Player2) || (this.selectedDpsClass === DpsClass.VoidHighlord))) {
      (this.skillIndex = 0);
    }
    if (((this.selectedDpsClass === DpsClass.KingsEcho) && (detectedPhase >= UsurperPhase.Phase4))) {
      (this.kingsEchoSkill3Pending = false);
    }
    Core.Logger(`${this.LogPrefix} Entered ${this.currentPhase}.`);
  }
  HandleLooMechanics() {
    const __self = this;
    function UseSkill(skill) {
      if (!Bot.Skills.CanUseSkill(skill)) {
        return false;
      }
      Bot.Skills.UseSkill(skill);
      (__self.mechanicUsedSkillThisLoop = true);
      return true;
    }
    function TauntAndHeal() {
      if ((Bot.Skills.CanUseSkill(5) && __self.TauntMonster())) {
        (__self.mechanicUsedSkillThisLoop = true);
        return;
      }
      UseSkill(2);
    }
    switch (this.currentPhase) {
      case UsurperPhase.Phase1:
        if (!this.phase1OpeningSkill4Used) {
          if (UseSkill(4)) {
            (this.phase1OpeningSkill4Used = true);
            Core.Logger(`${this.LogPrefix} Player2 used Skill 4 first to begin Phase 1.`);
          }
          return;
        }
        if ((!this.SelfHasAura("Putrefaction") && UseSkill(2))) {
          Core.Logger(`${this.LogPrefix} Player2 used Skill 2 while Putrefaction was absent.`);
        }
        break;
      case UsurperPhase.Phase2:
        if (!this.phase2OpeningTauntDone) {
          if (this.TauntMonster()) {
            (this.phase2OpeningTauntDone = true);
            (this.phase2FocusSeen = this.TargetHasAura("Focus"));
            (this.mechanicUsedSkillThisLoop = true);
            Core.Logger(`${this.LogPrefix} Player2 completed the opening Phase 2 taunt.`);
            return;
          }
          UseSkill(2);
          return;
        }
        if (!this.phase2FocusSeen) {
          if (this.TargetHasAura("Focus")) {
            (this.phase2FocusSeen = true);
            Core.Logger(`${this.LogPrefix} Player2 observed the opening Focus aura.`);
          }
          UseSkill(2);
          return;
        }
        if (!this.phase2PostFocusSkill4Done) {
          if ((!this.TargetHasAura("Focus") && UseSkill(4))) {
            (this.phase2PostFocusSkill4Done = true);
            (this.skillIndex = 0);
            Core.Logger(`${this.LogPrefix} Player2 used Skill 4 after Focus faded.`);
            return;
          }
          UseSkill(2);
          return;
        }
        TauntAndHeal();
        break;
      case UsurperPhase.Phase3:
      case UsurperPhase.Phase4:
        TauntAndHeal();
        break;
      case UsurperPhase.Phase5:
        if ((Bot.Player.MaxHP() <= 0)) {
          break;
        }
        if ((((Bot.Player.HP() * 2) < Bot.Player.MaxHP()) && UseSkill(2))) {
          Core.Logger(`${this.LogPrefix} Player2 used the Phase 5 heal for its own low HP at ${Bot.Player.HP()}/${Bot.Player.MaxHP()}.`);
          break;
        }
        this.UpdateHealRequest();
        if (((((Bot.Player.HP() * 2) > Bot.Player.MaxHP()) && this.cachedLrNeedsHeal) && UseSkill(2))) {
          Core.Logger(`${this.LogPrefix} Player2 used the Phase 5 heal for Player1.`);
        }
        break;
    }
  }
  UpdateHealRequest() {
    let value = null;
    let requestAttempt = null;
    if ((DateTime.UtcNow < this.nextHealRequestPollAt)) {
      return;
    }
    (this.nextHealRequestPollAt = DateTime.UtcNow.AddMilliseconds(this.HealRequestPollMs));
    (this.cachedLrNeedsHeal = false);
    if (!this.TryGetBossSignal("LrNeedsHeal", null)) {
      return;
    }
    let parts = String(value || "").split("|");
    (this.cachedLrNeedsHeal = ((((parts.length === 2) && int.TryParse(parts[0], null)) && (requestAttempt === this.encounterAttempt)) && parts[1].Equals("1", StringComparison.Ordinal)));
  }
  UpdateDpsHealRequest() {
    if ((!this.phaseFiveStarted && this.TargetHasAura("Invulnerable"))) {
      (this.phaseFiveStarted = true);
      Core.Logger(`${this.LogPrefix} Player1 detected Phase 5.`);
    }
    if ((!this.phaseFiveStarted || (Bot.Player.MaxHP() <= 0))) {
      return;
    }
    let needsHeal = ((Bot.Player.HP() * 2) < Bot.Player.MaxHP());
    if (((this.lastPublishedLrHealRequest === needsHeal) || !this.PublishBossSignal("LrNeedsHeal", `${this.encounterAttempt}|${((needsHeal ? 1 : 0))}`))) {
      return;
    }
    (this.lastPublishedLrHealRequest = needsHeal);
    if (needsHeal) {
      Core.Logger(`${this.LogPrefix} Player1 requested a Phase 5 heal at ${Bot.Player.HP()}/${Bot.Player.MaxHP()} HP.`);
    }
  }
  MaintainDpsPotion() {
    if (!((((__c => __c == null ? null : __c.Get("usePotions"))(Bot.Config)) ?? true))) {
      return;
    }
    let usesHonorPotion = this.UsesHonorPotion();
    let itemName = (usesHonorPotion ? this.HonorPotionName : this.FelicitousPhiltreName);
    let auraName = (usesHonorPotion ? this.HonorAuraName : this.FelicitousPhiltreName);
    if ((((this.SelfHasAura(auraName) || !Core.CheckInventory(itemName, 1)) || !Bot.Inventory.IsEquipped(itemName)) || !Bot.Skills.CanUseSkill(5))) {
      return;
    }
    Bot.Skills.UseSkill(5);
    (this.mechanicUsedSkillThisLoop = true);
    Core.Logger(`${this.LogPrefix} Player1 used ${itemName} to refresh ${auraName}.`);
  }
  MaintainCombat() {
    if ((!Bot.Player.Alive() || (this.GetBossHp() <= 0))) {
      return;
    }
    this.TargetBoss();
    if (this.mechanicUsedSkillThisLoop) {
      return;
    }
    if (((this.role === PlayerRole.Player1) && (this.selectedDpsClass !== DpsClass.LegionRevenant))) {
      if ((this.currentPhase === UsurperPhase.None)) {
        return;
      }
      switch (this.selectedDpsClass) {
        case DpsClass.KingsEcho:
          this.MaintainKingsEchoCombat();
          break;
        case DpsClass.VoidHighlord:
          this.MaintainVoidHighlordCombat();
          break;
        case DpsClass.VerusDoomKnight:
          this.MaintainVerusDoomKnightCombat();
          break;
        case DpsClass.HollowbornVindicator:
          this.MaintainHollowbornVindicatorCombat();
          break;
        case DpsClass.ChaosAvenger:
          this.MaintainChaosAvengerCombat();
          break;
        case DpsClass.ArchPaladin:
          this.MaintainArchPaladinCombat();
          break;
      }
      return;
    }
    if ((this.role === PlayerRole.Player2)) {
      if ((this.currentPhase === UsurperPhase.None)) {
        return;
      }
      if (((this.currentPhase === UsurperPhase.Phase1) && !this.phase1OpeningSkill4Used)) {
        return;
      }
      if (((this.currentPhase === UsurperPhase.Phase2) && !this.phase2OpeningTauntDone)) {
        return;
      }
    }
    this.CustomSkillEngine();
  }
  MaintainKingsEchoCombat() {
    if (((((this.currentPhase === UsurperPhase.Phase2) || (this.currentPhase === UsurperPhase.Phase3))) && this.kingsEchoSkill3Pending)) {
      if (Bot.Skills.CanUseSkill(3)) {
        Bot.Skills.UseSkill(3);
        (this.kingsEchoSkill3Pending = false);
      }
      return;
    }
    if ((((((((this.currentPhase === UsurperPhase.Phase4) || (this.currentPhase === UsurperPhase.Phase5))) && (Bot.Player.MaxHP() > 0)) && (Bot.Player.HP() < (Bot.Player.MaxHP() * 0.5))) && (Bot.Player.MP() > 24)) && Bot.Skills.CanUseSkill(3))) {
      Bot.Skills.UseSkill(3);
      return;
    }
    let skill = this.kingsEchoSkills[this.kingsEchoStrictIndex];
    let previousIndex = this.kingsEchoStrictIndex;
    this.StrictSkillRotation(this.kingsEchoSkills, this.kingsEchoStrictIndex);
    if ((((this.kingsEchoStrictIndex !== previousIndex) && (skill === 4)) && (((this.currentPhase === UsurperPhase.Phase2) || (this.currentPhase === UsurperPhase.Phase3))))) {
      (this.kingsEchoSkill3Pending = true);
    }
  }
  MaintainVoidHighlordCombat() {
    let skill3HealthThreshold = ((this.currentPhase === UsurperPhase.Phase1) ? 95 : 85);
    if ((((Bot.Player.MaxHP() > 0) && ((Bot.Player.HP() * 100) > (Bot.Player.MaxHP() * skill3HealthThreshold))) && Bot.Skills.CanUseSkill(3))) {
      Bot.Skills.UseSkill(3);
      return;
    }
    this.CustomSkillEngine();
  }
  MaintainVerusDoomKnightCombat() {
    let skill = this.vdkSkills[this.vdkSkillIndex];
    if ((((this.currentPhase === UsurperPhase.Phase1) && (skill === 2)) && this.SelfHasAura(this.UnleashedDoomAura))) {
      (this.vdkSkillIndex = (((this.vdkSkillIndex + 1)) % this.vdkSkills.length));
      return;
    }
    this.StrictSkillRotation(this.vdkSkills, this.vdkSkillIndex);
  }
  MaintainHollowbornVindicatorCombat() {
    if (((this.hbvSkills[this.skillIndex] === 4) && this.SelfHasAura(this.HollowAura))) {
      (this.skillIndex = (((this.skillIndex + 1)) % this.hbvSkills.length));
      return;
    }
    this.CustomSkillEngine();
  }
  MaintainChaosAvengerCombat() {
    for (let offset = 0; (offset < this.cavSkills.length); offset++) {
      let index = (((this.skillIndex + offset)) % this.cavSkills.length);
      let skill = this.cavSkills[index];
      if (((this.currentPhase === UsurperPhase.Phase1) && (skill === 3))) {
        continue;
      }
      if (!Bot.Skills.CanUseSkill(skill)) {
        continue;
      }
      Bot.Skills.UseSkill(skill);
      (this.skillIndex = (((index + 1)) % this.cavSkills.length));
      return;
    }
  }
  MaintainArchPaladinCombat() {
    let blockSkill2 = ((this.currentPhase === UsurperPhase.Phase1) && this.SelfHasAura(this.PutrefactionAura));
    if (((((this.currentPhase === UsurperPhase.Phase5) && (Bot.Player.MaxHP() > 0)) && ((Bot.Player.HP() * 2) < Bot.Player.MaxHP())) && Bot.Skills.CanUseSkill(2))) {
      Bot.Skills.UseSkill(2);
      return;
    }
    for (let offset = 0; (offset < this.archPaladinSkills.length); offset++) {
      let index = (((this.skillIndex + offset)) % this.archPaladinSkills.length);
      let skill = this.archPaladinSkills[index];
      if ((blockSkill2 && (skill === 2))) {
        continue;
      }
      if (!Bot.Skills.CanUseSkill(skill)) {
        continue;
      }
      Bot.Skills.UseSkill(skill);
      (this.skillIndex = (((index + 1)) % this.archPaladinSkills.length));
      return;
    }
  }
  StrictSkillRotation(skills, index) {
    let skill = skills[index];
    if (!Bot.Skills.CanUseSkill(skill)) {
      return;
    }
    Bot.Skills.UseSkill(skill);
    (index = (((index + 1)) % skills.length));
  }
  SelfHasAura(auraName) {
    return (((__c => __c == null ? null : (__c || []).some((aura => ((aura != null) && (String(aura.Name || "").toLowerCase() === String(auraName || "").toLowerCase())))))(Bot.Self.Auras)) === true);
  }
  TargetHasAura(auraName) {
    return ((Bot.Player.HasTarget && ((Bot.Player.Target?.MapID) === this.BossMapId)) && (((__c => __c == null ? null : (__c || []).some((aura => ((aura != null) && (String(aura.Name || "").toLowerCase() === String(auraName || "").toLowerCase())))))(Bot.Target.Auras)) === true));
  }
  TargetBoss() {
    if (((!Bot.Player.HasTarget || ((Bot.Player.Target?.MapID) !== this.BossMapId)) || ((Bot.Player.Target?.HP) <= 0))) {
      Bot.Combat.Attack(this.BossMapId);
    }
  }
  CustomSkillEngine() {
    if (((!Bot.Player.Alive() || !Bot.Player.HasTarget) || ((Bot.Player.Target?.HP) <= 0))) {
      return;
    }
    let skillList = this.GetSkillList();
    for (let offset = 0; (offset < skillList.length); offset++) {
      let index = (((this.skillIndex + offset)) % skillList.length);
      let skill = skillList[index];
      if (!Bot.Skills.CanUseSkill(skill)) {
        continue;
      }
      Bot.Skills.UseSkill(skill);
      (this.skillIndex = (((index + 1)) % skillList.length));
      return;
    }
  }
  GetSkillList() {
    if ((this.role === PlayerRole.Player1)) {
      return ((this.selectedDpsClass === DpsClass.LegionRevenant) ? this.lrSkills : ((this.selectedDpsClass === DpsClass.KingsEcho) ? this.kingsEchoSkills : ((this.selectedDpsClass === DpsClass.VoidHighlord) ? ((this.currentPhase === UsurperPhase.Phase1) ? this.vhlPhase1Skills : this.vhlCombatSkills) : ((this.selectedDpsClass === DpsClass.VerusDoomKnight) ? this.vdkSkills : ((this.selectedDpsClass === DpsClass.HollowbornVindicator) ? this.hbvSkills : ((this.selectedDpsClass === DpsClass.ChaosAvenger) ? this.cavSkills : ((this.selectedDpsClass === DpsClass.ArchPaladin) ? this.archPaladinSkills : Array.Empty())))))));
    }
    if ((this.currentPhase === UsurperPhase.None)) {
      return (this.fightActive ? Array.Empty() : this.looPreparationSkills);
    }
    if ((this.currentPhase === UsurperPhase.Phase1)) {
      return this.looCombatSkills;
    }
    if (((this.currentPhase === UsurperPhase.Phase2) && !this.phase2PostFocusSkill4Done)) {
      return this.looHeldSkills;
    }
    return this.looCombatSkills;
  }
  TauntMonster() {
    if (((!Bot.Player.Alive() || (this.role !== PlayerRole.Player2)) || (this.GetBossHp() <= 0))) {
      return false;
    }
    Bot.Combat.Attack(this.BossMapId);
    Bot.Sleep(100);
    if ((!Bot.Player.HasTarget || ((Bot.Player.Target?.HP) <= 0))) {
      return false;
    }
    if (Bot.Skills.CanUseSkill(5)) {
      Bot.Skills.UseSkill(5);
      Core.Logger(`${this.LogPrefix} Player2 used taunt immediately.`);
      Bot.Sleep(150);
      Bot.Combat.Attack(this.BossMapId);
      return true;
    }
    Bot.Sleep(750);
    if ((!Bot.Player.Alive() || (this.GetBossHp() <= 0))) {
      return false;
    }
    Bot.Combat.Attack(this.BossMapId);
    Bot.Sleep(100);
    if ((!Bot.Player.HasTarget || ((Bot.Player.Target?.HP) <= 0))) {
      return false;
    }
    if (!Bot.Skills.CanUseSkill(5)) {
      return false;
    }
    Bot.Skills.UseSkill(5);
    Core.Logger(`${this.LogPrefix} Player2 used taunt after 750ms.`);
    Bot.Sleep(150);
    Bot.Combat.Attack(this.BossMapId);
    return true;
  }
  GetBossHp() {
    if (((Bot.Monsters?.MapMonsters) == null)) {
      return 0;
    }
    for (const monster of __iter(Bot.Monsters.MapMonsters)) {
      if (((monster != null) && (monster.MapID === this.BossMapId))) {
        return monster.HP;
      }
    }
    return 0;
  }
  InitializeSync() {
    (this.syncFilePath = this.Ultra.ResolveSyncPath(this.syncFileName));
    if ((!(this.syncFilePath) || String(this.syncFilePath).trim().length === 0)) {
      return this.Fail("Could not resolve the synchronization file path.");
    }
    if ((this.role === PlayerRole.Player1)) {
      if (!this.ClearSyncFile()) {
        return this.Fail("Player1 could not clear the synchronization file.");
      }
      (this.runId = String(Guid.NewGuid()));
      if (!this.UpdateSyncEntry("Run.Id", `${this.runId}|${DateTime.UtcNow.Ticks}`)) {
        return this.Fail("Player1 could not create the synchronized run ID.");
      }
      Core.Logger(`${this.LogPrefix} Player1 reset the sync file and created the run ID.`);
    } else {
      if (!this.WaitForCurrentRun()) {
        return this.Fail("Timed out waiting for Player1\u0027s synchronized run.");
      }
    }
    return this.WaitForPhase("Startup", true);
  }
  WaitForCurrentRun() {
    let currentRunId = null;
    let joinedRun = null;
    let timeout = DateTime.UtcNow.AddMilliseconds(this.SyncTimeoutMs);
    while ((!Bot.ShouldStop() && (DateTime.UtcNow < timeout))) {
      if (this.TryReadRun(null)) {
        let entries = this.ReadSyncEntries();
        if ((entries.TryGetValue(`${this.role}.Startup`, null) && (String(joinedRun || "").toLowerCase() === String(currentRunId || "").toLowerCase()))) {
          Bot.Sleep(this.SyncPollMs);
          continue;
        }
        (this.runId = (currentRunId ?? ""));
        return true;
      }
      Bot.Sleep(this.SyncPollMs);
    }
    return false;
  }
  WaitForPhase(phase, refreshRunId = false) {
    let currentRunId = null;
    let value = null;
    let confirmedRunId = null;
    let timeout = DateTime.UtcNow.AddMilliseconds(this.SyncTimeoutMs);
    let markedRunId = "";
    let lastReady = -1;
    while ((!Bot.ShouldStop() && (DateTime.UtcNow < timeout))) {
      if ((refreshRunId && this.TryReadRun(null))) {
        (this.runId = (currentRunId ?? ""));
      }
      if ((!(this.runId) || String(this.runId).trim().length === 0)) {
        Bot.Sleep(this.SyncPollMs);
        continue;
      }
      if (!markedRunId.Equals(this.runId, StringComparison.Ordinal)) {
        if (!this.UpdateSyncEntry(`${this.role}.${phase}`, this.runId)) {
          return this.Fail(`Failed to publish the ${phase} synchronization marker for ${this.role}.`);
        }
        (markedRunId = this.runId);
      }
      let entries = this.ReadSyncEntries();
      let ready = (this.ExpectedPlayers || []).filter((player => (entries.TryGetValue(`${player}.${phase}`, null) && (String(value || "").toLowerCase() === String(this.runId || "").toLowerCase())))).length;
      if ((ready !== lastReady)) {
        Core.Logger(`${this.LogPrefix} ${phase} sync: ${ready}/${this.ExpectedPlayers.length}.`);
        (lastReady = ready);
      }
      if ((ready === this.ExpectedPlayers.length)) {
        if (refreshRunId) {
          if ((!this.TryReadRun(null) || !(String(confirmedRunId || "").toLowerCase() === String(this.runId || "").toLowerCase()))) {
            (markedRunId = "");
            Bot.Sleep(this.SyncPollMs);
            continue;
          }
        }
        Core.Logger(`${this.LogPrefix} ${phase} sync complete.`);
        return true;
      }
      Bot.Sleep(this.SyncPollMs);
    }
    return this.Fail(`${phase} synchronization timed out.`);
  }
  PublishBossSignal(signal, value = "1") {
    if (((!(signal) || String(signal).trim().length === 0) || (!(this.runId) || String(this.runId).trim().length === 0))) {
      return false;
    }
    return this.UpdateSyncEntry(`Boss.${signal}`, `${this.runId}|${value}`);
  }
  TryGetBossSignal(signal, value) {
    let storedValue = null;
    (value = "");
    if (((!(signal) || String(signal).trim().length === 0) || (!(this.runId) || String(this.runId).trim().length === 0))) {
      return false;
    }
    let entries = this.ReadSyncEntries();
    if (!entries.TryGetValue(`Boss.${signal}`, null)) {
      return false;
    }
    let prefix = (this.runId + "|");
    if (!String(storedValue || "").toLowerCase().startsWith(String(prefix || "").toLowerCase())) {
      return false;
    }
    (value = (storedValue || []).slice(prefix.length));
    return true;
  }
  TryReadRun(currentRunId) {
    let value = null;
    let ticks = null;
    let completedRun = null;
    (currentRunId = "");
    let entries = this.ReadSyncEntries();
    if (!entries.TryGetValue("Run.Id", null)) {
      return false;
    }
    let separator = value.IndexOf("|");
    if (((separator <= 0) || !long.TryParse((value || []).slice(((separator + 1))), null))) {
      return false;
    }
    let id = (value || []).slice(0, separator);
    if ((entries.TryGetValue("Run.Completed", null) && completedRun.Equals(id, StringComparison.Ordinal))) {
      return false;
    }
    try {
      let created = ({});
      let age = (DateTime.UtcNow - created);
      if (((age < TimeSpan.FromSeconds(-5)) || (age > TimeSpan.FromSeconds(this.StartupSignalFreshnessSeconds)))) {
        return false;
      }
    } catch (_err) {
      return false;
    }
    (currentRunId = id);
    return true;
  }
  ClearSyncFile() {
    return this.WithSyncLock((() => { this.Ultra.ClearSyncFile(this.syncFilePath); return (File.Exists(this.syncFilePath) && (__singleton("FileInfo").length === 0));  }), false);
  }
  ReadSyncEntries() {
    return this.WithSyncLock(this.ReadSyncEntriesUnlocked.bind(this), ({}));
  }
  UpdateSyncEntry(key, value) {
    let savedValue = null;
    return this.WithSyncLock((() => { this.Ultra.UpdateEntry(this.syncFilePath, key, value); let entries = this.ReadSyncEntriesUnlocked(); return (entries.TryGetValue(key, null) && savedValue.Equals(value, StringComparison.Ordinal));  }), false);
  }
  ReadSyncEntriesUnlocked() {
    let entries = ({});
    for (const line of __iter(this.Ultra.ReadLines(this.syncFilePath))) {
      let firstSeparator = line.IndexOf(":");
      let lastSeparator = line.LastIndexOf(":");
      if (((firstSeparator <= 0) || (lastSeparator <= firstSeparator))) {
        continue;
      }
      let key = String((line || []).slice(0, firstSeparator) || "").trim();
      let value = String(line.Substring((firstSeparator + 1), ((lastSeparator - firstSeparator) - 1)) || "").trim();
      if (!(!(key) || String(key).trim().length === 0)) {
        (entries[key] = value);
      }
    }
    return entries;
  }
  WithSyncLock(action, fallback) {
    let mutex = this.syncMutex;
    if ((mutex == null)) {
      return fallback;
    }
    let lockTaken = false;
    try {
      try {
        (lockTaken = mutex.WaitOne(5000));
      } catch (_err) {
        (lockTaken = true);
      }
      if (!lockTaken) {
        return fallback;
      }
      return action();
    } catch (ex) {
      Core.Logger(`${this.LogPrefix} Sync file error: ${ex.Message}`);
      return fallback;
    } finally {
      if (lockTaken) {
        mutex.ReleaseMutex();
      }
    }
  }
  GetDpsClassName() {
    return ((this.selectedDpsClass === DpsClass.LegionRevenant) ? this.LegionRevenantClass : ((this.selectedDpsClass === DpsClass.KingsEcho) ? this.KingsEchoClass : ((this.selectedDpsClass === DpsClass.VoidHighlord) ? this.VoidHighlordClass : ((this.selectedDpsClass === DpsClass.VerusDoomKnight) ? this.VerusDoomKnightClass : ((this.selectedDpsClass === DpsClass.HollowbornVindicator) ? this.HollowbornVindicatorClass : ((this.selectedDpsClass === DpsClass.ChaosAvenger) ? this.ChaosAvengerClass : ((this.selectedDpsClass === DpsClass.ArchPaladin) ? this.ArchPaladinClass : this.VerusDoomKnightClass)))))));
  }
  Warn(message, logOnly = false) {
    Core.Logger(`${this.LogPrefix} ${message}`, !logOnly, false);
  }
  Fail(message) {
    (this.fatalFailureReported = true);
    Core.Logger(`${this.LogPrefix} ${message}`, true, false);
    return false;
  }
};
LoneWolf_UltraUsurper.UsurperPhase = UsurperPhase;
LoneWolf_UltraUsurper.prototype.UsurperPhase = UsurperPhase;
LoneWolf_UltraUsurper.DpsClass = DpsClass;
LoneWolf_UltraUsurper.prototype.DpsClass = DpsClass;
LoneWolf_UltraUsurper.PlayerRole = PlayerRole;
LoneWolf_UltraUsurper.prototype.PlayerRole = PlayerRole;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new LoneWolf_UltraUsurper();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
