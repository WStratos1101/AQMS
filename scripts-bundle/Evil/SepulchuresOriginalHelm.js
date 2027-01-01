// Transpiled by AQMS Roslyn AST Transpiler from Evil/SepulchuresOriginalHelm.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");
if (typeof Include === "function") Include("Story/Doomwood/CoreDoomwood.js");
if (typeof Include === "function") Include("Story/ThroneofDarkness/CoreToD.js");

var SepulchuresOriginalHelm = globalThis.SepulchuresOriginalHelm = class SepulchuresOriginalHelm {
  constructor() {
    this.GravelynsDoomFireTokenItems = ["Empowered Essence", "Gravelyn\u0027s Blessing", "Painful Memory Bubble", "Burning Passion Flame", "Father\u0027s Sorrowful Tear", "Gravelyn\u0027s DoomFire Token", "Necrotic Sword of Doom", "Sepulchure\u0027s DoomKnight Armor"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  get LOC() { return __singleton("Core13LoC"); }
  set LOC(_v) {}
  get TOD() { return __singleton("CoreToD"); }
  set TOD(_v) {}
  get DW() { return __singleton("CoreDoomwood"); }
  set DW(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Necrotic Sword of Doom", "Sepulchure\u0027s DoomKnight Armor"] || [])));
    Core.SetOptions();
    this.DoAll();
    Core.SetOptions(false);
  }
  DoAll() {
    if (Core.CheckInventory("Sepulchure\u0027s Original Helm")) {
      return;
    }
    this.Story.PreLoad(this);
    Core.AddDrop("Sepulchure\u0027s Original Helm");
    if (Core.CheckInventory("Sepulchure\u0027s DoomKnight Armor")) {
      Core.BuyItem("shadowfall", 1642, "Sepulchure\u0027s Original Helm");
      return;
    }
    Core.ChangeAlignment(Alignment.Evil);
    this.Farm.EvilREP(10);
    this.Farm.Experience(70);
    this.DW.AQWZombies();
    this.TOD.MysteriousDungeon();
    this.LOC.Hero();
    if (!Core.CheckInventory(["Lore\u0027s Champion Seal", "Gravelyn\u0027s DoomFire Token", "Royal ShadowScythe Blade"])) {
      this.GravelynsDoomFireToken();
      this.RoyalShadowScytheBlade();
      Core.BuyItem(Bot.Map.Name(), 993, "Lore\u0027s Champion Seal");
    }
    Core.ChainComplete(6555);
    Bot.Wait.ForPickup("Sepulchure\u0027s Original Helm");
    Core.SellItem("Royal ShadowScythe Blade");
  }
  GravelynsDoomFireToken() {
    if (Core.CheckInventory(37033)) {
      return;
    }
    Core.AddDrop(this.GravelynsDoomFireTokenItems);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(37033))) {
      Core.EnsureAccept(5461);
      if (!Core.CheckInventory(37034)) {
        if (Core.CheckInventory("Necrotic Sword of Doom")) {
          Core.ChainComplete(5455);
        } else {
          if (Core.CheckInventory("Sepulchure\u0027s DoomKnight Armor")) {
            Core.ChainComplete(5456);
          } else {
            this.Farm.EvilREP(10);
            Core.EnsureAccept(5457);
            while ((!Bot.ShouldStop() && !Core.CheckInventory(37039))) {
              Core.HuntMonsterMapID("necrodungeon", 9, "Essence of the Doomlord", false);
            }
            Core.EnsureComplete(5457);
            Bot.Wait.ForPickup(37034);
          }
        }
      }
      if (!Core.CheckInventory("Painful Memory Bubble")) {
        Core.EnsureAccept(5458);
        Core.KillMonster("swordhavenfalls", "r10", "Left", 1, "Doomed Memories");
        Core.EnsureComplete(5458);
        Bot.Wait.ForPickup("Painful Memory Bubble");
      }
      if (!Core.CheckInventory("Burning Passion Flame")) {
        Core.EnsureAccept(5459);
        Core.HuntMonster("shadowstrike", "Sepulchuroth", "Sepulchuroth\u0027s Undying Flame");
        Core.EnsureComplete(5459);
        Bot.Wait.ForPickup("Burning Passion Flame");
      }
      if (!Core.CheckInventory("Father\u0027s Sorrowful Tear")) {
        Core.EnsureAccept(5460);
        Core.HuntMonster("Shadowfall", "Shadow of the Past", "Father\u0027s Anger");
        Core.EnsureComplete(5460);
        Bot.Wait.ForPickup("Father\u0027s Sorrowful Tear");
      }
      Core.KillMonster("shadowrealmpast", "Enter", "Spawn", "*", "Empowered Essence", 13, false);
      Core.EnsureComplete(5461);
      Bot.Wait.ForPickup(37033);
    }
  }
  RoyalShadowScytheBlade() {
    if (Core.CheckInventory("Royal ShadowScythe Blade")) {
      return;
    }
    this.Farm.Gold(1000000);
    this.Farm.EvilREP(10);
    Core.BuyItem("shadowfall", 1639, "Royal ShadowScythe Blade", 26666);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SepulchuresOriginalHelm();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
