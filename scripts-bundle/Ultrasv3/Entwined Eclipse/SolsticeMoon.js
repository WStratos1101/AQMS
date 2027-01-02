// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv3/Entwined Eclipse/SolsticeMoon.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Ultrasv3/Entwined Eclipse/CoreUltra.js");
if (typeof Include === "function") Include("Ultrasv3/Entwined Eclipse/CoreEngine.js");
if (typeof Include === "function") Include("Army/CoreArmyLite.js");

var SolsticeMoonTest = globalThis.SolsticeMoonTest = class SolsticeMoonTest {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "SolsticeMoon_Test";
    this.Options = [({}), ({}), ({}), ({}), ({}), this.sArmy.packetDelay, CoreBots.Instance.SkipOptions, ({}), ({})];
    this.SliverSunlight = "Sliver of Sunlight";
    this.SliverMoonlight = "Sliver of Moonlight";
    this.Solarbrand = "Solarbrand";
    this.Lunarbrand = "Lunarbrand";
    this.BladeBurningSun = "Blade of the Burning Sun";
    this.BladeGlowingMoon = "Blade of the Glowing Moon";
    this.GreatMidnightSun = "Greatblade of the Midnight Sun";
    this.GreatSolsticeMoon = "Greatblade of the Solstice Moon";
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
    this.SunlightNeeded = 215;
    this.MoonlightNeeded = 215;
    this.autoEnhance = false;
    this.autoGetEnrage = false;
    this.checkUsableSlotBeforeBossRooms = false;
    this.usePotions = false;
    this.player1Class = "Legion Revenant";
    this.player2Class = "StoneCrusher";
    this.player3Class = "ArchPaladin";
    this.player4Class = "Lord of Order";
    this.lrSkillList = [3, 4, 2, 1];
    this.scSkillList = [3, 2, 4, 1];
    this.apSkillList = [2, 3, 1, 4];
    this.looSkillList = [2, 3, 1, 4];
    this.midnightRunCount = 0;
    this.solsticeRunCount = 0;
    this.syncFilesClearedOnStartup = false;
    this.TargetSliverCount = 0;
    this.SkipSetOptions = false;
    this.Bot = Bot;
    this.Core = Core;
  }
  get Engine() { return __singleton("CoreEngine"); }
  set Engine(_v) {}
  get Ultra() { return __singleton("CoreUltra"); }
  set Ultra(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sArmy() { return __singleton("CoreArmyLite"); }
  set sArmy(_v) {}
  ScriptMain(bot) {
    if (!this.SkipSetOptions) {
      Core.SetOptions(true);
    }
    if ((this.sArmy.Players().length < 4)) {
      Core.Logger("Add 4 account names in the script options before starting the army farm.");
      Core.SetOptions(false);
      return;
    }
    (Core.PrivateRooms = true);
    let configuredRoom = Bot.Config.Get("privateRoomNumber");
    if (((configuredRoom >= 1000) && (configuredRoom <= 99999))) {
      (Core.PrivateRoomNumber = configuredRoom);
    } else {
      Core.Logger(`Invalid private room number '${configuredRoom}'. Generating a fallback room number.`);
      (Core.PrivateRoomNumber = this.sArmy.getRoomNr());
    }
    Core.Logger(`Army mode enabled: ${this.sArmy.Players().length} accounts, private room #${Core.PrivateRoomNumber}.`);
    (this.autoEnhance = Bot.Config.Get("autoEnhance"));
    (this.autoGetEnrage = true);
    (this.checkUsableSlotBeforeBossRooms = true);
    (this.usePotions = Bot.Config.Get("usePotions"));
    this.EquipArmyClasses();
    if (this.autoEnhance) {
      this.ApplyEnhancements();
    }
    if (this.usePotions) {
      this.UseClassPotions();
    }
    this.PrepareTauntRole();
    this.TryAcceptDailyQuest(9303, "Night Falls");
    Core.AddDrop(this.SliverMoonlight);
    try {
      while (!Bot.ShouldStop()) {
        if (((this.TargetSliverCount > 0) && Core.CheckInventory(this.SliverMoonlight, this.TargetSliverCount))) {
          Core.Logger(`[SolsticeMoon] Reached target of ${this.TargetSliverCount} ${this.SliverMoonlight}; stopping.`);
          break;
        }
        this.RunSolsticeMoon();
      }
    } finally {
      if (!this.SkipSetOptions) {
        Core.SetOptions(false);
      }
    }
  }
  GrindFarmFirst() {
    Core.Logger("Mode: Farm Max Stack First");
    this.FarmSunlightTo(this.SunlightNeeded);
    this.FarmMoonlightTo(this.MoonlightNeeded);
    this.MergeBasicChain();
  }
  GrindIncremental() {
    Core.Logger("Mode: Merge As Available");
    this.FarmSunlightTo(5);
    this.MergeToHave(this.Solarbrand, this.ID_Solarbrand, 1);
    this.FarmMoonlightTo(5);
    this.MergeToHave(this.Lunarbrand, this.ID_Lunarbrand, 1);
    this.FarmSunlightTo(50);
    this.MergeToHave(this.BladeBurningSun, this.ID_BladeBurningSun, 1);
    this.FarmMoonlightTo(50);
    this.MergeToHave(this.BladeGlowingMoon, this.ID_BladeGlowingMoon, 1);
    this.FarmSunlightTo(5);
    this.MergeToHave(this.Solarbrand, this.ID_Solarbrand, 2);
    this.FarmMoonlightTo(5);
    this.MergeToHave(this.Lunarbrand, this.ID_Lunarbrand, 2);
    this.FarmSunlightTo(50);
    this.MergeToHave(this.BladeBurningSun, this.ID_BladeBurningSun, 2);
    this.FarmMoonlightTo(50);
    this.MergeToHave(this.BladeGlowingMoon, this.ID_BladeGlowingMoon, 2);
    this.FarmSunlightTo(5);
    this.MergeToHave(this.Solarbrand, this.ID_Solarbrand, 3);
    this.FarmMoonlightTo(5);
    this.MergeToHave(this.Lunarbrand, this.ID_Lunarbrand, 3);
    this.FarmSunlightTo(100);
    this.MergeToHave(this.GreatMidnightSun, this.ID_GreatMidnightSun, 1);
    this.FarmMoonlightTo(100);
    this.MergeToHave(this.GreatSolsticeMoon, this.ID_GreatSolsticeMoon, 1);
    Core.Logger("Basic blade chain complete! Remaining: 1\u00D7 Solarbrand, 1\u00D7 Lunarbrand, 1\u00D7 BBS, 1\u00D7 BGM \u2014 held for the Ecliptic Offering phase.");
  }
  MergeBasicChain() {
    Core.Logger("Starting basic blade merge chain...");
    this.MergeToHave(this.Solarbrand, this.ID_Solarbrand, 3);
    this.MergeToHave(this.Lunarbrand, this.ID_Lunarbrand, 3);
    this.MergeToHave(this.BladeBurningSun, this.ID_BladeBurningSun, 2);
    this.MergeToHave(this.BladeGlowingMoon, this.ID_BladeGlowingMoon, 2);
    this.MergeToHave(this.GreatMidnightSun, this.ID_GreatMidnightSun, 1);
    this.MergeToHave(this.GreatSolsticeMoon, this.ID_GreatSolsticeMoon, 1);
    Core.Logger("Basic blade chain complete! Remaining: 1\u00D7 Solarbrand, 1\u00D7 Lunarbrand, 1\u00D7 BBS, 1\u00D7 BGM \u2014 held for the Ecliptic Offering phase.");
  }
  MergeToHave(itemName, shopItemID, targetTotal) {
    let have = Bot.Inventory.GetQuantity(itemName);
    let toBuy = (targetTotal - have);
    if ((toBuy <= 0)) {
      return;
    }
    Core.Logger(`Merging ${toBuy}× ${itemName} (${have} already owned)...`);
    Core.BuyItem(this.MergeMap, this.MergeShop, itemName, toBuy, shopItemID);
  }
  FarmSunlightTo(target) {
    if (this.ArmyHasItem(this.SliverSunlight, target, `GreatbladeSunlightProgress_${target}.sync`)) {
      return;
    }
    Core.AddDrop(this.SliverSunlight);
    Core.Logger(`Farming Sliver of Sunlight (need ${target}, have ${Bot.Inventory.GetQuantity(this.SliverSunlight)})...`);
    while ((!Bot.ShouldStop() && !this.ArmyHasItem(this.SliverSunlight, target, `GreatbladeSunlightProgress_${target}.sync`))) {
      this.RunMidnightSun();
    }
  }
  FarmMoonlightTo(target) {
    if (this.ArmyHasItem(this.SliverMoonlight, target, `GreatbladeMoonlightProgress_${target}.sync`)) {
      return;
    }
    Core.AddDrop(this.SliverMoonlight);
    Core.Logger(`Farming Sliver of Moonlight (need ${target}, have ${Bot.Inventory.GetQuantity(this.SliverMoonlight)})...`);
    while ((!Bot.ShouldStop() && !this.ArmyHasItem(this.SliverMoonlight, target, `GreatbladeMoonlightProgress_${target}.sync`))) {
      this.RunSolsticeMoon();
    }
  }
  SyncGroupPath(syncFile) {
    let group = this.GetSyncGroup(syncFile);
    return this.Ultra.ResolveSyncPath(`SolsticeMoon_${Core.PrivateRoomNumber}_${group}.sync`);
  }
  ItemProgressSyncPath(syncFile) {
    return this.Ultra.ResolveSyncPath(`SolsticeMoon_${Core.PrivateRoomNumber}_${syncFile}`);
  }
  GetSyncGroup(syncFile) {
    let name = String(syncFile || "").toLowerCase();
    if (((name || []).includes("party") || (name || []).includes("setup"))) {
      return "setup";
    }
    if (((((name || []).includes("reset") || (name || []).includes("whitemap")) || (name || []).includes("rejoined")) || (name || []).includes("restock"))) {
      return "reset";
    }
    return "run";
  }
  ResetReusableSyncFiles() {
    Core.Logger("[Sync] Moving to /whitemap before clearing reusable sync files.");
    Core.Join("whitemap", "Enter", "Spawn");
    this.WaitForMapName("whitemap", 8000);
    Bot.Sleep(1000);
    let isPlayer1 = this.IsConfiguredAccount((Bot.Config.Get("player1") ?? ""));
    if (!isPlayer1) {
      if (!this.syncFilesClearedOnStartup) {
        Core.Logger("[Sync] Waiting briefly while player1 clears startup sync files.");
      } else {
        Core.Logger("[Sync] Waiting briefly while player1 resets reusable reset sync file.");
      }
      Bot.Sleep(1500);
      if (!this.syncFilesClearedOnStartup) {
        (this.syncFilesClearedOnStartup = true);
        Core.Logger("[Sync] Done waiting for player1 startup sync clear.");
      } else {
        Core.Logger("[Sync] Done waiting for player1 sync reset.");
      }
      return;
    }
    if (!this.syncFilesClearedOnStartup) {
      Core.Logger("[Sync] Player1 is clearing startup sync files for SolsticeMoon.");
      this.ResetSyncFile(this.SyncGroupPath("SolsticeMoon_reset_ready.sync"));
      this.ResetSyncFile(this.SyncGroupPath("SolsticeMoon_run_ready.sync"));
      (this.syncFilesClearedOnStartup = true);
      Core.Logger("[Sync] Startup sync files cleared.");
      Bot.Sleep(1500);
      return;
    }
    Core.Logger("[Sync] Player1 is resetting reusable reset sync file for the new SolsticeMoon run.");
    this.ResetSyncFile(this.SyncGroupPath("SolsticeMoon_reset_ready.sync"));
    Core.Logger("[Sync] Reusable reset sync file reset complete.");
    Bot.Sleep(1500);
  }
  ResetSyncFile(path) {
    try {
      let directory = Path.GetDirectoryName(path);
      if (!(!(directory) || String(directory).trim().length === 0)) {
        Directory.CreateDirectory(directory);
      }
      File.WriteAllText(path, "");
    } catch (_err) {
      Bot.Sleep(100);
    }
  }
  SyncArmy(syncFile) {
    let ts = null;
    let partySize = this.sArmy.Players().length;
    if ((partySize <= 1)) {
      return;
    }
    let path = this.SyncGroupPath(syncFile);
    let username = String(Core.Username() || "").toLowerCase();
    let checkpoint = String(syncFile || "").replaceAll(":", "_");
    while (!Bot.ShouldStop()) {
      let lines = this.ReadSyncLines(path);
      (lines = Array.from((lines || []).filter((line => !String(line || "").toLowerCase().startsWith(String(`${checkpoint}:${username}:` || "").toLowerCase()))) || []));
      this.WriteSyncLines(path, Array.from(lines.Append(`${checkpoint}:${username}:ready:${DateTimeOffset.UtcNow.ToUnixTimeSeconds()}`) || []));
      let now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
      let ready = ((((this.ReadSyncLines(path) || []).map((line => String(line || "").split(":"))) || []).filter((parts => ((((parts.length >= 4) && parts[0].Equals(checkpoint, StringComparison.OrdinalIgnoreCase)) && long.TryParse(parts[3], null)) && ((now - ts) <= 120)))) || []).map((parts => parts[1])).Distinct(StringComparer.OrdinalIgnoreCase) || []).length;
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
  ArmyHasItem(itemName, target, syncFile) {
    return this.ArmyProgress(itemName, target, syncFile);
  }
  ArmyProgress(itemName, target, syncFile) {
    let ts = null;
    let current = null;
    let partySize = this.sArmy.Players().length;
    let path = this.ItemProgressSyncPath(syncFile);
    let username = String(Core.Username() || "").toLowerCase();
    let quantity = Bot.Inventory.GetQuantity(itemName);
    let lines = this.ReadSyncLines(path);
    (lines = Array.from((lines || []).filter((line => !String(line || "").toLowerCase().startsWith(String(`${username}:` || "").toLowerCase()))) || []));
    this.WriteSyncLines(path, Array.from(lines.Append(`${username}:${quantity}:${target}:${DateTimeOffset.UtcNow.ToUnixTimeSeconds()}`) || []));
    let now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
    let complete = ((((this.ReadSyncLines(path) || []).map((line => String(line || "").split(":"))) || []).filter((parts => (((parts.length >= 4) && long.TryParse(parts[3], null)) && ((now - ts) <= 120)))).GroupBy((parts => String(parts[0] || "").toLowerCase())) || []).map((group => group.Last())) || []).filter((parts => (int.TryParse(parts[1], null) && (current >= target)))).length;
    return (complete >= partySize);
  }
  ArmyKillMonster(map, cell, pad, monster, checkpoint) {
    this.JoinAndFocus(map, cell, pad);
    this.SyncArmy(`${checkpoint}_ready.sync`);
    this.KillFocusedMonster(map, monster, cell, pad);
    this.SyncArmy(`${checkpoint}_done.sync`);
  }
  ArmyKillWithDelayedTaunt(map, cell, pad, monster, checkpoint, sunSide, enrageMessage, tauntOffsetSeconds = 6) {
    this.JoinAndFocus(map, cell, pad);
    let isTaunter = (sunSide ? this.IsSunTaunter() : this.IsMoonTaunter());
    let startingTaunterConfig = (sunSide ? "player1" : "player3");
    if (isTaunter) {
      this.CheckUsableSlotBeforeBossRoom(`${monster} / ${enrageMessage}`);
    }
    this.SyncArmy(`${checkpoint}_ready.sync`);
    this.BossFight(monster, cell, enrageMessage, isTaunter, tauntOffsetSeconds, startingTaunterConfig);
    this.SyncArmy(`${checkpoint}_done.sync`);
  }
  ArmyKillLunarHazeWithLrTaunt(map, cell, pad, secondaryMob, checkpoint) {
    this.JoinAndFocus(map, cell, pad);
    this.SyncArmy(`${checkpoint}_ready.sync`);
    this.KillLunarHazeWithLrOnlyTaunt(cell, pad, secondaryMob);
    this.SyncArmy(`${checkpoint}_done.sync`);
  }
  KillLunarHazeWithLrOnlyTaunt(cell, pad, secondaryMob) {
    let lunarHaze = "Lunar Haze";
    let lunarAura = "Moonlight Gaze";
    let tauntDelayMs = 6000;
    let noTargetSince = 0;
    let lrMoonlightGazeArmed = false;
    let lrMoonlightGazeTaunted = false;
    let lrTauntAt = 0;
    while (!Bot.ShouldStop()) {
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        if ((Bot.Player.Cell() !== cell)) {
          Bot.Map.Jump(cell, pad, false);
          Bot.Wait.ForCellChange(cell);
        }
        Bot.Player.SetSpawnPoint();
        Bot.Sleep(500);
        continue;
      }
      if ((Bot.Player.Cell() !== cell)) {
        Bot.Map.Jump(cell, pad, false);
        Bot.Wait.ForCellChange(cell);
        Bot.Player.SetSpawnPoint();
      }
      let isLegionRevenant = (String((Bot.Player.CurrentClass?.Name) || "").toLowerCase() === String("Legion Revenant" || "").toLowerCase());
      let lunarHazeAlive = this.MonsterAvailable(lunarHaze, cell);
      let secondaryAlive = this.MonsterAvailable(secondaryMob, cell);
      let target = (lunarHazeAlive ? lunarHaze : (secondaryAlive ? secondaryMob : ""));
      if (!(!(target) || String(target).trim().length === 0)) {
        Bot.Combat.Attack(target);
      }
      let handledTauntWindow = false;
      if (((isLegionRevenant && (target === lunarHaze)) && lunarHazeAlive)) {
        let moonlightGazeActive = Bot.Self.HasActiveAura(lunarAura);
        if ((moonlightGazeActive && !lrMoonlightGazeArmed)) {
          (lrMoonlightGazeArmed = true);
          (lrMoonlightGazeTaunted = false);
          (lrTauntAt = (Environment.TickCount64 + tauntDelayMs));
          Core.Logger(`[Lunar Haze LR Taunt] ${lunarAura} detected on ${lunarHaze}. Taunting in ${(tauntDelayMs / 1000)} seconds.`);
        }
        if (((lrMoonlightGazeArmed && !lrMoonlightGazeTaunted) && (Environment.TickCount64 >= lrTauntAt))) {
          (lrMoonlightGazeTaunted = this.TauntCurrentTarget("[Lunar Haze LR Taunt]", lunarHaze));
          (handledTauntWindow = true);
        }
        if ((!moonlightGazeActive && lrMoonlightGazeTaunted)) {
          (lrMoonlightGazeArmed = false);
          (lrMoonlightGazeTaunted = false);
          (lrTauntAt = 0);
        }
      } else {
        (lrMoonlightGazeArmed = false);
        (lrMoonlightGazeTaunted = false);
        (lrTauntAt = 0);
      }
      if (!handledTauntWindow) {
        this.UseClassSkills();
        Bot.Sleep(400);
      }
      if ((!lunarHazeAlive && !secondaryAlive)) {
        (noTargetSince = ((noTargetSince === 0) ? Environment.TickCount64 : noTargetSince));
        if (((Environment.TickCount64 - noTargetSince) > 1800)) {
          break;
        }
      } else {
        (noTargetSince = 0);
      }
    }
  }
  ArmyKillShrineBoss(map, cell, pad, monster, checkpoint, moonBoss) {
    this.JoinAndFocus(map, cell, pad);
    let isTaunter = (moonBoss ? this.IsMoonTaunter() : this.IsSunTaunter());
    let enrageMessage = (moonBoss ? "The Moon Converges" : "The Sun Converges");
    let startingTaunterConfig = (moonBoss ? "player4" : "player2");
    if (isTaunter) {
      this.CheckUsableSlotBeforeBossRoom(`${monster} / ${enrageMessage}`);
    }
    this.SyncArmy(`${checkpoint}_ready.sync`);
    this.BossFight(monster, cell, enrageMessage, isTaunter, 0, startingTaunterConfig);
    if ((String(cell || "").toLowerCase() === String("r3" || "").toLowerCase())) {
      Core.Logger(`[r3] ${monster} fight complete. Waiting for army done sync.`);
    }
    this.SyncArmy(`${checkpoint}_done.sync`);
  }
  ResetDungeonInstance(nextMap, checkpoint) {
    this.SyncArmy(`${checkpoint}_reset_ready.sync`);
    let whiteMapTarget = (Core.PrivateRooms ? `whitemap-${Core.PrivateRoomNumber}` : "whitemap");
    Core.Logger(`Resetting cleared dungeon by joining /${whiteMapTarget}...`);
    Core.Join("whitemap", "Enter", "Spawn");
    this.WaitForMapName("whitemap", 8000);
    Bot.Sleep(1000);
    this.SyncArmy(`${checkpoint}_all_in_whitemap.sync`);
    this.SellHallowedRemainsIfMax();
    this.RefreshPotionsIfAurasMissing();
    this.RestockEnrageIfLow(`Before ${checkpoint}`, 80);
    this.EnsureEnrageEquipped("Restock");
    this.SyncArmy(`${checkpoint}_restock_done.sync`);
    this.JoinShrineDungeon(nextMap, "Enter", "Left", true);
    Bot.Sleep(1000);
    this.SyncArmy(`${checkpoint}_all_rejoined_dungeon.sync`);
  }
  GetInventoryQuantity(itemName) {
    return ((((Bot.Inventory.Items || []).find((item => item.Name.Equals(itemName, StringComparison.OrdinalIgnoreCase))) ?? null)?.Quantity) ?? 0);
  }
  SellHallowedRemainsIfMax() {
    let itemName = "Hallowed Remains";
    let maxStack = 500;
    let quantity = Bot.Inventory.GetQuantity(itemName);
    if ((quantity < maxStack)) {
      return;
    }
    Core.Logger(`[Inventory] ${itemName} is at max stack (${quantity}/${maxStack}). Selling all.`);
    Core.SellItem(itemName, true);
    Bot.Sleep(1000);
  }
  TryAcceptDailyQuest(questId, questName) {
    let quest = Core.InitializeWithRetries((() => Core.EnsureLoad(questId)));
    if ((quest == null)) {
      Core.Logger(`[Daily] Failed to load ${questName} [${questId}]. Skipping.`);
      return;
    }
    if (Bot.Quests.IsDailyComplete(questId)) {
      Core.Logger(`[Daily] ${quest.Name} [${quest.ID}] is not available right now.`);
      return;
    }
    Core.Logger(`[Daily] Accepting ${quest.Name} [${quest.ID}].`);
    Core.EnsureAccept(questId);
    Core.AddDrop(Array.from((quest.Rewards || []).map((x => x.Name)) || []));
    Core.AddDrop(Array.from((quest.Requirements || []).map((x => x.Name)) || []));
  }
  TryCompleteDailyQuest(questId, rewardName) {
    if (!Bot.Quests.IsInProgress(questId)) {
      return;
    }
    Core.Logger(`[Daily] Attempting to complete daily quest ${questId}.`);
    Core.EnsureComplete(questId);
    Bot.Wait.ForPickup(rewardName);
    Core.Logger(`[Daily] Completed daily quest ${questId}.`);
  }
  RestockEnrageIfLow(context, minimumCount = 80) {
    let needsEnrage = (((this.IsConfiguredAccount((Bot.Config.Get("player1") ?? "")) || this.IsConfiguredAccount((Bot.Config.Get("player2") ?? ""))) || this.IsConfiguredAccount((Bot.Config.Get("player3") ?? ""))) || this.IsConfiguredAccount((Bot.Config.Get("player4") ?? "")));
    if (!needsEnrage) {
      return;
    }
    if (!(String(Bot.Map.Name() || "").toLowerCase() === String("whitemap" || "").toLowerCase())) {
      Core.Logger(`[Taunt] ${context}: skipping Scroll of Enrage restock because this account is not in /whitemap.`);
      return;
    }
    let count = this.GetInventoryQuantity("Scroll of Enrage");
    Core.Logger(`[Taunt] ${context}: ${count} Scroll of Enrage remaining.`);
    if ((count >= minimumCount)) {
      return;
    }
    Core.Logger(`[Taunt] Scroll of Enrage is below ${minimumCount}. Restocking before continuing.`);
    this.Ultra.GetScrollOfEnrage();
    let newCount = this.GetInventoryQuantity("Scroll of Enrage");
    Core.Logger(`[Taunt] Restock complete: ${newCount} Scroll of Enrage remaining.`);
    this.EnsureEnrageEquipped("restock");
  }
  JoinAndFocus(map, cell, pad) {
    if (((map === "midnightsun") || (map === "solsticemoon"))) {
      this.JoinShrineDungeon(map, cell, pad);
    } else {
      Core.Join(map, cell, pad);
    }
    if ((((((map === "midnightsun") || (map === "solsticemoon"))) && (Bot.Map.PlayerNames != null)) && ((Bot.Map.PlayerNames || []).length < this.sArmy.Players().length))) {
      Core.Logger(`Only ${(Bot.Map.PlayerNames || []).length}/${this.sArmy.Players().length} players visible in /${map}-${Core.PrivateRoomNumber}; retrying dungeon join.`);
      this.JoinShrineDungeon(map, cell, pad, true);
      Bot.Sleep(1000);
    }
    if ((Bot.Player.Cell() !== cell)) {
      Bot.Map.Jump(cell, pad, false);
      Bot.Wait.ForCellChange(cell);
    }
    Bot.Player.SetSpawnPoint();
    (Bot.Options.AggroMonsters = false);
    (Bot.Options.AggroAllMonsters = false);
  }
  JoinShrineDungeon(map, cell, pad, force = false) {
    let target = (Core.PrivateRooms ? `${map}-${Core.PrivateRoomNumber}` : map);
    for (let attempt = 1; (((attempt <= 5) && !Bot.ShouldStop()) && ((force || (Bot.Map.Name() !== map)))); attempt++) {
      (force = false);
      Core.Logger(`Joining /${target} (${attempt}/5)...`);
      Bot.Send.Packet(`%xt%zm%dungeonQueue%${Bot.Map.RoomID}%${target}%`);
      this.WaitForMapName(map, 8000);
      if ((Bot.Map.Name() === map)) {
        break;
      }
      Bot.Send.Packet(`%xt%zm%cmd%${Bot.Map.RoomID}%tfer%${Bot.Player.Username()}%${target}%${cell}%${pad}%`);
      this.WaitForMapName(map, 8000);
      Bot.Sleep(500);
    }
    if ((Bot.Map.Name() !== map)) {
      Core.Logger(`Could not join /${target}. Retrying next loop.`);
      return;
    }
    Bot.Wait.ForTrue((() => Bot.Player.IsLoggedIn()), 10);
  }
  WaitForMapName(map, timeoutMs) {
    let end = (Environment.TickCount64 + timeoutMs);
    while (((!Bot.ShouldStop() && (Bot.Map.Name() !== map)) && (Environment.TickCount64 < end))) {
      Bot.Sleep(250);
    }
  }
  KillFocusedMonster(map, monster, cell, pad) {
    let noTargetSince = 0;
    while (!Bot.ShouldStop()) {
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        if ((Bot.Player.Cell() !== cell)) {
          Bot.Map.Jump(cell, pad, false);
          Bot.Wait.ForCellChange(cell);
        }
        Bot.Player.SetSpawnPoint();
        Bot.Sleep(500);
        continue;
      }
      if ((Bot.Player.Cell() !== cell)) {
        Bot.Map.Jump(cell, pad, false);
        Bot.Wait.ForCellChange(cell);
      }
      this.AttackPriorityTarget(map, cell, monster);
      this.UseClassSkills();
      Bot.Sleep(400);
      if (Bot.Player.HasTarget) {
        (noTargetSince = 0);
        continue;
      }
      if (!this.MonsterAvailable(monster, cell)) {
        (noTargetSince = ((noTargetSince === 0) ? Environment.TickCount64 : noTargetSince));
        if (((Environment.TickCount64 - noTargetSince) > 1800)) {
          break;
        }
      } else {
        (noTargetSince = 0);
        Bot.Sleep(300);
      }
    }
  }
  TargetBossDefeated(monster) {
    try {
      return (((Bot.Player.HasTarget && (Bot.Player.Target != null)) && (String(Bot.Player.Target.Name || "").toLowerCase() === String(monster || "").toLowerCase())) && (Bot.Player.Target.HP <= 0));
    } catch (_err) {
      return false;
    }
  }
  BossFight(monster, cell, enrageMessage, isTaunter, tauntOffsetSeconds = 0, startingTaunterConfig = "player2") {
    const __self = this;
    let needsEnrage = false;
    let usedEnrage = false;
    let usedLastEnrage = (isTaunter && Bot.Player.Username().Equals((Bot.Config.Get(startingTaunterConfig) ?? ""), StringComparison.OrdinalIgnoreCase));
    let tauntTime = DateTimeOffset.MinValue;
    let noTargetSince = 0;
    let fightSpawnSet = false;
    (Bot.Flash.FlashCall += Listener);
    try {
      while (!Bot.ShouldStop()) {
        if (!Bot.Player.Alive()) {
          Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
          ReturnToFightCell(cell);
          Bot.Sleep(500);
          continue;
        }
        ReturnToFightCell(cell);
        if (this.TargetBossDefeated(monster)) {
          break;
        }
        if (((isTaunter && needsEnrage) && !usedEnrage)) {
          if (((!usedLastEnrage && Bot.Player.HasTarget) && (((tauntOffsetSeconds <= 0) || (DateTimeOffset.Now > tauntTime))))) {
            Core.Logger(`[Taunt] '${enrageMessage}' — my turn, applying Scroll of Enrage...`);
            if (this.TauntCurrentTarget(enrageMessage, 10)) {
              (usedEnrage = true);
              (needsEnrage = false);
              (usedLastEnrage = true);
            }
          } else {
            if (usedLastEnrage) {
              Core.Logger(`[Taunt] '${enrageMessage}' — other taunter's turn.`);
              let waitUntil = (Environment.TickCount64 + 2500);
              while ((((!Bot.ShouldStop() && Bot.Player.HasTarget) && !this.TargetHasEnrageAura()) && (Environment.TickCount64 < waitUntil))) {
                Bot.Sleep(100);
              }
              if (this.TargetHasEnrageAura()) {
                Core.Logger("[Taunt] Other taunter\u0027s Enrage confirmed.");
              } else {
                Core.Logger("[Taunt] Other taunter turn complete; rotating.");
              }
              (usedEnrage = true);
              (needsEnrage = false);
              (usedLastEnrage = false);
            }
          }
        }
        if (((!needsEnrage || usedEnrage) || !Bot.Player.HasTarget)) {
          Bot.Combat.Attack(monster);
        }
        this.UseClassSkills();
        Bot.Sleep(300);
        if (Bot.Player.HasTarget) {
          (noTargetSince = 0);
        } else {
          if (!this.MonsterAvailable(monster, cell)) {
            (noTargetSince = ((noTargetSince === 0) ? Environment.TickCount64 : noTargetSince));
            if (((Environment.TickCount64 - noTargetSince) > 1800)) {
              break;
            }
          } else {
            (noTargetSince = 0);
          }
        }
      }
    } finally {
      (Bot.Flash.FlashCall -= Listener);
    }
    function ReturnToFightCell(targetCell) {
      if ((!(targetCell) || String(targetCell).trim().length === 0)) {
        return;
      }
      if ((String(Bot.Player.Cell() || "").toLowerCase() === String(targetCell || "").toLowerCase())) {
        if (!fightSpawnSet) {
          Bot.Player.SetSpawnPoint();
          (fightSpawnSet = true);
        }
        return;
      }
      Core.Logger(`[Recover] Returning to ${targetCell} after respawn/desync.`);
      Bot.Map.Jump(targetCell, "Left", false);
      Bot.Wait.ForCellChange(targetCell);
      Bot.Player.SetSpawnPoint();
      (fightSpawnSet = true);
      Bot.Sleep(500);
    }
    function Listener(name, args) {
      try {
        let data = null;
        if ((name === "pext")) {
          let packet = JsonConvert.DeserializeObject(args[0]);
          if ((((__c => __c == null ? null : ((__c => __c == null ? null : ((__c => __c == null ? null : String(__c))(__c["type"])))(__c["params"])))(packet)) === "json")) {
            (data = packet["params"]["dataObj"]);
          }
        } else {
          if ((name === "packetFromServer")) {
            let packet = JsonConvert.DeserializeObject(args[0]);
            (data = ((__c => __c == null ? null : (__c["b"]?.["o"]))(packet)));
          }
        }
        if (((data == null) || (((__c => __c == null ? null : String(__c))(data["cmd"])) !== "ct"))) {
          return;
        }
        let triggered = false;
        if ((data["anims"] != null)) {
          for (const a of __iter(data.anims)) {
            if ((((a?.msg) != null) && ((a.msg).IndexOf(enrageMessage, StringComparison.OrdinalIgnoreCase) >= 0))) {
              (triggered = true);
              break;
            }
          }
        }
        if ((!triggered && (data["a"] != null))) {
          for (const a of __iter(data.a)) {
            if ((((a != null) && (((__c => __c == null ? null : String(__c))(a["cmd"])) === "aura\u002B")) && (a["auras"] != null))) {
              for (const aura of __iter(a["auras"])) {
                if (((((aura?.msgOn) != null) && ((aura.msgOn).IndexOf(enrageMessage, StringComparison.OrdinalIgnoreCase) >= 0)) && aura.isNew)) {
                  (triggered = true);
                  break;
                }
              }
            }
          }
        }
        if (!triggered) {
          return;
        }
        (needsEnrage = true);
        (usedEnrage = false);
        if ((tauntOffsetSeconds > 0)) {
          (tauntTime = DateTimeOffset.Now.AddSeconds(tauntOffsetSeconds));
        }
        Core.Logger(`[Taunt] '${enrageMessage}' — ${(((tauntOffsetSeconds > 0) ? `enraging in ${tauntOffsetSeconds}s` : "enraging now"))}.`);
      } catch (_err) {
      }
    }
  }
  AttackPriorityTarget(map, cell, fallbackMonster) {
    for (const target of __iter(this.GetRoomTargetPriority(map, cell, fallbackMonster))) {
      if (((target === "*") || this.MonsterAvailable(target, cell))) {
        Bot.Combat.Attack(target);
        return;
      }
    }
    Bot.Combat.Attack(fallbackMonster);
  }
  GetRoomTargetPriority(map, cell, fallbackMonster) {
    if (((String(map || "").toLowerCase() === String("solsticemoon" || "").toLowerCase()) && (String(cell || "").toLowerCase() === String("Enter" || "").toLowerCase()))) {
      return ["Shackled Fairy", "Faithless Deer", fallbackMonster];
    }
    return [fallbackMonster];
  }
  MonsterAvailable(monster, cell) {
    try {
      return (Bot.Monsters.MapMonsters || []).some((m => ((((m != null) && (String(m.Cell || "").toLowerCase() === String(cell || "").toLowerCase())) && (((monster === "*") || (String(m.Name || "").toLowerCase() === String(monster || "").toLowerCase())))) && m.Alive)));
    } catch (_err) {
      return true;
    }
  }
  UseClassSkills() {
    let className = ((Bot.Player.CurrentClass?.Name) ?? "");
    switch (String(className || "").toLowerCase()) {
      case "legion revenant":
        this.UseFirstAvailableSkill(this.lrSkillList);
        break;
      case "stonecrusher":
      case "infinity titan":
        this.UseFirstAvailableSkill(this.scSkillList);
        break;
      case "archpaladin":
        this.UseFirstAvailableSkill(this.apSkillList);
        break;
      case "lord of order":
        this.UseFirstAvailableSkill(this.looSkillList);
        break;
    }
  }
  UseFirstAvailableSkill(skillPriority) {
    if ((!Bot.Player.HasTarget || ((Bot.Player.Target?.HP) <= 0))) {
      return;
    }
    for (const skill of __iter(skillPriority)) {
      if (Bot.Skills.CanUseSkill(skill)) {
        Bot.Skills.UseSkill(skill);
        return;
      }
    }
  }
  IsSunTaunter() {
    return (this.IsConfiguredAccount((Bot.Config.Get("player1") ?? "")) || this.IsConfiguredAccount((Bot.Config.Get("player2") ?? "")));
  }
  IsMoonTaunter() {
    return (this.IsConfiguredAccount((Bot.Config.Get("player3") ?? "")) || this.IsConfiguredAccount((Bot.Config.Get("player4") ?? "")));
  }
  IsConfiguredAccount(account) {
    return (!(!(account) || String(account).trim().length === 0) && (String(Core.Username() || "").toLowerCase() === String(account || "").toLowerCase()));
  }
  EquipClassByName(className) {
    if ((!(className) || String(className).trim().length === 0)) {
      return;
    }
    let classToEquip = className;
    if (!Core.CheckInventory(classToEquip)) {
      if ((className.Equals("StoneCrusher", StringComparison.OrdinalIgnoreCase) && Core.CheckInventory("Infinity Titan"))) {
        Core.Logger("This account is assigned to use StoneCrusher, but StoneCrusher is missing. Using Infinity Titan instead.");
        (classToEquip = "Infinity Titan");
      } else {
        Core.Logger(`This account is assigned to use ${className}, but that class is not in inventory.`, true);
        return;
      }
    }
    if (!this.IsClassEquipped(classToEquip)) {
      Core.Equip(classToEquip);
      Bot.Wait.ForItemEquip(classToEquip);
      Bot.Sleep(1000);
    }
    Core.Logger(`Equipped ${classToEquip}; using custom skill rotation.`);
  }
  IsClassEquipped(className) {
    return (!(!(className) || String(className).trim().length === 0) && (String((Bot.Player.CurrentClass?.Name) || "").toLowerCase() === String(className || "").toLowerCase()));
  }
  EquipArmyClasses() {
    let username = Core.Username();
    let p1 = Bot.Config.Get("player1");
    let p2 = Bot.Config.Get("player2");
    let p3 = Bot.Config.Get("player3");
    let p4 = Bot.Config.Get("player4");
    if (username.Equals(p1, StringComparison.OrdinalIgnoreCase)) {
      this.EquipClassByName(this.player1Class);
    } else {
      if (username.Equals(p2, StringComparison.OrdinalIgnoreCase)) {
        this.EquipClassByName(this.player2Class);
      } else {
        if (username.Equals(p3, StringComparison.OrdinalIgnoreCase)) {
          this.EquipClassByName(this.player3Class);
        } else {
          if (username.Equals(p4, StringComparison.OrdinalIgnoreCase)) {
            this.EquipClassByName(this.player4Class);
          } else {
            Core.Logger("This account was not matched to a player slot \u2014 keeping current class.");
          }
        }
      }
    }
  }
  ApplyEnhancements() {
    let className = ((Bot.Player.CurrentClass?.Name) ?? "");
    Core.Logger(`Applying enhancements for ${className}...`);
    switch (String(className || "").toLowerCase()) {
      case "legion revenant":
        this.Adv.EnhanceEquipped(EnhancementType.Wizard, HelmSpecial.None, (this.Adv.uElysium() ? WeaponSpecial.Elysium : WeaponSpecial.Valiance), CapeSpecial.Penitence);
        break;
      case "stonecrusher":
      case "infinity titan":
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, HelmSpecial.None, WeaponSpecial.Valiance, CapeSpecial.Absolution);
        break;
      case "archpaladin":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.None, WeaponSpecial.Valiance, CapeSpecial.Penitence);
        break;
      case "lord of order":
        this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.None, WeaponSpecial.Valiance, CapeSpecial.Penitence);
        break;
      default:
        Core.Logger(`[Enhance] No profile for '${className}' — skipping.`);
        break;
    }
  }
  TargetHasEnrageAura() {
    return (Bot.Player.HasTarget && (((Bot.Target.Auras || []).some((x => (x.Name.Equals("Focus", StringComparison.OrdinalIgnoreCase) && (x.RemainingTime > 4)))) || (Bot.Target.Auras || []).some((x => (x.Name.Equals("Reckless", StringComparison.OrdinalIgnoreCase) && (x.RemainingTime > 4)))))));
  }
  EnsureEnrageEquipped(context) {
    if (!Core.CheckInventory("Scroll of Enrage")) {
      Core.Logger(`[Taunt] ${context}: missing Scroll of Enrage.`);
      return false;
    }
    if (!Bot.Inventory.IsEquipped("Scroll of Enrage")) {
      Core.Logger(`[Taunt] ${context}: Scroll of Enrage was not equipped; re-equipping usable slot.`);
      Bot.Inventory.EquipUsableItem("Scroll of Enrage");
      Bot.Sleep(600);
    }
    return Bot.Inventory.IsEquipped("Scroll of Enrage");
  }
  CheckUsableSlotBeforeBossRoom(context) {
    if (!this.checkUsableSlotBeforeBossRooms) {
      return;
    }
    if (!this.EnsureEnrageEquipped(context)) {
      return;
    }
    if (!Bot.Skills.CanUseSkill(5)) {
      Core.Logger(`[Taunt] ${context}: usable slot is not ready yet; waiting briefly before boss room.`);
      Bot.Wait.ForTrue((() => Bot.Skills.CanUseSkill(5)), 10);
    }
  }
  __ov_TauntCurrentTarget_0(logPrefix, expectedTarget, maxAttempts = 10) {
    if ((!Bot.Player.HasTarget || ((Bot.Player.Target?.HP) <= 0))) {
      Bot.Sleep(300);
      return false;
    }
    Core.Logger(`${logPrefix} Targeting ${expectedTarget} for Scroll of Enrage.`);
    Core.Logger(`${logPrefix} Force-using Scroll of Enrage on ${expectedTarget}; skipping CanUseSkill(5) gate.`);
    Bot.Skills.Pause();
    try {
      Bot.Combat.CancelAutoAttack();
      for (let attempt = 1; ((attempt <= maxAttempts) && !Bot.ShouldStop()); attempt++) {
        if (!Bot.Player.HasTarget) {
          return false;
        }
        this.EnsureEnrageEquipped(expectedTarget);
        Core.Logger(`${logPrefix} Scroll attempt ${attempt}/${maxAttempts}.`);
        Core.UsePotion();
        let confirmEnd = (Environment.TickCount64 + 1000);
        while ((!Bot.ShouldStop() && (Environment.TickCount64 < confirmEnd))) {
          Bot.Sleep(100);
          if (this.TargetHasEnrageAura()) {
            Core.Logger(`${logPrefix} Enrage confirmed on ${expectedTarget}.`);
            return true;
          }
        }
        Bot.Sleep(500);
      }
      Core.Logger(`${logPrefix} Scroll force-use attempts failed; Enrage was not confirmed on ${expectedTarget}.`);
      return false;
    } finally {
      Bot.Skills.Resume();
    }
  }
  __ov_TauntCurrentTarget_1(enrageMessage, maxAttempts = 10) {
    Bot.Skills.Pause();
    try {
      for (let attempt = 1; ((attempt <= maxAttempts) && !Bot.ShouldStop()); attempt++) {
        if (!Bot.Player.HasTarget) {
          return false;
        }
        if (this.TargetHasEnrageAura()) {
          return true;
        }
        this.EnsureEnrageEquipped(enrageMessage);
        if (!Bot.Skills.CanUseSkill(5)) {
          Bot.Wait.ForTrue((() => Bot.Skills.CanUseSkill(5)), 3);
        }
        Core.Logger(`[Taunt] '${enrageMessage}' — Scroll of Enrage attempt ${attempt}/${maxAttempts}.`);
        Bot.Combat.CancelAutoAttack();
        Core.UsePotion();
        Bot.Sleep(350);
        if (this.TargetHasEnrageAura()) {
          Core.Logger("[Taunt] Enrage confirmed!");
          return true;
        }
      }
      Core.Logger(`[Taunt] WARNING: '${enrageMessage}' was not confirmed after ${maxAttempts} attempts.`);
      return false;
    } finally {
      Bot.Skills.Resume();
    }
  }
  TauntCurrentTarget(...__a) {
    const __n = __a.length;
    if (__n >= 1 && __n <= 2 && typeof __a[0] === "string") return this.__ov_TauntCurrentTarget_1(...__a);
    if (__n >= 2 && __n <= 3 && typeof __a[0] === "string") return this.__ov_TauntCurrentTarget_0(...__a);
    if (__n >= 1 && __n <= 2) return this.__ov_TauntCurrentTarget_1(...__a);
    if (__n >= 2 && __n <= 3) return this.__ov_TauntCurrentTarget_0(...__a);
    return this.__ov_TauntCurrentTarget_0(...__a);
  }
  PrepareTauntRole() {
    if (this.autoGetEnrage) {
      Core.Logger("Auto-crafting Scroll of Enrage...");
      this.Ultra.GetScrollOfEnrage();
    }
    if (!this.EnsureEnrageEquipped("setup")) {
      Core.Logger("No Scroll of Enrage found \u2014 boss charges will NOT be redirected.");
      return;
    }
    Core.Logger("Scroll of Enrage is equipped.");
  }
  RunMidnightSun() {
    this.ResetReusableSyncFiles();
    let run = ++this.midnightRunCount;
    this.ResetDungeonInstance("midnightsun", `GreatbladeMidnight_${run}`);
    this.ArmyKillMonster("midnightsun", "Enter", "Left", "Shining Star", `GreatbladeMidnight_${run}_01`);
    this.ArmyKillMonster("midnightsun", "Enter", "Left", "Dying Light", `GreatbladeMidnight_${run}_02`);
    this.ArmyKillMonster("midnightsun", "r1", "Left", "Shining Star", `GreatbladeMidnight_${run}_03`);
    this.ArmyKillWithDelayedTaunt("midnightsun", "r1", "Left", "Dawn Knight", `GreatbladeMidnight_${run}_04`, true, "The Light Gathers");
    this.ArmyKillMonster("midnightsun", "r2", "Left", "Dying Light", `GreatbladeMidnight_${run}_05`);
    this.ArmyKillWithDelayedTaunt("midnightsun", "r2", "Left", "Dawn Knight", `GreatbladeMidnight_${run}_06`, true, "The Light Gathers");
    this.ArmyKillShrineBoss("midnightsun", "r3", "Left", "Hollow Solstice", `GreatbladeMidnight_${run}_07`, false);
  }
  RunSolsticeMoon() {
    let run = ++this.solsticeRunCount;
    let runCheckpoint = `GreatbladeSolstice_${run}`;
    this.ResetReusableSyncFiles();
    this.ResetDungeonInstance("solsticemoon", runCheckpoint);
    this.ArmyKillMonster("solsticemoon", "Enter", "Left", "*", `GreatbladeSolstice_${run}_01`);
    this.ArmyKillLunarHazeWithLrTaunt("solsticemoon", "r1", "Left", "Faithless Deer", `GreatbladeSolstice_${run}_02`);
    this.ArmyKillLunarHazeWithLrTaunt("solsticemoon", "r2", "Left", "Shackled Fairy", `GreatbladeSolstice_${run}_03`);
    this.ArmyKillShrineBoss("solsticemoon", "r3", "Left", "Hollow Midnight", `GreatbladeSolstice_${run}_04`, true);
    this.TryCompleteDailyQuest(9303, "Sliver of Moonlight");
  }
  MoveSolstice(checkpoint) {
    switch (Bot.Player.Cell()) {
      case "Enter":
        Bot.Map.Jump("r1", "Left", false);
        break;
      case "r1":
        Bot.Map.Jump("r2", "Left", false);
        break;
      case "r2":
        Bot.Map.Jump("r3", "Left", false);
        break;
      case "r3":
      case "r3a":
        this.RestartSolstice(checkpoint);
        break;
    }
  }
  UseClassPotions() {
    let className = ((Bot.Player.CurrentClass?.Name) ?? "");
    Core.Logger(`Using tonic/elixir for ${className}...`);
    switch (String(className || "").toLowerCase()) {
      case "legion revenant":
        this.UsePotionSet("Sage Tonic", "Potent Malevolence Elixir");
        break;
      case "stonecrusher":
      case "infinity titan":
        this.UsePotionSet("Might Tonic", "Potent Battle Elixir");
        break;
      case "archpaladin":
        this.UsePotionSet("Fate Tonic", "Potent Battle Elixir");
        break;
      case "lord of order":
        this.UsePotionSet("Fate Tonic", "Potent Destruction Elixir");
        break;
      default:
        Core.Logger(`[Potions] No tonic/elixir profile for '${className}' — skipping.`);
        break;
    }
  }
  UsePotionSet(tonic, elixir) {
    this.UsePotionItem(tonic);
    this.UsePotionItem(elixir);
  }
  UsePotionItem(itemName) {
    if (!Core.CheckInventory(itemName)) {
      this.BuyAlchemyPotion(itemName);
    }
    if (!Core.CheckInventory(itemName)) {
      Core.Logger(`[Potions] Failed to get ${itemName}; skipping.`);
      return;
    }
    if (!Bot.Inventory.IsEquipped(itemName)) {
      Bot.Inventory.EquipUsableItem(itemName);
      Bot.Sleep(500);
    }
    Core.UsePotion();
    Bot.Sleep(1000);
  }
  RefreshPotionsIfAurasMissing() {
    if (!this.usePotions) {
      return;
    }
    let hasTonic = ((Bot.Self.HasActiveAura("Sage") || Bot.Self.HasActiveAura("Might")) || Bot.Self.HasActiveAura("Fate"));
    let hasElixir = ((Bot.Self.HasActiveAura("Potent Malevolence Elixir") || Bot.Self.HasActiveAura("Potent Battle Elixir")) || Bot.Self.HasActiveAura("Potent Destruction Elixir"));
    if ((hasTonic && hasElixir)) {
      Core.Logger("[Potions] Potion auras still active. Skipping potion refresh.");
      return;
    }
    Core.Logger("[Potions] Missing potion aura. Refreshing class potions.");
    this.UseClassPotions();
  }
  BuyAlchemyPotion(itemName) {
    const __self = this;
    if (((!(itemName) || String(itemName).trim().length === 0) || Core.CheckInventory(itemName))) {
      if (!(!(itemName) || String(itemName).trim().length === 0)) {
        Core.Logger(`[Potions] Have: ${itemName}`);
      }
      return;
    }
    let shopId = 2036;
    let map = "alchemyacademy";
    let voucher = "Gold Voucher 500k";
    function NeedVoucher(wanted) {
      let missing = Math.Max(0, (wanted - Bot.Inventory.GetQuantity(voucher)));
      if ((missing > 0)) {
        Core.Logger(`[Potions] Buying ${missing}x ${voucher}.`);
        __self.Engine.BuyItem(voucher, shopId, map, missing);
        Bot.Sleep(500);
      }
    }
    function BuyPotion(count) {
      Core.Logger(`[Potions] Buying ${count}x ${itemName}.`);
      __self.Engine.BuyItem(itemName, shopId, map, count, false);
      Bot.Sleep(500);
    }
    switch (itemName) {
      case "Might Tonic":
      case "Sage Tonic":
      case "Fate Tonic":
        if (!this.Engine.Faction("Alchemy", 8)) {
          Core.Logger("[Potions] Alchemy rank 8 required for tonic.");
          return;
        }
        NeedVoucher(2);
        BuyPotion(10);
        break;
      case "Potent Malevolence Elixir":
      case "Potent Battle Elixir":
      case "Potent Destruction Elixir":
        NeedVoucher(4);
        BuyPotion(8);
        break;
      default:
        Core.Logger(`[Potions] Unknown potion: ${itemName}`);
        return;
    }
  }
  RestartSolstice(checkpoint) {
    this.SyncArmy(`${checkpoint}_restart_ready.sync`);
    let target = (Core.PrivateRooms ? `solsticemoon-${Core.PrivateRoomNumber}` : "solsticemoon");
    Core.Logger(`Restarting /${target} with EclipseAscent packet 24946...`);
    Bot.Send.Packet(`%xt%zm%dungeonQueue%24946%${target}%`);
    Bot.Wait.ForMapLoad("solsticemoon");
    Bot.Wait.ForTrue((() => (String(Bot.Player.Cell() || "").toLowerCase() === String("Enter" || "").toLowerCase())), 20);
    this.SyncArmy(`${checkpoint}_restart_done.sync`);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SolsticeMoonTest();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
