// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv3/ChallengeBosses/QueenIonav3.cs
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreEnginev3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreUltrav3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraPotions.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraGeneral.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraEnhancements.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var QueenIonav3 = globalThis.QueenIonav3 = class QueenIonav3 {
  constructor() {
    this._fbsMuteFile = "";
    this.usePotions = false;
    this.DontPreconfigure = true;
    this.OptionsStorage = "QueenIonav3";
    this.Options = [({}), ({}), ({}), CoreBots.Instance.SkipOptions];
    this.Bot = Bot;
    this.C = Core;
  }
  get Engine() { return __singleton("CoreEnginev3"); }
  set Engine(_v) {}
  get Ultra() { return __singleton("CoreUltrav3"); }
  set Ultra(_v) {}
  get Pots() { return __singleton("UltraPotions"); }
  set Pots(_v) {}
  get HasQuestItem() { return this.C.CheckInventory("Queen Iona Bank Companion"); }
  set HasQuestItem(_v) {}
  ScriptMain(bot) {
    this.RunBoss();
    Bot.StopSync();
  }
  RunBoss() {
    this.C.SetOptions();
    (this._fbsMuteFile = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData), "Skua", "fbs_mute.sync"));
    try {
      File.WriteAllText(this._fbsMuteFile, String(DateTimeOffset.UtcNow.ToUnixTimeSeconds()));
    } catch (_err) {
    }
    try {
      this.Prep();
      this.Fight();
    } finally {
      try {
        if (File.Exists(this._fbsMuteFile)) {
          File.Delete(this._fbsMuteFile);
        }
      } catch (_err) {
      }
      this.C.SetOptions(false);
    }
  }
  Prep() {
    UltraGeneral.EquipWarriorClass();
    Bot.Sleep(2000);
    this.C.Equip("King\u0027s Echo");
    Bot.Sleep(2000);
    (this.usePotions = Bot.Config.Get("UsePotions"));
    if (Bot.Config.Get("DoEnh")) {
      __singleton("UltraEnhancements").Apply();
    }
    Bot.Sleep(2500);
  }
  Fight() {
    let map = "queeniona";
    let boss = "Queen Iona";
    let item = "Lightning Diadem";
    let questId = 9852;
    let farmQuest = (this.C.IsMember ? 9853 : (this.HasQuestItem ? 9854 : 0));
    if (!Bot.Quests.IsDailyComplete(questId)) {
      this.C.EnsureAccept(questId);
    }
    this.C.AddDrop(item);
    if ((farmQuest > 0)) {
      this.C.EnsureAccept(farmQuest);
    }
    let potionQuant = Bot.Config.Get("PotionQuantity");
    if (this.usePotions) {
      this.Pots.EnsureRecommendedPotions(potionQuant, false);
      this.Pots.UseRecommendedPotions(potionQuant, false, false);
    }
    this.C.Join(map);
    this.Engine.ChooseBestCell(boss);
    Bot.Player.SetSpawnPoint();
    (Bot.Events.ExtensionPacketReceived += this.QueenIonaListener);
    while (!Bot.ShouldStop()) {
      try {
        File.WriteAllText(this._fbsMuteFile, String(DateTimeOffset.UtcNow.ToUnixTimeSeconds()));
      } catch (_err) {
      }
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        continue;
      }
      if (Bot.TempInv.Contains(item, 1)) {
        this.C.Logger("Queen Iona defeated. Finishing quest.");
        (Bot.Events.ExtensionPacketReceived -= this.QueenIonaListener);
        this.C.Join(map);
        this.Ultra.PersistentJoinHouse();
        UltraGeneral.CompleteQuest(Bot, ((farmQuest > 0) ? farmQuest : questId));
        Bot.Sleep(3000);
        break;
      }
      if (!Bot.Player.HasTarget) {
        Bot.Combat.Attack("*");
      }
      if (this.usePotions) {
        this.Pots.ActivateEquippedPotion();
      }
      Bot.Sleep(500);
    }
    (Bot.Events.ExtensionPacketReceived -= this.QueenIonaListener);
  }
  QueenIonaListener(packet) {
    if ((((__c => __c == null ? null : ((__c => __c == null ? null : ((__c => __c == null ? null : String(__c))(__c.type)))(__c["params"])))(packet)) !== "json")) {
      return;
    }
    if (!Bot.Player.Alive()) {
      return;
    }
    let data = packet["params"].dataObj;
    if ((((__c => __c == null ? null : ((__c => __c == null ? null : String(__c))(__c.cmd)))(data)) !== "event")) {
      return;
    }
    let zoneSet = ((__c => __c == null ? null : ((__c => __c == null ? null : ((__c => __c == null ? null : String(__c))(__c.zoneSet)))(__c.args)))(data));
    if ((!(zoneSet) || String(zoneSet).trim().length === 0)) {
      return;
    }
    let chargeAura = null;
    while (!Bot.ShouldStop()) {
      try {
        File.WriteAllText(this._fbsMuteFile, String(DateTimeOffset.UtcNow.ToUnixTimeSeconds()));
      } catch (_err) {
      }
      if (!Bot.Player.Alive()) {
        return;
      }
      (chargeAura = ((__c => __c == null ? null : ((__c => __c == null ? null : (((__c || []).find((a => ((a != null) && ((((((a?.Name) === "Positive Charge") || ((a?.Name) === "Negative Charge")) || ((a?.Name) === "Positive Charge?")) || ((a?.Name) === "Negative Charge?")))))) ?? null)?.Name))(__c.Auras)))(Bot.Self)));
      if (!(!(chargeAura) || String(chargeAura).trim().length === 0)) {
        break;
      }
      Task.Delay(100);
    }
    if ((!(chargeAura) || String(chargeAura).trim().length === 0)) {
      return;
    }
    let zoneA = [373, 447];
    let zoneB = [569, 442];
    let inverted = String(chargeAura || "").toLowerCase().endsWith(String("?" || "").toLowerCase());
    let target = null;
    if (!inverted) {
      (target = ((chargeAura === "Positive Charge") ? ((zoneSet.Equals("A", StringComparison.OrdinalIgnoreCase) ? zoneB : zoneA)) : ((zoneSet.Equals("A", StringComparison.OrdinalIgnoreCase) ? zoneA : zoneB))));
    } else {
      (target = ((chargeAura === "Positive Charge?") ? ((zoneSet.Equals("A", StringComparison.OrdinalIgnoreCase) ? zoneA : zoneB)) : ((zoneSet.Equals("A", StringComparison.OrdinalIgnoreCase) ? zoneB : zoneA))));
    }
    try {
      Task.Run((() => Bot.Player.WalkTo(target.x, target.y)));
    } catch (ex) {
      this.C.Logger(`[QueenIona] WalkTo failed: ${ex.Message}`);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new QueenIonav3();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
