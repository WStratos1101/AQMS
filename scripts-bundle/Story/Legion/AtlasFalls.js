// Transpiled by AQMS Roslyn AST Transpiler from Story/Legion/AtlasFalls.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Story/Legion/SevenCircles(War).js");
if (typeof Include === "function") Include("Story/Legion/AtlasPromenade.js");
if (typeof Include === "function") Include("Story/Legion/AtlasKingdom.js");

var AtlasFalls = globalThis.AtlasFalls = class AtlasFalls {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get AtlasKingdom() { return __singleton("AtlasKingdom"); }
  set AtlasKingdom(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Storyline();
    Core.SetOptions(false);
  }
  Storyline() {
    if (Core.isCompletedBefore(10135)) {
      return;
    }
    this.AtlasKingdom.Storyline();
    this.Story.PreLoad(this);
    let UseableMonsters = ["Atlas Knight", "Atlas Light Magus", "Atlas Light Mage", "Ladon", "Atlas Leo", "Atlas Elite", "Atlas Executioner", "Sundered Soul", "Princess Arethusa", "King Zedek"];
    Core.EquipClass(ClassType.Solo);
    if (!this.Story.QuestProgression(10127)) {
      this.Story.MapItemQuest(10127, "atlasfalls", [14283, 14284]);
    }
    if (!this.Story.QuestProgression(10128)) {
      Core.EnsureAccept(10128);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("atlasfalls", "Atlas Knight", "Knight\u0027s Skull", 9);
      Core.HuntMonster("atlasfalls", "Atlas Light Mage", "Mage\u0027s Skull", 9);
      Core.EnsureComplete(10128);
    }
    if (!this.Story.QuestProgression(10129)) {
      Core.EnsureAccept(10129);
      Core.HuntMonster("atlasfalls", UseableMonsters[3], "Ladon\u0027s Shreds", true);
      this.Story.MapItemQuest(10129, "atlasfalls", 14285, 4);
    }
    if (!this.Story.QuestProgression(10130)) {
      this.Story.MapItemQuest(10130, "atlasfalls", [14286, 14287]);
      Bot.Wait.ForCellChange("r5");
    }
    if (!this.Story.QuestProgression(10131)) {
      Core.EnsureAccept(10131);
      Core.HuntMonster("atlasfalls", UseableMonsters[4], "Leo Heart", 8, true);
      this.Story.MapItemQuest(10131, "atlasfalls", 14288, 4);
    }
    if (!this.Story.QuestProgression(10132)) {
      Core.EquipClass(ClassType.Farm);
      Core.EnsureAccept(10132);
      Core.KillMonster("atlasfalls", "r7", "Right", UseableMonsters[5], "Elite\u0027s Skull", 8, true);
      this.Story.MapItemQuest(10132, "atlasfalls", 14289);
    }
    if (!this.Story.QuestProgression(10133)) {
      Core.HuntMonsterQuest(10133, ["atlasfalls", UseableMonsters[6], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10134)) {
      Core.EquipClass(ClassType.Farm);
      Core.EnsureAccept(10134);
      Core.HuntMonster("atlasfalls", UseableMonsters[7], "Soul Condemned", 21, true);
      this.Story.MapItemQuest(10134, "atlasfalls", 14290, 4);
    }
    if (!this.Story.QuestProgression(10135)) {
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(10135);
      Core.HuntMonster("atlasfalls", UseableMonsters[8], "Arethusa\u0027s Crown", true);
      this.Story.MapItemQuest(10135, "atlasfalls", 14291);
    }
    if (!this.Story.QuestProgression(10136)) {
      if (Core.CheckInventory("Chaos Avenger")) {
        Core.UseBossClass();
        this.Story.KillQuest(10136, "atlasfalls", UseableMonsters[9]);
      } else {
        Core.Logger("You need to have \u0022Chaos Avenger\u0022 to kill \u0022King Zedek\u0022.");
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AtlasFalls();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
