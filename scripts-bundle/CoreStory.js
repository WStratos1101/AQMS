// Transpiled by AQMS Roslyn AST Transpiler from CoreStory.cs

var CoreStory = globalThis.CoreStory = class CoreStory {
  constructor() {
    this.CBO_Checked = false;
    this.LegacyQuestID = -1;
    this.LegacyQuestAutoComplete = true;
    this._LegacyQuestStop = false;
    this.PreviousQuestID = 0;
    this.PreviousQuestState = false;
    this.CurrentRequirements = [];
    this.lastQuestID = 0;
    this.TestBot = false;
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(Bot) {
    Core.RunCore();
  }
  __ov_KillQuest_0(QuestID, MapName, MonsterName, GetReward = true, Reward = "All", AutoCompleteQuest = true) {
    if ((!(MapName) || String(MapName).trim().length === 0)) {
      throw __singleton("ArgumentException");
    }
    if ((!(MonsterName) || String(MonsterName).trim().length === 0)) {
      throw __singleton("ArgumentException");
    }
    Core.DebugLogger(this, `Starting KillQuest: QuestID=${QuestID}, Map=${MapName}, Monster=${MonsterName}`);
    let QuestData = Core.InitializeWithRetries((() => Core.EnsureLoad(QuestID)));
    if ((QuestData == null)) {
      Core.DebugLogger(this, `Quest ${QuestID} could not be loaded.`);
      return;
    }
    if (this.QuestProgression(QuestID, GetReward, Reward)) {
      return;
    }
    if ((QuestData.Requirements.length === 0)) {
      Core.DebugLogger(this, `Quest ${QuestID} has no requirements. Nothing to farm.`);
      return;
    }
    (Core.AcceptandCompleteTries = 5);
    let validRequirements = Array.from(((QuestData.Requirements || []).filter((r => ((r != null) && !(!(r.Name) || String(r.Name).trim().length === 0)))) || []).filter((r => !((r.Temp ? Bot.TempInv.Contains(r.Name, r.Quantity) : Core.CheckInventory(r.ID, r.Quantity))))) || []);
    if ((validRequirements.length === 0)) {
      Core.DebugLogger(this, `All quest requirements for Quest ${QuestID} are already satisfied.`);
      return;
    }
    Core.DebugLogger(this, `Accepting quest ${QuestID} and joining map ${MapName}`);
    Core.EnsureAccept(QuestID);
    Core.Join(MapName);
    this.CurrentRequirements.Clear();
    (this.CurrentRequirements.push(...(validRequirements || [])));
    let drops = Array.from(((this.CurrentRequirements || []).filter((r => (!r.Temp && !(!(r.Name) || String(r.Name).trim().length === 0)))) || []).map((r => r.Name)) || []);
    if ((drops.length > 0)) {
      Core.AddDrop(drops);
      Core.DebugLogger(this, `Added drops for quest ${QuestID}: [${(drops || []).join(", ")}]`);
    }
    while ((this.CurrentRequirements.length > 0)) {
      this.CurrentRequirements.RemoveAll((r => (r.Temp ? Bot.TempInv.Contains(r.Name, r.Quantity) : Core.CheckInventory(r.ID, r.Quantity))));
      if ((this.CurrentRequirements.length === 0)) {
        break;
      }
      let itemsToFarm = Array.from(((this.CurrentRequirements || []).map((r => r.Name)) || []).filter((n => !(!(n) || String(n).trim().length === 0))) || []);
      if ((itemsToFarm.length === 0)) {
        break;
      }
      this._MonsterHuntBatch(MapName, MonsterName, itemsToFarm, QuestID);
      if (this.QuestProgression(QuestID, GetReward, Reward, false)) {
        return;
      }
    }
    let farmedItems = Array.from((validRequirements || []).map((r => r.Name)) || []);
    Core.DebugLogger(this, `Attempting to complete quest ${QuestID}`);
    this.TryComplete(QuestData, AutoCompleteQuest);
    Bot.Sleep(1000);
    this.CurrentRequirements.Clear();
    Core.DebugLogger(this, `Finished KillQuest: QuestID=${QuestID}. Items farmed: [${(farmedItems || []).join(", ")}]`);
  }
  __ov_KillQuest_1(QuestID, MapName, MonsterNames, GetReward = true, Reward = "All", AutoCompleteQuest = true) {
    if ((!(MapName) || String(MapName).trim().length === 0)) {
      throw __singleton("ArgumentException");
    }
    if ((((MonsterNames == null) || (MonsterNames.length === 0)) || (MonsterNames || []).every(string.IsNullOrEmpty))) {
      throw __singleton("ArgumentException");
    }
    Core.DebugLogger(this, `Starting KillQuest: QuestID=${QuestID}, Map=${MapName}, Monsters=[${(MonsterNames || []).join(", ")}]`);
    let QuestData = Core.InitializeWithRetries((() => Core.EnsureLoad(QuestID)));
    if ((QuestData == null)) {
      Core.DebugLogger(this, `Quest ${QuestID} could not be loaded.`);
      return;
    }
    if (this.QuestProgression(QuestID, GetReward, Reward)) {
      return;
    }
    if ((QuestData.Requirements.length === 0)) {
      Core.DebugLogger(this, `Quest ${QuestID} has no requirements. Nothing to farm.`);
      return;
    }
    (Core.AcceptandCompleteTries = 5);
    let validRequirements = Array.from(((QuestData.Requirements || []).filter((r => ((r != null) && !(!(r.Name) || String(r.Name).trim().length === 0)))) || []).filter((r => !((r.Temp ? Bot.TempInv.Contains(r.Name, r.Quantity) : Core.CheckInventory(r.ID, r.Quantity))))) || []);
    if ((validRequirements.length === 0)) {
      Core.DebugLogger(this, `All quest requirements for Quest ${QuestID} are already satisfied.`);
      return;
    }
    Core.DebugLogger(this, `Accepting quest ${QuestID} and joining map ${MapName}`);
    Core.EnsureAccept(QuestID);
    Core.Join(MapName);
    let itemToMonster = [];
    let lastMonster = MonsterNames.Last((m => !(!(m) || String(m).trim().length === 0)));
    for (let i = 0; (i < validRequirements.length); i++) {
      let monster = (((i < MonsterNames.length) && !(!(MonsterNames[i]) || String(MonsterNames[i]).trim().length === 0)) ? MonsterNames[i] : lastMonster);
      (itemToMonster[validRequirements[i].Name] = monster);
      Core.Logger(`[${QuestID}] Requirement ${validRequirements[i].Name} mapped to monster ${monster} (index=${i})`);
    }
    this.CurrentRequirements.Clear();
    (this.CurrentRequirements.push(...(validRequirements || [])));
    let drops = Array.from(((this.CurrentRequirements || []).filter((r => (!r.Temp && !(!(r.Name) || String(r.Name).trim().length === 0)))) || []).map((r => r.Name)) || []);
    if ((drops.length > 0)) {
      Core.AddDrop(drops);
      Core.DebugLogger(this, `Added drops: [${(drops || []).join(", ")}]`);
    }
    while ((this.CurrentRequirements || []).some((r => !((r.Temp ? Bot.TempInv.Contains(r.Name, r.Quantity) : Core.CheckInventory(r.ID, r.Quantity)))))) {
      this.CurrentRequirements.RemoveAll((r => (r.Temp ? Bot.TempInv.Contains(r.Name, r.Quantity) : Core.CheckInventory(r.ID, r.Quantity))));
      if ((this.CurrentRequirements.length === 0)) {
        break;
      }
      let monsterGroups = (this.CurrentRequirements || []).filter((r => !(!(r.Name) || String(r.Name).trim().length === 0))).GroupBy((r => itemToMonster[r.Name]));
      for (const group of __iter(monsterGroups)) {
        let monster = group.Key;
        if ((!(monster) || String(monster).trim().length === 0)) {
          Core.DebugLogger(this, "Skipped group with empty monster name.");
          continue;
        }
        let itemsToFarm = Array.from((((group || []).filter((r => !((r.Temp ? Bot.TempInv.Contains(r.Name, r.Quantity) : Core.CheckInventory(r.ID, r.Quantity))))) || []).map((r => r.Name)) || []).filter((n => !(!(n) || String(n).trim().length === 0))) || []);
        if ((itemsToFarm.length === 0)) {
          Core.DebugLogger(this, `No valid items to farm for monster ${monster}, skipping.`);
          continue;
        }
        this._MonsterHuntBatch(MapName, monster, itemsToFarm, QuestID);
      }
    }
    Core.DebugLogger(this, `Attempting to complete quest ${QuestID}`);
    this.TryComplete(QuestData, AutoCompleteQuest);
    Bot.Sleep(200);
    this.CurrentRequirements.Clear();
    Core.DebugLogger(this, `Finished KillQuest: QuestID=${QuestID}. Items farmed: [${((validRequirements || []).map((r => r.Name)) || []).join(", ")}]`);
  }
  KillQuest(...__a) {
    const __n = __a.length;
    if (__n >= 3 && __n <= 6 && typeof __a[0] === "number") return this.__ov_KillQuest_0(...__a);
    if (__n >= 3 && __n <= 6 && typeof __a[0] === "number") return this.__ov_KillQuest_1(...__a);
    if (__n >= 3 && __n <= 6) return this.__ov_KillQuest_0(...__a);
    if (__n >= 3 && __n <= 6) return this.__ov_KillQuest_1(...__a);
    return this.__ov_KillQuest_0(...__a);
  }
  _MonsterHuntBatch(map, monster, itemNames, Qid) {
    if ((!(map) || String(map).trim().length === 0)) {
      Bot.Log("Map is null or empty");
      return;
    }
    if ((!(monster) || String(monster).trim().length === 0)) {
      Bot.Log("Monster name is null or empty");
      return;
    }
    if (((itemNames == null) || (itemNames.length === 0))) {
      Bot.Log("itemNames list is empty");
      return;
    }
    if (((Bot.Map?.Name) !== map)) {
      Core.Join(map);
      Bot.Wait.ForMapLoad(map);
    }
    let neededItems = Array.from((((this.CurrentRequirements ?? [])) || []).filter((r => (((r != null) && (itemNames || []).includes(r.Name)) && !((r.Temp ? Bot.TempInv.Contains(r.Name, r.Quantity) : Core.CheckInventory(r.ID, r.Quantity)))))) || []);
    if ((neededItems.length === 0)) {
      Core.Logger(`All requested items for "${monster}" are already satisfied: [${(itemNames || []).join(", ")}]`, "_MonsterHuntBatch");
      return;
    }
    Core.Logger(`Farming monster "${monster}" for items: [${((neededItems || []).map((r => `${(r?.Name)} x${(r?.Quantity)}`)) || []).join(", ")}]`, "_MonsterHuntBatch");
    while (!Bot.ShouldStop()) {
      (neededItems = Array.from((((this.CurrentRequirements ?? [])) || []).filter((r => (((r != null) && (itemNames || []).includes(r.Name)) && !((r.Temp ? Bot.TempInv.Contains(r.Name, r.Quantity) : Core.CheckInventory(r.ID, r.Quantity)))))) || []));
      if (((neededItems.length === 0) || this.QuestProgression(Qid))) {
        break;
      }
      let targetCellGroup = ((__c => __c == null ? null : (((__c || []).filter((m => ((m != null) && (m.Name.FormatForCompare() === monster.FormatForCompare())))).GroupBy((m => m.Cell)).OrderByDescending((g => (g || []).length)) || [])[0] ?? null))(Bot.Monsters.MapMonsters));
      let targetCell = ((targetCellGroup?.Key) ?? "Enter");
      let currentCell = (Bot.Player?.Cell);
      if (!(String(currentCell || "").toLowerCase() === String(targetCell || "").toLowerCase())) {
        Core.DebugLogger(this, `Jumping to cell '${targetCell}' with ${(((__c => __c == null ? null : (__c || []).length)(targetCellGroup)) ?? 0)} ${monster}s`, "_MonsterHuntBatch");
        let mapApi = Bot.Map;
        if (!(String((mapApi?.Name) || "").toLowerCase() === String(map || "").toLowerCase())) {
          Core.Join(map);
          Bot.Wait.ForMapLoad(map);
          (mapApi = Bot.Map);
        }
        if (!(String((Bot.Player?.Cell) || "").toLowerCase() === String(targetCell || "").toLowerCase())) {
          ((__c => __c == null ? null : __c.Jump(targetCell, "Left", false))(mapApi));
          Bot.Wait.ForCellChange(targetCell);
          ((__c => __c == null ? null : __c.SetSpawnPoint())(Bot.Player));
        }
      }
      let isAlive = ((Bot.Player?.Alive) ?? false);
      if (!isAlive) {
        Bot.Wait.ForTrue((() => ((Bot.Player?.Alive) ?? false)), 20);
        continue;
      }
      for (const M of __iter((((__c => __c == null ? null : (__c || []).filter((m => ((m != null) && (m.Name.FormatForCompare() === monster.FormatForCompare())))))(Bot.Monsters.CurrentAvailableMonsters)) ?? Enumerable.Empty()))) {
        if (((M == null) || (M.HP <= 0))) {
          continue;
        }
        while ((!Bot.ShouldStop() && (((neededItems.length > 0) || !this.QuestProgression(Qid))))) {
          let hasTarget = ((Bot.Player?.HasTarget) ?? false);
          let targetHP = (((__c => __c == null ? null : (__c.Target?.HP))(Bot.Player)) ?? 0);
          let innerMap = Bot.Map;
          if (!(String((innerMap?.Name) || "").toLowerCase() === String(map || "").toLowerCase())) {
            Core.Join(map);
            Bot.Wait.ForMapLoad(map);
            (innerMap = Bot.Map);
          }
          if (!(String((Bot.Player?.Cell) || "").toLowerCase() === String(targetCell || "").toLowerCase())) {
            ((__c => __c == null ? null : __c.Jump(targetCell, "Left", false))(innerMap));
            Bot.Wait.ForCellChange(targetCell);
            ((__c => __c == null ? null : __c.SetSpawnPoint())(Bot.Player));
          }
          Core.CanWeAggro();
          if ((!Bot.Player.HasTarget || ((M != null) && (((__c => __c == null ? null : (__c.Target?.MapID))(Bot.Player)) !== M.MapID)))) {
            Bot.Combat.Attack(M.MapID);
          }
          Bot.Sleep(500);
          if ((!Bot.Player.HasTarget || (((__c => __c == null ? null : (__c.Target?.HP))(Bot.Player)) <= 0))) {
            break;
          }
          let names = Array.from(((neededItems || []).filter((r => (r != null))) || []).map((r => r.Name)) || []);
          if (((names.length > 0) && (Bot.Drops.CurrentDrops || []).some((d => ((d != null) && (names || []).includes(d)))))) {
            Bot.Drops.Pickup(names);
          }
          (neededItems = Array.from((((this.CurrentRequirements ?? Enumerable.Empty())) || []).filter((r => (((r != null) && (itemNames || []).includes(r.Name)) && !((r.Temp ? Bot.TempInv.Contains(r.Name, r.Quantity) : Core.CheckInventory(r.ID, r.Quantity)))))) || []));
        }
      }
      if ((this.CurrentRequirements != null)) {
        reqs.RemoveAll((r => (((r != null) && (itemNames || []).includes(r.Name)) && ((r.Temp ? Bot.TempInv.Contains(r.Name, r.Quantity) : Core.CheckInventory(r.ID, r.Quantity))))));
      }
    }
  }
  __ov_MapItemQuest_0(QuestID, MapName, MapItemID, Amount = 1, GetReward = true, Reward = "All", AutoCompleteQuest = true) {
    let QuestData = Core.InitializeWithRetries((() => Core.EnsureLoad(QuestID)));
    if ((QuestData == null)) {
      Core.Logger(`Quest with ID ${QuestID} not found`);
      return;
    }
    if (this.QuestProgression(QuestID, GetReward, Reward)) {
      return;
    }
    if ((Bot.Map.Name() !== MapName)) {
      Core.Join(MapName);
    }
    Core.EnsureAccept(QuestID);
    Core.GetMapItem(MapItemID, Amount, MapName);
    this.TryComplete(QuestData, AutoCompleteQuest);
  }
  __ov_MapItemQuest_1(QuestID, MapName, MapItemIDs, Amount = 1, GetReward = true, Reward = "All", AutoCompleteQuest = true) {
    let QuestData = Core.InitializeWithRetries((() => Core.EnsureLoad(QuestID)));
    if ((QuestData == null)) {
      Core.Logger(`Quest with ID ${QuestID} not found`);
      return;
    }
    if (this.QuestProgression(QuestID, GetReward, Reward)) {
      return;
    }
    Core.EnsureAccept(QuestID);
    let itemsToGrab = Array.from(((MapItemIDs || []).filter((id => !Bot.TempInv.Contains(id, Amount))) || []).map((id => [id, Amount])) || []);
    if ((itemsToGrab.length > 0)) {
      Core.Logger(`Grabbing items from map ${MapName}: ${((itemsToGrab || []).map((i => `${i.ItemID} x${i.Quantity}`)) || []).join(", ")}`);
      Core.GetMapItems(itemsToGrab, MapName);
    }
    this.TryComplete(QuestData, AutoCompleteQuest);
  }
  __ov_MapItemQuest_2(QuestID, MapItems, GetReward = true, Reward = "All", AutoCompleteQuest = true) {
    let QuestData = Core.InitializeWithRetries((() => Core.EnsureLoad(QuestID)));
    if ((QuestData == null)) {
      Core.Logger(`Quest with ID ${QuestID} not found`);
      return;
    }
    if (this.QuestProgression(QuestID, GetReward, Reward)) {
      return;
    }
    Core.EnsureAccept(QuestID);
    let itemsGroupedByMap = (MapItems || []).filter((mi => !Bot.TempInv.Contains(mi.MapItemID, mi.Amount))).GroupBy((mi => mi.MapName));
    for (const group of __iter(itemsGroupedByMap)) {
      let map = group.Key;
      let itemsToGrab = Array.from((group || []).map((mi => [mi.MapItemID, mi.Amount])) || []);
      if ((itemsToGrab.length > 0)) {
        Core.Logger(`Grabbing items from map ${map}: ${((itemsToGrab || []).map((i => `${i.ItemID} x${i.Quantity}`)) || []).join(", ")}`);
        Core.Join(map);
        Core.GetMapItems(itemsToGrab, map);
      }
    }
    this.TryComplete(QuestData, AutoCompleteQuest);
  }
  MapItemQuest(...__a) {
    const __n = __a.length;
    if (__n >= 2 && __n <= 5 && typeof __a[0] === "number") return this.__ov_MapItemQuest_2(...__a);
    if (__n >= 3 && __n <= 7 && typeof __a[0] === "number") return this.__ov_MapItemQuest_0(...__a);
    if (__n >= 3 && __n <= 7 && typeof __a[0] === "number") return this.__ov_MapItemQuest_1(...__a);
    if (__n >= 2 && __n <= 5) return this.__ov_MapItemQuest_2(...__a);
    if (__n >= 3 && __n <= 7) return this.__ov_MapItemQuest_0(...__a);
    if (__n >= 3 && __n <= 7) return this.__ov_MapItemQuest_1(...__a);
    return this.__ov_MapItemQuest_0(...__a);
  }
  BuyQuest(QuestID, MapName, ShopID, ItemName, Amount = 1, GetReward = true, Reward = "All", AutoCompleteQuest = true) {
    let QuestData = Core.InitializeWithRetries((() => Core.EnsureLoad(QuestID)));
    if ((QuestData == null)) {
      Core.Logger(`Quest with ID ${QuestID} not found`);
      return;
    }
    if (this.QuestProgression(QuestID, GetReward, Reward)) {
      return;
    }
    Core.EnsureAccept(QuestID);
    Core.BuyItem(MapName, ShopID, ItemName, Amount);
    this.TryComplete(QuestData, AutoCompleteQuest);
  }
  ChainQuest(QuestID, GetReward = true, Reward = "All", AutoCompleteQuest = true) {
    let QuestData = Core.InitializeWithRetries((() => Core.EnsureLoad(QuestID)));
    if ((QuestData == null)) {
      Core.Logger(`Quest with ID ${QuestID} not found`);
      return;
    }
    if (this.QuestProgression(QuestID, GetReward, Reward)) {
      return;
    }
    this.TryComplete(QuestData, AutoCompleteQuest);
  }
  QuestComplete(questID) {
    return this.TryComplete(Core.InitializeWithRetries((() => Core.EnsureLoad(questID)), 20), true);
  }
  TryComplete(QuestData, autoCompleteQuest) {
    if ((QuestData == null)) {
      Core.Logger("QuestData is null, cannot complete quest");
      return;
    }
    let questData = Core.InitializeWithRetries((() => Core.EnsureLoad(QuestData.ID)));
    if ((questData == null)) {
      Core.Logger(`Quest with ID ${QuestData.ID} not found`);
      return;
    }
    let missingItems = Array.from(((questData.Requirements.Concat(questData.AcceptRequirements) || []).filter((x => ((x != null) && !Core.CheckInventory(x.ID, x.Quantity)))) || []).map((x => { let have = (x.Temp ? Bot.TempInv.GetQuantity(x.ID) : Bot.Inventory.GetQuantity(x.Name)); return `${x.Name}[${x.ID}] x${x.Quantity} (have ${have})`;  })) || []);
    if ((missingItems.length > 0)) {
      Core.Logger(`Missing items for quest [${questData.ID}] "${questData.Name}": ${(missingItems || []).join(", ")}`, "QuestProgression");
      return;
    }
    Core.Sleep();
    Core.EnsureAccept(questData.ID);
    Core.EnsureComplete(questData.ID);
    Bot.Wait.ForQuestComplete(questData.ID);
    if ((questData.Rewards != null)) {
      for (const reward of __iter(Array.from((questData.Rewards || []).map((r => r.Name)) || []))) {
        Bot.Wait.ForPickup(reward);
      }
    }
    Core.Logger(`Completed Quest: [${questData.ID}] - "${questData.Name}"`, "QuestProgression");
    Core.Sleep();
  }
  QuestProgression(QuestID, GetReward = true, Reward = "All", Log = true) {
    let testBot = null;
    if ((QuestID <= 0)) {
      return false;
    }
    if ((this.PreviousQuestID === QuestID)) {
      return this.PreviousQuestState;
    }
    (this.PreviousQuestID = QuestID);
    if (!this.CBO_Checked) {
      if (Core.CBOBool("BCO_Story_TestBot", null)) {
        (this.TestBot = testBot);
      }
      (this.CBO_Checked = true);
    }
    let questData = Core.InitializeWithRetries((() => Core.EnsureLoad(QuestID)));
    if ((questData == null)) {
      Core.Logger(`Quest with ID ${QuestID} not found`);
      return true;
    }
    let attempts = 0;
    while (!Bot.Quests.IsUnlocked(QuestID)) {
      Core.Sleep(1000);
      let currentValue = ((questData.Slot > 0) ? Bot.Flash.CallGameFunction("world.getQuestValue", questData.Slot) : 0);
      if (((attempts === 0) || ((attempts % 3) === 0))) {
        Core.Logger(`Progress check: Slot ${questData.Slot} | Current ${currentValue} / Target ${(questData.Value - 1)}`, "QuestProgression");
      }
      let prevQuest = ((__c => __c == null ? null : (((__c || []).filter((q => ((q.Slot === questData.Slot) && (q.Value < questData.Value)))).OrderByDescending((q => q.Value)) || [])[0] ?? null))(Bot.Quests.Tree));
      if ((prevQuest != null)) {
        let prevReqs = Array.from((((prevQuest.Requirements ?? Enumerable.Empty())).Concat((prevQuest.AcceptRequirements ?? Enumerable.Empty())) || []).map((req => req.Name)) || []);
        if (((prevReqs.length > 0) && Core.CheckInventory(prevReqs))) {
          Core.Logger(`Attempting recovery via re-completing previous quest: [${prevQuest.ID}] "${prevQuest.Name}"`, "QuestProgression");
          this.TryComplete(prevQuest, true);
          (attempts = 0);
          continue;
        }
        let missingReqs = Array.from((prevReqs || []).filter((req => !Core.CheckInventory(req))) || []);
        if ((missingReqs.length > 0)) {
          Bot.Log(`Missing [${(missingReqs || []).join(", ")}] to accept ${questData.Name} [${questData.ID}]`);
          (attempts = 5);
        }
      }
      attempts++;
      if ((attempts >= 5)) {
        Core.Logger(`Quest [${QuestID}] "${questData.Name}" still not unlocked after retries. Relogging...`, "QuestProgression");
        Core.Relogin("Quest progression recovery failed, relogging.");
        (attempts = 0);
      }
    }
    if ((Core.isCompletedBefore(QuestID) && ((!this.TestBot || questData.Once)))) {
      if (Log) {
        if (this.TestBot) {
          Core.Logger(`Skipped (Once = true): [${QuestID}] - "${questData.Name}"`);
        } else {
          Core.Logger(`Already Completed: [${QuestID}] - "${questData.Name}"`);
        }
      }
      (this.PreviousQuestState = true);
      return true;
    }
    if (GetReward) {
      if ((Reward !== "All")) {
        if (Core.CheckInventory(Reward)) {
          Core.Logger(`Already have reward "${Reward}", skipping quest.`);
          (this.PreviousQuestState = true);
          return true;
        }
        Core.AddDrop(Reward);
      } else {
        Core.AddDrop(Core.QuestRewards(QuestID));
      }
    }
    Core.Logger(`Doing Quest: [${QuestID}] - "${questData.Name}"`);
    (this.PreviousQuestState = false);
    return false;
  }
  LegacyQuestManager(questLogic, questIDs) {
    const __self = this;
    let questData = Core.InitializeWithRetries((() => Core.EnsureLoad(questIDs)));
    let whereToGet = [];
    if (((questData == null) || (questData.length === 0))) {
      Core.Logger("No quests found, cannot run LegacyQuestManager", true);
      return;
    }
    Core.DebugLogger(this, "-------------\t");
    for (const quest of __iter(questData)) {
      let desiredQuestReward = Array.from((quest.Rewards || []).filter((r => (questData || []).some((q => (q.AcceptRequirements || []).some((a => ((a.ID === r.ID) || (a.Name === r.Name)))))))) || []);
      let requiredQuestID = ((questData.Find((q => (q.Rewards || []).some((r => ((quest.AcceptRequirements != null) && (quest.AcceptRequirements || []).some((a => ((a.ID === r.ID) || (a.Name === r.Name)))))))))?.ID) ?? 0);
      let requiredQuestReward = ((__c => __c == null ? null : ((__c => __c == null ? null : Array.from(__c || []))((__c || []).filter((r => (questData || []).some((q => (q.Rewards || []).some((a => ((a.ID === r.ID) || (a.Name === r.Name)))))))))))(quest.AcceptRequirements));
      Core.DebugLogger(this, `${quest.ID}		`);
      Core.DebugLogger(this, `${(((desiredQuestReward || [])[0] ?? null)?.Name)}	`);
      Core.DebugLogger(this, `${requiredQuestID}		`);
      Core.DebugLogger(this, `${((__c => __c == null ? null : (((__c || [])[0] ?? null)?.Name))(requiredQuestReward))}	`);
      Core.DebugLogger(this, "-------------\t");
      if ((((requiredQuestReward?.Count) === 0) && ((quest.AcceptRequirements?.Count) > 0))) {
        Core.Logger((("The managed failed to find the location of \u0022" + ((quest.AcceptRequirements || []).map((a => a.Name)) || []).join("\u0022 \u002B \u0022")) + `" for Quest ID ${quest.ID}, is the function missing a Quest ID?`), true);
        return;
      }
      (whereToGet.push([]));
    }
    if (((whereToGet || []).every((x => (x.desiredQuestReward.length === 0))) || (whereToGet || []).every((x => ((x.requiredQuestReward?.Count) === 0))))) {
      let ids = ((questData != null) ? ((questData || []).map((q => q.ID)) || []).join(", ") : "");
      Core.Logger((`None of the Quest IDs filled in (${ids}) are supposed to be used in the LegacyQuestManager, ` + "please report to the bot makers that they must make this story line in the normal way."));
      return;
    }
    let finalItemQuest = whereToGet.Find((x => (x.desiredQuestReward.length === 0)));
    if (((finalItemQuest == null) || (finalItemQuest.desiredQuestID <= 0))) {
      Core.Logger("Could not find the Quest ID of the last quest in the item chain");
      return;
    }
    Core.Logger(`Final quest in Legacy Quest Chain: [${finalItemQuest.desiredQuestID}] "${Core.EnsureLoad(finalItemQuest.desiredQuestID).Name}"`);
    runQuest(finalItemQuest.desiredQuestID);
    for (const l of __iter(whereToGet)) {
      if ((l.requiredQuestReward != null)) {
        Core.ToBank(Array.from((l.requiredQuestReward || []).map((i => i.ID)) || []));
      }
    }
    function runQuest(questID) {
      let runQuestData = whereToGet.Find((d => (d.desiredQuestID === questID)));
      if ((runQuestData == null)) {
        Core.Logger("runQuestData is NULL");
        return;
      }
      let questData = Core.InitializeWithRetries((() => Core.EnsureLoad(questID)));
      if ((questData == null)) {
        Core.Logger(`Quest with ID ${questID} not found`);
        return;
      }
      let requiredReward = Array.from((runQuestData.requiredQuestReward || []).map((i => i.ID)) || []);
      if (((runQuestData.desiredQuestReward.length === 0) && (questID !== finalItemQuest.desiredQuestID))) {
        if (!Core.CheckInventory(requiredReward)) {
          runQuest(runQuestData.requiredQuestID);
        }
        return;
      }
      let desiredReward = Array.from((runQuestData.desiredQuestReward || []).map((i => i.ID)) || []);
      if (((questID !== finalItemQuest.desiredQuestID) ? Core.CheckInventory(desiredReward) : Core.CheckInventory(Array.from((Core.EnsureLoad(finalItemQuest.desiredQuestID).Rewards || []).map((x => x.ID)) || [])))) {
        Core.Logger(`Already Completed: [${questID}] - "${questData.Name}"`, "QuestProgression");
        return;
      }
      if (!Core.CheckInventory(requiredReward)) {
        runQuest(runQuestData.requiredQuestID);
      }
      if (__self._LegacyQuestStop) {
        return;
      }
      Core.Logger(`Doing Quest: [${questID}] - "${questData.Name}"`, "QuestProgression");
      Core.EnsureAccept(questID);
      Core.AddDrop(desiredReward);
      (__self.LegacyQuestID = questID);
      questLogic();
      __self.TryComplete(questData, __self.LegacyQuestAutoComplete);
      for (const i of __iter(desiredReward)) {
        Bot.Wait.ForPickup(i);
      }
      if ((questID === finalItemQuest.desiredQuestID)) {
        Bot.Drops.Pickup(Array.from((Core.EnsureLoad(finalItemQuest.desiredQuestID).Rewards || []).map((x => x.ID)) || []));
      }
      (__self.LegacyQuestAutoComplete = true);
    }
  }
  LegacyQuestStop() {
    return (this._LegacyQuestStop = true);
  }
  PreLoad(_this, caller = "") {
    let questID = null;
    let QuestIDs = [];
    let ScriptSlice = Core.CompiledScript();
    if (((ScriptSlice == null) || (ScriptSlice.length === 0))) {
      Core.Logger("PreLoad failed, cannot read Compiled Script. You might not be on the latest version of Skua");
      return;
    }
    if (((_this == null) || (!(caller) || String(caller).trim().length === 0))) {
      Core.Logger("PreLoad failed: calling class or method could not be identified.");
      return;
    }
    let className = _this.GetType().Name;
    let classStartIndex = Array.FindIndex(ScriptSlice, (line => (((__c => __c == null ? null : (__c || []).includes(`class ${className}`))(line)) === true)));
    if ((classStartIndex < 0)) {
      let visited = [];
      let pending = __singleton("Queue");
      pending.Enqueue(Bot.Manager.LoadedScript);
      while ((!Bot.ShouldStop() && (pending.length > 0))) {
        let sourcePath = Path.GetFullPath(pending.Dequeue());
        if ((!(visited.push(sourcePath)) || !File.Exists(sourcePath))) {
          continue;
        }
        let source = File.ReadAllLines(sourcePath);
        (classStartIndex = Array.FindIndex(source, (line => (line || []).includes(`class ${className}`))));
        if ((classStartIndex >= 0)) {
          (ScriptSlice = source);
          break;
        }
        for (const line of __iter(source)) {
          let parts = String(String(line || "").trim() || "").split([" ", "\t"]);
          if (((parts.length !== 2) || (parts[0] !== "//cs_include"))) {
            continue;
          }
          let includePath = String(parts[1] || "").replaceAll("\\", "/");
          let localPath = Path.Combine(ClientFileSources.SkuaScriptsDIR, String(includePath || "").replaceAll("Scripts/", ""));
          if (File.Exists(localPath)) {
            pending.Enqueue(localPath);
          } else {
            pending.Enqueue(includePath);
          }
        }
      }
    }
    if ((classStartIndex < 0)) {
      Core.Logger(`PreLoad failed: could not find class ${className} in the script or its includes.`);
      return;
    }
    let methodStartIndex = -1;
    for (let i = (classStartIndex + 1); (i < ScriptSlice.length); i++) {
      let line = (ScriptSlice[i] ?? "");
      let trimmedLine = line.TrimStart();
      if (((((((String(trimmedLine || "").toLowerCase().startsWith(String("public " || "").toLowerCase()) || String(trimmedLine || "").toLowerCase().startsWith(String("private " || "").toLowerCase())) || String(trimmedLine || "").toLowerCase().startsWith(String("protected " || "").toLowerCase())) || String(trimmedLine || "").toLowerCase().startsWith(String("internal " || "").toLowerCase()))) && (trimmedLine || []).includes(caller)) && (trimmedLine || []).includes("("))) {
        (methodStartIndex = i);
        break;
      }
    }
    if ((methodStartIndex < 0)) {
      Core.Logger(`PreLoad failed: could not find method ${caller} in class ${className}.`);
      return;
    }
    let methodLine = (ScriptSlice[methodStartIndex] ?? "");
    let methodIndentCount = (methodLine.length - methodLine.TrimStart().length);
    let methodIndent = ({});
    let methodBodyStartIndex = -1;
    for (let i = methodStartIndex; (i < ScriptSlice.length); i++) {
      if ((((ScriptSlice[i] ?? "")) || []).includes("{")) {
        (methodBodyStartIndex = i);
        break;
      }
      if (((i > methodStartIndex) && !String(((ScriptSlice[i] ?? "")).TrimStart() || "").toLowerCase().startsWith(String("[" || "").toLowerCase()))) {
        let candidate = ((ScriptSlice[i] ?? "")).TrimStart();
        if ((((String(candidate || "").toLowerCase().startsWith(String("public " || "").toLowerCase()) || String(candidate || "").toLowerCase().startsWith(String("private " || "").toLowerCase())) || String(candidate || "").toLowerCase().startsWith(String("protected " || "").toLowerCase())) || String(candidate || "").toLowerCase().startsWith(String("internal " || "").toLowerCase()))) {
          break;
        }
      }
    }
    if ((methodBodyStartIndex < 0)) {
      Core.Logger(`PreLoad failed: could not find the opening brace for method ${caller}.`);
      return;
    }
    let methodEndIndex = -1;
    for (let i = (methodBodyStartIndex + 1); (i < ScriptSlice.length); i++) {
      let line = (ScriptSlice[i] ?? "");
      if (((String(line || "").trim() === "}") && ((line.length - line.TrimStart().length) === methodIndentCount))) {
        (methodEndIndex = i);
        break;
      }
    }
    if ((methodEndIndex < methodBodyStartIndex)) {
      Core.Logger(`PreLoad failed: could not find the closing brace for method ${caller}.`);
      return;
    }
    let SearchParam = ["Story.KillQuest", "Story.MapItemQuest", "Story.BuyQuest", "Story.ChainQuest", "Story.QuestProgression", "Core.EnsureAccept", "Core.EnsureComplete", "Core.EnsureCompleteChoose", "Core.ChainComplete"];
    for (let i = methodStartIndex; (i <= methodEndIndex); i++) {
      let line = (ScriptSlice[i] ?? "");
      if (!(line || []).some(char.IsDigit)) {
        continue;
      }
      let editedLine = String(String(String(String(String(line || "").replaceAll(" ", "") || "").replaceAll("!", "") || "").replaceAll("(", "") || "").replaceAll("if", "") || "").replaceAll("else", "");
      if (!(SearchParam || []).some((parameter => String(editedLine || "").toLowerCase().startsWith(String(parameter || "").toLowerCase())))) {
        continue;
      }
      let digits = ({});
      if (!int.TryParse(digits, null)) {
        continue;
      }
      if ((!(QuestIDs || []).includes(questID) && !Bot.Quests.Tree.Exists((quest => (quest.ID === questID))))) {
        (QuestIDs.push(questID));
      }
    }
    if ((((QuestIDs.length + Bot.Quests.Tree.length) > Core.LoadedQuestLimit) && (QuestIDs.length < Core.LoadedQuestLimit))) {
      Bot.Flash.SetGameObject("world.questTree", __singleton("ExpandoObject"));
    } else {
      if ((QuestIDs.length > ((Core.LoadedQuestLimit - Bot.Quests.Tree.length)))) {
        Core.Logger(`Found ${QuestIDs.length} Quests, this exceeds the max amount of loaded quests (${Core.LoadedQuestLimit}). No quests will be loaded.`);
        return;
      }
    }
    Core.Logger(`Loading ${QuestIDs.length} Quests.`);
    if ((QuestIDs.length > 30)) {
      let estimatedTime = (((QuestIDs.length / 30)) * 1.6);
      Core.Logger(`Estimated Loading Time: ${Math.Ceiling(estimatedTime)}s`);
    }
    for (let i = 0; (i < QuestIDs.length); (i += 30)) {
      let end = Math.Min((i + 30), QuestIDs.length);
      Bot.Quests.Load(Array.from(QuestIDs.GetRange(i, (end - i)) || []));
      Core.Sleep(1500);
    }
  }
  _SmartKill(map, monster, iterations = 20) {
    if ((monster == null)) {
      Core.Logger("ERROR: monster is null, please report", true);
      return;
    }
    let repeat = true;
    for (let j = 0; (j < iterations); j++) {
      if ((this.CurrentRequirements.length === 0)) {
        break;
      }
      if ((this.CurrentRequirements.length === 1)) {
        if (this._RepeatCheck(repeat, 0)) {
          break;
        }
        this._MonsterHunt(map, repeat, monster, this.CurrentRequirements[0].Name, this.CurrentRequirements[0].Quantity, this.CurrentRequirements[0].Temp, 0);
        break;
      } else {
        for (let i = (this.CurrentRequirements.length - 1); (i >= 0); i--) {
          if (((j === 0) && Core.CheckInventory(this.CurrentRequirements[i].ID, this.CurrentRequirements[i].Quantity))) {
            this.CurrentRequirements.RemoveAt(i);
            continue;
          }
          if (((j !== 0) && Core.CheckInventory(this.CurrentRequirements[i].ID, this.CurrentRequirements[i].Quantity))) {
            if (this._RepeatCheck(repeat, i)) {
              break;
            }
            this._MonsterHunt(map, repeat, monster, this.CurrentRequirements[i].Name, this.CurrentRequirements[i].Quantity, this.CurrentRequirements[i].Temp, i);
            break;
          }
        }
      }
      if (!repeat) {
        break;
      }
      let targetMonster = Core.InitializeWithRetries((() => Bot.Monsters.MapMonsters.Find((x => (x.Name.FormatForCompare() === monster.FormatForCompare())))));
      if ((targetMonster == null)) {
        Core.Logger(`Monster "${monster}" not found on the map "${Bot.Map.Name()}" after ${j} iterations`, true);
        return;
      }
      if ((Bot.Map.Name() !== map)) {
        Core.Join(map);
        Bot.Wait.ForMapLoad(map);
      }
      Bot.Combat.Hunt(monster);
      Bot.Drops.Pickup(Array.from(((this.CurrentRequirements || []).filter((item => !item.Temp)) || []).map((item => item.Name)) || []));
      Core.Sleep();
    }
  }
  _MonsterHunt(map, shouldRepeat, monster, itemName, quantity, isTemp, index) {
    if (((itemName == null) || (((itemName != null) && ((isTemp ? Bot.TempInv.Contains(itemName, quantity) : Core.CheckInventory(itemName, quantity))))))) {
      this.CurrentRequirements.RemoveAt(index);
      (shouldRepeat = false);
      return;
    }
    let targetMonster = Core.InitializeWithRetries((() => Bot.Monsters.MapMonsters.Find((x => ((x != null) && (x.Name.FormatForCompare() === monster.FormatForCompare()))))));
    if ((targetMonster == null)) {
      Core.Logger(`Monster "${monster}" not found on the map "${Bot.Map.Name()}" for "${itemName}", Its Probably been renamed, please report this Missing monster to @Tato2 or @bogalj on Discord`, `Missing Monster`, true);
      (shouldRepeat = false);
      return;
    }
    Core.Logger(`Hunting "${monster}" for "${itemName}" x${quantity}`, "_MonsterHunt");
    while ((!Bot.ShouldStop() && !((isTemp ? Bot.TempInv.Contains(itemName, quantity) : Core.CheckInventory(itemName, quantity))))) {
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        continue;
      }
      if ((Bot.Map.Name() !== map)) {
        Core.Join(map);
        Bot.Wait.ForMapLoad(map);
      }
      if (((Bot.Player.Cell() != null) && (Bot.Player.Cell() !== (targetMonster?.Cell)))) {
        let cellToJump = ((targetMonster?.Cell) ?? "Enter");
        Core.Jump(cellToJump, "Left");
        Bot.Wait.ForCellChange(cellToJump);
      }
      if (!Bot.Player.HasTarget) {
        Bot.Combat.Attack(targetMonster.Name);
      }
      if ((isTemp ? Bot.TempInv.Contains(itemName, quantity) : Core.CheckInventory(itemName, quantity))) {
        break;
      }
      if ((Bot.Player.HasTarget && ((Bot.Player.Target?.HP) <= 0))) {
        continue;
      }
      Core.Sleep();
    }
    if (!isTemp) {
      Bot.Wait.ForPickup(itemName);
    }
    this.CurrentRequirements.RemoveAt(index);
    (shouldRepeat = false);
  }
  _RepeatCheck(shouldRepeat, index) {
    if (Core.CheckInventory(this.CurrentRequirements[index].Name, this.CurrentRequirements[index].Quantity)) {
      this.CurrentRequirements.RemoveAt(index);
      (shouldRepeat = false);
      return true;
    }
    return false;
  }
  _AddRequirement(questID) {
    if (((questID > 0) && (questID !== this.lastQuestID))) {
      (this.lastQuestID = questID);
      let quest = Core.InitializeWithRetries((() => Core.EnsureLoad(questID)));
      let reqItems = [];
      ((__c => __c == null ? null : (__c.AcceptRequirements || []).forEach((item => (reqItems.push(item.Name)))))(quest));
      ((__c => __c == null ? null : (__c.Requirements || []).forEach((item => { if (!(((this.CurrentRequirements || []).filter((i => (i.Name === item.Name))) || []).length > 0)) {   if (!item.Temp) {     (reqItems.push(item.Name));   }   (this.CurrentRequirements.push(item)); }  })))(quest));
      Core.AddDrop(Array.from(reqItems || []));
    }
  }
};

var LegacyQuestObject = globalThis.LegacyQuestObject = class LegacyQuestObject {
  constructor() {
  }
  get desiredQuestID() { return this.__p_desiredQuestID ?? 0; }
  set desiredQuestID(v) { this.__p_desiredQuestID = v; }
  get desiredQuestReward() { return this.__p_desiredQuestReward ?? []; }
  set desiredQuestReward(v) { this.__p_desiredQuestReward = v; }
  get requiredQuestID() { return this.__p_requiredQuestID ?? 0; }
  set requiredQuestID(v) { this.__p_requiredQuestID = v; }
  get requiredQuestReward() { return this.__p_requiredQuestReward ?? []; }
  set requiredQuestReward(v) { this.__p_requiredQuestReward = v; }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreStory();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
