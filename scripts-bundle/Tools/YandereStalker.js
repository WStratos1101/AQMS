// Transpiled by AQMS Roslyn AST Transpiler from Tools/YandereStalker.cs

var YandereStalker = globalThis.YandereStalker = class YandereStalker {
  constructor() {
    this.OptionsStorage = "FindPlayer";
    this.DontPreconfigure = true;
    this.Options = [({}), ({}), ({}), ({}), ({}), CoreBots.Instance.SkipOptions];
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(Bot) {
    Core.SetOptions();
    this.FindPlayerThroughMapNumbers();
    Core.SetOptions(false);
  }
  FindPlayerThroughMapNumbers() {
    let player = Bot.Config.Get("Player Name");
    let map = Bot.Config.Get("Map Name");
    if (Bot.Config.Get("Stay at player")) {
      (Core.CustomStopLocation = "None");
    }
    let lowestMapnumber = Bot.Config.Get("Starting Room Number");
    let highestMapNumber = Bot.Config.Get("Ending Room Number");
    Core.Logger(`Lowest Map Number: ${lowestMapnumber}, Highest Map Number: ${highestMapNumber}`);
    if (((player == null) || (map == null))) {
      Core.Logger("Player Name or Map Name is not specified. Stopping script.");
      return;
    }
    Core.Logger("Joining whitemap to then move to the next room (in case of navigation issues)");
    for (let mapnumber = lowestMapnumber; (mapnumber <= highestMapNumber); mapnumber++) {
      Core.Join(`${map}-${mapnumber}`);
      Bot.Wait.ForMapLoad(map);
      if (Bot.Map.PlayerExists(player)) {
        Core.Logger(`${player} Found in ${Bot.Map.FullName}!`);
        return;
      } else {
        Core.Logger(`${player} not found in ${Bot.Map.FullName}`);
        Core.Join("whitemap");
      }
    }
    Core.Logger(`${player} not found in ${Bot.Map.FullName}, stopping (bot will go to the default home location)`, true);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new YandereStalker();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
