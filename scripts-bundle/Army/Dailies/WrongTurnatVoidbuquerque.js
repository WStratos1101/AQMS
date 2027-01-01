// Transpiled by AQMS Roslyn AST Transpiler from Army/Dailies/WrongTurnatVoidbuquerque.cs
if (typeof Include === "function") Include("Ultrasv3/Entwined Eclipse/CoreEngine.js");
if (typeof Include === "function") Include("Ultrasv3/Entwined Eclipse/CoreUltra.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Army/CoreArmyLite.js");

var Rewards = globalThis.Rewards = { Tainted_Gem: 4769, Dark_Crystal_Shard: 4770, Diamond_of_Nulgath: 4771, Totem_of_Nulgath: 5357, Gem_of_Nulgath: 6136, Blood_Gem_of_the_Archfiend: 22332 };
var WrongTurnatVoidbuquerque = globalThis.WrongTurnatVoidbuquerque = class WrongTurnatVoidbuquerque {
  constructor() {
    this.taunter = "";
    this.OptionsStorage = "voidbuquerque";
    this.DontPreconfigure = true;
    this.Options = [({}), ({}), this.sArmy.player1, this.sArmy.player2, this.sArmy.player3, this.sArmy.player4, this.sArmy.player5, this.sArmy.player6, this.sArmy.player7, this.sArmy.packetDelay, CoreBots.Instance.SkipOptions];
    this.C = Core;
    this.Bot = Bot;
    this.sCore = Core;
  }
  get Core() { return __singleton("CoreEngine"); }
  set Core(_v) {}
  get Ultra() { return __singleton("CoreUltra"); }
  set Ultra(_v) {}
  get Reward() { return __singleton("Rewards"); }
  set Reward(_v) {}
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
      this.C.Logger("Players empty or less then 4 (7 reccomended), please add players to the options ( scripts botton \u003E edit scripts option \u003E insert account names exactly as is)");
      return;
    }
    (this.taunter = String(((Bot.Config.Get("taunter") ?? "")) || "").trim());
    let rewardStr = (Bot.Config.Get("reward") ?? "Tainted_Gem");
    (this.Reward = Enum.Parse("Rewards", String(rewardStr || "").replaceAll(" ", "_")));
    Core.Boot();
    this.DoVoidbuquerque();
    this.C.SetOptions(false);
  }
  DoVoidbuquerque() {
    this.C.AddDrop(`Xyfrag's ??? Essence`, `Flibbitiestgibbet's ??? Essence`, `Nightbane's ??? Essence`, `Xyfrag's Slimy Tooth`, "Void Energy");
    this.C.AddDrop(73861, 73862, 73863, this.Reward);
    this.C.Logger(`Reward Selected; ${this.Reward}`);
    this.C.EnsureAccept(9091);
    this.Ultra.UseAlchemyPotions(this.Ultra.GetBestTonicPotion(), this.Ultra.GetBestElixirPotion());
    if (this.IsTaunter()) {
      (Bot.Events.ExtensionPacketReceived += this.Ultra.GenericChargeListener);
      this.Ultra.GetScrollOfEnrage();
    }
    this.Xyfrag();
    this.Ultra.UseAlchemyPotions(this.Ultra.GetBestTonicPotion(), this.Ultra.GetBestElixirPotion());
    this.Flib();
    this.Ultra.UseAlchemyPotions(this.Ultra.GetBestTonicPotion(), this.Ultra.GetBestElixirPotion());
    this.NightBane();
    this.C.EnsureComplete(9091, this.Reward);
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
      if (this.Ultra.CheckArmyProgressBool((() => this.C.CheckInventory(73861)), syncPath)) {
        this.C.JumpWait();
        this.C.Logger("All players finished farming \u0022Flibbitiestgibbet\u0027s ??? Essence\u0022.");
        break;
      }
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        continue;
      }
      Bot.Combat.Attack(Boss);
      Bot.Sleep(500);
    }
  }
  NightBane() {
    let map = "voidnightbane";
    let Boss = "Nightbane";
    let syncPath = this.Ultra.ResolveSyncPath("ArmyBool.sync");
    this.Ultra.ClearSyncFile(syncPath);
    Bot.Sleep(2500);
    this.C.Logger(`Players in Curreny Army: ${this.sArmy.Players().length}`);
    Core.Join(map);
    Core.ChooseBestCell(Boss);
    if ((this.sArmy.Players().length > 1)) {
      this.Ultra.WaitForArmy((this.sArmy.Players().length - 1), "Nightbane.sync");
    }
    Bot.Player.SetSpawnPoint();
    Bot.Sleep(1500);
    (Bot.Options.AggroMonsters = true);
    while (!Bot.ShouldStop()) {
      if (this.Ultra.CheckArmyProgressBool((() => this.C.CheckInventory(73862)), syncPath)) {
        this.C.JumpWait();
        this.C.Logger("All players finished farming \u0022Nightbane\u0027s ??? Essence\u0022.");
        break;
      }
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        continue;
      }
      Bot.Combat.Attack(Boss);
      Bot.Sleep(500);
    }
  }
  Xyfrag() {
    let map = "voidxyfrag";
    let boss = "Xyfrag";
    let syncPath = this.Ultra.ResolveSyncPath("UltraItemCheck.sync");
    this.Ultra.ClearSyncFile(syncPath);
    Bot.Sleep(2500);
    this.C.EnsureAcceptmultiple(9091, 9418);
    Core.Join(map);
    if ((this.sArmy.Players().length > 1)) {
      this.Ultra.WaitForArmy((this.sArmy.Players().length - 1), "Xyfrag.sync");
    }
    Core.ChooseBestCell(boss);
    Bot.Player.SetSpawnPoint();
    Core.EnableSkills();
    while (!Bot.ShouldStop()) {
      if (this.Ultra.CheckArmyProgressBool((() => this.C.CheckInventory(73863)), syncPath)) {
        (Bot.Events.ExtensionPacketReceived -= this.Ultra.GenericChargeListener);
        this.C.JumpWait();
        this.C.Logger("All players finished farming \u0022Xyfrag\u0027s ??? Essence\u0022.");
        break;
      }
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        continue;
      }
      if (Core.HasClassEquipped(this.taunter)) {
        Core.DisableSkills();
        if ((Bot.Player.HasTarget && Bot.Skills.CanUseSkill(5))) {
          while (!Bot.ShouldStop()) {
            if (Bot.Skills.CanUseSkill(5)) {
              Bot.Skills.UseSkill(5);
            }
            Bot.Sleep(500);
            if ((Bot.Player.HasTarget && (Bot.Target.Auras || []).some((x => ((x != null) && (x.Name === "Focus")))))) {
              Core.EnableSkills();
              break;
            }
          }
          Bot.Sleep(300);
        }
      }
      Bot.Combat.Attack(boss);
      Bot.Sleep(500);
    }
    (Bot.Events.ExtensionPacketReceived -= this.Ultra.GenericChargeListener);
  }
};
WrongTurnatVoidbuquerque.Rewards = Rewards;
WrongTurnatVoidbuquerque.prototype.Rewards = Rewards;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new WrongTurnatVoidbuquerque();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
