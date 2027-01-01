// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/BlackFriday/CreepyUndeadMonkeyQuest.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/IsleOfFotia/CoreIsleOfFotia.js");

var CreepyUndeadMonkeyQuest = globalThis.CreepyUndeadMonkeyQuest = class CreepyUndeadMonkeyQuest {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Fotia() { return __singleton("CoreIsleOfFotia"); }
  set Fotia(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push("Twisted Monkey Paw"));
    Core.SetOptions();
    this.RandomReward();
    Core.SetOptions(false);
  }
  RandomReward() {
    if ((!Core.IsMember && !this.CalculateFriday13())) {
      Core.Logger("You must be Member or wait until a week before Friday the 13th to access /twig.");
      return;
    }
    this.Fotia.UnderRealm();
    let QuestRewards = Core.QuestRewards(4106);
    Bot.Drops.Add(QuestRewards);
    let i = 0;
    if (!Core.CheckInventory("Golden Bough")) {
      Core.AddDrop("Golden Bough");
      Core.EquipClass(ClassType.Farm);
      Core.EnsureAccept(3010);
      Core.HuntMonster("UnderRealm", "Underworld Soul", "Souls Released", 8);
      Core.EnsureComplete(3010);
    }
    Bot.Quests.UpdateQuest(3010);
    Core.RegisterQuests(4106);
    for (const Reward of __iter(QuestRewards)) {
      if (Core.CheckInventory(Reward, false)) {
        Core.Logger(`${Reward} found.`);
        continue;
      }
      Core.FarmingLogger(Reward, 1);
      while ((!Bot.ShouldStop() && !Core.CheckInventory(Reward, false))) {
        Core.EquipClass(ClassType.Farm);
        Core.HuntMonster("alliance", "Good Soldier", "Good Soldier\u0027s Face");
        Core.HuntMonster("alliance", "Evil Soldier", "Evil Soldier\u0027s Skull");
        Core.HuntMonster("neverlore", "Whablobble", "Whablobble Tongue");
        Core.HuntMonster("thespan", "Minx Fairy", "Minx Fairy Wings");
        Core.HuntMonster("battlecon", "BrutalCorn", "Evil Con Corny");
        Core.HuntMonster("crossroads", "Lemurphant", "Lemurphant\u0027s Peanuts");
        Core.HuntMonster("arcangrove", "Gorillaphant", "Fresh Gorilla Paw");
        Core.HuntMonster("arcangrove", "Gorillaphant", "Bananas in pajamas");
        Core.EquipClass(ClassType.Solo);
        Core.HuntMonster("battlefowl", "Chickencow", "Chickencow Head");
        Core.HuntMonster("mafic", "Scoria Serpent", "Scoria Serpent Charmer");
        Core.HuntMonster("underrealm", "Grief", "Grief\u0027s Tears");
        Core.HuntMonster("deepchaos", "Kathool", "Kathool... All of him");
        Core.HuntMonster("twig", "Sweetish Fish", "Candy from a Sweetish Fish");
        i++;
        if (((i % 5) === 0)) {
          Core.ToBank(QuestRewards);
        }
      }
    }
  }
  CalculateFriday13() {
    return ((({}).DayOfWeek === DayOfWeek.Friday) && (DateTime.Now.Day >= 5));
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CreepyUndeadMonkeyQuest();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
