// Transpiled by AQMS Roslyn AST Transpiler from Other/GachaponMachineQuests.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/Shinkansen.js");
if (typeof Include === "function") Include("Story/Eden.js");

var GachaponMachine = globalThis.GachaponMachine = class GachaponMachine {
  constructor() {
    this.Rewards = ["Onsen Locks", "Onsen Long Locks", "Onsen Ponytail", "Onsen Bob", "Crystallis Bob", "Onsen Shag", "Onsen Hair", "Onsen MopTop", "Onsen Spikes", "Onsen Spikes \u002B Ponytail", "Crystallis Candied Strawberries", "Crystallis Cheesedog", "Crystallis Dango", "Onsen Treats", "Gigantic Crystallis Cheesedog", "Gigantic Crystallis Dango", "Crystallis Onsen Milk", "Onsen Smile", "Onsen ManBun", "Crystallis Proto Morph \u002B Locks", "Crystallis Proto Morph \u002B Hair"];
    this.Rewards2 = ["Smug Face 001", "Totally Normal Face 001", "Smug Face 002", "Totally Normal Face 002", "Totally Not a Killer Face 002", "Math Notebook", "KotaBear 023M", "KotaBear 023XL", "KotaPon Prize A", "Klawaii Prisoner", "Klawaii Prisoner Hair", "Klawaii Prisoner Locks", "KotaPon Prize A Morph Hair", "KotaPon Prize A Morph Locks", "KotaPon Prize D", "Klawaii Enlightenment", "KotaPon Prize B", "KotaPon Prize C", "Eden Formal Outfit", "Eden Formal Hair", "Eden Formal Locks", "Eden High Formal Hair", "Eden High Formal Locks", "Eden High Formal Cape", "Eden Judgement Blade", "Eden Judgement Blades", "Eden Formal Cane", "A Story of Eden: Light Novel", "A Story of Eden: Special Edition"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Eden() { return __singleton("Eden"); }
  set Eden(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(this.Rewards || [])));
    (Core.BankingBlackList.push(...(this.Rewards2 || [])));
    Core.SetOptions();
    this.Gacha();
    Core.SetOptions(false);
  }
  Gacha() {
    this.Eden.StoryLine();
    Core.AddDrop(this.Rewards);
    Core.AddDrop(this.Rewards2);
    let i = 1;
    Core.Logger("Farming [I heard you like Gacha] Quest");
    while ((!Bot.ShouldStop() && !Core.CheckInventory(this.Rewards, false))) {
      Core.EnsureAccept(7781);
      Core.BuyItem("onsen", 1926, "Gachapon Coin");
      Core.HuntMonster("yokaigrave", "Skello Kitty", "Skello Kitty Bone");
      Core.EnsureCompleteChoose(7781);
      Core.ToBank(this.Rewards);
      Core.Logger(`Completed x${i++}`);
    }
    Core.Logger("All drops acquired from [I heard you like Gacha] Quest");
    (i = 1);
    Core.Logger("Farming [Kotapon II: Get\u0027cha Gear] Quest");
    while ((!Bot.ShouldStop() && !Core.CheckInventory(this.Rewards2, false))) {
      Core.EnsureAccept(8802);
      Core.HuntMonster("eden", "Cosplayer Anomaly", "Eden Resident Token", 10);
      Core.HuntMonster("eden", "Klawaii Machine", "Klawaii Coin");
      Core.EnsureCompleteChoose(8802);
      Core.ToBank(this.Rewards2);
      Core.Logger(`Completed x${i++}`);
    }
    Core.Logger("All drops acquired from [Kotapon II: Get\u0027cha Gear] Quest");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GachaponMachine();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
