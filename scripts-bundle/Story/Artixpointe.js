// Transpiled by AQMS Roslyn AST Transpiler from Story/Artixpointe.cs
if (typeof Include === "function") Include("CoreStory.js");

var Artixpointe = globalThis.Artixpointe = class Artixpointe {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.OmniArtifact();
    Core.SetOptions(false);
  }
  OmniArtifact() {
    if (Core.CheckInventory("Omni Artifact")) {
      return;
    }
    this.Story.PreLoad(this);
    if (!Core.CheckInventory("Unholy Wasabi")) {
      Core.AddDrop("Unholy Wasabi");
      Core.EnsureAccept(3800);
      Core.HuntMonster("artixpointe", "Corrupted Sushi Chef", "Find Unholy Wasabi");
      Core.EnsureComplete(3800);
      Bot.Wait.ForPickup("Unholy Wasabi");
    }
    if (!Core.CheckInventory("Cysero\u0027s Doom Sock")) {
      Core.AddDrop("Cysero\u0027s Doom Sock");
      Core.EnsureAccept(3801);
      Core.GetMapItem(2911, 1, "artixpointe");
      Core.EnsureComplete(3801);
      Bot.Wait.ForPickup("Cysero\u0027s Doom Sock");
    }
    if (!Core.CheckInventory("Chickencow Claw")) {
      Core.AddDrop("Chickencow Claw");
      Core.EnsureAccept(3802);
      Core.HuntMonster("battlefowl", "Chickencow", "Cursed Claw Found");
      Core.EnsureComplete(3802);
      Bot.Wait.ForPickup("Chickencow Claw");
    }
    if (!Core.CheckInventory("Zorbak\u0027s Staff Skull")) {
      Core.AddDrop("Zorbak\u0027s Staff Skull");
      Core.EnsureAccept(3803);
      Core.HuntMonster("graveyard", "Big Jack Sprat", "Zorbak\u0027s Skull");
      Core.EnsureComplete(3803);
      Bot.Wait.ForPickup("Zorbak\u0027s Staff Skull");
    }
    if (!Core.CheckInventory("Dragon Khan\u0027s Corrupt Scepter")) {
      Core.AddDrop("Dragon Khan\u0027s Corrupt Scepter");
      Core.EnsureAccept(3804);
      Core.HuntMonster("vendorbooths", "Dragon Khan", "Corrupt Scepter Found");
      Core.EnsureComplete(3804);
      Bot.Wait.ForPickup("Dragon Khan\u0027s Corrupt Scepter");
    }
    if (!Core.CheckInventory("Sir Ver\u0027s Broken Power Button")) {
      Core.AddDrop("Sir Ver\u0027s Broken Power Button");
      Core.EnsureAccept(3805);
      Core.HuntMonster("undergroundlabb", "Rabid Server Hamster", "Cursed Power Button");
      Core.EnsureComplete(3805);
      Bot.Wait.ForPickup("Sir Ver\u0027s Broken Power Button");
    }
    if (!Core.CheckInventory("Death\u0027s Cursed Hourglass")) {
      if (!Core.isCompletedBefore(3807)) {
        Core.EnsureAccept(3806);
        Core.HuntMonster("gravefang", "Gravefang", "Gravefang Defeated");
        Core.EnsureComplete(3806);
      }
      Core.AddDrop("Death\u0027s Cursed Hourglass");
      Core.EnsureAccept(3807);
      Core.GetMapItem(2912, 1, "artixpointe");
      Core.EnsureComplete(3807);
      Bot.Wait.ForPickup("Death\u0027s Cursed Hourglass");
    }
    Core.BuyItem("artixpointe", 1002, "Omni Artifact");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Artixpointe();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
