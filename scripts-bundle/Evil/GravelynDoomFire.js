// Transpiled by AQMS Roslyn AST Transpiler from Evil/GravelynDoomFire.cs
if (typeof Include === "function") Include("CoreFarms.js");

var GravelynDoomFire = globalThis.GravelynDoomFire = class GravelynDoomFire {
  constructor() {
    this.GravelynsDoomFireTokenItems = ["Empowered Essence", "Gravelyn\u0027s Blessing", "Painful Memory Bubble", "Burning Passion Flame", "Father\u0027s Sorrowful Tear"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.BuyItems();
    Core.SetOptions(false);
  }
  BuyItems() {
    let shopItems = ["DOOMFire OF Gravelyn", "Horned DOOMFire Helm"];
    if (Core.CheckInventory(shopItems)) {
      return;
    }
    Core.AddDrop(Array.from(this.GravelynsDoomFireTokenItems.Concat(shopItems) || []));
    while ((!Bot.ShouldStop() && !Core.CheckInventory(shopItems))) {
      if (!Core.CheckInventory(37033)) {
        if (!Core.CheckInventory(37034)) {
          if (Core.CheckInventory("Necrotic Sword of Doom")) {
            Core.ChainComplete(5455);
          } else {
            if (Core.CheckInventory("Sepulchure\u0027s DoomKnight Armor")) {
              Core.ChainComplete(5456);
            } else {
              this.Farm.EvilREP(10);
              Core.EnsureAccept(5457);
              Core.HuntMonsterMapID("necrodungeon", 9, "Essence of the Doomlord");
              Core.EnsureComplete(5457);
              Bot.Wait.ForPickup(37034);
            }
          }
        }
        if (!Core.CheckInventory("Painful Memory Bubble")) {
          Core.EnsureAcceptmultiple([5458, 5459, 5460, 5461]);
          Core.KillMonster("swordhavenfalls", "r10", "Left", 1, "Doomed Memories");
          Core.EnsureComplete(5458);
          Bot.Wait.ForPickup("Painful Memory Bubble");
        }
        if (!Core.CheckInventory("Burning Passion Flame")) {
          Core.HuntMonster("shadowstrike", "Sepulchuroth", "Sepulchuroth\u0027s Undying Flame");
          Core.EnsureComplete(5459);
          Bot.Wait.ForPickup("Burning Passion Flame");
        }
        if (!Core.CheckInventory("Father\u0027s Sorrowful Tear")) {
          Core.HuntMonster("Shadowfall", "Shadow of the Past", "Father\u0027s Anger");
          Core.EnsureComplete(5460);
          Bot.Wait.ForPickup("Father\u0027s Sorrowful Tear");
        }
        Core.KillMonster("shadowrealmpast", "Enter", "Spawn", "*", "Empowered Essence", 13, false);
        if (((this.GravelynsDoomFireTokenItems.Take(6) || []).every((item => Core.CheckInventory(item))) && Core.CheckInventory("Empowered Essence", 13))) {
          Core.EnsureComplete(5461);
        }
        Bot.Wait.ForPickup(37033);
      }
      for (const item of __iter(shopItems)) {
        if ((!Core.CheckInventory(item) && Core.CheckInventory(37033))) {
          Core.BuyItem("darkthronehub", 1307, item);
        } else {
          break;
        }
      }
      Core.ToBank(shopItems);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new GravelynDoomFire();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
