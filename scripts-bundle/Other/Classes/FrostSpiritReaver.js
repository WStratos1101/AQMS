// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/FrostSpiritReaver.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/Glacera.js");
if (typeof Include === "function") Include("CoreDailies.js");

var FrostSpiritReaver = globalThis.FrostSpiritReaver = class FrostSpiritReaver {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Glacera() { return __singleton("GlaceraStory"); }
  set Glacera(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Dailies() { return __singleton("CoreDailies"); }
  set Dailies(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetFSR();
    Core.SetOptions(false);
  }
  GetFSR(rankUpClass = true) {
    if (Core.CheckInventory(59178)) {
      return;
    }
    this.Glacera.DoAll();
    if ((this.Farm.FactionRank("Glacera") < 10)) {
      Core.Relogin("\u0022GlaceraREP\u0022 wont work, unless its relogged after doing the story... ae really needs to fix this.");
      this.Farm.GlaceraREP();
    }
    if (!Core.CheckInventory("Cryomancer")) {
      this.Dailies.Cryomancer();
    }
    if (!Core.CheckInventory("Frost Sigil")) {
      Core.Logger("\u0022Frost Sigil\u0022 for \u0022IceNinth\u0022(Quest \u0060Cold Hearted\u0060), Comeback tomarrow.");
      return;
    }
    this.Farm.Experience(60);
    if (!Core.CheckInventory("Envoy of Kyanos")) {
      if (!Core.CheckInventory("Envoy of Kyanos")) {
        Core.Logger("Getting Quest Item Requirements for \u0022Ice See You\u0022");
      }
      if (!Core.CheckInventory("Favored of Kyanos")) {
        Core.Logger("Farming the requirements to buy \u0022Favored of Kyanos\u0022");
        Core.HuntMonster("icedungeon", "Shade of Kyanos", "Warrior of Kyanos", false);
        this.Tokens(25, 15, 10, 5);
        this.Adv.BuyItem("icedungeon", 1948, "Favored of Kyanos");
      }
      Core.Logger("Farming the requirements to buy \u0022Envoy of Kyanos\u0022");
      this.Tokens(50, 30, 20, 10);
      this.Adv.BuyItem("icedungeon", 1948, "Envoy of Kyanos");
    }
    this.IceNinth(9);
    this.GlaceranAttunement(15);
    Core.AddDrop("Frost SpiritReaver");
    Core.ChainComplete(7922);
    Bot.Wait.ForPickup("Frost SpiritReaver");
    if (rankUpClass) {
      this.Adv.RankUpClass("Frost SpititReaver");
    }
  }
  IceNinth(quant) {
    if (Core.CheckInventory("Ice-Ninth", quant)) {
      return;
    }
    Core.AddDrop("Ice-Ninth", "Ice Diamond");
    Core.FarmingLogger("Ice-Ninth", quant);
    if ((!Core.CheckInventory(25464) && Core.CheckInventory([27437, 27525], true))) {
      Core.BuyItem("icedungeon", (Core.CheckInventory(27437) ? 2294 : 2295), 25464, (Core.CheckInventory(27437) ? 48001 : 48002));
      Core.ToBank(27437, 27525);
    }
    Core.RegisterQuests(3955);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Flame of Courage", 25))) {
      Core.AddDrop("Flame of Courage");
      Core.HuntMonster("frozenruins", "Frost Invader", "Spark of Courage", false);
      Bot.Wait.ForPickup("Flame of Courage");
    }
    Core.CancelRegisteredQuests();
    Core.ToBank("Frozen Tower Merge Token");
    if (!Core.CheckInventory("Fallen Scythe of Vengeance")) {
      Core.Logger("Getting the quest item requirements for \u0022Cold Hearted\u0022");
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("Northstar", "Karok The Fallen", "Karok\u0027s Glaceran Gem", false);
      this.Adv.BuyItem("Glacera", 1055, "Scythe of Vengeance");
      this.Adv.BuyItem("Glacera", 1055, "Cold Scythe of Vengeance");
      this.Adv.BuyItem("Glacera", 1055, "Frigid Scythe of Vengeance");
      this.Adv.BuyItem("Glacera", 1055, "Fallen Scythe of Vengeance");
    }
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Ice-Ninth", quant))) {
      Core.EnsureAccept(7920);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("Snowmore", "Jon S\u0027NOOOOOOO", "Northern Crown", false);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("icestormarena", "Arctic Wolf", "Ice Needle", 30, false);
      Core.AddDrop("Ice Diamond");
      Core.FarmingLogger("Ice Diamond", 100);
      while ((!Bot.ShouldStop() && !Core.CheckInventory("Ice Diamond", 100))) {
        Core.EnsureAccept(7279);
        Core.KillMonster("kingcoal", "r1", "Left", "*", "Frozen Coal", 10, false);
        Core.EnsureComplete(7279);
        Bot.Wait.ForPickup("Ice Diamond");
      }
      Core.EnsureComplete(7920);
      Bot.Wait.ForPickup("Ice-Ninth");
    }
    Core.ToBank(Core.QuestRewards(7920));
    Core.Unbank("Ice-Ninth");
  }
  GlaceranAttunement(quant) {
    if (Core.CheckInventory("Glaceran Attunement", quant)) {
      return;
    }
    if (!Core.isCompletedBefore(7921)) {
      Core.Logger("Doing prerequisets for \u0022Cold Blooded\u0022 [1x \u0022Ice Ninth\u0022]");
      this.IceNinth(1);
    }
    this.Farm.GlaceraREP();
    if (!Core.CheckInventory(39011)) {
      Core.Logger("Getting the quest item required to start \u0022Cold Blooded\u0022");
      Core.AddDrop(39011);
      Core.EquipClass(ClassType.Solo);
      while ((!Bot.ShouldStop() && !Core.CheckInventory(39011))) {
        Core.HuntMonster("iceplane", "Enfield", "FrostSlayer", 1, false, false);
      }
    } else {
      Core.Logger("Got the Item requirement for \u0022Cold Blooded\u0022");
    }
    Core.AddDrop(59216);
    Core.FarmingLogger("Glaceran Attunement", quant);
    Core.RegisterQuests(7921);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(59216, quant))) {
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("cryowar", "Super-Charged Karok", "Glacial Crystal", 100, false, false);
      Core.EquipClass(ClassType.Dodge);
      Core.HuntMonster("frozenlair", "Legion Lich Lord", "Necrotic Orb", 2, false, false);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("frozenlair", "Frozen Legionnaire", "Ice Spike", 20, false, false);
      Core.HuntMonster("frozenlair", "Frozen Legionnaire", "Ice Splinter", 20, false, false);
    }
    Bot.Wait.ForPickup("Glaceran Attunement");
    Core.CancelRegisteredQuests();
    Core.ToBank(Core.QuestRewards(7921));
    Core.Unbank(59216);
  }
  Tokens(Token1 = 300, Token2 = 300, Token3 = 300, Token4 = 300) {
    if (!Core.CheckInventory("Icy Token I", Token1)) {
      Core.AddDrop("Icy Token I");
      Core.FarmingLogger("Icy Token I", Token1);
      Core.EquipClass(ClassType.Farm);
      Core.RegisterQuests(7840, 7838);
      while ((!Bot.ShouldStop() && !Core.CheckInventory("Icy Token I", Token1))) {
        Core.HuntMonster("icedungeon", "Frosted Banshee", "Frosted Banshee Defeated", 10, false);
        Core.HuntMonster("icedungeon", "Frozen Undead", "Frozen Undead Defeated", 10, false);
        Core.HuntMonster("icedungeon", "Ice Symbiote", "Ice Symbiote Defeated", 10, false);
      }
      Core.CancelRegisteredQuests();
    }
    if (!Core.CheckInventory("Icy Token II", Token2)) {
      Core.AddDrop("Icy Token II");
      Core.FarmingLogger("Icy Token II", Token2);
      Core.EquipClass(ClassType.Farm);
      Core.RegisterQuests(7839);
      while ((!Bot.ShouldStop() && !Core.CheckInventory("Icy Token II", Token2))) {
        Core.HuntMonster("icedungeon", "Spirit of Ice", "Spirit of Ice Defeated", 10, false);
        Core.HuntMonster("icedungeon", "Ice Crystal", "Ice Crystal Defeated", 10, false);
        Core.HuntMonster("icedungeon", "Frigid Spirit", "Frigid Spirit Defeated", 10, false);
        Bot.Wait.ForPickup("Icy Token II");
      }
      Core.CancelRegisteredQuests();
    }
    if (!Core.CheckInventory("Icy Token III", Token3)) {
      Core.AddDrop("Icy Token III");
      Core.FarmingLogger("Icy Token III", Token3);
      Core.EquipClass(ClassType.Farm);
      Core.RegisterQuests(7840);
      while ((!Bot.ShouldStop() && !Core.CheckInventory("Icy Token III", Token3))) {
        Core.HuntMonster("icedungeon", "Living Ice", "Living Ice Defeated", 5, false);
        Core.HuntMonster("icedungeon", "Crystallized Elemental", "Crystallized Elemental Defeated", 5, false);
        Core.HuntMonster("icedungeon", "Frozen Demon", "Frozen Demon Defeated", 5, false);
        Bot.Wait.ForPickup("Icy Token III");
      }
      Core.CancelRegisteredQuests();
    }
    if (!Core.CheckInventory("Icy Token IV", Token4)) {
      Core.AddDrop("Icy Token IV");
      Core.FarmingLogger("Icy Token IV", Token4);
      Core.EquipClass(ClassType.Solo);
      Core.RegisterQuests(7841);
      while ((!Bot.ShouldStop() && !Core.CheckInventory("Icy Token IV", Token4))) {
        Core.HuntMonster("icedungeon", "Image of Glace", "Glace\u0027s Approval", false);
        Core.HuntMonster("icedungeon", "Abel", "Abel\u0027s Approval", false);
        Core.HuntMonster("icedungeon", "Shade of Kyanos", "Kyanos\u0027 Approval", false);
        Bot.Wait.ForPickup("Icy Token IV");
      }
      Core.CancelRegisteredQuests();
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FrostSpiritReaver();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
