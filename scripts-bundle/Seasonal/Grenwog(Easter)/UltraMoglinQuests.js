// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Grenwog(Easter)/UltraMoglinQuests.cs

var UltraMoglinPets = globalThis.UltraMoglinPets = class UltraMoglinPets {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.DoAll();
    Core.SetOptions(false);
  }
  DoAll() {
    this.TwigPet();
    this.TwillyPet();
    this.ZorbakPet();
  }
  TwigPet() {
    if ((Core.CheckInventory(Core.QuestRewards(10200)) || !Core.CheckInventory("Ultra Twig\u0027s Gift Pet"))) {
      return;
    }
    Core.AddDrop(Core.QuestRewards(10200));
    Core.FarmingLogger(Core.QuestRewards(10200)[0], 1);
    Core.Unbank(92500);
    Core.EnsureAccept(10200);
    Core.EquipClass(ClassType.Farm);
    Core.HuntMonster("river", "Zardman Fisher", "River Fish", 13);
    Core.HuntMonster("river", "Kuro", "Scoop of Ice Cream", 3);
    Core.EnsureComplete(10200);
  }
  TwillyPet() {
    if ((Core.CheckInventory(Core.QuestRewards(10199)) || !Core.CheckInventory("Ultra Twilly\u0027s Gift Pet"))) {
      return;
    }
    Core.AddDrop(Core.QuestRewards(10199));
    Core.HuntMonsterQuest(10199, ["farm", "Treeant", ClassType.Farm]);
  }
  ZorbakPet() {
    if ((Core.CheckInventory(Core.QuestRewards(10201)) || !Core.CheckInventory("Ultra Zorbak\u0027s Gift Pet"))) {
      return;
    }
    Core.AddDrop(Core.QuestRewards(10201));
    Core.HuntMonsterQuest(10201, ["graveyard", "Skeletal Warrior", ClassType.Farm]);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UltraMoglinPets();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
