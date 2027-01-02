// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Frostvale/CheckForDonatedACs.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Army/CoreArmyLite.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Seasonal/Frostvale/ChillysParticipation.js");

var CheckForDonatedACs = globalThis.CheckForDonatedACs = class CheckForDonatedACs {
  constructor() {
    this.Months = ({});
    this.Bot = Bot;
    this.Core = Core;
  }
  get DonationRegex() { return __singleton("Regex"); }
  set DonationRegex(_v) {}
  get Army() { return __singleton("CoreArmyLite"); }
  set Army(_v) {}
  get CQ() { return __singleton("ChillysQuest"); }
  set CQ(_v) {}
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  CheckACs() {
    const __self = this;
    let parsedACs = null;
    Core.OneTimeMessage("Donated ACs Checker", ("*Warning* this will (wether started from the manager, or from an already logged in account ingame), 100% miss the first acc. as from the manager it will log you into the game, before it compiles and starts the script (non-changeable), or from an already logged in account, well that parts obvious.\n\n" + "TLDR: First Acc\u0027s checked acs will 99% of the time be missed and theres nothing we can do about it."));
    (Bot.Options.ReloginServer = "Twilly");
    let skuaOptionsPath = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData), "skua", "options");
    Directory.CreateDirectory(skuaOptionsPath);
    let logPath = Path.Combine(skuaOptionsPath, "FrostvaleDonationLog.txt");
    let totalACsLogPath = Path.Combine(skuaOptionsPath, "TotalACsLog.txt");
    let firstTime = !File.Exists(logPath);
    let firstTimeTotal = !File.Exists(totalACsLogPath);
    let ACs = [];
    let oldACs = [];
    let newACs = [];
    let warnings = [];
    let totalACsLog = [];
    let TotalAcsChecked = 0;
    if (firstTime) {
      File.WriteAllText(logPath, "");
    } else {
      (oldACs = Array.from(File.ReadAllLines(logPath) || []));
    }
    if (firstTimeTotal) {
      File.WriteAllText(totalACsLogPath, "");
    } else {
      (totalACsLog = Array.from(File.ReadAllLines(totalACsLogPath) || []));
      totalACsLog.RemoveAll((x => int.TryParse(x, _)));
    }
    (Bot.Events.ExtensionPacketReceived += ACsListener);
    while (this.Army.doForAll()) {
      while ((!Bot.ShouldStop() && !Bot.Player.IsLoggedIn())) {
        Core.Sleep(1000);
        if (Bot.Wait.ForMapLoad("battleon")) {
          break;
        }
      }
      if (!(Bot.House.Items || []).some((x => x.Equipped))) {
        Core.Join("whitemap-100000");
      } else {
        Bot.Send.Packet(`%xt%zm%house%1%${Bot.Player.Username()}%`);
        Bot.Wait.ForMapLoad("house");
      }
      this.Daily.WheelofDoom(false);
      this.Daily.MonthlyTreasureChestKeys(false);
      this.Farm.Experience(30);
      let user = Core.Username();
      let accountAgeInDays = DateTime.Now.Subtract(this.ParseCreationDate()).TotalDays;
      if ((accountAgeInDays < 14)) {
        Core.Logger(`Account too young: ${user} (${accountAgeInDays}/14 days) - Skipping`);
        (warnings.push(`- ${user}: account is too young (${accountAgeInDays}/14 days)`));
        continue;
      }
      if (!Bot.Flash.CallGameFunction("world.myAvatar.isEmailVerified")) {
        let email = (((__c => __c == null ? null : String(__c || "").trim())(Bot.Flash.GetGameObject("world.myAvatar.objData.strEmail"))) ?? "unknown");
        Core.Logger(`Unverified Email: ${user} - Skipping`);
        (warnings.push(`- ${user}: email is unverified (${email})`));
        continue;
      }
      this.CQ.ChillysParticipation(10970);
      let totalACs = (int.TryParse(Bot.Flash.GetGameObject("world.myAvatar.objData.intCoins"), null) ? parsedACs : 0);
      Core.Logger(`${user}; ACs:${totalACs}`);
      let joinedLegion = Core.isCompletedBefore(793, false);
      let canJoinLegion = (!joinedLegion && (totalACs > 1200));
      let legionStatus = (joinedLegion ? "YES" : (canJoinLegion ? "CAN JOIN" : "NO"));
      let logEntry = (`${user}:${totalACs}: | JoinedLegion: ${legionStatus} ` + `| Legion Rev. Owned: ${Core.CheckInventory(["Legion Revenant", "Legion Revenant (IoDA)"], true)}`);
      (TotalAcsChecked += totalACs);
      let existingIndex = totalACsLog.FindIndex((x => String(x || "").toLowerCase().startsWith(String(`${user}:` || "").toLowerCase())));
      if ((existingIndex >= 0)) {
        (totalACsLog[existingIndex] = logEntry);
      } else {
        (totalACsLog.push(logEntry));
      }
      Core.WriteFile(totalACsLogPath, totalACsLog);
    }
    (totalACsLog.push(`${TotalAcsChecked}`));
    (Bot.Events.ExtensionPacketReceived -= ACsListener);
    let writeACs = [];
    for (const p of __iter(oldACs)) {
      if (!(writeACs || []).some((x => (this.NameOf(x) === this.NameOf(p))))) {
        (writeACs.push(p));
      }
    }
    Core.WriteFile(logPath, writeACs);
    Core.WriteFile(totalACsLogPath, totalACsLog);
    let checkedCount = ((this.Army.doForAllAccountDetails?.Length) ?? 0);
    let warningText = ((warnings.length > 0) ? ("\n\nPlease be aware of the following things:\n" + (warnings || []).join("\n")) : "");
    if ((newACs.length === 0)) {
      Bot.ShowMessageBox(`We checked ${checkedCount} accounts, but none of them have gained any ${((firstTime ? "ACs" : "more ACs since last time"))}.${warningText}`, ((Bot.Random.Next(1, 100) === 100) ? "No Maidens" : "No ACs"));
    } else {
      Bot.ShowMessageBox(`${newACs.length} out of ${checkedCount} accounts received ACs! Below you will find more details:\n\n${(ACs || []).join("\n")}${warningText}`, "Got ACs!");
    }
    function ACsListener(packet) {
      let type = packet["params"].type;
      let data = packet["params"].dataObj;
      let cmd = data[0];
      if ((((type !== "str") || (cmd !== "server")) || (data[2] == null))) {
        return;
      }
      let text = String(data[2]);
      if (!(text || []).includes("from other players")) {
        return;
      }
      let match = __self.DonationRegex.Match(text);
      if (!match.Success) {
        Core.Logger(`Could not parse donation line for ${Core.Username()}: ${text}`);
        return;
      }
      let user = Core.Username();
      let ac = parseInt(String(match.Groups[1].Value || "").replaceAll(",", ""), 10);
      let previous = (newACs.Find((x => (__self.NameOf(x) === user))) ?? oldACs.Find((x => (__self.NameOf(x) === user))));
      let acLog = ((((previous == null) ? 0 : __self.TotalOf(previous))) + ac);
      newACs.RemoveAll((x => (__self.NameOf(x) === user)));
      (newACs.push(`${user}:${acLog}`));
      (ACs.push(`${user}: +${ac} (received ${acLog} ACs total)`));
      Core.Logger(`${user} has received ${ac} ACs!`);
    }
  }
  NameOf(entry) {
    return String(entry || "").split(":")[0];
  }
  TotalOf(entry) {
    let total = null;
    return (int.TryParse(String(entry || "").split(":")[(String(entry || "").split(":").length - (1))], null) ? total : 0);
  }
  ParseCreationDate() {
    let parts = String(String(Bot.Flash.GetGameObject("world.myAvatar.objData.dCreated") || "").trim() || "").split(" ");
    let time = String(parts[3] || "").split(":");
    return [];
  }
  ScriptMain(Bot) {
    Core.SetOptions();
    this.CheckACs();
    Core.SetOptions(false);
  }
};
CheckForDonatedACs.NameOf = (...__a) => __singleton("CheckForDonatedACs").NameOf(...__a);
CheckForDonatedACs.TotalOf = (...__a) => __singleton("CheckForDonatedACs").TotalOf(...__a);

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CheckForDonatedACs();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
