// Transpiled by AQMS Roslyn AST Transpiler from Tools/Butlerv3.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Army/CoreArmyLite.js");

var Butlerv3 = globalThis.Butlerv3 = class Butlerv3 {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "ButlerV3";
    this.Options = [({}), CoreBots.Instance.SkipOptions, ({}), ({}), ({})];
    this.LockedZoneWarning = false;
    this.GotoIsOff = false;
    this.playerName = null;
    this.RN = null;
    this.lockedMapList = [];
    this.HasLoggedMissing = false;
    this.HasLoggedFound = false;
    this.RoomFull = false;
    this.Bot = Bot;
    this.Core = Core;
  }
  get classType() { return __singleton("ClassType"); }
  set classType(_v) {}
  get Army() { return __singleton("CoreArmyLite"); }
  set Army(_v) {}
  ScriptMain(bot) {
    Core.SetOptions(true);
    this.BasicAFButler();
    (Bot.Events.ExtensionPacketReceived -= this.ChatListener);
    Core.SetOptions(false);
  }
  BasicAFButler() {
    Core.Logger("Joining whitemap, as starting on certain maps.. just breaks things? Not sure why :| ");
    Core.Join("whitemap-100000");
    (Bot.Events.ExtensionPacketReceived += this.ChatListener);
    (this.LockedZoneWarning = false);
    let lockedMapsConfig = Bot.Config.Get("lockedMapsList");
    (this.lockedMapList = (((__c => __c == null ? null : Array.from((String(__c || "").split(",") || []).map((m => ((__c => __c == null ? null : String(__c || "").trim())(m)))) || []))(lockedMapsConfig)) ?? []));
    (this.playerName = Bot.Config.Get("playerName"));
    (this.classType = Bot.Config.Get("classType"));
    (this.RN = ((((__c => __c == null ? null : __c.Get("RoomNumber"))(Bot.Config)) > 1) ? Bot.Config.Get("RoomNumber") : Core.PrivateRoomNumber));
    if ((!(this.playerName) || String(this.playerName).trim().length === 0)) {
      (Bot.Events.ExtensionPacketReceived -= this.ChatListener);
      Core.Logger("PlayerName is empty", "Empty PlayerName", true);
      return;
    }
    if ((this.classType !== ClassType.None)) {
      Core.EquipClass(this.classType);
    }
    if ((this.playerName === Bot.Player.Username())) {
      Core.Logger("THE FUCK ARE YOU FOLLOWING YOURSELF FOR RETARD?", "Retard alert", true);
    }
    (this.HasLoggedMissing = false);
    (this.HasLoggedFound = false);
    while (!Bot.ShouldStop()) {
      while ((!Bot.ShouldStop() && ((Bot.Player?.Alive) !== true))) {
        Bot.Sleep(200);
      }
      ((__c => __c == null ? null : __c.Goto(this.playerName))(Bot.Player));
      if (this.GotoIsOff) {
        (this.LockedZoneWarning = false);
        (this.GotoIsOff = false);
        break;
      }
      if (this.LockedZoneWarning) {
        (Bot.Events.ExtensionPacketReceived -= this.ChatListener);
        Core.JumpWait();
        Core.Join("whitemap-100000");
        (this.LockedZoneWarning = false);
        if ((this.lockedMapList.length > 0)) {
          Core.Logger("LockedMaps handler Initiated.", "LockedMapList.Count \u003E 0");
          for (const map of __iter((this.lockedMapList || []).filter((m => !(!(m) || String(m).trim().length === 0))))) {
            if ((Bot.ShouldStop() || (map == null))) {
              return;
            }
            Core.Join(((this.RN > 1) ? ((map + "-") + this.RN) : map));
            Bot.Wait.ForMapLoad(map);
            if (!Bot.Map.PlayerExists(this.playerName)) {
              continue;
            }
            ((__c => __c == null ? null : __c.Goto(this.playerName))(Bot.Player));
            (Bot.Events.ExtensionPacketReceived += this.ChatListener);
            break;
          }
          (Bot.Events.ExtensionPacketReceived += this.ChatListener);
          continue;
        }
        Core.Logger("LockedMap list empty, incremental sleep fallback.", "lockedMapList.Count == 0");
        let random = new Random();
        let sleepTimer = 500;
        let maxSleep = 10000;
        while ((!Bot.ShouldStop() && !Bot.Map.PlayerExists(this.playerName))) {
          Core.Logger(`Sleeping for: ${sleepTimer}`);
          Bot.Sleep(sleepTimer);
          ((__c => __c == null ? null : __c.Goto(this.playerName))(Bot.Player));
          (sleepTimer = Math.Min((sleepTimer + random.Next(1000)), maxSleep));
        }
        if (Bot.Map.PlayerExists(this.playerName)) {
          Bot.Log(`${this.playerName} Found!`);
        }
        (Bot.Events.ExtensionPacketReceived += this.ChatListener);
        continue;
      }
      if (this.RoomFull) {
        (Bot.Events.ExtensionPacketReceived -= this.ChatListener);
        let random = new Random();
        let sleepTimer = 1000;
        let maxSleep = 5000;
        while ((!Bot.ShouldStop() && !Bot.Map.PlayerExists(this.playerName))) {
          Bot.Sleep(sleepTimer);
          ((__c => __c == null ? null : __c.Goto(this.playerName))(Bot.Player));
          if (Bot.Map.PlayerExists(this.playerName)) {
            (this.RoomFull = false);
            (Bot.Events.ExtensionPacketReceived += this.ChatListener);
            break;
          }
          if ((sleepTimer >= maxSleep)) {
            Bot.Log("Room still full, waiting for slot...");
          }
          (sleepTimer = Math.Min((sleepTimer + random.Next(1000)), maxSleep));
        }
        continue;
      }
      if (!Bot.Map.PlayerExists(this.playerName)) {
        if (!this.HasLoggedMissing) {
          Core.Logger(`${this.playerName} isn't on the current map, following!`);
          (this.HasLoggedMissing = true);
          (this.HasLoggedFound = false);
        }
        if (((Bot.Player?.Cell) !== "Enter")) {
          Bot.Map.Jump("Enter", "Spawn", false);
          Bot.Sleep(500);
        }
      }
      if (!this.HasLoggedFound) {
        Bot.Log(`${this.playerName} Found!`);
        (this.HasLoggedFound = true);
        (this.HasLoggedMissing = false);
      }
      Bot.Sleep(500);
      if (!Bot.Combat.StopAttacking) {
        Bot.Combat.Attack("*");
      }
    }
    (Bot.Events.ExtensionPacketReceived -= this.ChatListener);
    Core.JumpWait();
  }
  ChatListener(packet) {
    try {
      if ((packet == null)) {
        return;
      }
      let paramsObj = packet["params"];
      if ((paramsObj == null)) {
        return;
      }
      let type = paramsObj.type;
      if ((type !== "str")) {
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
        if ((!(text) || String(text).trim().length === 0)) {
          return;
        }
        if ((text || []).includes("is ignoring goto requests")) {
          Core.Logger(`${this.playerName} is ignoring goto requests (disable \`incognito mode\` in the CBO for that account), Stopping script!`, "Goto is follow for the person you\u0027re following");
          (this.GotoIsOff = true);
          return;
        }
      }
      if ((cmd === "warning")) {
        let chatPacket = (String(Convert) ?? "");
        if (((chatPacket || []).includes("a Locked zone.") || (chatPacket || []).includes("is not available."))) {
          (this.LockedZoneWarning = true);
        }
        if ((chatPacket || []).includes("is full")) {
          Core.Logger(`Room is full, we'll wait incrementally, whilst trying to goto ${this.playerName}`);
          (this.RoomFull = true);
        }
        if ((chatPacket || []).includes("ignoring goto")) {
          Core.Logger(`${this.playerName} is ignoring goto requests (disable \`incognito mode\` in the CBO for that account), Stopping script!`, "Goto is follow for the person you\u0027re following");
          (this.GotoIsOff = true);
        }
      }
    } catch (ex) {
      Core.Logger(`Error in ChatListener: ${ex.Message}`);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Butlerv3();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
