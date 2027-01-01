// Transpiled by AQMS Roslyn AST Transpiler from Story/SkyGuardSaga.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");

var SkyGuardSaga = globalThis.SkyGuardSaga = class SkyGuardSaga {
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
    this.DoAll();
    Core.SetOptions(false);
  }
  DoAll() {
    if (!Core.IsMember) {
      return;
    }
    if (Core.isCompletedBefore(2488)) {
      return;
    }
    this.AirShip();
    this.Academy();
    this.Anders();
    this.DreamMaze();
    this.Strategy();
    this.PirateBase();
    this.HighCommand();
    this.Bunker();
    this.ChaosGuard();
  }
  AirShip() {
    if (Core.isCompletedBefore(888)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(883, "airship", "Sky Pirate Draconian");
    if (!this.Story.QuestProgression(884)) {
      this.Story.MapItemQuest(884, "airship", 217, 10, false);
      Core.ChainComplete(889);
      this.Story.ChainQuest(884);
    }
    this.Story.KillQuest(885, "airship", "Rehydrated Gell Oh No");
    this.Story.KillQuest(886, "airship", "Sky Pirate Dragon");
    if (!this.Story.QuestProgression(887)) {
      Core.EnsureAccept(887);
      Core.HuntMonster("airship", "Sky Pirate Draconian", "Sky Pirate Medal of Dishonor", 8);
      Core.HuntMonster("airship", "Rehydrated Gell Oh No", "Gel-O-No Medal of Dishonor", 1);
      Core.HuntMonster("airship", "Sky Pirate Dragon", "Sky Dragon Medal of Dishonor", 1);
      Core.EnsureComplete(887);
    }
    this.Story.KillQuest(888, "airship", "Gladius");
  }
  Academy() {
    if (Core.isCompletedBefore(1041)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(1038, "academy", 399);
    this.Story.MapItemQuest(1039, "academy", 400, 5);
    this.Story.KillQuest(1039, "academy", ["Chaobold", "Bronze Sky Pirate"]);
    this.Story.MapItemQuest(1040, "academy", 401, 15);
    this.Story.KillQuest(1041, "academy", "Inbunche");
  }
  Anders() {
    if (Core.isCompletedBefore(1107)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(1104)) {
      Core.EnsureAccept(1104);
      Core.HuntMonster("anders", "Dravir", "Bandit Bashed", 7);
      Core.HuntMonster("anders", "Copper Sky Pirate", "Pirate Pulverized", 8);
      Core.EnsureComplete(1104);
    }
    this.Story.MapItemQuest(1105, "anders", 439, 10);
    this.Story.MapItemQuest(1105, "anders", 440, 2);
    this.Story.KillQuest(1105, "anders", ["Dravir", "Copper Sky Pirate"]);
    this.Story.MapItemQuest(1106, "anders", 441);
    this.Story.KillQuest(1106, "anders", ["Copper Sky Pirate", "Copper Sky Pirate", "Dravir"]);
    this.Story.KillQuest(1107, "anders", "Iron Hoof");
  }
  DreamMaze() {
    if (Core.isCompletedBefore(1222)) {
      return;
    }
    this.Story.MapItemQuest(1215, "dreammaze", 519);
    this.Story.KillQuest(1222, "dreammaze", "Nightmare Lieutenant");
  }
  Strategy() {
    if (Core.isCompletedBefore(1290)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(1286, "strategy", "Dravir Pirate");
    this.Story.MapItemQuest(1287, "strategy", 558);
    this.Story.MapItemQuest(1288, "strategy", 559);
    this.Story.KillQuest(1289, "strategy", "Dravir Pirate Captain");
    this.Story.KillQuest(1290, "strategy", ["Dravir Pirate", "Dravir Pirate", "Dravir Pirate", "Dravir Pirate", "Dravir Pirate"]);
  }
  PirateBase() {
    if (Core.isCompletedBefore(1700)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(1696)) {
      Core.EnsureAccept(1696);
      Core.HuntMonster("lair", "Golden Draconian", "SkyPirate Base Key");
      Core.EnsureComplete(1696);
    }
    this.Story.MapItemQuest(1697, "piratebase", 896, 14);
    this.Story.MapItemQuest(1697, "piratebase", 895);
    this.Story.KillQuest(1697, "piratebase", "Security Sky Pirate");
    this.Story.MapItemQuest(1698, "piratebase", 897, 10);
    this.Story.KillQuest(1698, "piratebase", "Chaorrupted Sky Pirate");
    this.Story.KillQuest(1699, "piratebase", "Chaorrupted Sky Pirate");
    this.Story.KillQuest(1700, "piratebase", "Chaorrupted SkyGeneral");
  }
  HighCommand() {
    if (Core.isCompletedBefore(2042)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(2038, "highcommand", 997, 4);
    this.Story.KillQuest(2038, "highcommand", ["Storagebox", "Bronze Sky Pirate"]);
    this.Story.MapItemQuest(2039, "highcommand", 1000);
    if (!this.Story.QuestProgression(2040)) {
      Core.EnsureAccept(2040);
      Core.HuntMonster("highcommand", "Bronze Sky Pirate", "Comm Module Found!");
      Core.HuntMonster("highcommand", "Chaorrupted Invader", "Hunting for Powerpack", 10);
      Core.EnsureComplete(2040);
    }
    this.Story.MapItemQuest(2043, "highcommand", 996, 10);
    this.Story.MapItemQuest(2043, "highcommand", [998, 999]);
    if (!this.Story.QuestProgression(2041)) {
      Core.EnsureAccept(2041);
      Core.HuntMonster("piratebase", "Chaorrupted Sky Pirate", "SkyPirate Trophy", 10);
      Core.HuntMonster("piratebase", "Chaorrupted Sky Pirate", "Powerpack Location Found");
      Core.EnsureComplete(2041);
    }
    this.Story.KillQuest(2042, "highcommand", "M3CH4-D34TH");
  }
  Bunker() {
    if (Core.isCompletedBefore(2252)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!Core.CheckInventory("Bag of Gross Supplies")) {
      if (!Core.CheckInventory(["Tanned Skin", "Hootbeak Piercer"])) {
        Core.AddDrop("Tanned Skin", "Hootbeak Piercer");
        Core.EnsureAccept(2248);
        Core.GetMapItem(1410, 5, "bunker");
        Core.HuntMonster("bunker", "Subrysa", "Subrysa Skin", 5);
        Core.HuntMonster("bunker", "Hootbear", "Hootbeak", 5);
        Core.EnsureComplete(2248);
      }
      if (!Core.CheckInventory(["Emu Egg Binder", "Medical Twine"])) {
        Core.AddDrop("Emu Egg Binder", "Medical Twine");
        Core.EnsureAccept(2249);
        Core.GetMapItem(1411, 7, "bunker");
        Core.GetMapItem(1412, 3, "bunker");
        Core.HuntMonster("bunker", "Tainted Emu", "Emu Spine", 3);
        Core.HuntMonster("bunker", "Koalion", "Koalion Claw", 6);
        Core.EnsureComplete(2249);
      }
      if (!Core.CheckInventory("Rhison Glue")) {
        Core.AddDrop("Rhison Glue");
        Core.EnsureAccept(2250);
        Core.HuntMonster("bloodtusk", "Rhison", "Rhison Hoof", 10);
        Core.EnsureComplete(2250);
      }
      Core.BuyItem("bunker", 467, "Bag of Gross Supplies");
    }
    if (!this.Story.QuestProgression(2251)) {
      Core.EnsureAccept(2251);
      Core.HuntMonster("palace", "Subrysa", "Subrysa Corpse", 3);
      Core.HuntMonster("bunker", "Koalion", "Koalion Corpse", 3);
      Core.HuntMonster("bunker", "Tainted Emu", "Tainted Emu Corpse", 3);
      Core.HuntMonster("bunker", "Hootbear", "Hootbear Corpse", 3);
      Core.EnsureComplete(2251);
    }
    this.Story.KillQuest(2252, "bunker", "Chaos Beast Attempt");
  }
  ChaosGuard() {
    if (Core.isCompletedBefore(2488)) {
      return;
    }
    this.Story.PreLoad(this);
    if (!Core.CheckInventory("All the Guards Defeated")) {
      Core.EnsureAccept(2484);
      Core.HuntMonster("chaosguard", "Chaos Skylord", "Defeated SkyLord", 2);
      Core.HuntMonster("chaosguard", "Chaos Commander", "Defeated Commander", 5);
      Core.EnsureComplete(2484);
    }
    if (!Core.CheckInventory("No Spy-eyes on me")) {
      Core.EnsureAccept(2486);
      Core.HuntMonster("chaosguard", "Sky Spy-Eye", "Defeated Sky Spy-Eye", 8);
      Core.EnsureComplete(2486);
    }
    if (!Core.CheckInventory("Explore the passage")) {
      Core.EnsureAccept(2489);
      Core.GetMapItem(1553, 1, "chaosguard");
      Core.HuntMonster("chaosguard", "Chaos Skywatcher", "SkyWatcher Defeated");
      Core.EnsureComplete(2489);
    }
    this.Story.ChainQuest(2482);
    this.Story.KillQuest(2487, "chaosguard", "Exos");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SkyGuardSaga();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
