// Transpiled by AQMS Roslyn AST Transpiler from Other/Various/VoidLodeStone.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");

var VoidLodestone = globalThis.VoidLodestone = class VoidLodestone {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Void Lodestone", "Arcane Lodestone", "Mercury Elixir", "Dark Potion", "Dark Gem"] || [])));
    Core.SetOptions();
    this.GetVoidLodestone();
    Core.SetOptions(false);
  }
  GetVoidLodestone() {
    if (Core.CheckInventory("Void Lodestone")) {
      return;
    }
    if (!Core.CheckInventory("Arcane Lodestone")) {
      this.TheDarkBox(38565);
      if (Core.CheckInventory(38565)) {
        Core.EnsureAccept(5723);
        Core.HuntMonster("dreadfire", "Stray Mana", "Bronze Key", false);
        Core.HuntMonster("dreadfire", "Living Brimstone", "Silver Key", false);
        Core.Logger(("Going to your house to load the shop.\n" + "[there may be a delay]"));
        Core.SendPackets(`%xt%zm%house%1%${Bot.Player.Username()}%`);
        Core.Sleep(5000);
        Core.BuyItem(Bot.Map.Name(), 336, "Golden Key");
        Core.EnsureComplete(5723);
      } else {
        Core.Logger("Cannot Accept Quest Without Item \u0022???\u0022");
        return;
      }
    }
    if (!Core.CheckInventory("Mercury Elixir")) {
      Core.EnsureAccept(5757);
      Core.HuntMonster("Battleunderb", "The Lost", "Mercury Elixir");
      Core.EnsureComplete(5757);
    }
    Core.BuyItem("doomwood", 1381, "Void Lodestone");
  }
  TheDarkBox(itemID, quant = 1) {
    let Reward = Core.EnsureLoad(5710).Rewards.Find((x => (x.ID === itemID)));
    if ((Reward == null)) {
      Core.Logger(`ERROR: itemID ${itemID} was not found in quest 5710`);
      return;
    }
    Core.AddDrop("Dark Potion", Reward.Name);
    this.Daily.MonthlyTreasureChestKeys();
    if (!Core.CheckInventory(["Dark Box", "Dark Key"])) {
      Core.Logger("Dark Box \u0026 Key Not Found, Cannot Continue with Enh");
      return;
    }
    Core.Logger("Pray to RNGsus for your item");
    while ((!Bot.ShouldStop() && !Core.CheckInventory(Reward.ID, quant))) {
      Core.EnsureAccept(5710);
      if (Core.IsMember) {
        Core.HuntMonster("ruins", "Dark Elemental", "Dark Gem", false);
      } else {
        Core.HuntMonster("darkfortress", "Dark Elemental", "Dark Gem", false);
      }
      Core.EnsureComplete(5710);
      Bot.Wait.ForPickup(Reward.ID);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new VoidLodestone();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
