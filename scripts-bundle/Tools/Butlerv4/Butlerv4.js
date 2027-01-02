// Transpiled by AQMS Roslyn AST Transpiler from Tools/Butlerv4/Butlerv4.cs
if (typeof Include === "function") Include("CoreAdvanced.js");

var Butlerv4 = globalThis.Butlerv4 = class Butlerv4 {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "Butler1";
    this.Options = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), CoreBots.Instance.SkipOptions];
    this.playerName = "";
    this._gotoPending = false;
    this._lastGotoTime = DateTime.MinValue;
    this.GotoMinIntervalMs = 500;
    this._tcpMap = "";
    this._tcpRoom = "";
    this._tcpCell = "";
    this._tcpPad = "";
    this._tcpInCombat = false;
    this._tcpHasTarget = false;
    this._lockedZone = false;
    this._roomFull = false;
    this._pvpZone = false;
    this._gotoIgnored = false;
    this._differentServer = false;
    this._isParked = false;
    this._houseJoined = false;
    this._leaderPortLookupFailedLogged = false;
    this.Bot = Bot;
    this.Core = Core;
  }
  get _tcp() { return __singleton("TcpClient"); }
  set _tcp(_v) {}
  get _stream() { return __singleton("NetworkStream"); }
  set _stream(_v) {}
  get _streamReader() { return __singleton("StreamReader"); }
  set _streamReader(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions(true);
    (Bot.Events.ExtensionPacketReceived += this.ChatListener);
    let myUsername = (Bot.Player.Username() ?? "");
    for (let i = 1; (i <= 4); i++) {
      let butlerList = (Bot.Config.Get(`Leader${i}Butlers`) ?? "");
      let butlers = String(butlerList || "").split(",");
      if ((butlers || []).some((b => (String(b || "").toLowerCase() === String(myUsername || "").toLowerCase())))) {
        (this.playerName = (Bot.Config.Get(`Leader${i}Name`) ?? ""));
        break;
      }
    }
    if ((!(this.playerName) || String(this.playerName).trim().length === 0)) {
      Core.Logger(`This account is not assigned to any leader's butler list.`, true, true);
      return;
    }
    this.ConnectToLeader();
    if (Bot.Config.Get("AutoEnhance")) {
      let currentClass = ((Bot.Player.CurrentClass?.Name) ?? "");
      if ((!(!(currentClass) || String(currentClass).trim().length === 0) && Core.CheckInventory(currentClass))) {
        Core.Logger(`[Butler] Auto-enhancing class: ${currentClass}`);
        this.Adv.SmartEnhance(currentClass);
      }
    }
    this.DontAttack();
    this.FollowLeader();
    (Bot.Events.ExtensionPacketReceived -= this.ChatListener);
  }
  FollowLeader() {
    let roomNum = null;
    while (!Bot.ShouldStop()) {
      while ((!Bot.ShouldStop() && ((Bot.Player?.Alive) !== true))) {
        Core.Sleep(250);
      }
      this.PollTcpData();
      if (this._isParked) {
        (this._lockedZone = false);
        (this._roomFull = false);
        (this._pvpZone = false);
        (this._gotoIgnored = false);
        (this._differentServer = false);
        Core.Sleep(5000);
        (this._isParked = false);
        continue;
      }
      if (((this._tcp == null) || !this._tcp.Connected)) {
        this.EnterSafeState("Leader is offline or unreachable, parking");
        continue;
      }
      if (this._differentServer) {
        this.EnterSafeState("Leader could not be found. Either in a different server or logged off, parking");
        continue;
      }
      if (this._lockedZone) {
        Core.Logger(`[Butler] Locked zone — tcpMap=[${this._tcpMap}] tcpRoom=[${this._tcpRoom}]`);
        this.JoinLeaderMap(this._tcpMap, this._tcpRoom);
        Core.Jump(this._tcpCell, this._tcpPad);
        (this._lockedZone = false);
        continue;
      }
      if (this._roomFull) {
        this.EnterSafeState("Room is full, parking");
        continue;
      }
      if (this._pvpZone) {
        Core.Logger(`[Butler] PvP zone — tcpMap=[${this._tcpMap}] tcpRoom=[${this._tcpRoom}]`);
        this.JoinLeaderMap(this._tcpMap, this._tcpRoom);
        Core.Jump(this._tcpCell, this._tcpPad);
        (this._pvpZone = false);
        continue;
      }
      if (this._gotoIgnored) {
        if (Bot.Config.Get("UseGoto")) {
          Core.Logger("Please disable incognito mode in CBO for your leader or turn on its Goto", true, true);
          return;
        }
        (this._gotoIgnored = false);
        continue;
      }
      if ((int.TryParse(this._tcpRoom, null) && (roomNum < 1000))) {
        this.EnterSafeState(`Leader in room ${roomNum}. Please choose a room number higher than 1000, parking`);
        continue;
      }
      this.TryGotoLeader();
      if ((this._tcpInCombat || this._tcpHasTarget)) {
        Bot.Combat.Attack("*");
      } else {
        if ((((((Bot.Player?.InCombat) === true) || ((Bot.Player?.HasTarget) === true))) && !this.IsLeaderInSameCell())) {
          this.QuickDeaggro();
        }
      }
      Core.Sleep(500);
    }
  }
  TryGotoLeader() {
    if (this._gotoPending) {
      return;
    }
    let now = DateTime.UtcNow;
    if ((((now - this._lastGotoTime)).TotalMilliseconds < this.GotoMinIntervalMs)) {
      return;
    }
    if ((!(this._tcpMap) || String(this._tcpMap).trim().length === 0)) {
      return;
    }
    if (((!(!(this._tcpCell) || String(this._tcpCell).trim().length === 0) && (String(this._tcpMap || "").toLowerCase() === String((Bot.Map?.Name) || "").toLowerCase())) && (String(this._tcpCell || "").toLowerCase() === String((Bot.Player?.Cell) || "").toLowerCase()))) {
      return;
    }
    (this._lastGotoTime = now);
    (this._gotoPending = true);
    void (Task.Run((() => { try {   if (Bot.ShouldStop()) {     return;   }   if (Bot.Config.Get("UseGoto")) {     ((__c => __c == null ? null : __c.Goto(this.playerName))(Bot.Player));   } else {     let map = this._tcpMap;     let room = this._tcpRoom;     let cell = this._tcpCell;     let pad = this._tcpPad;     if (Bot.ShouldStop()) {       return;     }     this.JoinLeaderMap(map, room);     if (Bot.ShouldStop()) {       return;     }     Core.Jump(cell, pad);   } } catch (_err) { } (this._gotoPending = false);  })));
  }
  JoinLeaderMap(map, room) {
    if (((!(map) || String(map).trim().length === 0) || (map === "unknown"))) {
      Core.Logger(`[Butler] Invalid map data from leader (map='${map}'), skipping join.`);
      return;
    }
    if ((!(room) || String(room).trim().length === 0)) {
      Core.Logger(`[Butler] Leader room not yet available, waiting for next broadcast.`);
      return;
    }
    if (((room || []).includes("(") || (room || []).includes(")"))) {
      Core.Logger(`[Butler] Leader room is a placeholder ('${room}'), map data not ready yet — waiting.`);
      return;
    }
    if (int.TryParse(room, _)) {
      Core.Join(`${map}-${room}`);
      return;
    }
    Core.Logger(`[Butler] Leader room '${room}' is not a number (likely a public/base map), joining directly.`);
    Core.Join(map);
  }
  ConnectToLeader() {
    let port = this.ReadLeaderPort(this.playerName);
    if ((port < 0)) {
      return;
    }
    try {
      (this._tcp = __singleton("TcpClient"));
      this._tcp.Connect("127.0.0.1", port);
      (this._tcp.NoDelay = true);
      (this._stream = this._tcp.GetStream());
      (this._streamReader = __singleton("StreamReader"));
      let handshake = `HELLO|${Bot.Player.Username()}|${this.playerName}\n`;
      let hb = Encoding.UTF8.GetBytes(handshake);
      this._stream.Write(hb, 0, hb.length);
      this._stream.Flush();
      this._streamReader.ReadLine();
    } catch (_err) {
      this.Disconnect();
    }
  }
  ReadLeaderPort(leaderName) {
    let port = null;
    try {
      let pluginType = (((AppDomain.CurrentDomain.GetAssemblies() || []).map((assembly => (assembly.GetType("LeaderButlerSyncv2.LeaderButlerSyncPlugin", false) ?? assembly.GetType("LeaderButlerSyncPlugin", false)))) || []).find((type => (type != null))) ?? null);
      let method = ((__c => __c == null ? null : __c.GetMethod("ReadLeaderPort", ((System.Reflection.BindingFlags.Public | System.Reflection.BindingFlags.NonPublic) | System.Reflection.BindingFlags.Static)))(pluginType));
      if (((port = ((__c => __c == null ? null : __c.Invoke(null, [leaderName]))(method))) != null)) {
        return port;
      }
    } catch (ex) {
      if (!this._leaderPortLookupFailedLogged) {
        Core.Logger(`[Butler] Failed to read leader port from LeaderButlerSyncv2.dll: ${ex.Message}`);
        (this._leaderPortLookupFailedLogged = true);
      }
    }
    if (!this._leaderPortLookupFailedLogged) {
      Core.Logger("[Butler] LeaderButlerSyncv2.dll is not loaded. Put it in Skua/plugins and restart your clients.");
      (this._leaderPortLookupFailedLogged = true);
    }
    return -1;
  }
  PollTcpData() {
    if (((this._tcp == null) || !this._tcp.Connected)) {
      this.ConnectToLeader();
      return;
    }
    try {
      while (this._stream.DataAvailable) {
        let line = this._streamReader.ReadLine();
        if ((line == null)) {
          this.Disconnect();
          return;
        }
        let parts = String(line || "").split("|");
        if ((parts.length >= 9)) {
          (this._tcpMap = (parts[0] ?? ""));
          (this._tcpRoom = (parts[1] ?? ""));
          (this._tcpCell = (parts[2] ?? ""));
          (this._tcpPad = (parts[3] ?? ""));
          (this._tcpInCombat = (parts[6] === "1"));
          (this._tcpHasTarget = (parts[7] === "1"));
        }
      }
    } catch (_err) {
      this.Disconnect();
    }
  }
  Disconnect() {
    ((__c => __c == null ? null : __c.Close())(this._streamReader));
    ((__c => __c == null ? null : __c.Close())(this._stream));
    ((__c => __c == null ? null : __c.Close())(this._tcp));
    (this._streamReader = null);
    (this._stream = null);
    (this._tcp = null);
  }
  DontAttack() {
    Bot.Combat.CancelTarget();
    (Bot.Options.AttackWithoutTarget = false);
    (Bot.Options.AggroAllMonsters = false);
    (Bot.Options.AggroMonsters = false);
  }
  IsButlerAlive() {
    return ((Bot.Player?.Alive) === true);
  }
  IsLeaderInSameCell() {
    return ((!(!(this._tcpCell) || String(this._tcpCell).trim().length === 0) && (String(this._tcpMap || "").toLowerCase() === String((Bot.Map?.Name) || "").toLowerCase())) && (String(this._tcpCell || "").toLowerCase() === String((Bot.Player?.Cell) || "").toLowerCase()));
  }
  QuickDeaggro() {
    if (!this.IsButlerAlive()) {
      return;
    }
    if ((Bot.Player.InCombat() || ((Bot.Player.HasTarget && ((((Bot.Player.Target?.HP) ?? 0)) > 0))))) {
      this.DontAttack();
      Bot.Map.Jump((Bot.Player.Cell() ?? "Enter"), (Bot.Player.Pad() ?? "Left"));
    }
  }
  EnterSafeState(reason) {
    if (this._isParked) {
      return;
    }
    Core.Logger(reason);
    if (!this._houseJoined) {
      (this._houseJoined = true);
      if ((Bot.House.Items || []).some((h => h.Equipped))) {
        Bot.Send.Packet(`%xt%zm%house%1%${Bot.Player.Username()}%`);
        Bot.Wait.ForMapLoad("house");
      } else {
        Core.Join("yulgar-100000");
      }
    }
    (this._isParked = true);
  }
  ChatListener(packet) {
    try {
      if ((packet == null)) {
        return;
      }
      let paramsObj = packet["params"];
      if (((paramsObj == null) || (paramsObj.type !== "str"))) {
        return;
      }
      let dataObj = paramsObj.dataObj;
      if ((dataObj == null)) {
        return;
      }
      let cmd = dataObj[0];
      if ((!(cmd) || String(cmd).trim().length === 0)) {
        return;
      }
      if ((cmd === "server")) {
        let text = ((__c => __c == null ? null : String(__c))(dataObj[2]));
        if ((!(!(text) || String(text).trim().length === 0) && (text || []).includes("ignoring goto"))) {
          (this._gotoIgnored = true);
        }
      } else {
        if ((cmd === "warning")) {
          let chat = String(Convert);
          if (!(!(chat) || String(chat).trim().length === 0)) {
            if (((chat || []).includes("Locked zone") || (chat || []).includes("not available"))) {
              (this._lockedZone = true);
            }
            if ((chat || []).includes("full")) {
              (this._roomFull = true);
            }
            if ((chat || []).includes("PvP zone")) {
              (this._pvpZone = true);
            }
            if ((chat || []).includes("ignoring goto")) {
              (this._gotoIgnored = true);
            }
            if ((chat || []).includes("could not be found")) {
              (this._differentServer = true);
            }
          }
        }
      }
    } catch (_err) {
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Butlerv4();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
