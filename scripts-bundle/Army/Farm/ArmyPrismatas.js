// Transpiled by AQMS Roslyn AST Transpiler from Army/Farm/ArmyPrismatas.cs
if (typeof Include === "function") Include("Ultrasv3/Entwined Eclipse/CoreEngine.js");
if (typeof Include === "function") Include("Ultrasv3/Entwined Eclipse/CoreUltra.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Army/CoreArmyLite.js");

var ArmyPristmas = globalThis.ArmyPristmas = class ArmyPristmas {
  constructor() {
    this.OptionsStorage = "ArmyPristmas";
    this.DontPreconfigure = true;
    this.Options = [({}), ({}), ({}), CoreBots.Instance.SkipOptions];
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
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get sArmy() { return __singleton("CoreArmyLite"); }
  set sArmy(_v) {}
  get Army() { return __singleton("CoreArmyLite"); }
  set Army(_v) {}
  ScriptMain(Bot) {
    (this.C.BankingBlackList.push(...(["Elemental Binding"] || [])));
    this.C.SetOptions(true);
    this.C.Logger("Elemental Bindings will be sold every 100\n The script will use what ever class you have on.");
    Core.Boot();
    this.KillPrismatas();
    this.C.SetOptions(false);
  }
  KillPrismatas() {
    if ((Bot.Config.Get("StopAtMaxGold") && Bot.Config.Get("MaxVouchers"))) {
      this.C.Logger("StopAtMaxGold and MaxVouchers are both enabled - pick one. Stopping.");
      return;
    }
    let map = "archmage";
    let syncPath = this.Ultra.ResolveSyncPath("ArmyBool.sync");
    this.Ultra.ClearSyncFile(syncPath);
    Bot.Sleep(2500);
    Core.Join(map);
    this.C.AddDrop("Elemental Binding");
    this.C.Jump("r2", "Left");
    Bot.Player.SetSpawnPoint();
    Bot.Sleep(1500);
    let sellEvery100 = Bot.Config.Get("SellEvery100");
    let stopAtMaxGold = Bot.Config.Get("StopAtMaxGold");
    while (!Bot.ShouldStop()) {
      if ((stopAtMaxGold && this.Ultra.CheckArmyProgressBool((() => (Bot.Player.Gold() >= 100000000)), syncPath))) {
        (Bot.Options.AggroMonsters = false);
        this.C.Jump("Enter", "Spawn");
        this.C.Logger("All players finished farm.");
        break;
      }
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        continue;
      }
      if ((Bot.Player.Cell() !== "r2")) {
        Bot.Map.Jump("r2", "Left");
        Bot.Wait.ForCellChange("r2");
      }
      Bot.Combat.Attack((((((Bot.Monsters.CurrentAvailableMonsters || []).find((m => (m.MapID === 1))) ?? null)?.HP) > 0) ? 1 : 2));
      if ((this.C.GoldMaxed && Bot.Config.Get("MaxVouchers"))) {
        this.BuyAllVouchers();
      }
      if (((!this.C.GoldMaxed && sellEvery100) && this.C.CheckInventory("Elemental Binding", 100))) {
        this.C.SellItem("Elemental Binding", true);
      }
      Bot.Sleep(500);
    }
  }
  BuyAllVouchers(TestMode = false) {
    this.C.Logger("This is pointless... but was requested to waste gold.");
    let vouchers = [["Gold Voucher 500k", 300, 500000], ["Gold Voucher 200k", 300, 200000], ["Gold Voucher 100k", 300, 100000], ["Gold Voucher 25k", 300, 25000], ["Gold Voucher 7.5k", 300, 7500]];
    for (const [voucher, maxQuant, price] of __iter(vouchers)) {
      let currentQty = Bot.Inventory.GetQuantity(voucher);
      if ((currentQty >= maxQuant)) {
        this.C.Logger(`Already have ${currentQty}x ${voucher}, skipping.`);
        continue;
      }
      let remaining = (maxQuant - currentQty);
      let affordable = ((Bot.Player.Gold() / price));
      let toBuy = Math.Min(remaining, affordable);
      if ((toBuy <= 0)) {
        this.C.Logger(`Can't afford any ${voucher} (need ${price}, have ${Bot.Player.Gold()}), skipping.`);
        continue;
      }
      this.Farm.Voucher(voucher, toBuy);
      this.C.Logger(`Bought ${toBuy}x ${voucher} (had ${currentQty}, gold remaining: ${Bot.Player.Gold()})`);
      if (Bot.ShouldStop()) {
        return;
      }
    }
    this.C.Logger("BuyAllVouchers finished - spent as much gold as possible across all voucher types.");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ArmyPristmas();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
