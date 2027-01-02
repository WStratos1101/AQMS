// Transpiled by AQMS Roslyn AST Transpiler from Darkon/Various/PrinceDarkonsPoleaxePreReqs.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Darkon/CoreDarkon.js");
if (typeof Include === "function") Include("Story/ElegyofMadness(Darkon)/CoreAstravia.js");
if (typeof Include === "function") Include("Story/ElegyofMadness(Darkon)/DarkonGarden.js");

var PrinceDarkonsPoleaxePreReqs = globalThis.PrinceDarkonsPoleaxePreReqs = class PrinceDarkonsPoleaxePreReqs {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Darkon() { return __singleton("CoreDarkon"); }
  set Darkon(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.FarmPreReqs();
    Core.SetOptions(false);
  }
  FarmPreReqs(buyPoleaxe = false) {
    if (Core.CheckInventory("Prince Darkon\u0027s Poleaxe")) {
      return;
    }
    this.Darkon.AMelody(22);
    this.Darkon.FarmReceipt(22);
    this.Darkon.Teeth(22);
    this.Darkon.LasGratitude(22);
    this.Darkon.AstravianMedal(22);
    if (!Core.CheckInventory("Darkon\u0027s Instant Noodle", 22)) {
      this.Farm.Gold(48888884);
      Core.BuyItem("garden", 1831, "Darkon\u0027s Instant Noodle", 22);
    }
    if (buyPoleaxe) {
      this.BuyPoleaxe();
    }
  }
  BuyPoleaxe() {
    if (!Core.CheckInventory("Prince Darkon\u0027s Poleaxe")) {
      if ((!Core.CheckInventory("Algie\u0027s Bow") && Core.CheckInventory("King Drago Insignia", 5))) {
        Core.BuyItem("ultradrago", 2066, "Algie\u0027s Bow");
        Bot.Wait.ForItemBuy();
      }
      if ((!Core.CheckInventory("Dene\u0027s Axe") && Core.CheckInventory("King Drago Insignia", 5))) {
        Core.BuyItem("ultradrago", 2066, "Dene\u0027s Axe");
        Bot.Wait.ForItemBuy();
      }
      if (Core.CheckInventory("King Drago Insignia", 10)) {
        Core.BuyItem("ultradrago", 2066, "Prince Darkon\u0027s Poleaxe");
        Bot.Wait.ForItemBuy();
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new PrinceDarkonsPoleaxePreReqs();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
