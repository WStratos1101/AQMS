// Transpiled by AQMS Roslyn AST Transpiler from Other/TreasureHunts/IconicArtifactQuest.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");

var IconicArtifact = globalThis.IconicArtifact = class IconicArtifact {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(Bot) {
    (Core.BankingBlackList.push("Krenos Spirit Katana"));
    Core.SetOptions();
    this.IconicArtifactQuest();
    Core.SetOptions(false);
  }
  IconicArtifactQuest() {
    if (Core.CheckInventory("Krenos Spirit Katana")) {
      Core.Logger("\u0022Krenos Spirit Katana\u0022 Owned.");
      return;
    }
    Core.AddDrop("Krenos Spirit Katana");
    Core.EnsureAccept(9804);
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("shimazu", "Shimazu", "First Rune");
    Core.GetMapItem(13328, "evilmarsh");
    Core.HuntMonster("seraphicwarlaken", "Rayce", "Third Rune");
    Bot.Quests.UpdateQuest(4077);
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("pyrewatch", "Firestorm Major", "Fourth Rune");
    Core.GetMapItem(13329, "icewindpass");
    Core.EnsureComplete(9804);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new IconicArtifact();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
