// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/BackToSchool/YesMaam.cs

var YesMaam = globalThis.YesMaam = class YesMaam {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.DoChain();
    Core.SetOptions(false);
  }
  DoChain() {
    if (!Core.isSeasonalMapActive("extracredit")) {
      return;
    }
    Core.AddDrop("1st Grade School Supplies");
    Core.EquipClass(ClassType.Farm);
    this.Test(10815, (() => { Core.GetMapItem(15995, 1, "swordhaven"); Core.GetMapItem(15996, 1, "mythsong"); Core.GetMapItem(15997, 1, "sandsea"); Core.GetMapItem(15998, 1, "embersea");  }));
    this.Test(10816, (() => { Core.KillMonster("bloodtusk", "r3", "Center", "Crystal-Rock", "Crystal-Rock Collected", 2); Core.KillMonster("bloodtusk", "r3", "Center", "Rock", "Rock Collected", 2);  }));
    this.Test(10817, (() => { Core.HuntMonster("blackhorn", "Tomb Spider", "Tomb Spider Legs", 25); Core.HuntMonster("boxes", "Grizzlespit", "Grizzlespit Beard Hair", 500); Core.HuntMonster("arcangrove", "Gorillaphant", "Gorillaphant Hair", 1000);  }));
    this.Test(10818, (() => { Core.GetMapItem(15999, 3, "extracredit"); Core.KillMonster("extracredit", "r5", "Left", "Cute But Evil: A\u002B", "Denied Cat From Eating Homework", 1);  }));
    this.Test(10819, (() => Core.GetMapItem(16000, 1, "swordhaven")));
    this.Test(10820, (() => { Core.KillMonster("deltavlab", "r2", "Left", "Lab Guard", "Steel Pieces", 6); Core.KillMonster("redfurvalley", "r2", "Right", "*", "Drone Wires", 12);  }));
    this.Test(10821, (() => { while ((!Bot.ShouldStop() && !Bot.Quests.CanComplete(10821))) {   Core.KillMonster("orctown", "Tower", "Right", "General Porkon"); }  }));
    this.Test(10822, (() => Core.GetMapItem(16001, 1, "extracredit")));
    this.Test(10823, (() => Core.KillMonster("extracredit", "r6", "Left", "Mind-Controlled Porkon", "Mind-Controlled Porkon Defeated", 1)));
  }
  Test(questID, steps) {
    if (Core.isCompletedBefore(questID)) {
      return;
    }
    Core.EnsureAccept(questID);
    steps();
    Core.EnsureComplete(questID);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new YesMaam();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
