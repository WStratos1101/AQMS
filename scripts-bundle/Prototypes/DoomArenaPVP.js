// Transpiled by AQMS Roslyn AST Transpiler from Prototypes/DoomArenaPVP.cs

var PvPArmy = globalThis.PvPArmy = class PvPArmy {
  constructor() {
    this.DoomArenaMap = "doomarena";
    this.PvPQuestID = 1063;
    this.QuestTempItem = "Doomwood Token";
    this.QuestTempQuantity = 10;
    this.QuestReward = "1v1 PvP Trophy";
    this.PreferredClass = "Void Highlord";
    this.KillLimit = 10;
    this.Player1Option = ({});
    this.Player2Option = ({});
    this.LoopForeverOption = ({});
    this.OptionsStorage = "PvPArmy";
    this.DontPreconfigure = true;
    this.Options = [this.Player1Option, this.Player2Option, this.LoopForeverOption, CoreBots.Instance.SkipOptions];
    this.Core = Core;
    this.Bot = Bot;
  }
  ScriptMain(Bot) {
    Core.SetOptions();
    this.RunDuel();
    Core.SetOptions(false);
  }
  RunDuel() {
    let configuredPlayer1 = ((__c => __c == null ? null : __c.Get("player1"))(Bot.Config));
    let configuredPlayer2 = ((__c => __c == null ? null : __c.Get("player2"))(Bot.Config));
    if (((!(configuredPlayer1) || String(configuredPlayer1).trim().length === 0) || (!(configuredPlayer2) || String(configuredPlayer2).trim().length === 0))) {
      Core.Logger("Player 1 and Player 2 must both be configured.");
      return;
    }
    let player1 = String(String(configuredPlayer1 || "").toLowerCase() || "").trim();
    let player2 = String(String(configuredPlayer2 || "").toLowerCase() || "").trim();
    let username = String(String(Core.Username() || "").toLowerCase() || "").trim();
    let loopForever = (((__c => __c == null ? null : __c.Get("loopForever"))(Bot.Config)) ?? false);
    if ((player1 === player2)) {
      Core.Logger("Player 1 and Player 2 must be different accounts.");
      return;
    }
    if (((username !== player1) && (username !== player2))) {
      Core.Logger(`This account (${Core.Username()}) is not configured as Player 1 or Player 2.`);
      return;
    }
    let isPlayer1 = (username === player1);
    this.EnableDuelInvites();
    if (isPlayer1) {
      this.EquipPreferredClass();
      Core.AddDrop(this.QuestReward);
      if (!Bot.Quests.IsDailyComplete(this.PvPQuestID)) {
        Core.EnsureAccept(this.PvPQuestID);
        this.HandlePvPQuest();
      } else {
        Core.Logger(`Daily quest ${this.PvPQuestID} has already been completed today.`);
      }
    }
    let syncFile = this.GetSyncFilePath(player1, player2);
    if (isPlayer1) {
      this.ResetRoundSync(syncFile);
    } else {
      Bot.Skills.Stop();
    }
    try {
      if (isPlayer1) {
        this.SendDuelRequest(player2, syncFile, 0);
      } else {
        if (this.WaitForChallengeSent(syncFile, 0)) {
          this.AcceptDuelRequest(player1);
        } else {
          return;
        }
      }
      for (let round = 1; (((loopForever || (round <= this.KillLimit))) && !Bot.ShouldStop()); round++) {
        if (isPlayer1) {
          if (!this.WaitForPlayer(player2)) {
            Core.Logger(`${player2} did not appear after the duel request was accepted.`);
            return;
          }
          this.AttackPlayerUntilDefeated(player2);
          this.HandlePvPQuest();
          if ((!loopForever && (round === this.KillLimit))) {
            Core.Logger(`${this.KillLimit} kills completed.`);
            break;
          }
          if ((Bot.ShouldStop() || !this.WaitForRoundReady(syncFile, round))) {
            return;
          }
          if (!this.JoinDoomArena()) {
            return;
          }
          this.HandlePvPQuest();
          this.SendDuelRequest(player2, syncFile, round);
        } else {
          if (!this.WaitForDeathAndRespawn()) {
            return;
          }
          if ((!loopForever && (round === this.KillLimit))) {
            Core.Logger(`${this.KillLimit} deaths completed.`);
            break;
          }
          if (!this.JoinDoomArena()) {
            return;
          }
          Core.Logger("Player 2 reached /doomarena. Waiting 2 seconds.");
          Core.Sleep(2000);
          this.SignalRoundReady(syncFile, round);
          if (!this.WaitForChallengeSent(syncFile, round)) {
            return;
          }
          this.AcceptDuelRequest(player1);
        }
      }
    } finally {
      if (isPlayer1) {
        this.ResetRoundSync(syncFile);
      }
    }
  }
  EquipPreferredClass() {
    if ((Bot.Inventory.Contains(this.PreferredClass) || Bot.Bank.Contains(this.PreferredClass))) {
      Core.Equip(this.PreferredClass);
    }
  }
  EnableDuelInvites() {
    if (Bot.Flash.GetGameObject("uoPref.bDuel")) {
      return;
    }
    Core.Logger("Enabling duel invitations for the PvP script.");
    Core.SendPackets("%xt%zm%cmd%1%uopref%bDuel%true%");
  }
  SendDuelRequest(player2, syncFile, round) {
    Core.Logger(`Challenging ${player2} to a duel.`);
    Core.SendPackets(`%xt%zm%duel%1%${player2}%`);
    this.WriteSyncState(syncFile, `challenged:${round}`);
    Core.Sleep(2500);
  }
  AcceptDuelRequest(player1) {
    Core.Sleep(2000);
    Core.Logger(`Accepting ${player1}'s duel.`);
    Core.SendPackets(`%xt%zm%da%1%${player1}%`);
  }
  WaitForDeathAndRespawn() {
    Core.Logger("Waiting for Player 2 to be defeated.");
    while ((!Bot.ShouldStop() && Bot.Player.Alive())) {
      Core.Sleep(250);
    }
    if (Bot.ShouldStop()) {
      return false;
    }
    Core.Logger("Player 2 was defeated. Waiting to respawn.");
    while ((!Bot.ShouldStop() && !Bot.Player.Alive())) {
      Core.Sleep(250);
    }
    return !Bot.ShouldStop();
  }
  JoinDoomArena() {
    let currentMap = Bot.Map.Name();
    if (!(String(currentMap || "").toLowerCase() === String(this.DoomArenaMap || "").toLowerCase())) {
      Core.Logger(`Joining /${this.DoomArenaMap}.`);
      Core.Join(this.DoomArenaMap);
    }
    let joinedDoomArena = Bot.Wait.ForMapLoad(this.DoomArenaMap);
    if (!joinedDoomArena) {
      (currentMap = Bot.Map.Name());
      Core.Logger(`Failed to reach /${this.DoomArenaMap}. Current map: /${currentMap}.`);
    }
    return (joinedDoomArena && !Bot.ShouldStop());
  }
  HandlePvPQuest() {
    if (Bot.Quests.IsDailyComplete(this.PvPQuestID)) {
      return;
    }
    let currentMap = Bot.Map.Name();
    if (!(String(currentMap || "").toLowerCase() === String(this.DoomArenaMap || "").toLowerCase())) {
      return;
    }
    if (!Bot.TempInv.Contains(this.QuestTempItem, this.QuestTempQuantity)) {
      return;
    }
    Core.Logger(`Turning in quest ${this.PvPQuestID} for ${this.QuestReward} (${this.QuestTempQuantity} ${this.QuestTempItem}).`);
    if (!Core.EnsureCompleteChoose(this.PvPQuestID, [this.QuestReward])) {
      Core.Logger(`Failed to turn in quest ${this.PvPQuestID}.`);
      return;
    }
    Core.Logger(`Daily quest ${this.PvPQuestID} completed.`);
  }
  WaitForPlayer(playerName, timeoutSeconds = 20) {
    let player = null;
    let attempts = (timeoutSeconds * 10);
    while ((!Bot.ShouldStop() && (attempts-- > 0))) {
      if ((Bot.Map.TryGetPlayer(playerName, null) && (!(player == null)))) {
        return true;
      }
      Core.Sleep(100);
    }
    return false;
  }
  GetSyncFilePath(player1, player2) {
    return Path.Combine(ClientFileSources.SkuaOptionsDIR, `PvPArmy-${player1}-${player2}.sync`);
  }
  ResetRoundSync(syncFile) {
    try {
      if (File.Exists(syncFile)) {
        File.Delete(syncFile);
      }
    } catch (ex) {
      Core.Logger(`Could not reset the PvP synchronization file: ${ex.Message}`);
    }
  }
  SignalRoundReady(syncFile, round) {
    this.WriteSyncState(syncFile, `ready:${round}`);
    Core.Logger(`Player 2 is ready for duel round ${(round + 1)}.`);
  }
  WaitForRoundReady(syncFile, round) {
    Core.Logger(`Waiting for Player 2 to prepare duel round ${(round + 1)}.`);
    return this.WaitForSyncState(syncFile, `ready:${round}`);
  }
  WaitForChallengeSent(syncFile, round) {
    Core.Logger(`Waiting for Player 1 to send duel round ${(round + 1)}.`);
    return this.WaitForSyncState(syncFile, `challenged:${round}`);
  }
  WriteSyncState(syncFile, state) {
    while (!Bot.ShouldStop()) {
      try {
        File.WriteAllText(syncFile, state);
        return;
      } catch (_err) {
        Core.Sleep(250);
      }
    }
  }
  WaitForSyncState(syncFile, state) {
    while (!Bot.ShouldStop()) {
      try {
        if ((File.Exists(syncFile) && (String(File.ReadAllText(syncFile) || "").trim() === state))) {
          return true;
        }
      } catch (_err) {
      }
      Core.Sleep(250);
    }
    return false;
  }
  AttackPlayerUntilDefeated(playerName) {
    let player = null;
    let missingAttempts = 0;
    let className = ((Bot.Player.CurrentClass?.Name) ?? "generic");
    Core.Logger(`Starting Advanced Skills for ${className}.`);
    Bot.Skills.StartAdvanced(className, false);
    try {
      while (!Bot.ShouldStop()) {
        if ((!Bot.Map.TryGetPlayer(playerName, null) || (player == null))) {
          if ((++missingAttempts >= 20)) {
            Core.Logger(`${playerName} is no longer in the current map.`);
            return;
          }
          Core.Sleep(250);
          continue;
        }
        (missingAttempts = 0);
        if ((player.HP <= 0)) {
          break;
        }
        Bot.Combat.AttackPlayer(playerName);
        Core.Sleep();
      }
    } finally {
      Bot.Skills.Stop();
      Bot.Combat.CancelTarget();
    }
    Core.Logger(`${playerName} has 0 HP. Duel sequence complete.`);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new PvPArmy();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
