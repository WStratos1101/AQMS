// Transpiled by AQMS Roslyn AST Transpiler from Story/7DeadlyDragons/Core7DD.cs
if (typeof Include === "function") Include("CoreStory.js");

var Core7DD = globalThis.Core7DD = class Core7DD {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.RunCore();
  }
  Complete7DD() {
    this.Gluttony();
    this.Pride();
    this.Greed();
    this.Sloth();
    this.Lust();
    this.Envy();
    this.Wrath();
  }
  Gluttony() {
    if (Core.isCompletedBefore(5915)) {
      return;
    }
    Core.Logger("Hunting the Fire Dragon of Gluttony!");
    this.Story.PreLoad(this);
    this.Story.KillQuest(5903, "Gluttony", "Glutus");
    this.Story.KillQuest(5904, "Gluttony", "Mucus");
    if (!this.Story.QuestProgression(5905)) {
      Core.EnsureAccept(5905);
      Core.GetMapItem(5346, 2, "Gluttony");
      Core.HuntMonster("gluttony", "Skeletal Slayer", "Nice Long Bones", 10);
      Core.EnsureComplete(5905);
    }
    this.Story.MapItemQuest(5906, "Gluttony", 5344);
    this.Story.MapItemQuest(5907, "Gluttony", 5345);
    if (!this.Story.QuestProgression(5908)) {
      Core.EnsureAccept(5908);
      Core.GetMapItem(5347, 10, "Gluttony");
      Core.KillMonster("Gluttony", "r7", "Left", "Bowel Worm", "Agitated Bowel Worm", 10);
      Core.EnsureComplete(5908);
    }
    if (!this.Story.QuestProgression(5909)) {
      Core.EnsureAccept(5909);
      Core.KillMonster("Gluttony", "r6", "Left", "Bile", "Falgar\u0027s Bones", 9);
      Core.EnsureComplete(5909);
    }
    if (!this.Story.QuestProgression(5910)) {
      Core.EnsureAccept(5910);
      Core.GetMapItem(5348, 5, "Gluttony");
      Core.HuntMonster("gluttony", "Skeletal Slayer", "Replacement Eyes", 2);
      Core.EnsureComplete(5910);
    }
    if (!this.Story.QuestProgression(5911)) {
      Core.EnsureAccept(5911);
      Core.HuntMonster("gluttony", "Bowel Worm", "Bowel Worm Slain", 5);
      Core.HuntMonster("gluttony", "Bile", "Bile Slain", 5);
      Core.EnsureComplete(5911);
    }
    this.Story.MapItemQuest(5912, "Gluttony", 5349);
    this.Story.KillQuest(5913, "Gluttony", "Giant Tapeworm");
    this.Story.MapItemQuest(5914, "Gluttony", 5350);
    this.Story.KillQuest(5915, "Gluttony", "Deflated Glutus");
  }
  Pride() {
    if (Core.isCompletedBefore(5926)) {
      return;
    }
    Core.Logger("Hunting the Energy Dragon of Pride!");
    this.Story.PreLoad(this);
    this.Story.KillQuest(5917, "Pride", "Storm Drakel");
    this.Story.KillQuest(5918, "Pride", "Ball Lightning");
    this.Story.KillQuest(5919, "Pride", "Rubber Treeant");
    this.Story.KillQuest(5920, "Pride", "Cellar Guard");
    this.Story.MapItemQuest(5921, "Pride", 5351);
    this.Story.MapItemQuest(5921, "Pride", 5352, 6);
    if (!this.Story.QuestProgression(5922)) {
      Core.EnsureAccept(5922);
      Core.GetMapItem(5353, 8, "Pride");
      Core.HuntMonster("pride", "Storm Drakel", "Electric Prod", 8);
      Core.EnsureComplete(5922);
    }
    if (!this.Story.QuestProgression(5923)) {
      Core.EnsureAccept(5923);
      Core.GetMapItem(5354, 4, "Pride");
      Core.HuntMonster("pride", "Drakel Guard", "Drakel Key", 4);
      Core.EnsureComplete(5923);
    }
    if (!this.Story.QuestProgression(5924)) {
      Core.EnsureAccept(5924);
      Core.GetMapItem(5355, 1, "Pride");
      Core.HuntMonster("pride", "Elite Guard", "Gate Key", 1);
      Core.EnsureComplete(5924);
    }
    if (!this.Story.QuestProgression(5925)) {
      Core.EnsureAccept(5925);
      Core.GetMapItem(5356, 1, "Pride");
      Core.HuntMonster("pride", "Storm Drakel", "Storm Drakel Slain", 12);
      Core.EnsureComplete(5925);
    }
    this.Story.KillQuest(5926, "Pride", "Valsarian");
  }
  Greed() {
    if (Core.isCompletedBefore(5943)) {
      return;
    }
    Core.Logger("Hunting the Ice Dragon of Greed!");
    this.Story.PreLoad(this);
    this.Story.KillQuest(5934, "Greed", "Sneevil Looter");
    this.Story.MapItemQuest(5935, "Greed", 5372, false);
    this.Story.MapItemQuest(5936, "Greed", 5373);
    this.Story.KillQuest(5937, "Greed", "Jelly-Like Cube");
    this.Story.MapItemQuest(5938, "Greed", 5374, 5);
    this.Story.MapItemQuest(5939, "Greed", [5377, 5378]);
    if (!this.Story.QuestProgression(5940)) {
      Core.EnsureAccept(5940);
      Core.HuntMonster("greed", "Ice Crystal", "Ice Crystal Slain", 5);
      Core.HuntMonster("greed", "Glacial Horror", "Glacial Horror Slain", 10);
      Core.EnsureComplete(5940);
    }
    if (!this.Story.QuestProgression(5941)) {
      Core.EnsureAccept(5941);
      Core.GetMapItem(5375, 5, "Greed");
      Core.HuntMonster("greed", "Kobold", "Recovered Gold", 10);
      Core.EnsureComplete(5941);
    }
    this.Story.MapItemQuest(5942, "Greed", 5376, 3);
    this.Story.KillQuest(5943, "Greed", "Goregold");
  }
  Sloth() {
    if (Core.isCompletedBefore(5959)) {
      return;
    }
    Core.Logger("Hunting the Slime Dragon of Sloth!");
    this.Story.PreLoad(this);
    this.HazMatSuit();
    if (!this.Story.QuestProgression(5945)) {
      Core.EnsureAccept(5945);
      Core.GetMapItem(5382, 1, "Sloth");
      Core.HuntMonster("sloth", "Plague Zombie", "Plague Zombie Defeated", 10);
      Core.EnsureComplete(5945);
    }
    if (!this.Story.QuestProgression(5946)) {
      Core.EnsureAccept(5946);
      Core.HuntMonster("sloth", "SnotGoblin", "Snot Sample", 6);
      Core.HuntMonster("sloth", "Wandering Plague", "Plague Sample", 6);
      Core.EnsureComplete(5946);
    }
    this.Story.KillQuest(5947, "Sloth", "Plague Zombie");
    this.Story.MapItemQuest(5948, "Sloth", 5387);
    this.Story.KillQuest(5949, "Sloth", "Marsh Thing");
    this.Story.MapItemQuest(5950, "Sloth", 5383, 8);
    this.Story.MapItemQuest(5951, "Sloth", 5389);
    if (!this.Story.QuestProgression(5952)) {
      Core.EnsureAccept(5952);
      Core.BuyItem("Dragonhame", 865, "Airther Vitae");
      Core.BuyItem("embersea", 1100, 1749);
      Core.EnsureComplete(5952);
    }
    this.Story.MapItemQuest(5953, "Sloth", 5391);
    this.Story.KillQuest(5954, "Sloth", "Plague Zombie");
    this.Story.MapItemQuest(5955, "Sloth", 5384, 10);
    if (!this.Story.QuestProgression(5956)) {
      Core.EnsureAccept(5956);
      Core.GetMapItem(5385, 1, "Sloth");
      Core.HuntMonster("sloth", "SnotGoblin Prime", "Snotgoblin Prime Defeated", 1);
      Core.EnsureComplete(5956);
    }
    this.Story.KillQuest(5957, "Sloth", "Phlegnn");
    this.Story.KillQuest(5958, "Sloth", "Cured Phlegnn");
    this.Story.KillQuest(5960, "Sloth", "Actual Sloth Dragon");
    this.Story.KillQuest(5959, "Sloth", "Mutated Plague");
  }
  Lust() {
    if (Core.isCompletedBefore(5976)) {
      return;
    }
    Core.Logger("Hunting the Dragon of Lust!");
    this.Story.PreLoad(this);
    this.Story.KillQuest(5961, "Lust", "Devoted Admirer");
    this.Story.MapItemQuest(5962, "Lust", [5405, 5406, 5407, 5408, 5409]);
    this.Story.KillQuest(5963, "Lust", "Golden Vase");
    this.Story.KillQuest(5964, "Lust", "Enamored Guard");
    if (!this.Story.QuestProgression(5965)) {
      Core.EnsureAccept(5965);
      Core.GetMapItems([[5410, 1], [5411, 1]], "Lust");
      Core.HuntMonster("lust", "Devoted Admirer", "Spell Broken", 8);
      Core.EnsureComplete(5965);
    }
    this.Story.KillQuest(5966, "Lust", "Enamored Guard");
    this.Story.MapItemQuest(5967, "Lust", 5412, 5);
    if (!this.Story.QuestProgression(5968)) {
      Core.EnsureAccept(5968);
      Core.GetMapItem(5413, 1, "Lust");
      Core.HuntMonster("lust", "Elite Guard", "Elite Guards Defeated", 9);
      Core.EnsureComplete(5968);
    }
    if (!this.Story.QuestProgression(5969)) {
      Core.EnsureAccept(5969);
      Core.GetMapItem(5414, 1, "Lust");
      Core.HuntMonster("lust", "Viscyra", "Viscyra\u0027s Key", 1);
      Core.EnsureComplete(5969);
    }
    this.Story.KillQuest(5970, "Lust", "Lascivia");
    this.Story.KillQuest(5971, "Lust", "Elite Guard");
    if (!this.Story.QuestProgression(5972)) {
      Core.EnsureAccept(5972);
      Core.HuntMonster("lust", "Golden Vase", "Gold Vase", 1);
      Core.HuntMonster("lust", "Golden Vase", "Lascivia\u0027s \u0022Smell-Good\u0022", 5);
      Core.EnsureComplete(5972);
    }
    this.Story.KillQuest(5973, "Lust", "Devoted Admirer");
    if (!this.Story.QuestProgression(5974)) {
      Core.EnsureAccept(5974);
      Core.GetMapItem(5415, 8, "Lust");
      Core.HuntMonster("lust", "Elite Guard", "Special Energy Drink", 3);
      Core.EnsureComplete(5974);
    }
    this.Story.MapItemQuest(5975, "Lust", [5416, 5417]);
    this.Story.KillQuest(5976, "Lust", "Killek Deadchewer");
  }
  Envy() {
    if (Core.isCompletedBefore(6005)) {
      return;
    }
    Core.Logger("Hunting the Darkness Dragon of Envy!");
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(5983, "DragonCrown", 5420);
    this.Story.MapItemQuest(5984, "DragonCrown", 5421);
    if (!this.Story.QuestProgression(5985)) {
      Core.EnsureAccept(5985);
      Core.GetMapItem(5422, 6, "DragonCrown");
      Core.HuntMonster("dragoncrown", "Fire Sprite", "Fire Sprites Slain", 6);
      Core.EnsureComplete(5985);
    }
    if (!this.Story.QuestProgression(5986)) {
      Core.EnsureAccept(5986);
      Core.HuntMonster("dragoncrown", "Llama", "Llamas Rustled", 5);
      Core.HuntMonster("dragoncrown", "Rampaging Boar", "Boars Rustled", 5);
      Core.EnsureComplete(5986);
    }
    if (!this.Story.QuestProgression(5987)) {
      Core.EnsureAccept(5987);
      Core.HuntMonster("dragoncrown", "Rock Elemental", "Strong Rocks", 10);
      Core.HuntMonster("dragoncrown", "Earth Elemental", "Sticky Mud", 5);
      Core.EnsureComplete(5987);
    }
    this.Story.MapItemQuest(5988, "DragonCrown", 5423);
    this.Story.MapItemQuest(5989, "DragonCrown", 5424);
    this.Story.KillQuest(5990, "DragonCrown", "Torgat");
    this.Story.KillQuest(5991, "DragonCrown", "Fressa");
    this.Story.KillQuest(5992, "DragonCrown", "Radroth");
    this.Story.KillQuest(5993, "DragonCrown", "Nizex");
    this.Story.KillQuest(5994, "DragonCrown", "Tathu");
    this.Story.KillQuest(5995, "DragonCrown", "Lanshen");
    this.Story.KillQuest(5996, "DragonCrown", "Ashax");
    this.Story.KillQuest(5997, "DragonCrown", "Letori");
    this.Story.KillQuest(5998, "DragonCrown", "Nayzol");
    this.Story.KillQuest(5999, "DragonCrown", "Zathas");
    Bot.Log("please wait whilst it hunts out of the cutscene cell...");
    this.Story.KillQuest(6000, "DragonCrown", "Argo");
    this.Story.KillQuest(6001, "Maloth", "Ukki");
    this.Story.KillQuest(6002, "Maloth", "Kagan");
    this.Story.KillQuest(6003, "Maloth", "Golgar");
    if (!this.Story.QuestProgression(6004)) {
      Core.EnsureAccept(6004);
      Core.HuntMonster("maloth", "Golgar", "Final Word", 1);
      Core.HuntMonster("maloth", "Castle Guard", "First Word", 1);
      Core.HuntMonster("maloth", "Scroll Keeper", "Second Word", 1);
      Core.HuntMonster("maloth", "Nervous Serf", "Third Word", 1);
      Core.HuntMonster("maloth", "Locked Chest", "Fourth Word", 1);
      Core.EnsureComplete(6004);
    }
    this.Story.KillQuest(6005, "Maloth", "Maloth");
  }
  Wrath() {
    if (Core.isCompletedBefore(6170)) {
      return;
    }
    Core.Logger("Hunting the Dracolich of Wrath!");
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(6110)) {
      Core.EnsureAccept(6110);
      Core.HuntMonster("wrath", "Fishbones", "Fishbones Slain", 5);
      Core.HuntMonster("wrath", "Bone Terror", "Bone Terror Slain", 5);
      Core.EnsureComplete(6110);
    }
    this.Story.KillQuest(6111, "Wrath", "Dark Fire");
    if (!this.Story.QuestProgression(6112)) {
      Core.EnsureAccept(6112);
      Core.GetMapItem(5541, 6, "Wrath");
      Core.HuntMonster("wrath", "Bone Terror", "Bone Shrapnel", 6);
      Core.EnsureComplete(6112);
    }
    if (!this.Story.QuestProgression(6113)) {
      if (!Core.CheckInventory("Holy Wasabi")) {
        Core.AddDrop("Holy Wasabi");
        Core.EnsureAccept(1075);
        Core.EquipClass(ClassType.Farm);
        Core.HuntMonster("doomwood", "Doomwood Ectomancer", "Dried Wasabi Powder", 4);
        Core.GetMapItem(428, 1, "lightguard");
        Core.Join("lightguard");
        Core.EnsureComplete(1075);
        Bot.Wait.ForPickup("Holy Wasabi");
      }
      Core.EnsureComplete(6113);
    }
    this.Story.MapItemQuest(6114, "Wrath", 5542, 6);
    this.Story.MapItemQuest(6115, "Wrath", 5540);
    if (!this.Story.QuestProgression(6116)) {
      Core.EnsureAccept(6116);
      Core.GetMapItem(5544, 1, "Wrath");
      Core.HuntMonster("wrath", "Undead Pirate", "Undead Pirates Slain", 8);
      Core.EnsureComplete(6116);
    }
    if (!this.Story.QuestProgression(6117)) {
      Core.EnsureAccept(6117);
      Core.HuntMonster("wrath", "Mutineer", "Mutineers Slain", 8);
      Core.HuntMonster("wrath", "Mutineer", "Cargo Hold Key", 1);
      Core.EnsureComplete(6117);
    }
    this.Story.MapItemQuest(6118, "Wrath", 5545);
    this.Story.KillQuest(6119, "Wrath", "Droghor");
    this.Story.KillQuest(6120, "Wrath", "Gorgorath");
    if (!this.Story.QuestProgression(6163)) {
      Core.EnsureAccept(6163);
      Core.GetMapItem(5587, 1, "Dragonbone");
      Core.HuntMonster("dragonbone", "Bone Dragonling", "Bone Dragonlings Slain", 5);
      Core.HuntMonster("dragonbone", "Dark Fire", "Dark Fire Extinguished", 5);
      Core.EnsureComplete(6163);
    }
    this.Story.KillQuest(6164, "Dragonbone", "Bone Terror");
    this.Story.KillQuest(6165, "Dragonbone", "Bone Wyvern");
    this.Story.MapItemQuest(6166, "Dragonbone", 5588);
    this.Story.MapItemQuest(6167, "Dragonbone", 5589);
    this.Story.MapItemQuest(6168, "Dragonbone", 5590);
    if (!this.Story.QuestProgression(6169)) {
      Core.EnsureAccept(6169);
      Core.GetMapItem(5591, 1, "Dragonbone");
      Core.HuntMonster("dragonbone", "DragonShade", "Key to the Lair", 1);
      Core.EnsureComplete(6169);
    }
    this.Story.KillQuest(6170, "Dragonbone", "Gorgorath");
  }
  HazMatSuit() {
    if (!Bot.TempInv.Contains(40710)) {
      Core.Logger("Suit not found");
      Core.EnsureAccept(5944);
      Core.GetMapItems([[5381, 1], [5380, 1]], "Sloth");
      Core.EnsureComplete(5944);
      Bot.Wait.ForDrop("Hazmat Suit (Temp)");
      Bot.Wait.ForPickup("Hazmat Suit (Temp)");
      Bot.Sleep(2500);
    } else {
      Core.Logger("Suit found in Temp Inventory");
      Bot.Send.Packet(`%xt%zm%equipItem%${Bot.Map.RoomID}%40710%`);
      Bot.Sleep(2500);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Core7DD();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
