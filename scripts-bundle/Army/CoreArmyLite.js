// Transpiled by AQMS Roslyn AST Transpiler from Army/CoreArmyLite.cs
if (typeof Include === "function") Include("CoreFarms.js");

var CoreArmyLite = globalThis.CoreArmyLite = class CoreArmyLite {
  constructor() {
    this.cellToAggro = [];
    this.aggroCTS = null;
    this._getCellsForSmartAggroMon = false;
    this.player1 = ({});
    this.player2 = ({});
    this.player3 = ({});
    this.player4 = ({});
    this.player5 = ({});
    this.player6 = ({});
    this.player7 = ({});
    this.player8 = ({});
    this.player9 = ({});
    this.player10 = ({});
    this.player11 = ({});
    this.player12 = ({});
    this.player13 = ({});
    this.player14 = ({});
    this.player15 = ({});
    this.player16 = ({});
    this.player17 = ({});
    this.player18 = ({});
    this.player19 = ({});
    this.player20 = ({});
    this.packetDelay = ({});
    this.stopping = false;
    this.SellToSyncOn = false;
    this._doForAllIndex = 0;
    this.doForAllAccountDetails = null;
    this.BlacklistedServers = ["artix", "sir ver", "yorumi", "gravelyn", "galanoth", "class test realm", `${null}`];
    this.b_playerName = null;
    this.b_doLockedMaps = true;
    this.b_doCopyWalk = false;
    this.b_hibernationTimer = 0;
    this.b_shouldHibernate = true;
    this.LockedZoneWarning = false;
    this.MapUnavailable = false;
    this.insideLockedMaps = false;
    this.b_allocRoomNr = 0;
    this.b_prevRoom = null;
    this.moveX = 0;
    this.moveY = 0;
    this.moveSpeed = 0;
    this.b_breakOnMap = null;
    this.Bot = Bot;
    this.Core = Core;
    this.AggroMonPacketDelay = 500;
  }
  get aggroCTS() { return __singleton("CancellationTokenSource"); }
  set aggroCTS(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get armyLogging() { return __singleton("ArmyLogging"); }
  set armyLogging(_v) {}
  get _AggroMonCells() { return (this.__AggroMonCells = this.__AggroMonCells ?? []); }
  set _AggroMonCells(_v) {}
  get _AggroMonNames() { return (this.__AggroMonNames = this.__AggroMonNames ?? []); }
  set _AggroMonNames(_v) {}
  get _AggroMonIDs() { return (this.__AggroMonIDs = this.__AggroMonIDs ?? []); }
  set _AggroMonIDs(_v) {}
  get _AggroMonMIDs() { return (this.__AggroMonMIDs = this.__AggroMonMIDs ?? []); }
  set _AggroMonMIDs(_v) {}
  get _SmartAggroMonCells() { return (this.__SmartAggroMonCells = this.__SmartAggroMonCells ?? []); }
  set _SmartAggroMonCells(_v) {}
  get _attackPriority() { return (this.__attackPriority = this.__attackPriority ?? []); }
  set _attackPriority(_v) {}
  get _LockedMapsList() { return (this.__LockedMapsList = this.__LockedMapsList ?? []); }
  set _LockedMapsList(_v) {}
  ScriptMain(bot) {
    Core.RunCore();
  }
  setLogName(name) {
    this.armyLogging.setLogName(name);
  }
  registerMessage(message, delPrevMsg = true) {
    this.armyLogging.registerMessage(message);
    if (delPrevMsg) {
      let player1 = Bot.Config.Get("player1");
      if ((!(!(player1) || String(player1).trim().length === 0) && (String(player1 || "").toLowerCase() === String(Core.Username() || "").toLowerCase()))) {
        Core.Logger("Clearing log");
        this.armyLogging.ClearLogFile();
      }
    }
  }
  ClearLogFile() {
    let player1 = Bot.Config.Get("player1");
    if ((!(!(player1) || String(player1).trim().length === 0) && (String(player1 || "").toLowerCase() === String(Core.Username() || "").toLowerCase()))) {
      Core.Logger("Clearing log");
      this.armyLogging.ClearLogFile();
    }
  }
  isEmpty() {
    return this.armyLogging.isEmpty();
  }
  isAlreadyInLog(playersList) {
    return this.armyLogging.isAlreadyInLog(playersList);
  }
  sendDone(tryCount = 1) {
    let attempts = 0;
    while ((attempts < tryCount)) {
      try {
        if (!this.armyLogging.isAlreadyInLog(this.Players())) {
          this.armyLogging.WriteLog(`${String(Core.Username() || "").toLowerCase()}:done:${this.armyLogging.message}`);
          return true;
        }
        attempts++;
      } catch (_err) {
        attempts++;
      }
      Core.Sleep();
    }
    return false;
  }
  isDone(tryCount = 1, players = null) {
    let attempts = 0;
    while ((attempts < tryCount)) {
      try {
        let playerArray = (players ?? this.Players());
        if (this.armyLogging.isAlreadyInLog(playerArray)) {
          return true;
        }
      } catch (_err) {
      }
      attempts++;
      Core.Sleep();
    }
    return false;
  }
  AggroIfAnyPlayers() {
    const __self = this;
    let playerObject = null;
    if ((!(this.aggroCTS == null))) {
      this.AggroMonStop();
    }
    let players = this.Players();
    let partySize = players.length;
    let AggroMonMapIDs = this._AggroMonMIDs;
    for (const player of __iter(players)) {
      if ((String(player || "").toLowerCase() !== String(Core.Username() || "").toLowerCase())) {
        Bot.Map.TryGetPlayer(player, null);
        if ((playerObject != null)) {
          AddMapIDs(GetMapIDs(Bot.Monsters.GetMonstersByCell(playerObject.Cell)));
        }
      }
    }
    ((__c => __c == null ? null : __c.Cancel())(this.aggroCTS));
    ((__c => __c == null ? null : __c.Dispose())(this.aggroCTS));
    (this.aggroCTS = []);
    Task.Run((() => { while ((!Bot.ShouldStop() && !this.aggroCTS.IsCancellationRequested)) {   try {     if ((AggroMonMapIDs.length > 0)) {       Bot.Send.Packet(this.AggroMonPacket(Array.from(AggroMonMapIDs || [])));     }     Task.Delay(this.AggroMonPacketDelay);   } catch (_err) {   } } (this.aggroCTS = null);  }));
    function GetMapIDs(monsterData) {
      return Array.from((monsterData || []).map((m => m.MapID)) || []);
    }
    function AddMapIDs(MMIDs) {
      for (const ID of __iter(MMIDs)) {
        if (!(AggroMonMapIDs || []).includes(ID)) {
          (AggroMonMapIDs.push(ID));
        }
      }
    }
  }
  AggroMonStart(map = null, _cell = null, _pad = null) {
    const __self = this;
    if ((!(this.aggroCTS == null))) {
      this.AggroMonStop();
    }
    (Core.PrivateRooms = true);
    (Core.PrivateRoomNumber = this.getRoomNr());
    Bot.Map.Join(`${map}-${Core.PrivateRoomNumber}`, "Enter", "Spawn", false);
    if ((map != null)) {
      Bot.Wait.ForMapLoad(map);
    }
    Bot.Map.Jump((_cell ?? "Enter"), (_pad ?? "Spawn"), false);
    Bot.Wait.ForCellChange((_cell ?? "Enter"));
    for (let i = 1; (i <= 10); i++) {
      Bot.Config.Get(`player${i}`);
    }
    Core.Logger(`Party Size: ${this.PartySize()}`);
    if ((map != null)) {
      this.WaitForPartyCell((_cell ?? Bot.Player.Cell()), (_pad ?? Bot.Player.Pad()), this.PartySize());
    }
    let AggroMonMapIDs = [];
    function PopulateAggroMonMapIDs() {
      for (const cell of __iter(__self._AggroMonCells)) {
        for (const id of __iter((Bot.Monsters.GetMonstersByCell(cell) || []).map((m => m.MapID)))) {
          (AggroMonMapIDs.push(id));
        }
      }
      for (const name of __iter(__self._AggroMonNames)) {
        for (const id of __iter(((Bot.Monsters.MapMonsters || []).filter((m => (m.Name === name))) || []).map((m => m.MapID)))) {
          (AggroMonMapIDs.push(id));
        }
      }
      for (const id of __iter(__self._AggroMonIDs)) {
        for (const mapId of __iter(((Bot.Monsters.MapMonsters || []).filter((m => ((m.ID === id) || (m.MapID === id)))) || []).map((m => m.MapID)))) {
          (AggroMonMapIDs.push(mapId));
        }
      }
      for (const mapID of __iter(__self._AggroMonMIDs)) {
        (AggroMonMapIDs.push(mapID));
      }
    }
    PopulateAggroMonMapIDs();
    ((__c => __c == null ? null : __c.Cancel())(this.aggroCTS));
    ((__c => __c == null ? null : __c.Dispose())(this.aggroCTS));
    (this.aggroCTS = []);
    Task.Run((() => { while ((!Bot.ShouldStop() && !this.aggroCTS.IsCancellationRequested)) {   try {     if ((Bot.Player.Alive() && (Bot.Player.Cell() === _cell))) {       Bot.Send.Packet(this.AggroMonPacket(Array.from(AggroMonMapIDs || [])));     }     Task.Delay(this.AggroMonPacketDelay);   } catch (_err) {   } } ((__c => __c == null ? null : __c.Cancel())(this.aggroCTS)); ((__c => __c == null ? null : __c.Dispose())(this.aggroCTS)); (this.aggroCTS = null);  }));
  }
  AggroMonStop(clear = false) {
    (Bot.Options.AttackWithoutTarget = false);
    ((__c => __c == null ? null : __c.Cancel())(this.aggroCTS));
    ((__c => __c == null ? null : __c.Dispose())(this.aggroCTS));
    (this.aggroCTS = null);
    if (clear) {
      this.AggroMonClear();
    }
    Bot.Wait.ForTrue((() => (this.aggroCTS == null)), 30);
    Core.Jump(Bot.Player.Cell(), Bot.Player.Pad());
    if ((this.aggroCTS != null)) {
      /* [skipped: GotoStatement] */
    }
  }
  AggroMonCells(cells) {
    return (this._AggroMonCells = []);
  }
  AggroMonNames(names) {
    return (this._AggroMonNames = []);
  }
  AggroMonIDs(monsterIDs) {
    return (this._AggroMonIDs = []);
  }
  AggroMonMIDs(monsterMapIDs) {
    return (this._AggroMonMIDs = []);
  }
  AggroMonClear() {
    this._AggroMonCells.Clear();
    this._AggroMonNames.Clear();
    this._AggroMonIDs.Clear();
    this._AggroMonMIDs.Clear();
    this._SmartAggroMonCells.Clear();
  }
  AggroMonPacket(MonsterMapIDs) {
    return `%xt%zm%aggroMon%${Bot.Map.RoomID}%${(MonsterMapIDs || []).join("%")}%`;
  }
  SmartAggroMonStart(map, monsters) {
    (Core.PrivateRooms = true);
    (Core.PrivateRoomNumber = this.getRoomNr());
    Bot.Map.Join(`${map}-${Core.PrivateRoomNumber}`, false);
    Bot.Wait.ForMapLoad(map);
    let _monsters = Array.from((Bot.Monsters.MapMonsters || []).filter((m => (!(!(m.Name) || String(m.Name).trim().length === 0) && (monsters || []).some((name => (name === m.Name)))))) || []);
    let cellComparison = ({});
    for (const m of __iter(_monsters)) {
      if (!cellComparison.ContainsKey(m.Cell)) {
        (cellComparison.push(m.Cell, (_monsters || []).filter((t => (t.Name === m.Name))).length));
      }
    }
    let SortedDict = Array.from(cellComparison.OrderBy((kvp => kvp.Value)).ToDictionary((pair => pair.Key), (pair => pair.Value)).Keys || []);
    (cellComparison = null);
    (this._getCellsForSmartAggroMon = true);
    this.DivideOnCells(SortedDict);
    (this._getCellsForSmartAggroMon = false);
    this.AggroMonCells([]);
    this.AggroMonStart(map);
  }
  RunGeneratedAggroMon(map, monNames, questIDs, classtype, drops = null) {
    if ((classtype !== ClassType.None)) {
      Core.EquipClass(classtype);
    }
    if ((questIDs.length > 0)) {
      Core.RegisterQuests([]);
    }
    if ((((drops == null) || (drops.length === 0)) || (drops || []).every((x => (!(x) || String(x).trim().length === 0))))) {
      Bot.Drops.Stop();
    } else {
      Core.AddDrop(Array.from(drops || []));
    }
    this.SmartAggroMonStart(map, []);
    while (!Bot.ShouldStop()) {
      (monNames || []).forEach((monName => { Bot.Combat.Attack(monName); Core.Sleep(500);  }));
    }
    this.AggroMonStop(true);
    if ((questIDs.length > 0)) {
      Core.CancelRegisteredQuests();
    }
  }
  PartyInvite(Name) {
    return Bot.Send.Packet(`%xt%zm%gp%1%pi%${Name}%`);
  }
  PartyAccept(partyID) {
    return Bot.Send.Packet(`%xt%zm%gp%1%pa%${partyID}%`);
  }
  PartyKick(Name) {
    return Bot.Send.Packet(`%xt%zm%gp%1%pk%${Name}%`);
  }
  PartyLeave() {
    return Bot.Send.Packet(`%xt%zm%gp%1%pl%`);
  }
  PartySummon(Name) {
    return Bot.Send.Packet(`%xt%zm%gp%1%ps%${Name}%`);
  }
  PartySummonAccept() {
    return Bot.Send.Packet("%xt%zm%gp%1%psa%");
  }
  PartyPromote(Name) {
    return Bot.Send.Packet(`%xt%zm%gp%1%pp%${Name}%`);
  }
  PartyOn() {
    return Bot.Send.Packet("%xt%zm%cmd%1%partyon%");
  }
  PartyMemberArray() {
    let members = Bot.Flash.GetGameObject("world.partyMembers");
    return ((__c => __c == null ? null : Array.from(__c.Concat([String(Core.Username() || "").toLowerCase()]) || []))(members));
  }
  getPartyLeader() {
    return Bot.Flash.GetGameObject("world.partyOwner");
  }
  isPartyLeader() {
    return (String(Core.Username() || "").toLowerCase() === String(((this.getPartyLeader() ?? "")) || "").toLowerCase());
  }
  getPartyID() {
    return Bot.Flash.GetGameObject("world.partyID");
  }
  PartyManagement(packet) {
    let type = packet["params"].type;
    let data = packet["params"].dataObj;
    if ((type === "json")) {
      let cmd = data.cmd;
      switch (cmd) {
        case "pi":
          let partyID = data.pid;
          this.PartyAccept(partyID);
          Core.Logger(`Joined the party`);
          Core.Sleep();
          Bot.Map.Jump(Bot.Player.Cell(), Bot.Player.Pad());
          break;
        case "ps":
          this.PartySummonAccept();
          Core.Logger(`Accepted the summon`);
          break;
        case "pr":
          let prUNM = data.unm;
          if ((!Bot.ShouldStop() && this.stopping)) {
            (this.stopping = true);
            Core.Logger(`A member has left the party, stopping the bot`);
            Bot.StopSync(true);
          }
          break;
      }
    }
  }
  monsterAvail(monsterList) {
    for (let i = 0; (i < monsterList.length); i++) {
      if (this.IsMonsterAlive(monsterList[i])) {
        return true;
      }
    }
    return false;
  }
  doPriorityAttack(monsterList) {
    let x = null;
    for (let i = 0; (i < monsterList.length); i++) {
      if (this.IsMonsterAlive(monsterList[i])) {
        if (Int32.TryParse(monsterList[i], null)) {
          Bot.Combat.Attack(x);
          return;
        }
      }
    }
  }
  IsMonsterAlive(monster) {
    try {
      let jsonData = Bot.Flash.Call("availableMonsters");
      if ((!(jsonData) || String(jsonData).trim().length === 0)) {
        return false;
      }
      let monsters = JArray.Parse(jsonData);
      if ((monsters.length === 0)) {
        return false;
      }
      if ((monster === "*")) {
        for (const mon of __iter(monsters)) {
          let intState = ((__c => __c == null ? null : String(__c))(mon["intState"]));
          if ((((!(intState) || String(intState).trim().length === 0) || (intState === "1")) || (intState === "2"))) {
            return true;
          }
        }
        return false;
      }
      let isByMapID = String(monster || "").toLowerCase().startsWith(String("id-" || "").toLowerCase());
      let identifier = (isByMapID ? monster.Substring(3) : monster);
      for (const mon of __iter(monsters)) {
        let match = (isByMapID ? (((__c => __c == null ? null : String(__c))(mon["MonMapID"])) === identifier) : (((__c => __c == null ? null : String(__c))(mon["strMonName"])) === identifier));
        if (match) {
          let intState = ((__c => __c == null ? null : String(__c))(mon["intState"]));
          if ((((!(intState) || String(intState).trim().length === 0) || (intState === "1")) || (intState === "2"))) {
            return true;
          } else {
            if ((intState === "0")) {
              return false;
            }
          }
        }
      }
      return true;
    } catch (_err) {
      return true;
    }
  }
  StartFarm(item, quant) {
    let needSendDone = true;
    let countCheck = 0;
    while (!Bot.ShouldStop()) {
      if ((Core.CheckInventory(item, quant) && needSendDone)) {
        if (this.sendDone()) {
          (needSendDone = false);
        }
      }
      if (((!needSendDone && this.isDone()) && (countCheck === 10))) {
        break;
      }
      countCheck++;
      if ((countCheck > 10)) {
        (countCheck = 0);
      }
      if (this.IsMonsterAlive("*")) {
        Bot.Combat.Attack("*");
      }
      Bot.Sleep(100);
    }
  }
  StartFarmRep(faction, rank) {
    let needSendDone = true;
    let countCheck = 0;
    while (!Bot.ShouldStop()) {
      if (((this.Farm.FactionRank(faction) >= rank) && needSendDone)) {
        if (this.sendDone()) {
          (needSendDone = false);
        }
      }
      if (((!needSendDone && this.isDone()) && (countCheck === 10))) {
        break;
      }
      countCheck++;
      if ((countCheck > 10)) {
        (countCheck = 0);
      }
      if (this.IsMonsterAlive("*")) {
        Bot.Combat.Attack("*");
      }
      Bot.Sleep(100);
    }
  }
  StartFarmGold(quant) {
    let needSendDone = true;
    let countCheck = 0;
    while (!Bot.ShouldStop()) {
      if (((Bot.Player.Gold() >= quant) && needSendDone)) {
        if (this.sendDone()) {
          (needSendDone = false);
        }
      }
      if (((!needSendDone && this.isDone()) && (countCheck === 10))) {
        break;
      }
      countCheck++;
      if ((countCheck > 10)) {
        (countCheck = 0);
      }
      if (this.IsMonsterAlive("*")) {
        Bot.Combat.Attack("*");
      }
      Bot.Sleep(100);
    }
  }
  getRoomNr() {
    let uniqueIdentifier = `${Environment.MachineName}_${Environment.UserName}_${DateTime.Now.Year}${DateTime.Now.Month}${DateTime.Now.Day}${DateTime.Now.Hour}`;
    let sha256 = SHA256.Create();
    let hash = sha256.ComputeHash(Encoding.UTF8.GetBytes(uniqueIdentifier));
    let combinedDigits = __singleton("StringBuilder");
    for (let i = 0; (i < hash.length); i++) {
      let digit = (((hash[i] + i)) % 10);
      combinedDigits.Append(digit);
    }
    if ((combinedDigits.length < 5)) {
      combinedDigits.Append("0", (5 - combinedDigits.length));
    }
    let roomNumberStr = String(combinedDigits).Substring(0, 5);
    if ((roomNumberStr[0] === "0")) {
      (roomNumberStr = string.Concat("1", roomNumberStr.AsSpan(1)));
    }
    return parseInt(roomNumberStr, 10);
  }
  DivideOnCells(cells) {
    let _players = this.Players();
    if (((cells == null) || (cells.length === 0))) {
      let monsters = Bot.Monsters.MapMonsters;
      if (((monsters == null) || (monsters.length === 0))) {
        return;
      }
      let _cells = [];
      for (const cell of __iter((monsters || []).map((m => m.Cell)))) {
        if (!(_cells || []).includes(cell)) {
          (_cells.push(cell));
        }
      }
      (cells = []);
    }
    let cellCount = 0;
    let username = String(Core.Username() || "").toLowerCase();
    for (const p of __iter(_players)) {
      let cell = cells[cellCount];
      if ((this._getCellsForSmartAggroMon && !(this._SmartAggroMonCells || []).includes(cell))) {
        (this._SmartAggroMonCells.push(cell));
      }
      if ((username === p)) {
        Bot.Map.Jump(cell, "Left", false);
        Bot.Wait.ForCellChange(cell);
        Bot.Player.SetSpawnPoint();
      }
      (cellCount = ((cellCount === (cells.length - 1)) ? 0 : (cellCount + 1)));
    }
  }
  DivideOnCellsPriority(cells, priorityCell, setAggro = false, log = false, equipClass = false) {
    let _players = this.Players();
    if (log) {
      Core.Logger(`divide on cells: ${(cells || []).join(",")}. priority cell: ${priorityCell}`);
    }
    if (setAggro) {
      this.cellToAggro.Clear();
      let playerCount = _players.length;
      let _cellCount = cells.length;
      let aggroCell = ((playerCount > _cellCount) ? _cellCount : playerCount);
      for (let i = 0; (i < aggroCell); i++) {
        (this.cellToAggro.push(cells[i]));
      }
      this.AggroMonCells([]);
    }
    if ((!(priorityCell) || String(priorityCell).trim().length === 0)) {
      let cellCount = 0;
      let username = String(Core.Username() || "").toLowerCase();
      for (const p of __iter(_players)) {
        let cell = cells[cellCount];
        if ((username === p)) {
          Core.Logger(`i am on cell: ${cell}`);
          Core.Jump(cell, "Left");
        }
        (cellCount = ((cellCount === (cells.length - 1)) ? 0 : (cellCount + 1)));
      }
    } else {
      let playersCount = _players.length;
      let username = String(Core.Username() || "").toLowerCase();
      for (let i = 0; (i < playersCount); i++) {
        let p = _players[i];
        let cell = ((((cells.length > 0) && (i < cells.length))) ? cells[i] : priorityCell);
        if ((username === p)) {
          Core.Logger(`i am on cell: ${cell}`);
          if (equipClass) {
            if (cell.Equals(priorityCell)) {
              Core.EquipClass(ClassType.Solo);
            } else {
              Core.EquipClass(ClassType.Farm);
            }
          }
          Core.Jump(cell, "Left");
        }
      }
    }
  }
  waitForSignal(message, players = null, delPrevMsg = false) {
    this.registerMessage(message, delPrevMsg);
    while (!Bot.ShouldStop()) {
      this.sendDone(10);
      if (this.isAlreadyInLog([String(Core.Username() || "").toLowerCase()])) {
        break;
      }
      Bot.Sleep(500);
    }
    while (!Bot.ShouldStop()) {
      if (((players == null) ? this.isDone(10) : this.isDone(10, players))) {
        break;
      }
      Bot.Sleep(500);
    }
  }
  WaitForPartyCell(cell = null, pad = null, playerCount = null, timeoutSeconds = 60) {
    if (!(!(cell) || String(cell).trim().length === 0)) {
      Bot.Map.Jump(cell, (pad ?? "Left"), false);
      Bot.Wait.ForCellChange(cell);
    }
    let expectedPlayers = Array.from(((this.Players() || []).filter((p => !(!(p) || String(p).trim().length === 0))) || []).map((p => String(String(p || "").trim() || "").toLowerCase())) || []);
    let requiredCount = (playerCount ?? this.PartySize());
    Core.Logger(`Waiting for players: ${(expectedPlayers || []).join(", ")}`);
    let startTime = DateTime.UtcNow;
    while ((!Bot.ShouldStop() && (Bot.Map.PlayerNames != null))) {
      if ((((DateTime.UtcNow - startTime)).TotalSeconds > timeoutSeconds)) {
        Core.Logger("Timeout reached. Lobby may be bugged or some players are missing.");
        break;
      }
      let currentPlayers = ((Bot.Map.PlayerNames || []).filter((x => !(!(x) || String(x).trim().length === 0))) || []).map((x => String(String(x || "").trim() || "").toLowerCase())).ToHashSet();
      let missing = Array.from((expectedPlayers || []).filter((p => !(currentPlayers || []).includes(p))) || []);
      if ((!((missing || []).length > 0) && (currentPlayers.length >= requiredCount))) {
        Core.Logger("All players found!");
        break;
      }
      if (((missing || []).length > 0)) {
        Core.Logger(`Missing: ${(missing || []).join(", ")}`);
      }
      Core.Sleep(1000);
    }
  }
  Players() {
    let players = [];
    let index = 1;
    while ((!Bot.ShouldStop() && (index <= 20))) {
      if ((Bot.Config == null)) {
        Core.Logger("Configuration is null.");
        break;
      }
      let playerName = Bot.Config.Get(`player${index}`);
      if ((!(playerName) || String(playerName).trim().length === 0)) {
        index++;
        continue;
      }
      (players.push(String(String(playerName || "").toLowerCase() || "").trim()));
      index++;
    }
    return [];
  }
  PartySize() {
    return ((this.Players() == null) ? 0 : ((this.Players() || []).filter((x => !(!(x) || String(x).trim().length === 0))) || []).length);
  }
  WaitForParty(map, item = null, playerMax = -1) {
    const __self = this;
    (Bot.Events.PlayerAFK += this.PlayerAFK);
    let allPlayers = this.Players();
    let targetPartySize = ((playerMax > 0) ? playerMax : this.PartySize());
    let playersHere = [Core.Username()];
    Core.Join(map, "Enter", "Spawn");
    Bot.Wait.ForMapLoad(map);
    let logCount = 0;
    let butlerTimer = 0;
    let hasWaited = false;
    while (((playersHere.length < targetPartySize) && !Bot.ShouldStop())) {
      TrackPlayers(allPlayers, playersHere);
      if ((++logCount >= 15)) {
        Core.Logger(`Waiting for the party${(((item == null) ? "" : ` to farm ${item}`))} [${playersHere.length}/${targetPartySize}]`);
        (hasWaited = true);
        (logCount = 0);
      }
      Core.Sleep(1000);
      if (((playersHere.length < targetPartySize) && (++butlerTimer >= 30))) {
        let missingPlayers = (allPlayers || []).filter((p => !(playersHere || []).includes(p)));
        for (const missing of __iter(missingPlayers)) {
          HandleMissingPlayer(missing, playersHere, map);
        }
        (butlerTimer = 0);
        (logCount = 0);
      }
    }
    if (hasWaited) {
      Core.Logger(`Party complete [${targetPartySize}/${targetPartySize}]`);
    }
    Core.Sleep(3500);
    function TrackPlayers(expected, seen) {
      if ((Bot.Map.PlayerNames == null)) {
        return;
      }
      for (const name of __iter(Bot.Map.PlayerNames)) {
        if ((expected || []).includes(name)) {
          (seen.push(name));
        }
      }
    }
    function HandleMissingPlayer(missing, seen, currentMap) {
      (__self.b_breakOnMap = Bot.Map.Name());
      Core.Logger(`Missing ${missing}, initiating Butler.cs`);
      Core.Logger(`Butler active until in map /${currentMap}`);
      __self.Butler(missing, __self.getRoomNr());
      Core.Logger(`${missing} has rejoined ${__self.b_breakOnMap}. Continuing...`);
      (seen.push(missing));
    }
    function PlayerAFK() {
      Core.Logger("Anti-AFK engaged");
      Core.Sleep(1500);
      Bot.Send.Packet("%xt%zm%afk%1%false%");
    }
  }
  SellToSync(item, quant) {
    if ((Core.CheckInventory(item, quant) || (item == null))) {
      return true;
    }
    if (this.SellToSyncOn) {
      Core.SellItem(item, true);
    }
    return false;
  }
  doForAll() {
    let name = null;
    let pass = null;
    if (Bot.ShouldStop()) {
      return false;
    }
    (this.doForAllAccountDetails = this.doForAllAccountDetails ?? this.readManager());
    if (((this.doForAllAccountDetails == null) || (this._doForAllIndex >= this.doForAllAccountDetails.length))) {
      return false;
    }
    (Bot.Options.AutoRelogin = false);
    (Bot.Options.AutoReloginAny = false);
    void (this.doForAllAccountDetails[this._doForAllIndex]);
    let alreadyOnAccount = (Bot.Player.IsLoggedIn() && (String(Core.Username() || "").toLowerCase() === String(name || "").toLowerCase()));
    if (!alreadyOnAccount) {
      Bot.Servers.SetLoginInfo(name, pass);
      let attemptedServers = [];
      let connected = false;
      for (let attempt = 0; ((attempt < 3) && !Bot.ShouldStop()); attempt++) {
        let servers = [];
        try {
          (servers = Bot.Servers.GetServers(true).AsTask().GetAwaiter().GetResult());
        } catch (ex) {
          Core.Logger(`Could not refresh AQW server status: ${ex.Message}`, "AccountManager", true);
          return false;
        }
        let availableServers = Array.from((servers || []).filter((server => ((((((server != null) && !(!(server.Name) || String(server.Name).trim().length === 0)) && !(!(server.IP) || String(server.IP).trim().length === 0)) && server.Online) && !(((server.MaxPlayers > 0) && (server.PlayerCount >= server.MaxPlayers)))) && !(attemptedServers || []).includes(server.Name)))) || []);
        if ((availableServers.length === 0)) {
          Core.Logger("No online servers with available capacity were found. The current account has not been switched.", "AccountManager", true);
          return false;
        }
        let preferredServers = Array.from((availableServers || []).filter((server => (server.Name.Equals("Twilly", StringComparison.OrdinalIgnoreCase) || server.Name.Equals("Twig", StringComparison.OrdinalIgnoreCase)))) || []);
        let targetServer = ((preferredServers.length > 0) ? preferredServers[Random.Shared.Next(preferredServers.length)] : ((availableServers.OrderBy((server => ((server.MaxPlayers > 0) ? (server.PlayerCount / server.MaxPlayers) : double.MaxValue))).ThenBy((server => server.PlayerCount)) || [])[0] ?? null));
        (attemptedServers.push(targetServer.Name));
        Core.Logger(`Switching ${name} to ${targetServer.Name} (${targetServer.PlayerCount}/${targetServer.MaxPlayers} players).`, "AccountManager");
        if (Bot.Servers.Relogin(targetServer.Name)) {
          (connected = true);
          break;
        }
        Core.Logger(`Could not connect to ${targetServer.Name}; checking another available server.`, "AccountManager", true);
      }
      if (!connected) {
        Core.Logger(`Failed to switch to ${name} after checking up to three available servers.`, "AccountManager", true);
        return false;
      }
    }
    if (!Bot.Wait.ForTrue((() => Bot.Player.IsLoggedIn()), 30)) {
      Core.Logger(`Timed out waiting for ${name} to finish loading after connecting.`, "AccountManager", true);
      return false;
    }
    (Core.IsMember = Bot.Player.IsMember());
    Bot.Wait.ForMapLoad("battleon");
    if ((((__c => __c == null ? null : ((__c => __c == null ? null : (__c || []).some((i => ((i?.Equipped) === true))))(__c.Items)))(Bot.House)) === true)) {
      Bot.Send.Packet(`%xt%zm%house%1%${Bot.Player.Username()}%`);
      Bot.Wait.ForMapLoad("house");
      Core.Sleep();
    } else {
      Core.Join("whitemap");
    }
    if ((((__c => __c == null ? null : __c.GetGameObject("ui.mcPopup.currentLabel"))(Bot.Flash)) !== "\u0022Bank\u0022")) {
      ((__c => __c == null ? null : __c.Open())(Bot.Bank));
    }
    ((__c => __c == null ? null : __c.Load())(Bot.Bank));
    Core.ReadCBO();
    this._doForAllIndex++;
    return true;
  }
  readManager() {
    let accountsToReturn = [];
    try {
      let accounts = Bot.Accounts.GetAllAccounts();
      for (const account of __iter(accounts)) {
        if ((!(!((account?.Username)) || String((account?.Username)).trim().length === 0) && !(!(account.Password) || String(account.Password).trim().length === 0))) {
          (accountsToReturn.push([account.Username, account.Password]));
        }
      }
    } catch (ex) {
      Core.Logger(`Failed to load managed accounts from VibeSkua settings: ${ex.Message}`, "AccountManager", true, true);
      return Array.Empty();
    }
    if ((accountsToReturn.length === 0)) {
      Core.Logger("No managed accounts were returned by VibeSkua. Add or verify accounts in Skua Manager, then run the script again.", "AccountManager", true);
      return Array.Empty();
    }
    return [];
  }
  Butler(playerName, LockedMaps = true, LockedMapsList = null, classType = ClassType.Farm, CopyWalk = false, roomNr = 1, rejectDrops = true, attackPriority = null, hibernateTimer = 0) {
    const __self = this;
    (Bot.Events.PlayerAFK += this.PlayerAFK);
    if (((!(playerName) || String(playerName).trim().length === 0) || (playerName === "Insert Name"))) {
      Core.Logger("No name was inserted, stopping the bot.", true, true);
    }
    if ((roomNr <= 0)) {
      (roomNr = Core.PrivateRoomNumber);
    }
    (playerName = String(String(playerName || "").trim() || "").toLowerCase());
    (this.b_playerName = playerName);
    (this.b_doLockedMaps = LockedMaps);
    (this.b_doCopyWalk = CopyWalk);
    (this.b_hibernationTimer = hibernateTimer);
    (this.b_shouldHibernate = (this.b_hibernationTimer > 0));
    if (!(!(attackPriority) || String(attackPriority).trim().length === 0)) {
      (this._attackPriority.push(...(String(attackPriority || "").split(",") || [])));
    }
    if (!(!(LockedMapsList) || String(LockedMapsList).trim().length === 0)) {
      (this._LockedMapsList.push(...(String(LockedMapsList || "").split(",") || [])));
    }
    if (!Directory.Exists(CoreBots.ButlerLogDir)) {
      Directory.CreateDirectory(CoreBots.ButlerLogDir);
    }
    File.Create(this.commFile());
    if (((roomNr !== 999999) && (roomNr >= 1000))) {
      (Core.PrivateRooms = true);
      (Core.PrivateRoomNumber = roomNr);
    }
    let bypasses = [598, 3004, 3008, 3484, 3799, 4616, 8107, 9126, 5915, 9814, 7522];
    Bot.Quests.Load(bypasses);
    for (const questId of __iter(bypasses)) {
      Bot.Quests.UpdateQuest(questId);
    }
    Core.SetAchievement(18);
    if ((Bot.Player.Level() < 100)) {
      Bot.Send.ClientPacket("{\u0022t\u0022:\u0022xt\u0022,\u0022b\u0022:{\u0022r\u0022:-1,\u0022o\u0022:{\u0022cmd\u0022:\u0022levelUp\u0022,\u0022intExpToLevel\u0022:\u00220\u0022,\u0022intLevel\u0022:100}}}", "json");
    }
    let retryLimit = 5;
    let retryCount = 0;
    let playerObject = __singleton("PlayerInfo");
    while (!Bot.ShouldStop()) {
      while (((!this.tryGoto(playerName, playerObject, roomNr) && (playerObject != null)) && (retryCount < retryLimit))) {
        retryCount++;
        Core.Logger(`Attempt ${retryCount} to find ${playerName} failed. Retrying...`);
        if ((Bot.House.Items || []).some((h => h.Equipped))) {
          let toSend = null;
          (Bot.Events.ExtensionPacketReceived += modifyPacket);
          Bot.Send.Packet(`%xt%zm%house%1%${Core.Username()}%`);
          Bot.Wait.ForMapLoad("house");
          Task.Run((() => { Bot.Wait.ForMapLoad("house"); if (Bot.Wait.ForTrue((() => (toSend != null)), 20)) {   Bot.Send.ClientPacket(toSend, "json"); } (Bot.Events.ExtensionPacketReceived -= modifyPacket); for (let i = 0; (i < 7); i++) {   Bot.Send.ClientServer(" ", ""); }  }));
          function modifyPacket(packet) {
            let type = packet["params"].type;
            let data = packet["params"].dataObj;
            if (((((!(type == null)) && (type === "json"))) && ((!(data.houseData == null))))) {
              (toSend = `{{"t":"xt","b":{{"r":-1,"o":{{"cmd":"moveToArea","areaName":"house","uoBranch":${JsonConvert.SerializeObject(data.uoBranch)},"strMapFileName":"${data.strMapFileName}","intType":"1","monBranch":[],"houseData":${String(Regex || "").replaceAll(JsonConvert.SerializeObject(data.houseData), Core.Username())},"sExtra":"","areaId":${data.areaId},"strMapName":"house"}}}}}}`);
              (Bot.Events.ExtensionPacketReceived -= modifyPacket);
            }
          }
        } else {
          Bot.Send.Packet(`%xt%zm%cmd%1%tfer%${Core.Username()}%whitemap-${Core.PrivateRoomNumber}%`);
        }
        Core.Logger(`Could not find ${playerName}. Ensure they are on the same server.`, "tryGoto");
        if (this.b_shouldHibernate) {
          Core.Logger(`Bot will hibernate and retry every ${hibernateTimer} seconds.`, "tryGoto");
        }
        let elapsedMinutes = 0;
        while (!Bot.ShouldStop()) {
          if (this.b_shouldHibernate) {
            for (let t = 0; (t < hibernateTimer); t++) {
              Core.Sleep(1000);
              if (Bot.ShouldStop()) {
                break;
              }
            }
          }
          if ((this.tryGoto(playerName, playerObject, roomNr) && (playerObject != null))) {
            break;
          }
          (elapsedMinutes += hibernateTimer);
          if ((elapsedMinutes >= 300)) {
            Core.Logger(`Bot has been hibernating for ${(elapsedMinutes / 60)} minutes.`);
            (elapsedMinutes = 0);
          }
        }
        if ((retryCount >= retryLimit)) {
          Core.Logger(`Unable to locate ${playerName} after ${retryLimit} attempts, performing alternative action.`);
          Core.Join("whitemap");
        }
        if ((this.tryGoto(playerName, playerObject, roomNr) && (playerObject != null))) {
          Core.Logger(`${playerName} found!`);
          break;
        }
      }
      if ((retryCount >= retryLimit)) {
        break;
      }
      if (((this.b_breakOnMap != null) && (this.b_breakOnMap === Bot.Map.Name()))) {
        (this.b_breakOnMap = null);
        break;
      }
      while (!Bot.ShouldStop()) {
        if ((((Bot.Map.PlayerNames != null) && (Bot.Map.PlayerNames.length > 0)) && !(Bot.Map.PlayerNames || []).includes(playerName))) {
          Core.Logger(`${playerName} is not in the map`);
          break;
        }
        while ((!Bot.ShouldStop() && !Bot.Player.Alive())) {
          Core.Sleep();
        }
        if (!(!(attackPriority) || String(attackPriority).trim().length === 0)) {
          let Mons = [];
          if (!(!(attackPriority) || String(attackPriority).trim().length === 0)) {
            let attackPriorityItems = String(attackPriority || "").split(",");
            (Mons.push(...(attackPriorityItems || [])));
          }
          if (!Bot.Combat.StopAttacking) {
            this.PriorityAttack(Mons);
          }
        } else {
          if (!Bot.Combat.StopAttacking) {
            Bot.Combat.Attack("*");
            Core.Sleep();
          }
        }
        if (((Bot.Map.TryGetPlayer(playerName, playerObject) && (playerObject != null)) && ((playerObject?.Cell) !== Bot.Player.Cell()))) {
          Bot.Map.Jump(((playerObject?.Cell) ?? Bot.Player.Cell()), ((playerObject?.Pad) ?? Bot.Player.Pad()), false);
          Bot.Wait.ForCellChange(((playerObject?.Cell) ?? Bot.Player.Cell()));
          Core.Sleep();
          Bot.Player.SetSpawnPoint();
        }
      }
    }
    this.ButlerStop();
  }
  PlayerAFK() {
    Core.Logger("Anti-AFK engaged");
    Core.Sleep(1500);
    Bot.Send.Packet("%xt%zm%afk%1%false%");
  }
  tryGoto(userName, playerObject, roomNumber) {
    (playerObject = []);
    if ((!(userName) || String(userName).trim().length === 0)) {
      Core.Logger("Invalid username.");
      return false;
    }
    let retry = 0;
    if (this.b_doLockedMaps) {
      (Bot.Events.ExtensionPacketReceived += this.LockedZoneListener);
    }
    while (!Bot.ShouldStop()) {
      if (((Bot.Map.TryGetPlayer(userName, playerObject) && (playerObject != null)) && (playerObject.Cell === Bot.Player.Cell()))) {
        return true;
      }
      Core.JumpWait();
      Core.Sleep();
      Bot.Player.Goto(userName);
      Core.Sleep();
      (playerObject = ((Bot.Map.TryGetPlayer(userName, playerObject) && (playerObject != null)) ? playerObject : null));
      if ((Bot.Map.TryGetPlayer(userName, playerObject) && (playerObject != null))) {
        if (((playerObject != null) && ((playerObject?.Cell) === Bot.Player.Cell()))) {
          return true;
        }
        let targetCell = ((playerObject?.Cell) ?? Bot.Player.Cell());
        let targetPad = ((playerObject?.Pad) ?? Bot.Player.Pad());
        Bot.Map.Jump(targetCell, targetPad, false);
        Bot.Wait.ForCellChange(targetCell);
        Core.Sleep();
        (playerObject = ((Bot.Map.TryGetPlayer(userName, playerObject) && (playerObject != null)) ? playerObject : null));
        if (((playerObject != null) && ((playerObject?.Cell) === Bot.Player.Cell()))) {
          return true;
        }
      }
      if (((playerObject != null) && (playerObject.Cell === Bot.Player.Cell()))) {
        return true;
      }
      if (this.LockedZoneWarning) {
        break;
      }
      if ((++retry >= 5)) {
        break;
      }
      Core.Sleep(1000);
    }
    if (((this.b_doLockedMaps && this.LockedZoneWarning) && !this.insideLockedMaps)) {
      (this.LockedZoneWarning = false);
      this.LockedMaps(userName, false, roomNumber);
      Core.ToggleAggro(true);
      (Bot.Events.ExtensionPacketReceived -= this.LockedZoneListener);
      return true;
    }
    (Bot.Events.ExtensionPacketReceived -= this.LockedZoneListener);
    return false;
  }
  ExitCombat() {
    (Bot.Options.AttackWithoutTarget = false);
    (Bot.Options.AggroAllMonsters = false);
    (Bot.Options.AggroMonsters = false);
    let targetCell = ((((Bot.Map.Cells || []).filter((c => (!(Core.BlackListedJumptoCells || []).includes(c) && !(Bot.Monsters.MapMonsters || []).some((m => ((m != null) && (m.Cell === c))))))) || []).find((c => (((Bot.Map.Cells || []).filter((cell => (cell || []).includes("Enter"))).length > 1) || !(c || []).includes("Enter")))) ?? null) ?? "Enter");
    Bot.Map.Jump(targetCell, ((targetCell === "Enter") ? "Spawn" : "Left"));
    Bot.Wait.ForCellChange(targetCell);
    Core.Sleep();
    Core.JumpWait();
  }
  LockedZoneListener(packet) {
    let type = packet["params"].type;
    let data = packet["params"].dataObj;
    if (((!(type == null)) && (type === "str"))) {
      let cmd = data[0];
      switch (cmd) {
        case "warning":
          let LockerZonePacket = String(Convert);
          if (((LockerZonePacket || []).includes("a Locked zone.") || (LockerZonePacket || []).includes("is not available."))) {
            (this.LockedZoneWarning = true);
          }
          break;
      }
    }
  }
  LockedMaps(Pname, Cancel = false, RoomNumber = 100000, LockedMapList = null) {
    let _PO = null;
    let Map = null;
    let QuestUpdate = null;
    (LockedMapList = LockedMapList ?? []);
    (LockedMapList.push(...(Array.from(this._LockedMapsList || []) || [])));
    let foundPlayer = null;
    GC.Collect();
    if ((Cancel || Bot.Map.PlayerExists(Pname))) {
      Core.Logger(`Already at ${Pname} or Cancel is true, stopping LockedMaps.`, "LockedMaps");
      return;
    }
    (LockedMapList = []);
    (this._LockedMapsList.push(...((LockedMapList || []).filter((map => !(this._LockedMapsList || []).includes(map))) || [])));
    if ((this._LockedMapsList.length > 0)) {
      Core.Logger(`Custom locked maps added: ${(LockedMapList || []).join(", ")}`);
    }
    if ((Pname != null)) {
      (this.b_playerName = Pname);
    }
    let playerLogPath = Path.Combine(CoreBots.ButlerLogDir, (this.b_playerName + ".txt"));
    if (File.Exists(playerLogPath)) {
      let targetMap = ((File.ReadLines(playerLogPath) || [])[0] ?? null);
      if ((targetMap != null)) {
        if ((Bot.Map.Name() !== targetMap)) {
          Core.JumpWait();
          Bot.Map.Join(`${targetMap}-${RoomNumber}`, "Enter", "Spawn", false);
          Bot.Wait.ForMapLoad(targetMap);
        }
        Core.MeasureExecutionTime((() => { if ((((this.b_playerName != null) && Bot.Map.TryGetPlayer(this.b_playerName, null)) && (_PO != null))) {   (foundPlayer = _PO);   return; }  }));
        if ((foundPlayer != null)) {
          Core.Logger(`Found ${this.b_playerName} in /${targetMap}`);
          return;
        }
      }
    }
    let NonMemMaps = ["tercessuinotlim", "doomvaultb", "doomvault", "shadowrealmpast", "battlegrounda", "battlegroundb", "battlegroundc", "battlegroundd", "battlegrounde", "battlegroundf", "doomwood", "shadowrealm", "confrontation", "darkoviaforest", "ledgermayne", "hollowdeep", "hyperium", "willowcreek", "voidflibbi", "voidnightbane", "championdrakath", "ultraezrajal", "ultrawarden", "ultraengineer", "ultradage", "ultratyndarius", "ultranulgath", "ultradrago", "ultradarkon", "ultraspeaker"];
    let MemMaps = ["shadowlordpast", "binky", "superlowe"];
    let EventMaps = Array.Empty();
    let UpdateQuest = [["ultradrakath", 3879], ["bocklincastle", 102520], ["bocklingrove", 10239]];
    let levelLockedMaps = [({ Map: "icestormunder", LevelRequired: 75 }), ({ Map: "icewing", LevelRequired: 75 }), ({ Map: "battlegrounde", LevelRequired: 61 }), ({ Map: "voidxyfrag", LevelRequired: 80 }), ({ Map: "voidnerfkitten", LevelRequired: 80 })];
    let maptry = 1;
    let mapCount = ((LockedMapList.length === 0) ? ((Core.IsMember ? (((NonMemMaps.length + MemMaps.length) + EventMaps.length) + levelLockedMaps.length) : ((NonMemMaps.length + EventMaps.length) + levelLockedMaps.length))) : LockedMapList.length);
    if ((LockedMapList.length === 0)) {
      for (const map of __iter(EventMaps)) {
        if (Bot.ShouldStop()) {
          return;
        }
        if (!Core.isSeasonalMapActive(map)) {
          continue;
        }
        Core.Logger(`[${(((this._LockedMapsList.length > 9) ? `${maptry}/${mapCount}` : `${maptry}/${mapCount}`))}] Searching /${map}`, "LockedZoneHandler =\u003E LockedMapList");
        if ((Bot.Map.Name() !== map)) {
          Bot.Map.Join(`${map}-${RoomNumber}`, "Enter", "Spawn", false);
          Bot.Wait.ForMapLoad(map);
        }
        Core.Sleep();
        if ((((this.b_playerName != null) && (Bot.Map.PlayerNames != null)) && (Bot.Map.PlayerNames || []).includes(this.b_playerName))) {
          Core.Logger(`Found ${this.b_playerName} in /${map}`);
          return;
        } else {
          continue;
        }
      }
      for (const mapInfo of __iter(levelLockedMaps)) {
        if (Bot.ShouldStop()) {
          return;
        }
        if ((Bot.Player.Level() < mapInfo.LevelRequired)) {
          Core.Logger(`Level too low for /${mapInfo.Map} (required: ${mapInfo.LevelRequired}, current: ${Bot.Player.Level()})`);
          continue;
        }
        Core.Logger(`[${maptry++}/${mapCount}] Searching /${mapInfo.Map}`, "LockedZoneHandler =\u003E  !LockedMapList");
        if ((Bot.Map.Name() !== mapInfo.Map)) {
          Bot.Map.Join(`${mapInfo.Map}-${RoomNumber}`, "Enter", "Spawn", false);
          Bot.Wait.ForMapLoad(mapInfo.Map);
        }
        Core.Sleep();
        if ((((this.b_playerName != null) && (Bot.Map.PlayerNames != null)) && (Bot.Map.PlayerNames || []).includes(this.b_playerName))) {
          Core.Logger(`Found ${this.b_playerName} in /${mapInfo.Map}`);
          return;
        } else {
          continue;
        }
      }
      for (const map of __iter(NonMemMaps)) {
        if (Bot.ShouldStop()) {
          return;
        }
        Core.Logger(`[${(((this._LockedMapsList.length > 9) ? `${maptry}/${mapCount}` : `${maptry}/${mapCount}`))}] Searching /${map}`, "LockedZoneHandler =\u003E LockedMapList");
        Bot.Map.Join(`${map}-${RoomNumber}`, "Enter", "Spawn", false);
        Bot.Wait.ForMapLoad(map);
        Core.Sleep(1500);
        if (((!(!(this.b_playerName) || String(this.b_playerName).trim().length === 0) && ((Bot.Map.PlayerNames?.Count) > 1)) && (Bot.Map.PlayerNames || []).includes(this.b_playerName))) {
          Core.Logger(`Found ${this.b_playerName} in /${map}`);
          return;
        } else {
          continue;
        }
      }
      if (Core.IsMember) {
        for (const map of __iter(MemMaps)) {
          if (Bot.ShouldStop()) {
            return;
          }
          Core.Logger(`[${(((this._LockedMapsList.length > 9) ? `${maptry}/${mapCount}` : `${maptry}/${mapCount}`))}] Searching /${map}`, "LockedZoneHandler =\u003E LockedMapList");
          if ((Bot.Map.Name() !== map)) {
            Bot.Map.Join(`${map}-${RoomNumber}`, "Enter", "Spawn", false);
            Bot.Wait.ForMapLoad(map);
          }
          Core.Sleep();
          if ((((this.b_playerName != null) && (Bot.Map.PlayerNames != null)) && (Bot.Map.PlayerNames || []).includes(this.b_playerName))) {
            Core.Logger(`Found ${this.b_playerName} in /${map}`);
            return;
          } else {
            continue;
          }
        }
      }
    } else {
      for (const _item of __iter(UpdateQuest)) {
        if (Bot.ShouldStop()) {
          return;
        }
        if ((Bot.Map.Name() !== Map)) {
          Bot.Map.Join(`${Map}-${RoomNumber}`, "Enter", "Spawn", false);
          Bot.Wait.ForMapLoad(Map);
        }
        Core.Sleep();
        if ((QuestUpdate > 0)) {
          Bot.Quests.UpdateQuest(QuestUpdate);
        }
        if ((((this.b_playerName != null) && (Bot.Map.PlayerNames != null)) && (Bot.Map.PlayerNames || []).includes(this.b_playerName))) {
          Core.Logger(`Found ${this.b_playerName} in /${Map}`);
          return;
        }
        maptry++;
      }
      for (const map of __iter(this._LockedMapsList)) {
        if ((Bot.ShouldStop() || (LockedMapList.length <= 0))) {
          return;
        }
        Core.Logger(`[${(((this._LockedMapsList.length > 9) ? `${maptry}/${mapCount}` : `${maptry}/${mapCount}`))}] Searching /${map}`, "LockedZoneHandler =\u003E Custom LockedMapList");
        if ((Bot.Map.Name() !== map)) {
          Bot.Map.Join(`${map}-${RoomNumber}`, "Enter", "Spawn", false);
          Bot.Wait.ForMapLoad(map);
        }
        Core.Sleep();
        if ((((this.b_playerName != null) && (Bot.Map.PlayerNames != null)) && (Bot.Map.PlayerNames || []).includes(this.b_playerName))) {
          Core.Logger(`Found ${this.b_playerName} in /${map}`);
          return;
        } else {
          continue;
        }
      }
    }
    if (!((((this.b_playerName != null) && (Bot.Map.PlayerNames != null)) && (Bot.Map.PlayerNames || []).includes(this.b_playerName)))) {
      Core.Join(`whitemap-${RoomNumber}`);
      Core.Logger(`Could not find ${this.b_playerName} in any of the maps.`, "LockedZoneHandler");
    }
    if (!this.b_shouldHibernate) {
      return;
    }
    Core.Logger(`Bot will now hibernate and try to /goto ${this.b_playerName} every ${this.b_hibernationTimer} seconds`, "LockedZoneHandler");
    let min = 0;
    while (!Bot.ShouldStop()) {
      for (let t = 0; (t < this.b_hibernationTimer); t++) {
        Core.Sleep(1000);
        if (Bot.ShouldStop()) {
          return;
        }
      }
      if ((((this.b_playerName != null) && (Bot.Map.PlayerNames != null)) && (Bot.Map.PlayerNames || []).includes(this.b_playerName))) {
        Core.Logger(`${this.b_playerName} found!`);
        break;
      }
      (min += this.b_hibernationTimer);
      if ((min >= 300)) {
        Core.Logger(`Bot has been hibernating for ${(min / 60)} minutes.`);
        (min = 0);
      }
    }
  }
  PriorityAttack(mons = null) {
    if ((this._attackPriority != null)) {
      (mons = mons ?? []);
      (mons.push(...(this._attackPriority || [])));
    }
    if (((mons?.Count) > 0)) {
      for (const mon of __iter(mons)) {
        let priorityMonster = (((Bot.Monsters.CurrentMonsters || []).find((m => ((((__c => __c == null ? null : __c.FormatForCompare())(m.Name)) === mon.FormatForCompare()) && (m.Cell === Bot.Player.Cell())))) ?? null) ?? null);
        if ((priorityMonster != null)) {
          Bot.Combat.Kill(priorityMonster.MapID);
        } else {
          Bot.Combat.Kill("*");
        }
      }
    } else {
      Bot.Combat.Attack("*");
    }
  }
  MapNumberParses(map) {
    let mapNr = null;
    if ((!(Bot.Map.FullName) || String(Bot.Map.FullName).trim().length === 0)) {
      for (let a = 0; (a < 10); a++) {
        if (!(!(Bot.Map.FullName) || String(Bot.Map.FullName).trim().length === 0)) {
          break;
        }
        Task.Delay(Core.ActionDelay);
        if ((a === 9)) {
          return;
        }
      }
    }
    if (((!int.TryParse(String(Bot.Map.FullName || "").split("-").Last(), null) || (map === this.b_prevRoom)) || !Bot.Map.PlayerExists(this.b_playerName))) {
      return;
    }
    if ((this.b_allocRoomNr === mapNr)) {
      if ((Core.PrivateRoomNumber !== mapNr)) {
        Core.Logger(("Static room number detected. PrivateRoomNumber is now " + mapNr));
        (Core.PrivateRoomNumber = mapNr);
      }
      (Core.PrivateRooms = (mapNr >= 1000));
      (Bot.Events.MapChanged -= this.MapNumberParses);
      return;
    }
    (this.b_prevRoom = map);
    (this.b_allocRoomNr = mapNr);
  }
  CopyWalkListener(packet) {
    let type = packet["params"].type;
    let data = packet["params"].dataObj;
    if (((!(type == null)) && (type === "str"))) {
      let cmd = data[0];
      switch (cmd) {
        case "uotls":
          let WalkPacket = String(Convert);
          if (!(WalkPacket || []).includes(this.b_playerName)) {
            break;
          }
          for (const str of __iter(String(WalkPacket || "").split(","))) {
            let spl = "";
            if ((str || []).includes(":")) {
              (spl = String(str || "").split(":")[1]);
            }
            switch (String(str || "").split(":")[0]) {
              case "tx":
                (this.moveX = parseInt(spl, 10));
                break;
              case "ty":
                (this.moveY = parseInt(spl, 10));
                break;
              case "sp":
                (this.moveSpeed = parseInt(spl, 10));
                break;
            }
          }
          if (((this.moveX !== 0) || (this.moveY !== 0))) {
            Bot.Flash.Call("walkTo", this.moveX, this.moveY, this.moveSpeed);
          }
          break;
      }
    }
  }
  ScriptStopping(e) {
    this.ButlerStop();
    return true;
  }
  ButlerStop() {
    (Bot.Events.MapChanged -= this.MapNumberParses);
    (Bot.Events.ExtensionPacketReceived -= this.LockedZoneListener);
    (Bot.Events.ExtensionPacketReceived -= this.CopyWalkListener);
    if (File.Exists(this.commFile())) {
      File.Delete(this.commFile());
    }
    (Bot.Events.PlayerAFK -= this.PlayerAFK);
  }
  commFile() {
    return Path.Combine(CoreBots.ButlerLogDir, `${String(Core.Username() || "").toLowerCase()}~!${this.b_playerName}.txt`);
  }
};

var ArmyLogging = globalThis.ArmyLogging = class ArmyLogging {
  constructor() {
    this.lockObject = ({});
    this.logFilePath = "";
    this.message = "";
  }
  setLogName(fileName) {
    (this.logFilePath = Path.Combine(ClientFileSources.SkuaOptionsDIR, (fileName + ".log")));
  }
  registerMessage(msg) {
    (this.message = msg);
  }
  isEmpty() {
    if ((__singleton("FileInfo").length === 0)) {
      return true;
    }
    let stream = File.OpenRead(this.logFilePath);
    return (stream.length === 0);
  }
  isAlreadyInLog(playersList) {
    try {
      let lines = this.ReadLog();
      let joinedString = (lines || []).join("\n");
      let players = playersList;
      for (const pl of __iter(players)) {
        if (!(joinedString || []).includes(`${String(pl || "").toLowerCase()}:done:${this.message}`)) {
          return false;
        }
      }
      return true;
    } catch (_err) {
      return false;
    }
  }
  WriteLog(logMessage) {
    let w = File.AppendText(this.logFilePath);
    w.WriteLine(`${logMessage}`);
  }
  ReadLog() {
    let lines = [];
    let r = File.OpenText(this.logFilePath);
    let line = null;
    while ((((line = r.ReadLine())) != null)) {
      (lines.push(line));
    }
    return lines;
  }
  ClearLogFile() {
    let fs = File.Open(this.logFilePath, FileMode.Create, FileAccess.Write);
  }
};

var DateTimeExtensions = globalThis.DateTimeExtensions = class DateTimeExtensions {
  constructor() {
  }
  ToUnixTimeSeconds(dateTime) {
    return ((dateTime - ({}))).TotalSeconds;
  }
};
DateTimeExtensions.ToUnixTimeSeconds = (...__a) => __singleton("DateTimeExtensions").ToUnixTimeSeconds(...__a);

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreArmyLite();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
