// Transpiled by AQMS Roslyn AST Transpiler from Other/Jir'abinChallenge.cs
if (typeof Include === "function") Include("CoreStory.js");

var JirabinChallenge = globalThis.JirabinChallenge = class JirabinChallenge {
  constructor() {
    this.Drops = ["Blood of the Void Blade", "Blood of the Void Daggers", "Phantasmagoric Vengeance", "Purified Void Blade", "Purified Void Daggers"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DoAll();
    Core.SetOptions(false);
  }
  DoAll() {
    this.RunedWoods();
    this.DetherTombs();
    this.VoidBattle();
  }
  RunedWoods() {
    if (Core.isCompletedBefore(3987)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.ChainQuest(3976);
    this.Story.MapItemQuest(3977, "runedwoods", [3104, 3105, 3106, 3107, 3108, 3109]);
    if (!this.Story.QuestProgression(3978)) {
      Core.EnsureAccept(3978);
      Core.HuntMonster("runedwoods", "Void Warrior", "Slay Void Warriors", 3);
      Core.HuntMonster("runedwoods", "Frask", "Slay Frasks", 5);
      Core.HuntMonster("runedwoods", "Jies", "Slay Jies", 4);
      Core.EnsureComplete(3978);
    }
    if (!this.Story.QuestProgression(3979)) {
      Core.EnsureAccept(3979);
      Core.HuntMonster("northlandlight", "Ice Ki\u0027lk", "Ice Ki\u0027lk Slain", 5);
      Core.HuntMonster("northlands", "Fire Ki\u0027lk", "Fire Ki\u0027lk Slain", 5);
      Core.HuntMonster("northlands", "Energy Ki\u0027lk", "Energy Ki\u0027lk Slain", 5);
      Core.EnsureComplete(3979);
    }
    if (!this.Story.QuestProgression(3980)) {
      Core.EnsureAccept(3980);
      Core.HuntMonster("runedwoods", "Frask", "Frask Scale", 3);
      Core.HuntMonster("doomwood", "Doomwood Bonemuncher", "Bonemuncher Fang", 8);
      Core.HuntMonster("doomwood", "Doomwood Ectomancer", "Ectomancer Orb");
      Core.EnsureComplete(3980);
    }
    if (!this.Story.QuestProgression(3981)) {
      Core.EnsureAccept(3981);
      Core.HuntMonster("uppercity", "Drow Assassin", "Assassin Bowstring", 6);
      Core.HuntMonster("runedwoods", "Frask", "Frask Legbone", 6);
      Core.EnsureComplete(3981);
    }
    if (!this.Story.QuestProgression(3982)) {
      Core.EnsureAccept(3982);
      Core.HuntMonster("sandsea", "Sandsea Frask", "Sandsea Frask Cleared", 4);
      Core.HuntMonster("pines", "Dwarfhold Frask", "Dwarfhold Frask Cleared", 4);
      Core.HuntMonster("hachiko", "Yokai Frask ", "Yokai Frask Cleared", 4);
      Core.EnsureComplete(3982);
    }
    if (!this.Story.QuestProgression(3983)) {
      Core.EnsureAccept(3983);
      Core.HuntMonster("runedwoods", "Jies", "Jiess Rubble", 5);
      Core.HuntMonster("cloister", "Karasu", "Karasu Wing", 4);
      Core.HuntMonster("cloister", "Wendigo", "Wendigo Fur");
      Core.EnsureComplete(3983);
    }
    if (!this.Story.QuestProgression(3984)) {
      Core.EnsureAccept(3984);
      Core.HuntMonster("northlands", "Northlands Shade", "Northlands Shades Cleared", 3);
      Core.HuntMonster("mythsong", "Mythsong Shade", "Mythsong Shades Cleared", 3);
      Core.HuntMonster("pines", "Dwarfhold Shade", "Dwarfhold Shades Cleared", 3);
      Core.HuntMonster("darkoviagrave", "Darkovia Shade", "Darkovia Shades Cleared", 3);
      Core.EnsureComplete(3984);
    }
    if (!this.Story.QuestProgression(3985)) {
      Core.EnsureAccept(3985);
      Core.HuntMonster("void", "Void Elemental", "Void Elemental Heart", 8);
      Core.HuntMonster("void", "Void Bear", "Void Bear Tusk", 2);
      Core.EnsureComplete(3985);
    }
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(3986, "runedwoods", "Jir\u0027abin");
    this.Story.ChainQuest(3987);
  }
  DetherTombs() {
    if (Core.isCompletedBefore(4005)) {
      return;
    }
    this.RunedWoods();
    this.Story.PreLoad(this);
    this.Story.ChainQuest(3995);
    this.Story.KillQuest(3996, "dethertombs", "Sand Frask");
    this.Story.KillQuest(3997, "dethertombs", "De\u0027ther Shade");
    this.Story.MapItemQuest(3998, "dethertombs", 3132, 12);
    if (!this.Story.QuestProgression(3999)) {
      Core.EnsureAccept(3999);
      Core.HuntMonster("dethertombs", "De\u0027ther Shade", "Tome Page", 10);
      Core.HuntMonster("dethertombs", "De\u0027ther Shade", "Device Diagram", 1);
      Core.EnsureComplete(3999);
    }
    if (!this.Story.QuestProgression(4000)) {
      Core.EnsureAccept(4000);
      Core.HuntMonster("dethertombs", "Tomb Drifter", "Tomb Drifter Scale", 10);
      Core.HuntMonster("dethertombs", "Sand Frask", "Frask Feather", 12);
      Core.EnsureComplete(4000);
    }
    if (!this.Story.QuestProgression(4001)) {
      Core.EnsureAccept(4001);
      Core.HuntMonster("dethertombs", "Darkfang", "Darkfang Claw", 15);
      Core.HuntMonster("dethertombs", "Tomb Shark", "Tomb Shark Hide", 1);
      Core.EnsureComplete(4001);
    }
    if (!this.Story.QuestProgression(4002)) {
      Core.EnsureAccept(4002);
      Core.HuntMonster("dethertombs", "Jies", "Diamond Tooth", 6);
      Core.HuntMonster("dethertombs", "De\u0027ther Vase", "Bottle of Oil", 1);
      Core.EnsureComplete(4002);
    }
    this.Story.MapItemQuest(4003, "dethertombs", 3134);
    this.Story.KillQuest(4004, "dethertombs", "Spirit of De\u0027ther");
    this.Story.KillQuest(4005, "xiex", "Jir\u0027abin");
  }
  VoidBattle() {
    if (Core.CheckInventory(this.Drops, false)) {
      return;
    }
    this.DetherTombs();
    Core.AddDrop(this.Drops);
    Core.Logger(`Hunting Jir'abin Challenge for drop items.`);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(this.Drops, false))) {
      Core.HuntMonster("voidbattle", "Jir\u0027abin Challenge", false);
      Core.ToBank(this.Drops);
    }
    Core.Logger(`All Drops Acquired.`);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new JirabinChallenge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
