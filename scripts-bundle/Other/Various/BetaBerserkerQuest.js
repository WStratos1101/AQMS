// Transpiled by AQMS Roslyn AST Transpiler from Other/Various/BetaBerserkerQuest.cs

var SecretMapQuest = globalThis.SecretMapQuest = class SecretMapQuest {
  constructor() {
    this.CandleShopId = 1317;
    this.CandleName = "Golden 8th Birthday Candle";
    this.DarkBerserkerName = "Dark Berserker";
    this.Months = ({});
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(Bot) {
    Core.SetOptions();
    this.DoQuest();
    Core.SetOptions(false);
  }
  DoQuest() {
    if (Core.CheckInventory(this.DarkBerserkerName)) {
      Core.Logger("You already own Dark Berserker.");
      return;
    }
    if ((Core.CheckInventory("Beta Berserker") || Core.CheckInventory(Core.QuestRewards(5516)))) {
      return;
    }
    if (!this.EnsureGolden8thBirthdayCandle()) {
      Bot.StopSync(true);
      return;
    }
    Core.Unbank("Beta Berserker");
    Core.AddDrop(Core.QuestRewards(5516));
    while ((!Bot.ShouldStop() && !Core.CheckInventory(Core.QuestRewards(5516)))) {
      if (Core.CheckInventory(this.DarkBerserkerName)) {
        Core.Logger("You already own Dark Berserker.");
        Bot.StopSync(true);
        return;
      }
      while ((!Bot.ShouldStop() && (Core.CheckClassRank(false, "Beta Berserker") < 10))) {
        Core.KillMonster("battleontown", "Enter", "Spawn", "*", false);
      }
      Core.EnsureAccept(5516);
      Core.HuntMonster("nostalgiaquest", "Boss Zardman", "Secret Map");
      Core.EnsureComplete(5516);
    }
  }
  EnsureGolden8thBirthdayCandle() {
    Core.Unbank(this.CandleName);
    if (Core.CheckInventory(this.CandleName)) {
      return true;
    }
    Core.Logger("Checking if Your Acc is 8 Years Old");
    if (!this.IsAccountAtLeast8YearsOld()) {
      Core.Logger("your acc isn\u0027t old enough.");
      return false;
    }
    Core.BuyItem(Bot.Map.Name(), this.CandleShopId, this.CandleName);
    Bot.Wait.ForPickup(this.CandleName);
    return Core.CheckInventory(this.CandleName);
  }
  IsAccountAtLeast8YearsOld() {
    try {
      let raw = Bot.Flash.GetGameObject("world.myAvatar.objData.dCreated");
      let parts = String((raw || []).slice(1, -(1)) || "").split(" ");
      let time = String(parts[3] || "").split(":");
      let creationDate = ({});
      return (creationDate.AddYears(8) <= DateTime.Now);
    } catch (_err) {
      return false;
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SecretMapQuest();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
