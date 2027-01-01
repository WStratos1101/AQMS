// Transpiled by AQMS Roslyn AST Transpiler from Other/Weapons/FortitudeAndHubris.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");

var FandH = globalThis.FandH = class FandH {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.FortitudeAndHubris();
    Core.SetOptions(false);
  }
  FortitudeAndHubris() {
    if (Core.CheckInventory("Fortitude \u002B Hubris")) {
      return;
    }
    this.Story.PreLoad(this);
    Core.AddDrop("Zorbak\u0027s Secret G-Rave Key", "Sword\u0027s Cost", "Shards of the Sword", "Hubris\u0027s Final Blade Shard", "Hubris\u0027 Magic Essence", "Hubris", "Fortitude\u0027s Blade Shards", "Fortitude\u0027s Magic Essence", "Fortitude", "Fortitude \u002B Hubris");
    this.Story.KillQuest(6593, "stalagbite", "Balboa", false);
    Core.EnsureAccept(6594);
    Core.HuntMonster("pines", "Red Shell Turtle", "Turtle Shell");
    Core.HuntMonster("pines", "Pine Grizzly", "Coffee Beans of Awakeness");
    Core.HuntMonster("pines", "Pine Troll", "String Fibers", 5);
    this.Story.MapItemQuest(6594, "tavern", 6114, false);
    this.Story.KillQuest(6595, "river", "Kuro", false);
    if (!this.Story.QuestProgression(6596, false)) {
      Core.EnsureAccept(6596);
      Core.GetMapItem(6116, 1, "maul");
      Core.HuntMonster("maul", "Creature Creation", "Ebil Limbs", 5);
      Core.EnsureComplete(6596);
    }
    Core.SellItem("Zorbak\u0027s Secret G-Rave Key");
    this.Farm.Experience(45);
    this.Story.KillQuest(6598, "shadowrealm", "Shadow Lord", false);
    this.Story.KillQuest(6599, "dragontown", "Chaos Fluffy", false);
    if (!this.Story.QuestProgression(6600, false)) {
      Core.EnsureAccept(6600);
      Core.GetMapItem(6115, 1, "david");
      Core.HuntMonster("mountfrost", "Snow Golem", "Golems Defeated", 20);
      Core.EnsureComplete(6600);
    }
    this.Story.KillQuest(6601, "northpointe", "Wyvern", false);
    this.Story.BuyQuest(6602, "museum", 1653, "Sword\u0027s Cost", false);
    this.Story.KillQuest(6603, "razorclaw", "Enraged Razorclaw", false);
    if (!Core.CheckInventory("Hubris")) {
      Core.EnsureAccept(6604);
      Core.EquipClass(ClassType.Farm);
      Core.KillMonster("doomwood", "r6a", "Right", "Doomwood Ectomancer", "Hubris\u0027s Final Blade Shard", false);
      Core.Sleep(2500);
      Core.EquipClass(ClassType.Solo);
      Core.KillTrigoras("Hubris\u0027 Handle", true);
      Core.HuntMonster("styx", "Styx Hydra", "Hubris\u0027 Magic Essence", 50, false);
      Core.EnsureComplete(6604);
      Bot.Wait.ForPickup("Hubris");
    }
    if (!Core.CheckInventory("Fortitude")) {
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(6605);
      Core.HuntMonster("iceplane", "Enfield", "Fortitude\u0027s Handle");
      Bot.Quests.UpdateQuest(4616);
      Core.HuntMonster("mummies", "Mummy", "Fortitude\u0027s Blade Shards", 100, false);
      Core.HuntMonster("banished", "Desterrat Moya", "Fortitude\u0027s Magic Essence", 50, false);
      Core.EnsureComplete(6605);
      Bot.Wait.ForPickup("Fortitude");
    }
    if (!Core.CheckInventory("Fortitude \u002B Hubris")) {
      this.Story.KillQuest(6606, "skytower", ["Aspect of Good", "Aspect of Evil"]);
      Bot.Wait.ForPickup("Fortitude \u002B Hubris");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FandH();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
