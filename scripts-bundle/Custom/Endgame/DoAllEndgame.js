// Transpiled by AQMS Roslyn AST Transpiler from Custom/Endgame/DoAllEndgame.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var MemberMode = globalThis.MemberMode = { Auto: 0, NonMember: 1, Member: 2 };
var DoAllEndgame = globalThis.DoAllEndgame = class DoAllEndgame {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "DoAllEndgame";
    this.Options = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), CoreBots.Instance.SkipOptions];
    this.RoomSyncFile = "room.sync";
    this.StaleThresholdSecs = 600;
    this.RoomStaleSecs = 86400;
    this.TargetStaleSecs = 45;
    this.TargetHeartbeatSecs = 10;
    this.ProgressHeartbeatSecs = 30;
    this._compiledCache = ({});
    this._lastEnhancedSignature = "";
    this._lockedPrivateRoom = 0;
    this.Bot = Bot;
    this.Core = Core;
  }
  get _adv() { return __singleton("CoreAdvanced"); }
  set _adv(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get SyncDir() { return this.__p_SyncDir ?? ""; }
  set SyncDir(v) { this.__p_SyncDir = v; }
  get ScriptsDir() { return Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData), "MacSkua", "Scripts"); }
  set ScriptsDir(_v) {}
  ScriptMain(bot) {
    Core.SetOptions(true);
    try {
      this.RunAll();
    } catch (_err) {
    } finally {
      this.ClearMyTargetFile();
      (Skua.Core.Scripts.ScriptMap.LockedRoomNumber = 0);
      Core.SetOptions(false);
      Bot.StopSync();
    }
  }
  RunAll() {
    let done = null;
    let armySize = Math.Max(1, Bot.Config.Get("ArmySize"));
    let memberMode = Bot.Config.Get("MemberMode");
    let autoEnhance = Bot.Config.Get("AutoEnhance");
    let usePrivateRoom = Bot.Config.Get("UsePrivateRoom");
    let configuredRoom = Bot.Config.Get("PrivateRoomNumber");
    let effectiveMember = this.RegisterAndResolveMembership(armySize, memberMode);
    Core.Logger(`[DoAllEndgame] Army effective membership mode: ${((effectiveMember ? "MEMBER" : "NON-MEMBER"))}`);
    if (usePrivateRoom) {
      (this._lockedPrivateRoom = this.ResolveSharedPrivateRoom(configuredRoom));
      (Core.PrivateRoomNumber = this._lockedPrivateRoom);
      (Skua.Core.Scripts.ScriptMap.LockedRoomNumber = this._lockedPrivateRoom);
      Core.Logger(`[DoAllEndgame] Locked shared private room: #${this._lockedPrivateRoom}`);
    }
    let fullList = this.BuildChecklist();
    let completedThisSession = [];
    if (!effectiveMember) {
      let skippedMem = Array.from(((fullList || []).filter((e => (e.RequiresMember && e.SkipIfNoNonMemberFallback))) || []).map((e => e.DisplayName)) || []);
      if ((skippedMem.length > 0)) {
        Core.Logger(`[DoAllEndgame] Non-Member mode active — skipping: ${(skippedMem || []).join(", ")}`);
      }
    }
    while (!Bot.ShouldStop()) {
      if ((this._lockedPrivateRoom > 0)) {
        (Core.PrivateRoomNumber = this._lockedPrivateRoom);
      }
      this.EnsureBankLoaded();
      let myStatus = this.EvaluateMyStatus(fullList, effectiveMember, completedThisSession);
      this.PublishProgress(myStatus);
      let armyProgress = this.WaitAndReadArmyProgress(armySize, myStatus);
      if (Bot.ShouldStop()) {
        break;
      }
      let nextGoal = null;
      let missingUsers = [];
      for (const entry of __iter(fullList)) {
        if (!this.IsEntryEnabled(entry, effectiveMember)) {
          continue;
        }
        if (((completedThisSession || []).includes(entry.Id) && !this.HasItemRequirement(entry))) {
          continue;
        }
        let missing = Array.from(((armyProgress || []).filter((kv => (!kv.Value.TryGetValue(entry.Id, null) || !done))) || []).map((kv => kv.Key)).OrderBy((u => u), StringComparer.OrdinalIgnoreCase) || []);
        if ((missing.length > 0)) {
          (nextGoal = entry);
          (missingUsers = missing);
          break;
        }
      }
      if ((nextGoal == null)) {
        Core.Logger("[DoAllEndgame] All enabled endgame goals are complete across the army!");
        break;
      }
      let myUser = (Bot.Player.Username() ?? "");
      let iNeedThis = (missingUsers || []).some((u => u.Equals(myUser, StringComparison.OrdinalIgnoreCase)));
      let activeClients = Math.Max(1, armyProgress.length);
      Core.Logger(`[DoAllEndgame] Next Goal: ${nextGoal.DisplayName} | Missing (${missingUsers.length}/${activeClients}): ${(missingUsers || []).join(", ")} | My role: ${((nextGoal.IsArmyScript ? "ARMY" : ((iNeedThis ? "TARGET" : "FOLLOW-HELPER"))))}`);
      if ((autoEnhance && ((nextGoal.IsArmyScript || iNeedThis)))) {
        this.ApplySafeEnhance(nextGoal);
      }
      if (nextGoal.IsArmyScript) {
        this.ExecuteLinkedScript(nextGoal, effectiveMember, false, myStatus, activeClients);
        this.EnsureBankLoaded();
        if ((!this.HasItemRequirement(nextGoal) || this.IsEntryOwned(nextGoal))) {
          (completedThisSession.push(nextGoal.Id));
        }
      } else {
        if (iNeedThis) {
          this.ExecuteLinkedScript(nextGoal, effectiveMember, true, myStatus, activeClients);
          this.ClearMyTargetFile();
          this.EnsureBankLoaded();
          if ((!this.HasItemRequirement(nextGoal) || this.IsEntryOwned(nextGoal))) {
            (completedThisSession.push(nextGoal.Id));
          }
        } else {
          this.FollowAndAssistTarget(nextGoal, missingUsers, myStatus);
        }
      }
      Bot.Sleep(1500);
    }
  }
  BuildChecklist() {
    return [({ Id: "LoO", DisplayName: "Lord of Order", Group: "Foundation", RequiredItems: ["Lord Of Order"], AnyOwnedItems: ["Lord Of Order", "Lord of Order"], FallbackScriptPath: "Dailies/LordOfOrder.cs", EntryMethod: "GetLoO", EnhanceType: EnhancementType.Lucky, PreferredCape: CapeSpecial.Penitence }), ({ Id: "AP", DisplayName: "ArchPaladin", Group: "Foundation", RequiredItems: ["ArchPaladin"], FallbackScriptPath: "Good/ArchPaladin.cs", EntryMethod: "GetAP", EnhanceType: EnhancementType.Lucky, PreferredCape: CapeSpecial.Penitence }), ({ Id: "Awescended", DisplayName: "Awescended Set (\u002B50% Rep)", Group: "Foundation", RequiredItems: ["Awescended"], FallbackScriptPath: "Good/GearOfAwe/Awescended.cs", EntryMethod: "GetAwe" }), ({ Id: "HeadOfLegionBeast", DisplayName: "Head of the Legion Beast (\u002B30% Boost Helm)", Group: "Foundation", RequiredItems: ["Head of the Legion Beast"], BankingBlacklist: ["Penance", "Essence of Wrath", "Essence of Violence", "Essence of Treachery", "Souls of Heresy", "Indulgence", "Beast Soul", "Helms of the Seven Circles", "Faces of Violence", "Crown of Wrath", "Stare of Greed", "Gluttony\u0027s Maw", "Aspect of Luxuria", "Face of Treachery", "Legion Token"], FallbackScriptPath: "Legion/HeadOfTheLegionBeast.cs", EntryMethod: "LegionBeastHead" }), ({ Id: "BLoD", DisplayName: "Blinding Light of Destiny (\u002B75% Undead)", Group: "Foundation", RequiredItems: ["Blinding Light of Destiny"], FallbackScriptPath: "Good/BLoD/CoreBLOD.cs", EntryMethod: "BlindingLightOfDestiny" }), ({ Id: "InfernalFlamePyromancer", DisplayName: "Infernal Flame Pyromancer (\u002B35% All Armor)", Group: "Foundation", RequiredItems: ["Infernal Flame Pyromancer"], CustomScriptPath: "Custom/InfernalArena/InfernalArenaLW.cs", FallbackScriptPath: "Story/QueenofMonsters/Extra/InfernalArena.cs" }), ({ Id: "LightCaster", DisplayName: "LightCaster (1000 ACs)", Group: "Classes", OptInOnly: true, RequiredItems: ["LightCaster"], FallbackScriptPath: "Other/Classes/LightCaster.cs" }), ({ Id: "DoT", DisplayName: "Dragon of Time", Group: "Classes", RequiredItems: ["Dragon of Time"], FallbackScriptPath: "Other/Classes/DragonOfTime.cs", EntryMethod: "GetDoT", EnhanceType: EnhancementType.Healer }), ({ Id: "YnR", DisplayName: "Yami no Ronin", Group: "Classes", RequiredItems: ["Yami no Ronin"], FallbackScriptPath: "Legion/YamiNoRonin/0YamiNoRonin.cs" }), ({ Id: "MartialArtist", DisplayName: "Martial Artist", Group: "Classes", RequiredItems: ["Martial Artist"], FallbackScriptPath: "Other/Classes/MartialArtist.cs", EntryMethod: "GetMartialArtist" }), ({ Id: "Lich", DisplayName: "Lich", Group: "Classes", RequiredItems: ["Lich"], CustomScriptPath: "Custom/InfernalArena/Lich.cs", FallbackScriptPath: "Other/Classes/Lich.cs" }), ({ Id: "CAV", DisplayName: "Chaos Avenger", Group: "Classes", RequiredItems: ["Chaos Avenger"], FallbackScriptPath: "Chaos/ChaosAvengerPreReqs.cs", EntryMethod: "GetClass" }), ({ Id: "VDK", DisplayName: "Verus DoomKnight", Group: "Classes", RequiredItems: ["Verus DoomKnight"], FallbackScriptPath: "Other/Classes/VerusDoomKnight.cs", EntryMethod: "GetClass", EnhanceType: EnhancementType.Lucky, PreferredCape: CapeSpecial.Penitence }), ({ Id: "KingsEcho", DisplayName: "King\u0027s Echo", Group: "Classes", RequiredItems: ["King\u0027s Echo"], FallbackScriptPath: "Other/Classes/KingsEcho.cs", EntryMethod: "GetKE" }), ({ Id: "LR", DisplayName: "Legion Revenant", Group: "Classes", RequiredItems: ["Legion Revenant"], CustomScriptPath: "Army/Classes/ArmyLR.cs", FallbackScriptPath: "Legion/Revenant/0LegionRevenant.cs", IsArmyScript: true }), ({ Id: "VHL", DisplayName: "Void Highlord", Group: "Classes", AnyOwnedItems: ["Void Highlord", "Void HighLord"], FallbackScriptPath: "Nation/VHL/0VoidHighlord.cs" }), ({ Id: "ArchMage", DisplayName: "ArchMage", Group: "Classes", RequiredItems: ["ArchMage"], FallbackScriptPath: "Other/Classes/ArchMage/0ArchMage.cs" }), ({ Id: "ArcanaInvoker", DisplayName: "Arcana Invoker", Group: "Classes", RequiredItems: ["Arcana Invoker"], FallbackScriptPath: "Other/Classes/ArcanaInvoker[Non-Insignia].cs", EntryMethod: "GetAI" }), ({ Id: "HollowbornVindicator", DisplayName: "Hollowborn Vindicator (Non-Insignia)", Group: "Classes", RequiredItems: ["Hollowborn Vindicator"], FallbackScriptPath: "Hollowborn/HollowbornVindicator(NonInsignia).cs" }), ({ Id: "ExaltedApotheosisPreReqs", DisplayName: "Exalted Apotheosis PreReqs (\u002B51% All)", Group: "Weapons", AnyOwnedItems: ["Exalted Apotheosis", "Dual Exalted Apotheosis"], FallbackScriptPath: "Other/Weapons/ExaltedApotheosisPreReqs.cs" }), ({ Id: "SinOfTheAbyssPreFarm", DisplayName: "Sin of the Abyss PreFarm (\u002B51% All)", Group: "Weapons", AnyOwnedItems: ["Sin of the Abyss"], FallbackScriptPath: "Nation/Various/SinoftheAbyssMatsPreFarm[NoInsignia].cs" }), ({ Id: "SDKA", DisplayName: "Sepulchure\u0027s DoomKnight Armor [MEM]", Group: "Weapons", RequiresMember: true, SkipIfNoNonMemberFallback: true, RequiredItems: ["Sepulchure\u0027s DoomKnight Armor"], FallbackScriptPath: "Evil/SDKA/CoreSDKA.cs", EntryMethod: "DoAll" }), ({ Id: "VoidAuras", DisplayName: "Void Auras (7500x for NSoD)", Group: "Weapons", AnyOwnedItems: ["Necrotic Sword of Doom", "Dual Necrotic Swords of Doom"], RequiredItems: ["Void Aura"], RequiredQuantity: 7500, CustomScriptPath: "Custom/Ultrav4/ArmyFarmVoidAuras.cs", FallbackScriptPath: "Army/ArmyFarmVoidAuras.cs", NonMemberScriptPath: "Custom/Ultrav4/ArmyFarmVoidAuras.cs", IsArmyScript: true }), ({ Id: "NSoD", DisplayName: "Necrotic Sword of Doom (\u002B51% All)", Group: "Weapons", AnyOwnedItems: ["Necrotic Sword of Doom", "Dual Necrotic Swords of Doom"], FallbackScriptPath: "Evil/NSoD/CoreNSOD.cs", EntryMethod: "GetNSOD", NonMemberScriptPath: "Evil/NSoD/CoreNSOD.cs", NonMemberMethod: "GetNSOD" }), ({ Id: "DBoN", DisplayName: "Dragonblade of Nulgath [MEM] (\u002B75% Dragon)", Group: "Weapons", RequiresMember: true, SkipIfNoNonMemberFallback: true, RequiredItems: ["Dragonblade of Nulgath"], FallbackScriptPath: "Nation/Various/DragonBlade[mem].cs", EntryMethod: "GetDragonBlade" }), ({ Id: "PrinceDarkonPoleaxe", DisplayName: "Prince Darkon\u0027s Poleaxe PreReqs (\u002B75% Human)", Group: "Weapons", AnyOwnedItems: ["Prince Darkon\u0027s Poleaxe"], FallbackScriptPath: "Darkon/Various/PrinceDarkonsPoleaxePreReqs.cs", EntryMethod: "FarmPreReqs" }), ({ Id: "UnlockForge", DisplayName: "Unlock Forge Enhancements", Group: "Forge", FallbackScriptPath: "Enhancement/UnlockForgeEnhancements.cs" }), ({ Id: "Grimgaol", DisplayName: "Grimskull\u0027s Gaol (Custom)", Group: "Grimgaol", CustomScriptPath: "Custom/InfernalArena/Grimgaol.cs", EntryMethod: "DoGrimGaol" }), ({ Id: "RGOWQuest", DisplayName: "Radiant Goddess of War \u2014 Quest PreReqs", Group: "RGOW", AnyOwnedItems: ["Radiant Goddess of War"], FallbackScriptPath: "ShadowsOfWar/RGOWQuestPrereq.cs", EntryMethod: "GetPrereqs" }), ({ Id: "RGOWMerge", DisplayName: "Radiant Goddess of War \u2014 Merge PreReqs", Group: "RGOW", AnyOwnedItems: ["Radiant Goddess of War"], FallbackScriptPath: "ShadowsOfWar/RGOWMergePrereq.cs", EntryMethod: "GetPrereqs" })];
  }
  IsEntryEnabled(entry, effectiveMember) {
    if (((entry.RequiresMember && !effectiveMember) && (!(entry.NonMemberScriptPath) || String(entry.NonMemberScriptPath).trim().length === 0))) {
      return false;
    }
    if (((entry.RequiresMember && !effectiveMember) && entry.SkipIfNoNonMemberFallback)) {
      return false;
    }
    if (((entry.OptInOnly && (entry.Id === "LightCaster")) && !Bot.Config.Get("IncludeLightCaster"))) {
      return false;
    }
    return ((entry.Group === "Foundation") ? Bot.Config.Get("FarmFoundation") : ((entry.Group === "Classes") ? Bot.Config.Get("FarmClasses") : ((entry.Group === "Weapons") ? Bot.Config.Get("FarmWeapons") : ((entry.Group === "Forge") ? Bot.Config.Get("FarmForge") : ((entry.Group === "Grimgaol") ? Bot.Config.Get("FarmGrimgaol") : ((entry.Group === "RGOW") ? Bot.Config.Get("FarmRGOW") : true))))));
  }
  HasItemRequirement(entry) {
    return ((entry.RequiredItems.length > 0) || (entry.AnyOwnedItems.length > 0));
  }
  IsEntryOwned(entry) {
    if (!this.HasItemRequirement(entry)) {
      return false;
    }
    if (((entry.AnyOwnedItems.length > 0) && (entry.AnyOwnedItems || []).some((item => this.CheckOwned(item, 1))))) {
      return true;
    }
    if ((entry.RequiredItems.length > 0)) {
      return (entry.RequiredItems || []).every((item => this.CheckOwned(item, entry.RequiredQuantity)));
    }
    return false;
  }
  CheckOwned(itemName, minQty) {
    if ((!(itemName) || String(itemName).trim().length === 0)) {
      return false;
    }
    let invQty = 0;
    if ((!(Bot.Inventory.Items == null))) {
      for (const item of __iter(Bot.Inventory.Items)) {
        if (((item != null) && (String(item.Name || "").toLowerCase() === String(itemName || "").toLowerCase()))) {
          if (((item.Category === ItemCategory.Class) && (minQty <= 1))) {
            return true;
          }
          (invQty += item.Quantity);
        }
      }
    }
    if ((invQty >= minQty)) {
      return true;
    }
    let bankQty = 0;
    if ((!(Bot.Bank.Items == null))) {
      for (const item of __iter(Bot.Bank.Items)) {
        if (((item != null) && (String(item.Name || "").toLowerCase() === String(itemName || "").toLowerCase()))) {
          if (((item.Category === ItemCategory.Class) && (minQty <= 1))) {
            return true;
          }
          (bankQty += item.Quantity);
        }
      }
    }
    return (((invQty + bankQty)) >= minQty);
  }
  EnsureBankLoaded() {
    try {
      if (!Bot.Bank.Loaded) {
        Bot.Bank.Open();
        Bot.Wait.ForTrue((() => Bot.Bank.Loaded), 20);
      }
    } catch (ex) {
      Core.Logger(`[DoAllEndgame] Bank load warning: ${ex.Message}`, "Warning");
    }
  }
  EvaluateMyStatus(entries, effectiveMember, completedThisSession) {
    let result = ({});
    for (const entry of __iter(entries)) {
      if (!this.IsEntryEnabled(entry, effectiveMember)) {
        (result[entry.Id] = true);
        continue;
      }
      let owned = (this.IsEntryOwned(entry) || (((completedThisSession || []).includes(entry.Id) && !this.HasItemRequirement(entry))));
      (result[entry.Id] = owned);
    }
    return result;
  }
  ResolveScriptPath(entry, effectiveMember, methodName) {
    (methodName = entry.EntryMethod);
    if ((!effectiveMember && !(!(entry.NonMemberScriptPath) || String(entry.NonMemberScriptPath).trim().length === 0))) {
      let nonMemFull = Path.Combine(this.ScriptsDir, String(entry.NonMemberScriptPath || "").replaceAll("/", Path.DirectorySeparatorChar));
      if (File.Exists(nonMemFull)) {
        (methodName = (entry.NonMemberMethod ?? entry.EntryMethod));
        return nonMemFull;
      }
    }
    if (!(!(entry.CustomScriptPath) || String(entry.CustomScriptPath).trim().length === 0)) {
      let customFull = Path.Combine(this.ScriptsDir, String(entry.CustomScriptPath || "").replaceAll("/", Path.DirectorySeparatorChar));
      if (File.Exists(customFull)) {
        return customFull;
      }
    }
    if (!(!(entry.FallbackScriptPath) || String(entry.FallbackScriptPath).trim().length === 0)) {
      let fallbackFull = Path.Combine(this.ScriptsDir, String(entry.FallbackScriptPath || "").replaceAll("/", Path.DirectorySeparatorChar));
      if (File.Exists(fallbackFull)) {
        return fallbackFull;
      }
    }
    return null;
  }
  ExecuteLinkedScript(entry, effectiveMember, broadcastTarget, myStatus, activeClients) {
    let methodName = null;
    let compiled = null;
    let fullPath = this.ResolveScriptPath(entry, effectiveMember, null);
    if ((!(fullPath) || String(fullPath).trim().length === 0)) {
      Core.Logger(`[DoAllEndgame] Script not found for '${entry.DisplayName}', skipping.`, "Warning");
      return;
    }
    Core.Logger(`[DoAllEndgame] Executing: ${fullPath} (${(methodName ?? "ScriptMain")})`);
    let mgr = Ioc.Default.GetService();
    if ((mgr == null)) {
      Core.Logger("[DoAllEndgame] IScriptManager unavailable \u2014 cannot invoke linked script.", "Error");
      return;
    }
    if ((entry.BankingBlacklist.length > 0)) {
      (Core.BankingBlackList.push(...(entry.BankingBlacklist || [])));
    }
    if ((this._lockedPrivateRoom > 0)) {
      (Skua.Core.Scripts.ScriptMap.LockedRoomNumber = this._lockedPrivateRoom);
    }
    let heartbeatCts = __singleton("CancellationTokenSource");
    let ct = heartbeatCts.Token;
    void (Task.Run((() => { let user = (Bot.Player.Username() ?? ""); let lastPayload = ""; let lastTargetWrite = 0; let lastProgressWrite = 0; let lastTelemetryLog = DateTimeOffset.UtcNow.ToUnixTimeSeconds(); let lastLtQty = Bot.Inventory.GetQuantity("Legion Token"); while ((!Bot.ShouldStop() && !ct.IsCancellationRequested)) {   try {     let now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();     if (((now - lastProgressWrite) >= this.ProgressHeartbeatSecs)) {       (lastProgressWrite = now);       this.PublishProgress(myStatus);       this.PublishParticipant();       if ((this._lockedPrivateRoom > 0)) {         this.TouchSharedRoomFile(this._lockedPrivateRoom);       }     }     if ((((now - lastTelemetryLog) >= 60) && Bot.Player.IsLoggedIn())) {       (lastTelemetryLog = now);       let curLt = Bot.Inventory.GetQuantity("Legion Token");       let ltDelta = (curLt - lastLtQty);       (lastLtQty = curLt);       let curMap = (!(!(Bot.Map.FullName) || String(Bot.Map.FullName).trim().length === 0) ? Bot.Map.FullName : ((Bot.Map.Name() ?? "-")));       let curCell = (Bot.Player.Cell() ?? "-");       let curMon = ((Bot.Player.Target?.Name) ?? "-");       let deltaTag = ((ltDelta !== 0) ? ` (${(((ltDelta > 0) ? "\u002B" : ""))}${ltDelta})` : "");       Core.Logger(`[DoAllEndgame:Progress] ${entry.Id} | Map=${curMap} (${curCell}) | Target=${curMon} | LT=${curLt}${deltaTag}`);     }     if ((broadcastTarget && Bot.Player.IsLoggedIn())) {       let map = (!(!(Bot.Map.FullName) || String(Bot.Map.FullName).trim().length === 0) ? Bot.Map.FullName : ((Bot.Map.Name() ?? "")));       let cell = (Bot.Player.Cell() ?? "Enter");       let pad = (Bot.Player.Pad() ?? "Spawn");       let monster = ((Bot.Player.Target?.Name) ?? "*");       if (!(!(map) || String(map).trim().length === 0)) {         let payload = `${entry.Id}|${user}|${map}|${cell}|${pad}|${monster}`;         if (((payload !== lastPayload) || ((now - lastTargetWrite) >= this.TargetHeartbeatSecs))) {           (lastPayload = payload);           (lastTargetWrite = now);           this.WriteTargetFile(user, `${payload}|${now}`);         }       }     }   } catch (_err) {   }   Thread.Sleep(1500); }  }), ct));
    let prevSilent = mgr.SilentConfig;
    let prevConfig = mgr.Config;
    try {
      (mgr.SilentConfig = true);
      if (!this._compiledCache.TryGetValue(fullPath, null)) {
        let source = File.ReadAllText(fullPath);
        (compiled = mgr.Compile(source));
        if ((compiled == null)) {
          Core.Logger(`[DoAllEndgame] Failed to compile '${fullPath}'.`, "Error");
          return;
        }
        (this._compiledCache[fullPath] = compiled);
      }
      try {
        mgr.LoadScriptConfig(compiled);
        if ((entry.IsArmyScript && (!(mgr.Config == null)))) {
          try {
            mgr.Config.Set("ArmySize", String(activeClients));
          } catch (_err) {
          }
          if ((entry.RequiredQuantity > 1)) {
            try {
              mgr.Config.Set("Quantity", String(entry.RequiredQuantity));
            } catch (_err) {
            }
          }
        }
      } catch (_err) {
      }
      let type = compiled.GetType();
      let target = null;
      if (!(!(methodName) || String(methodName).trim().length === 0)) {
        (target = type.GetMethod(methodName, (BindingFlags.Public | BindingFlags.Instance)));
      }
      (target = target ?? type.GetMethod("ScriptMain", (BindingFlags.Public | BindingFlags.Instance)));
      if ((target == null)) {
        Core.Logger(`[DoAllEndgame] Entry method not found on '${type.Name}'.`, "Error");
        return;
      }
      this.InitializeLinkedCoreBots(type.Assembly, entry, (target.Name === "ScriptMain"));
      if (!Bot.Skills.TimerRunning) {
        Bot.Skills.StartAdvanced(((Bot.Player.CurrentClass?.Name) ?? ""));
      }
      let parameters = target.GetParameters();
      let args = ((parameters.length === 0) ? Array.Empty() : ((parameters.length === 1) ? [Bot] : Array.from((parameters || []).map((p => (p.HasDefaultValue ? p.DefaultValue : null))) || [])));
      target.Invoke(compiled, args);
    } catch (ex) {
      Core.Logger(`[DoAllEndgame] Error running '${entry.DisplayName}': ${((ex.InnerException ?? ex)).Message}`, "Warning");
    } finally {
      heartbeatCts.Cancel();
      (mgr.SilentConfig = prevSilent);
      if ((!(prevConfig == null))) {
        (mgr.Config = prevConfig);
      }
      if ((!Bot.ShouldStop() && Bot.Player.IsLoggedIn())) {
        if ((this._lockedPrivateRoom > 0)) {
          (Core.PrivateRoomNumber = this._lockedPrivateRoom);
          (Skua.Core.Scripts.ScriptMap.LockedRoomNumber = this._lockedPrivateRoom);
        }
        (Bot.Options.SafeTimings = true);
        (Bot.Options.InfiniteRange = true);
        Bot.Options.SkipCutscenes();
        (Bot.Options.RestPackets = true);
        (Bot.Options.AggroMonsters = false);
        if (!Bot.Drops.Enabled) {
          Bot.Drops.Start();
        }
      }
    }
  }
  InitializeLinkedCoreBots(linkedAssembly, entry, invokingScriptMain) {
    let blList = null;
    try {
      let linkedCoreType = linkedAssembly.GetType("CoreBots");
      if ((linkedCoreType == null)) {
        return;
      }
      let linkedCore = ((__c => __c == null ? null : __c.GetValue(null))(linkedCoreType.GetProperty("Instance", (BindingFlags.Public | BindingFlags.Static))));
      if ((linkedCore == null)) {
        return;
      }
      if ((this._lockedPrivateRoom > 0)) {
        ((__c => __c == null ? null : __c.SetValue(linkedCore, this._lockedPrivateRoom))(linkedCoreType.GetProperty("PrivateRoomNumber", (BindingFlags.Public | BindingFlags.Instance))));
      }
      if ((entry.BankingBlacklist.length > 0)) {
        let blObj = (((__c => __c == null ? null : __c.GetValue(linkedCore))(linkedCoreType.GetField("BankingBlackList", (BindingFlags.Public | BindingFlags.Instance)))) ?? ((__c => __c == null ? null : __c.GetValue(linkedCore))(linkedCoreType.GetProperty("BankingBlackList", (BindingFlags.Public | BindingFlags.Instance)))));
        if (((blList = blObj) != null)) {
          (blList.push(...(entry.BankingBlacklist || [])));
        }
      }
      if (!invokingScriptMain) {
        let setOpts2 = linkedCoreType.GetMethod("SetOptions", (BindingFlags.Public | BindingFlags.Instance), null, ["bool", "bool"], null);
        if ((!(setOpts2 == null))) {
          setOpts2.Invoke(linkedCore, [true, false]);
        } else {
          let setOpts3 = linkedCoreType.GetMethod("SetOptions", (BindingFlags.Public | BindingFlags.Instance), null, ["bool", "bool", "bool"], null);
          if ((!(setOpts3 == null))) {
            setOpts3.Invoke(linkedCore, [true, false, false]);
          } else {
            let setOpts1 = linkedCoreType.GetMethod("SetOptions", (BindingFlags.Public | BindingFlags.Instance), null, ["bool"], null);
            ((__c => __c == null ? null : __c.Invoke(linkedCore, [true]))(setOpts1));
          }
        }
        if ((this._lockedPrivateRoom > 0)) {
          ((__c => __c == null ? null : __c.SetValue(linkedCore, this._lockedPrivateRoom))(linkedCoreType.GetProperty("PrivateRoomNumber", (BindingFlags.Public | BindingFlags.Instance))));
          (Skua.Core.Scripts.ScriptMap.LockedRoomNumber = this._lockedPrivateRoom);
        }
      }
    } catch (ex) {
      Core.Logger(`[DoAllEndgame] Linked CoreBots init note: ${ex.Message}`, "Warning");
    }
  }
  FollowAndAssistTarget(goal, missingUsers, myStatus) {
    let map = null;
    let done = null;
    let ts = null;
    Core.Logger(`[DoAllEndgame] Helper mode: assisting ${(missingUsers || []).join(", ")} for '${goal.DisplayName}'.`);
    Bot.Skills.StartAdvanced(((Bot.Player.CurrentClass?.Name) ?? ""));
    let lastProgressCheck = 0;
    let lastHeartbeat = 0;
    let lastErrorLog = 0;
    let lastSeenActiveTarget = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
    let currentTargetUser = "";
    let activeHelperQuestMap = "";
    try {
      while (!Bot.ShouldStop()) {
        try {
          if (!Bot.Player.IsLoggedIn()) {
            Bot.Sleep(1500);
            continue;
          }
          let now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
          if (((now - lastHeartbeat) >= this.ProgressHeartbeatSecs)) {
            (lastHeartbeat = now);
            this.PublishProgress(myStatus);
            this.PublishParticipant();
          }
          if (((now - lastProgressCheck) >= 3)) {
            (lastProgressCheck = now);
            let progress = this.ReadArmyProgress();
            let anyStillMissing = (missingUsers || []).some((u => (progress.TryGetValue(u, null) && ((!map.TryGetValue(goal.Id, null) || !done)))));
            if (!anyStillMissing) {
              break;
            }
          }
          let parts = null;
          let chosenUser = null;
          for (const candidate of __iter(missingUsers)) {
            let candidateParts = this.ReadTargetFile(candidate);
            if (((((candidateParts.length >= 7) && (String(candidateParts[0] || "").toLowerCase() === String(goal.Id || "").toLowerCase())) && long.TryParse(candidateParts[6], null)) && ((now - ts) <= this.TargetStaleSecs))) {
              (parts = candidateParts);
              (chosenUser = candidate);
              break;
            }
          }
          if (((parts == null) || (chosenUser == null))) {
            if (((now - lastSeenActiveTarget) >= 90)) {
              Core.Logger(`[DoAllEndgame] No active target broadcast for '${goal.DisplayName}' (90s) — re-evaluating.`, "Warning");
              break;
            }
            Bot.Sleep(1000);
            continue;
          }
          (lastSeenActiveTarget = now);
          if (!(String(currentTargetUser || "").toLowerCase() === String(chosenUser || "").toLowerCase())) {
            (currentTargetUser = chosenUser);
            Core.Logger(`[DoAllEndgame] Helper locked onto target '${currentTargetUser}'.`);
          }
          let rawMap = parts[2];
          let cell = parts[3];
          let pad = parts[4];
          let monster = parts[5];
          let hasRoomSuffix = (rawMap || []).includes("-");
          let currentMapCompare = (hasRoomSuffix ? ((Bot.Map.FullName ?? "")) : ((Bot.Map.Name() ?? "")));
          if ((!(!(rawMap) || String(rawMap).trim().length === 0) && !(String(currentMapCompare || "").toLowerCase() === String(rawMap || "").toLowerCase()))) {
            if (hasRoomSuffix) {
              Bot.Map.Join(rawMap, cell, ((!(pad) || String(pad).trim().length === 0) ? "Spawn" : pad));
            } else {
              Core.Join(rawMap, cell, pad);
            }
            Bot.Sleep(1000);
            continue;
          }
          if ((!(!(cell) || String(cell).trim().length === 0) && !(String(Bot.Player.Cell() || "").toLowerCase() === String(cell || "").toLowerCase()))) {
            Bot.Map.Jump(cell, ((!(pad) || String(pad).trim().length === 0) ? "Left" : pad));
            Bot.Sleep(300);
          }
          let baseMap = String(String(((Bot.Map.Name() ?? "")) || "").trim() || "").toLowerCase();
          if ((!(!(baseMap) || String(baseMap).trim().length === 0) && !(String(activeHelperQuestMap || "").toLowerCase() === String(baseMap || "").toLowerCase()))) {
            (activeHelperQuestMap = baseMap);
            this.RegisterHelperFarmQuestsForMap(baseMap);
          }
          if (!Bot.Player.Alive()) {
            Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
            continue;
          }
          let currentTarget = Bot.Player.Target;
          let alreadyOnTarget = (((Bot.Player.HasTarget && (currentTarget != null)) && (currentTarget.HP > 0)) && (((monster === "*") || (String(currentTarget.Name || "").toLowerCase() === String(monster || "").toLowerCase()))));
          if (!alreadyOnTarget) {
            if ((!(!(monster) || String(monster).trim().length === 0) && (monster !== "*"))) {
              let available = Bot.Monsters.CurrentAvailableMonsters;
              let target = ((__c => __c == null ? null : ((__c || []).find((m => (((m != null) && m.Alive) && (String(m.Name || "").toLowerCase() === String(monster || "").toLowerCase())))) ?? null))(available));
              if ((target != null)) {
                Bot.Combat.Attack(target.MapID);
              } else {
                Bot.Combat.Attack("*");
              }
            } else {
              Bot.Combat.Attack("*");
            }
          }
        } catch (_err) {
          break;
        }
        Bot.Sleep(500);
      }
    } finally {
      try {
        Core.CancelRegisteredQuests();
      } catch (_err) {
      }
      Bot.Skills.Stop();
    }
  }
  RegisterHelperFarmQuestsForMap(baseMap) {
    try {
      Core.CancelRegisteredQuests();
      switch (baseMap) {
        case "fotia":
          {
            let paragonPets = [[84900, 9649], [84899, 9646], [84965, 9663], [49926, 7073], [47578, 6750], [47614, 6756], [38792, 5756], [38621, 5755]];
            let ownedIds = [];
            let match = ((paragonPets || []).find((p => (ownedIds || []).includes(p.PetID))) ?? null);
            if ((match.PetID > 0)) {
              Core.Unbank(match.PetID);
              Core.AddDrop("Legion Token");
              Core.RegisterQuests(match.QuestID);
              Core.Logger(`[DoAllEndgame:Helper] Auto-farming Legion Token quest [${match.QuestID}] on fotia.`);
            }
            break;
          }
        case "sevencircleswar":
          Core.AddDrop("Essence of Wrath", "Essence of Violence", "Essence of Treachery", "Souls of Heresy", "War Medal", "Mega War Medal", "Legion Token");
          Core.RegisterQuests(7979, 7980, 7981, 7983, 7985, 7988);
          Core.Logger("[DoAllEndgame:Helper] Auto-farming Seven Circles War quests (7979/7980/7981/7983/7985/7988).");
          break;
        case "sevencircles":
          Core.AddDrop("Indulgence", "Essence of Luxuria", "Essence of Gluttony", "Essence of Avarice");
          Core.RegisterQuests(7978);
          Core.Logger("[DoAllEndgame:Helper] Auto-farming Indulgence quest [7978] on sevencircles.");
          break;
        case "darkally":
          Core.AddDrop("Yami", "Dark Wisp");
          Core.RegisterQuests(7409);
          Core.Logger("[DoAllEndgame:Helper] Auto-farming Yami quest [7409] on darkally.");
          break;
        case "battleunderb":
          Core.AddDrop("Bone Dust", "Undead Essence", "Undead Energy", "Spirit Orb");
          break;
        case "shadowrealmpast":
          Core.AddDrop("Darkened Essence");
          break;
        case "shadowfortress":
          Core.AddDrop("Perfect Orochi Scales");
          break;
        case "evilwardage":
          Core.AddDrop("Legion Token");
          break;
      }
    } catch (ex) {
      Core.Logger(`[DoAllEndgame:Helper] Farm quest setup skipped on '${baseMap}': ${ex.Message}`, "Warning");
    }
  }
  ApplySafeEnhance(entry) {
    try {
      let className = ((Bot.Player.CurrentClass?.Name) ?? "");
      if ((!(className) || String(className).trim().length === 0)) {
        return;
      }
      let sig = `${className}|${entry.EnhanceType}|${entry.PreferredWeapon}|${entry.PreferredCape}`;
      if ((String(this._lastEnhancedSignature || "").toLowerCase() === String(sig || "").toLowerCase())) {
        return;
      }
      Core.Logger(`[DoAllEndgame] Auto-enhancing equipped gear for '${className}'...`);
      this.Adv.EnhanceEquipped(entry.EnhanceType, (entry.PreferredWeapon ?? WeaponSpecial.None), (entry.PreferredCape ?? CapeSpecial.None));
      (this._lastEnhancedSignature = sig);
    } catch (ex) {
      Core.Logger(`[DoAllEndgame] Auto-enhance skipped: ${ex.Message}`, "Warning");
    }
  }
  SanitizeFileKey(raw) {
    if ((!(raw) || String(raw).trim().length === 0)) {
      return "unknown";
    }
    let sb = __singleton("StringBuilder");
    for (const c of __iter(String(String(raw || "").trim() || "").toLowerCase())) {
      sb.Append((char.IsLetterOrDigit(c) ? c : "_"));
    }
    return String(sb);
  }
  PublishParticipant() {
    let user = (Bot.Player.Username() ?? "");
    if ((!(user) || String(user).trim().length === 0)) {
      return;
    }
    let now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
    let file = `participant_${this.SanitizeFileKey(user)}.sync`;
    this.WriteFileAtomic(file, `${user}|${((Bot.Player.IsMember() ? "true" : "false"))}|${now}`);
  }
  RegisterAndResolveMembership(armySize, mode) {
    this.PublishParticipant();
    let start = DateTime.UtcNow;
    let members = ({});
    while (!Bot.ShouldStop()) {
      (members = this.ReadMembershipEntries());
      if ((members.length >= armySize)) {
        break;
      }
      if (((((DateTime.UtcNow - start)).TotalSeconds >= 60) && (members.length > 0))) {
        Core.Logger(`[DoAllEndgame] Wait timeout — proceeding with ${members.length}/${armySize} clients.`, "Warning");
        break;
      }
      this.PublishParticipant();
      Bot.Sleep(300);
    }
    if ((mode === MemberMode.NonMember)) {
      return false;
    }
    if ((mode === MemberMode.Member)) {
      return true;
    }
    Core.Logger(`[DoAllEndgame] Membership snapshot: ${((members || []).map((kv => `${kv.Key}=${((kv.Value ? "MEM" : "NON-MEM"))}`)) || []).join(", ")}`);
    return ((members.length > 0) && (members.Values || []).every((m => m)));
  }
  ResolveSharedPrivateRoom(configuredRoom) {
    let existingRoom = null;
    let finalRoom = null;
    if ((configuredRoom > 0)) {
      return configuredRoom;
    }
    let fullPath = Path.Combine(this.SyncDir, this.RoomSyncFile);
    let now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
    if (this.TryReadRoomFile(fullPath, now, null)) {
      return existingRoom;
    }
    let newRoom = Random.Shared.Next(10000, 99999);
    try {
      if (File.Exists(fullPath)) {
        File.Delete(fullPath);
      }
      let fs = __singleton("FileStream");
      let sw = __singleton("StreamWriter");
      sw.Write(`${newRoom}:${now}`);
    } catch (_err) {
    }
    Bot.Sleep(300);
    if (this.TryReadRoomFile(fullPath, DateTimeOffset.UtcNow.ToUnixTimeSeconds(), null)) {
      return finalRoom;
    }
    return newRoom;
  }
  TryReadRoomFile(fullPath, now, room) {
    let r = null;
    let ts = null;
    (room = 0);
    if (!File.Exists(fullPath)) {
      return false;
    }
    try {
      let raw = String(this.ReadFileShared(fullPath) || "").trim();
      let parts = String(raw || "").split(":");
      if ((((((parts.length >= 2) && int.TryParse(parts[0], null)) && (r > 0)) && long.TryParse(parts[1], null)) && ((now - ts) <= this.RoomStaleSecs))) {
        (room = r);
        return true;
      }
    } catch (_err) {
    }
    return false;
  }
  TouchSharedRoomFile(room) {
    if ((room <= 0)) {
      return;
    }
    this.WriteFileAtomic(this.RoomSyncFile, `${room}:${DateTimeOffset.UtcNow.ToUnixTimeSeconds()}`);
  }
  PublishProgress(status) {
    let user = (Bot.Player.Username() ?? "");
    if ((!(user) || String(user).trim().length === 0)) {
      return;
    }
    let now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
    let payload = ((status || []).map((kv => `${kv.Key}=${((kv.Value ? "true" : "false"))}`)) || []).join(",");
    let file = `progress_${this.SanitizeFileKey(user)}.sync`;
    this.WriteFileAtomic(file, `${user}|${payload}|${now}`);
  }
  WaitAndReadArmyProgress(armySize, myStatus) {
    let start = DateTime.UtcNow;
    let lastBeat = DateTime.UtcNow;
    while (!Bot.ShouldStop()) {
      let progress = this.ReadArmyProgress();
      if ((progress.length >= armySize)) {
        return progress;
      }
      if (((((DateTime.UtcNow - start)).TotalSeconds >= 45) && (progress.length > 0))) {
        return progress;
      }
      if ((((DateTime.UtcNow - lastBeat)).TotalSeconds >= 3)) {
        (lastBeat = DateTime.UtcNow);
        this.PublishProgress(myStatus);
        this.PublishParticipant();
      }
      Bot.Sleep(500);
    }
    return this.ReadArmyProgress();
  }
  ReadArmyProgress() {
    let ts = null;
    let result = ({});
    let now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
    try {
      for (const path of __iter(Directory.GetFiles(this.SyncDir, "progress_*.sync"))) {
        let raw = String(this.ReadFileShared(path) || "").trim();
        if ((!(raw) || String(raw).trim().length === 0)) {
          continue;
        }
        let parts = String(raw || "").split("|");
        if ((((parts.length < 3) || !long.TryParse(parts[(parts.length - (1))], null)) || ((now - ts) > this.StaleThresholdSecs))) {
          continue;
        }
        let user = parts[0];
        let payload = parts[1];
        let map = ({});
        for (const kv of __iter(String(payload || "").split(","))) {
          let eq = kv.IndexOf("=");
          if ((eq <= 0)) {
            continue;
          }
          (map[(kv || []).slice(0, eq)] = (kv || []).slice(((eq + 1))).Equals("true", StringComparison.OrdinalIgnoreCase));
        }
        (result[user] = map);
      }
    } catch (_err) {
    }
    return result;
  }
  ReadMembershipEntries() {
    let ts = null;
    let result = ({});
    let now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
    try {
      for (const path of __iter(Directory.GetFiles(this.SyncDir, "participant_*.sync"))) {
        let raw = String(this.ReadFileShared(path) || "").trim();
        if ((!(raw) || String(raw).trim().length === 0)) {
          continue;
        }
        let parts = String(raw || "").split("|");
        if ((((parts.length < 3) || !long.TryParse(parts[(parts.length - (1))], null)) || ((now - ts) > this.StaleThresholdSecs))) {
          continue;
        }
        (result[parts[0]] = parts[1].Equals("true", StringComparison.OrdinalIgnoreCase));
      }
    } catch (_err) {
    }
    return result;
  }
  WriteTargetFile(user, content) {
    if ((!(user) || String(user).trim().length === 0)) {
      return;
    }
    this.WriteFileAtomic(`target_${this.SanitizeFileKey(user)}.sync`, content);
  }
  ReadTargetFile(user) {
    if ((!(user) || String(user).trim().length === 0)) {
      return Array.Empty();
    }
    let fullPath = Path.Combine(this.SyncDir, `target_${this.SanitizeFileKey(user)}.sync`);
    if (!File.Exists(fullPath)) {
      return Array.Empty();
    }
    let raw = String(this.ReadFileShared(fullPath) || "").trim();
    return ((!(raw) || String(raw).trim().length === 0) ? Array.Empty() : String(raw || "").split("|"));
  }
  ClearMyTargetFile() {
    try {
      let user = (Bot.Player.Username() ?? "");
      if ((!(user) || String(user).trim().length === 0)) {
        return;
      }
      let fullPath = Path.Combine(this.SyncDir, `target_${this.SanitizeFileKey(user)}.sync`);
      if (File.Exists(fullPath)) {
        File.Delete(fullPath);
      }
    } catch (_err) {
    }
  }
  ReadFileShared(fullPath) {
    for (let attempt = 0; (attempt < 5); attempt++) {
      try {
        let fs = __singleton("FileStream");
        let sr = __singleton("StreamReader");
        return sr.ReadToEnd();
      } catch (_err) {
        Thread.Sleep(25);
      }
    }
    return "";
  }
  WriteFileAtomic(fileName, content) {
    let destPath = Path.Combine(this.SyncDir, fileName);
    let tmpPath = Path.Combine(this.SyncDir, `.${fileName}.${Environment.ProcessId}.${Guid.NewGuid()}.tmp`);
    for (let attempt = 0; (attempt < 6); attempt++) {
      try {
        File.WriteAllText(tmpPath, content, __singleton("UTF8Encoding"));
        File.Move(tmpPath, destPath, true);
        return;
      } catch (_err) {
        try {
          if (File.Exists(tmpPath)) {
            File.Delete(tmpPath);
          }
        } catch (_err) {
        }
        Thread.Sleep(30);
      }
    }
  }
};
DoAllEndgame.MemberMode = MemberMode;
DoAllEndgame.prototype.MemberMode = MemberMode;
DoAllEndgame.HasItemRequirement = (...__a) => __singleton("DoAllEndgame").HasItemRequirement(...__a);
DoAllEndgame.SanitizeFileKey = (...__a) => __singleton("DoAllEndgame").SanitizeFileKey(...__a);
DoAllEndgame.TryReadRoomFile = (...__a) => __singleton("DoAllEndgame").TryReadRoomFile(...__a);
DoAllEndgame.TouchSharedRoomFile = (...__a) => __singleton("DoAllEndgame").TouchSharedRoomFile(...__a);
DoAllEndgame.WriteTargetFile = (...__a) => __singleton("DoAllEndgame").WriteTargetFile(...__a);
DoAllEndgame.ReadTargetFile = (...__a) => __singleton("DoAllEndgame").ReadTargetFile(...__a);
DoAllEndgame.ReadFileShared = (...__a) => __singleton("DoAllEndgame").ReadFileShared(...__a);
DoAllEndgame.WriteFileAtomic = (...__a) => __singleton("DoAllEndgame").WriteFileAtomic(...__a);

var EndgameEntry = globalThis.EndgameEntry = class EndgameEntry {
  constructor() {
    this.RequiredItems = Array.Empty();
    this.AnyOwnedItems = Array.Empty();
    this.BankingBlacklist = Array.Empty();
    this.RequiredQuantity = 1;
  }
  get Id() { return this.__p_Id ?? ""; }
  set Id(v) { this.__p_Id = v; }
  get DisplayName() { return this.__p_DisplayName ?? ""; }
  set DisplayName(v) { this.__p_DisplayName = v; }
  get Group() { return this.__p_Group ?? ""; }
  set Group(v) { this.__p_Group = v; }
  get CustomScriptPath() { return this.__p_CustomScriptPath ?? null; }
  set CustomScriptPath(v) { this.__p_CustomScriptPath = v; }
  get FallbackScriptPath() { return this.__p_FallbackScriptPath ?? null; }
  set FallbackScriptPath(v) { this.__p_FallbackScriptPath = v; }
  get EntryMethod() { return this.__p_EntryMethod ?? null; }
  set EntryMethod(v) { this.__p_EntryMethod = v; }
  get NonMemberScriptPath() { return this.__p_NonMemberScriptPath ?? null; }
  set NonMemberScriptPath(v) { this.__p_NonMemberScriptPath = v; }
  get NonMemberMethod() { return this.__p_NonMemberMethod ?? null; }
  set NonMemberMethod(v) { this.__p_NonMemberMethod = v; }
  get RequiresMember() { return this.__p_RequiresMember ?? false; }
  set RequiresMember(v) { this.__p_RequiresMember = v; }
  get SkipIfNoNonMemberFallback() { return this.__p_SkipIfNoNonMemberFallback ?? false; }
  set SkipIfNoNonMemberFallback(v) { this.__p_SkipIfNoNonMemberFallback = v; }
  get IsArmyScript() { return this.__p_IsArmyScript ?? false; }
  set IsArmyScript(v) { this.__p_IsArmyScript = v; }
  get OptInOnly() { return this.__p_OptInOnly ?? false; }
  set OptInOnly(v) { this.__p_OptInOnly = v; }
  get EnhanceType() { return __singleton("EnhancementType"); }
  set EnhanceType(_v) {}
  get PreferredCape() { return __singleton("CapeSpecial"); }
  set PreferredCape(_v) {}
  get PreferredWeapon() { return __singleton("WeaponSpecial"); }
  set PreferredWeapon(_v) {}
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DoAllEndgame();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
