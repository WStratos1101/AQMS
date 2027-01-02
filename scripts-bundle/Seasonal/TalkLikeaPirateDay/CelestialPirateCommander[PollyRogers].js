// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/TalkLikeaPirateDay/CelestialPirateCommander[PollyRogers].cs
if (typeof Include === "function") Include("CoreFarms.js");

var CPCReward = globalThis.CPCReward = { All: 0, PollyRoger: 56776, CelestialPirateCommander: 56588, CommandersHat: 56589, CommandersLocks: 56590, LocksAndHat: 56591, Wings: 56592, BackBlade: 56593, WingsAndBlade: 56594, Sword: 56595, HatAndMorph: 56596, MorphAndLocks: 56597, Plank: 56619 };
var CelestialPirateCommander = globalThis.CelestialPirateCommander = class CelestialPirateCommander {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "CelestialPiriateCommander";
    this.Options = [({}), CoreBots.Instance.SkipOptions];
    this.Rewards = ["Celestial Pirate Commander", "Celestial Commander\u0027s Hat", "Celestial Commander\u0027s Locks", "Celestial Commander\u0027s Locks \u002B Hat", "Celestial Commander\u0027s Wings", "Celestial Commander\u0027s Back Blade", "Celestial Commander\u0027s Wings\u002B Blade", "Celestial Commander\u0027s Sword", "Celestial Commander\u0027s Hat \u002B Morph", "Celestial Commander\u0027s Morph \u002B Locks", "Celestial Commander\u0027s Plank", "Polly Roger"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Reward() { return __singleton("CPCReward"); }
  set Reward(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetCPC(this.Reward);
    Core.SetOptions(false);
  }
  GetCPC(Reward) {
    if (!Bot.Quests.IsAvailable(7713)) {
      Core.Logger("Not the right season ya dummy");
      return;
    }
    if (((Reward !== CPCReward.All) && Core.CheckInventory(Reward))) {
      Core.Logger(`You already have the selected reward`);
      return;
    }
    this.Farm.Experience(80);
    let i = 1;
    Core.AddDrop(this.Rewards);
    while ((!Bot.ShouldStop() && (((Reward === CPCReward.All) ? !Core.CheckInventory(this.Rewards, false) : !Core.CheckInventory(Reward))))) {
      Core.EnsureAccept(7713);
      Core.EquipClass(ClassType.Dodge);
      Core.HuntMonster("frozenlair", "Legion Lich Lord", "Sapphire Orb", 5, false, true);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("lostruinswar", "Diabolical Warlord", "Rumors of the Celestial Commander", 5, false, true);
      Core.HuntMonster("iceplane", "Animus of Ice", "Starlit Journal Page 1 Scraps", 10, false);
      Core.HuntMonster("ivoliss", "Ivoliss", "Starlit Journal Page 2 Scraps", 10, false, true);
      Core.HuntMonster("voidnightbane", "Nightbane", "Starlit Journal Page 3 Scraps", 10, false, true);
      Core.HuntMonster("extinction", "Ultra SN.O.W.", "Starlit Journal Page 4 Scraps", 10, false, true);
      Core.HuntMonster("starsinc", "Empowered Prime", "Map of the Celestial Seas", 1, false, true);
      Core.KillArchFiendDragonLord("Coffer of the Stars", 1, false, true);
      Core.EquipClass(ClassType.Solo);
      if ((Reward !== CPCReward.All)) {
        Core.EnsureComplete(7713, Reward);
        return;
      } else {
        Core.EnsureCompleteChoose(7713);
        Core.ToBank(this.Rewards);
        Core.Logger(`Completed x${i++}`);
      }
    }
    Core.Logger(((Reward === CPCReward.All) ? "You already have all the drops" : "You already have the selected reward"));
  }
};
CelestialPirateCommander.CPCReward = CPCReward;
CelestialPirateCommander.prototype.CPCReward = CPCReward;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CelestialPirateCommander();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
