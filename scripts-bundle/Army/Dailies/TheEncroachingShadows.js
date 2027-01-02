// Transpiled by AQMS Roslyn AST Transpiler from Army/Dailies/TheEncroachingShadows.cs
if (typeof Include === "function") Include("Ultrasv3/Entwined Eclipse/CoreEngine.js");
if (typeof Include === "function") Include("Ultrasv3/Entwined Eclipse/CoreUltra.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Army/CoreArmyLite.js");

var TheEncroachingShadows = globalThis.TheEncroachingShadows = class TheEncroachingShadows {
  constructor() {
    this.taunter = "";
    this.OptionsStorage = "voidbuquerque";
    this.DontPreconfigure = true;
    this.Options = [({}), this.sArmy.player1, this.sArmy.player2, this.sArmy.player3, this.sArmy.player4, this.sArmy.player5, this.sArmy.player6, this.sArmy.packetDelay, CoreBots.Instance.SkipOptions];
    this.C = Core;
    this.Bot = Bot;
    this.sCore = Core;
  }
  get Core() { return __singleton("CoreEngine"); }
  set Core(_v) {}
  get Ultra() { return __singleton("CoreUltra"); }
  set Ultra(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sArmy() { return __singleton("CoreArmyLite"); }
  set sArmy(_v) {}
  get Army() { return __singleton("CoreArmyLite"); }
  set Army(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  IsTaunter() {
    return Core.HasClassEquipped(this.taunter);
  }
  ScriptMain(Bot) {
    (this.C.BankingBlackList.push(...([`Flibbitiestgibbet's ??? Essence`, `Nightbane's ??? Essence`, `Xyfrag's ??? Essence`] || [])));
    if ((((Bot.Config != null) && (Bot.Config.Options || []).includes(this.C.SkipOptions)) && !Bot.Config.Get(this.C.SkipOptions))) {
      Bot.Config.Configure();
    }
    if ((this.sArmy.Players().length < 4)) {
      this.C.Logger("Players empty or less then 4 (6 reccomended), please add players to the options ( scripts botton \u003E edit scripts option \u003E insert account names exactly as is)");
      return;
    }
    (this.taunter = String(((Bot.Config.Get("taunter") ?? "")) || "").trim());
    Core.Boot();
    this.DoEnchroach();
    this.C.SetOptions(false);
  }
  DoEnchroach() {
    this.C.EnsureAcceptmultiple(8653, 9091);
    this.C.Logger("Also accepting [9091] to get flib\u0027s ess whilst we do this incase ya wanna do the other army daily");
    this.Ultra.UseAlchemyPotions(this.Ultra.GetBestTonicPotion(), this.Ultra.GetBestElixirPotion());
    if (this.IsTaunter()) {
      (Bot.Events.ExtensionPacketReceived += this.Ultra.GenericChargeListener);
      this.Ultra.GetScrollOfEnrage();
    }
    Bot.Drops.Add(`Flibbitiestgibbet's ??? Essence`, "Glacial Pinion", "Hydra Eyeball", "Flibbitigiblets", "Void Essentia", "Void Energy", "Chest Plate");
    this.C.AddDrop(70052, 70053, 70054, 73862);
    this.Ultra.UseAlchemyPotions(this.Ultra.GetBestTonicPotion(), this.Ultra.GetBestElixirPotion());
    this.Flib();
    this.Ultra.UseAlchemyPotions(this.Ultra.GetBestTonicPotion(), this.Ultra.GetBestElixirPotion());
    this.IceWing();
    this.Ultra.UseAlchemyPotions(this.Ultra.GetBestTonicPotion(), this.Ultra.GetBestElixirPotion());
    this.Hydra90();
    this.C.AbandonQuest(9091);
    this.C.EnsureComplete(8653);
    this.C.Logger("All players finished farm.");
  }
  Flib() {
    let map = "voidflibbi";
    let Boss = "Flibbitiestgibbet";
    let syncPath = this.Ultra.ResolveSyncPath("ArmyBool.sync");
    this.Ultra.ClearSyncFile(syncPath);
    Bot.Sleep(2500);
    this.C.Logger(`Players in Curreny Army: ${this.sArmy.Players().length}`);
    Core.Join(map);
    if ((this.sArmy.Players().length > 1)) {
      this.Ultra.WaitForArmy((this.sArmy.Players().length - 1), "VoidFlib.sync");
    }
    Core.ChooseBestCell(Boss);
    Bot.Player.SetSpawnPoint();
    Bot.Sleep(1500);
    (Bot.Options.AggroMonsters = true);
    while (!Bot.ShouldStop()) {
      Bot.Drops.Add("Glacial Pinion", "Hydra Eyeball", "Flibbitigiblets", "Void Energy");
      this.C.AddDrop(70052, 70053, 70054);
      if (this.Ultra.CheckArmyProgressBool((() => this.C.CheckInventory(70054)), syncPath)) {
        this.C.JumpWait();
        this.C.Logger("All players finished farming \u0022Flibbitigiblets\u0022.");
        break;
      }
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        continue;
      }
      if (!Bot.Player.HasTarget) {
        Bot.Combat.Attack(Boss);
      }
      Bot.Sleep(500);
    }
  }
  IceWing() {
    let map = "icewing";
    let Boss = "Warlord Icewing";
    let syncPath = this.Ultra.ResolveSyncPath("ArmyBool.sync");
    this.Ultra.ClearSyncFile(syncPath);
    Bot.Sleep(2500);
    this.C.Logger(`Players in Curreny Army: ${this.sArmy.Players().length}`);
    Core.Join(map);
    Core.ChooseBestCell(Boss);
    if ((this.sArmy.Players().length > 1)) {
      this.Ultra.WaitForArmy((this.sArmy.Players().length - 1), "WarlordIcewing.sync");
    }
    Bot.Player.SetSpawnPoint();
    Bot.Sleep(1500);
    (Bot.Options.AggroMonsters = true);
    while (!Bot.ShouldStop()) {
      if (this.Ultra.CheckArmyProgressBool((() => this.C.CheckInventory(70052)), syncPath)) {
        this.C.JumpWait();
        this.C.Logger("All players finished farming \u0022Glacial Pinion\u0022.");
        break;
      }
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        continue;
      }
      if (!Bot.Player.HasTarget) {
        Bot.Combat.Attack(Boss);
      }
      Bot.Sleep(500);
    }
  }
  Hydra90() {
    let map = "hydrachallenge";
    let boss = `Hydra Head 90`;
    let syncPath = this.Ultra.ResolveSyncPath("UltraItemCheck.sync");
    this.Ultra.ClearSyncFile(syncPath);
    Bot.Sleep(2500);
    Core.Join(map);
    if ((this.sArmy.Players().length > 1)) {
      this.Ultra.WaitForArmy((this.sArmy.Players().length - 1), "HydraHead90.sync");
    }
    Core.ChooseBestCell(boss);
    Bot.Player.SetSpawnPoint();
    Core.EnableSkills();
    while (!Bot.ShouldStop()) {
      if (this.Ultra.CheckArmyProgressBool((() => this.C.CheckInventory(70053, 3)), syncPath)) {
        this.C.JumpWait();
        this.C.Logger("All players finished farming \u0022Hydra Eyeball\u0022.");
        break;
      }
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        continue;
      }
      if (!Bot.Player.HasTarget) {
        Bot.Combat.Attack(boss);
      }
      Bot.Sleep(500);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TheEncroachingShadows();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
