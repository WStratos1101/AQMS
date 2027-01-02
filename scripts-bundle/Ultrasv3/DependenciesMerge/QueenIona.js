// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv3/DependenciesMerge/QueenIona.cs
if (typeof Include === "function") Include("Ultrasv3/Entwined Eclipse/CoreEngine.js");
if (typeof Include === "function") Include("Ultrasv3/Entwined Eclipse/CoreUltra.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var QueenIona = globalThis.QueenIona = class QueenIona {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "QueenIona";
    this.Options = [({}), ({}), CoreBots.Instance.SkipOptions];
    this.IsVHL = false;
    this.Lightning = "Lothian\u0027s Lightning";
    this.DailyQuest = 9852;
    this.MaxDeaths = 10;
    this.MaxMinutes = 30;
    this.gaveUp = false;
    this.dailyLogged = false;
    this.kills = 0;
    this.C = Core;
    this.Bot = Bot;
  }
  get Core() { return __singleton("CoreEngine"); }
  set Core(_v) {}
  get Ultra() { return __singleton("CoreUltra"); }
  set Ultra(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get HasQuestItem() { return this.C.CheckInventory("Queen Iona Bank Companion"); }
  set HasQuestItem(_v) {}
  get DailyOnly() { return (!this.C.IsMember && !this.HasQuestItem); }
  set DailyOnly(_v) {}
  OnBossKilled(mapId) {
    return this.kills++;
  }
  LogWaitingOnDaily(quant) {
    if (this.dailyLogged) {
      return;
    }
    (this.dailyLogged = true);
    this.C.Logger(((`${this.Lightning} (${Bot.Inventory.GetQuantity(this.Lightning)}/${quant}): daily quest [${this.DailyQuest}] is already done, ` + "and this account has neither membership nor the \u0022Queen Iona Bank Companion\u0022 pet. ") + "Skipping it for now, run the script again after the daily reset."));
  }
  ScriptMain(bot) {
    if ((((Bot.Config != null) && (Bot.Config.Options || []).includes(this.C.SkipOptions)) && !Bot.Config.Get(this.C.SkipOptions))) {
      Bot.Config.Configure();
    }
    Core.Boot();
    this.Fight();
    this.C.SetOptions(false);
  }
  Prep(AnotherScript = false) {
    Bot.Skills.Stop();
    if (((Bot.Player.Alive() && ((Bot.Player.CurrentClass?.Name) === "Void Highlord")) || ((Bot.Player.CurrentClass?.Name) === "Void Highlord (IoDA)"))) {
      (this.IsVHL = true);
    }
    if ((AnotherScript || Bot.Config.Get("DoEnh"))) {
      this.Adv.GearStore(true);
      this.Adv.SmartEnhance(Bot.Player.CurrentClass.Name);
    }
    this.Ultra.UseAlchemyPotions(this.Ultra.GetBestTonicPotion(), this.Ultra.GetBestElixirPotion());
  }
  Fight(item = "Lothian\u0027s Lightning", quant = 100, AnotherScript = false) {
    let houseItem = null;
    if (((item == null) || this.C.CheckInventory(item, quant))) {
      return;
    }
    if (this.gaveUp) {
      return;
    }
    if (((item === this.Lightning) && this.DailyOnly)) {
      this.C.EnsureLoad(this.DailyQuest);
      if (Bot.Quests.IsDailyComplete(this.DailyQuest)) {
        this.LogWaitingOnDaily(quant);
        return;
      }
    }
    this.C.EquipClass(ClassType.Solo);
    this.C.Logger(`Fighting Queen Iona with: ${(Bot.Player.CurrentClass?.Name)} (CBO Solo: ${this.C.SoloClass})`);
    this.Prep(AnotherScript);
    (Bot.Events.ExtensionPacketReceived += this.QueenIonaListener);
    let map = "queeniona";
    let boss = "Queen Iona";
    if ((!this.C.IsMember && !Bot.Quests.IsDailyComplete(9852))) {
      this.C.EnsureAccept(9852);
    }
    this.C.AddDrop(item);
    this.C.FarmingLogger(item, quant);
    let questId = (this.C.IsMember ? 9853 : (this.HasQuestItem ? 9854 : 0));
    if ((item === "Lothian\u0027s Lightning")) {
      let itemQuantity = (Bot.Inventory.GetQuantity(item) + Bot.TempInv.GetQuantity(item));
      if ((Bot.House.TryGetItem(item, null) && (houseItem != null))) {
        (itemQuantity += houseItem.Quantity);
      }
      this.C.Logger((`Queen Iona farming check: Core member=${this.C.IsMember}, player member=${Bot.Player.IsMember()}, ` + `quest=${questId}, ${item} (${itemQuantity}/${quant}).`));
    }
    if ((questId > 0)) {
      this.C.RegisterQuests(questId);
    } else {
      this.C.CancelRegisteredQuests();
      if ((item === this.Lightning)) {
        this.C.Logger("Not a member and no \u0022Queen Iona Bank Companion\u0022 pet: repeatable quests unavailable, doing the daily only (1 kill).");
      }
    }
    this.C.Join((map + -100000), "r2", "Left");
    Core.ChooseBestCell(boss);
    Bot.Player.SetSpawnPoint();
    if (!this.IsVHL) {
      Core.EnableSkills();
    }
    let skillIndex = 0;
    let skillList = [1, 4, 2];
    let dailyUsed = false;
    let deaths = 0;
    let wasDead = false;
    (this.kills = 0);
    let lastKills = 0;
    let lastProgress = DateTime.Now;
    (Bot.Events.MonsterKilled += this.OnBossKilled);
    while ((!Bot.ShouldStop() && !this.C.CheckInventory(item, quant))) {
      if ((this.kills !== lastKills)) {
        (lastKills = this.kills);
        (deaths = 0);
        (lastProgress = DateTime.Now);
        this.C.Logger(`Queen Iona killed (x${this.kills}).`);
      }
      if (((deaths >= this.MaxDeaths) || (((DateTime.Now - lastProgress)).TotalMinutes >= this.MaxMinutes))) {
        (this.gaveUp = true);
        this.C.Logger((`Couldn't kill Queen Iona (${deaths} deaths, ${((DateTime.Now - lastProgress)).TotalMinutes} min without a kill). ` + `Skipping ${item}, try a stronger class or better enhancements.`));
        break;
      }
      if (!Bot.Player.Alive()) {
        if (!wasDead) {
          (wasDead = true);
          this.C.Logger(`Died to Queen Iona (${++deaths}/${this.MaxDeaths}).`);
        }
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        continue;
      }
      (wasDead = false);
      if ((Bot.Player.Cell() !== "r2")) {
        Bot.Map.Jump("r2", "Left", false);
        Bot.Wait.ForCellChange("r2");
      }
      if ((((item === this.Lightning) && (questId === 0)) && Bot.TempInv.Contains(87681))) {
        this.C.Jump("Enter", "Spawn");
        this.C.EnsureComplete(this.DailyQuest);
        Bot.Wait.ForPickup(item);
        (dailyUsed = true);
        if (!Bot.Quests.IsDailyComplete(this.DailyQuest)) {
          this.C.Logger(`Daily quest [${this.DailyQuest}] could not be turned in, skipping ${this.Lightning} for now.`);
        } else {
          if (!this.C.CheckInventory(item, quant)) {
            this.LogWaitingOnDaily(quant);
          }
        }
        break;
      }
      if (!Bot.Player.HasTarget) {
        Bot.Combat.Attack("*");
      }
      if (this.IsVHL) {
        if (((Bot.Player.HP() <= 2500) && Bot.Skills.CanUseSkill(2))) {
          Bot.Skills.UseSkill(2);
        }
        if ((((Bot.Player.HasTarget && ((Bot.Player.Target?.HP) > 0)) && !(Bot.Self.Auras || []).some((a => ((a?.Name) === "Shackled")))) && Bot.Skills.CanUseSkill(skillList[skillIndex]))) {
          Bot.Skills.UseSkill(skillList[skillIndex]);
          (skillIndex = (((skillIndex + 1)) % skillList.length));
        }
      }
      Bot.Sleep(200);
    }
    (Bot.Events.ExtensionPacketReceived -= this.QueenIonaListener);
    (Bot.Events.MonsterKilled -= this.OnBossKilled);
    if (this.gaveUp) {
      Bot.Wait.ForTrue((() => Bot.Player.Alive()), 60);
      this.C.JumpWait();
    }
    Core.DisableSkills();
    this.C.CancelRegisteredQuests();
    if ((!dailyUsed && !this.gaveUp)) {
      this.C.SetOptions(true);
    }
    if ((AnotherScript || Bot.Config.Get("DoEnh"))) {
      this.Adv.GearStore(true, true);
    }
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
      if (Bot.Config.Get("ZoneDebuglog")) {
        this.C.Logger(`[Iona] WalkTo failed: ${ex.Message}`, "Listener");
      }
    }
    if (Bot.Config.Get("ZoneDebuglog")) {
      this.C.Logger(`Charge=${chargeAura} | Zone=${zoneSet} | Moving to ${(((target === zoneA) ? "A" : "B"))} | Inverted=${inverted}`, "Listener");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new QueenIona();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
