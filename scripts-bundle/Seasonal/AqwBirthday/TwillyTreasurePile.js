// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/AqwBirthday/TwillyTreasurePile.cs
if (typeof Include === "function") Include("CoreFarms.js");

var TwillyTreasurePile = globalThis.TwillyTreasurePile = class TwillyTreasurePile {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetAll();
    Core.SetOptions(false);
  }
  GetAll() {
    const __self = this;
    let HouseItems = ["Zard Rider Statue", "Twilly\u0027s Treasure Pile", "20th Anniversary Balloon"];
    let RewardsList = Array.from((Core.EnsureLoad(8925).Rewards || []).map((x => x.Name)) || []);
    RewardsList.Remove("Zard Rider Statue");
    RewardsList.Remove("Twilly\u0027s Treasure Pile");
    RewardsList.Remove("20th Anniversary Balloon");
    let Rewards = Array.from(RewardsList || []);
    if (((Core.CheckInventory(Rewards, false) && CheckHouseInventory(HouseItems)) && Core.isSeasonalMapActive("yulgarparty"))) {
      return;
    }
    Bot.Drops.Add(Rewards);
    Bot.Drops.Add(HouseItems);
    function CheckHouseInventory(itemNames) {
      for (const item of __iter(itemNames)) {
        if (!Bot.House.Contains(item)) {
          return false;
        } else {
          continue;
        }
      }
      return true;
    }
    Core.EquipClass(ClassType.Solo);
    Core.RegisterQuests(8925);
    while (((!Bot.ShouldStop() && !Core.CheckInventory(Rewards)) && !CheckHouseInventory(HouseItems))) {
      let i = 0;
      Core.HuntMonster("yulgarparty", "Treasure Pile", "Twilly\u0027s Treasure Defeated");
      i++;
      if (((i % 5) === 0)) {
        Core.JumpWait();
        Core.ToBank(Rewards);
      }
    }
    Core.CancelRegisteredQuests();
    Core.JumpWait();
    Core.ToBank(Rewards);
    Core.ToBank(HouseItems);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TwillyTreasurePile();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
