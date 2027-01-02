// Transpiled by AQMS Roslyn AST Transpiler from Darkon/DarkonDebris2ReconstructedPrerequisites.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/ElegyofMadness(Darkon)/CoreAstravia.js");
if (typeof Include === "function") Include("Darkon/CoreDarkon.js");

var DarkonDebris2ReconstructedPrerequisites = globalThis.DarkonDebris2ReconstructedPrerequisites = class DarkonDebris2ReconstructedPrerequisites {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Darkon() { return __singleton("CoreDarkon"); }
  set Darkon(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.FarmAll();
    Core.SetOptions(false);
  }
  FarmAll() {
    let UseInsigs = false;
    if (Core.CheckInventory("Darkon Insignia", 20)) {
      if ((Core.OneTimeMessage("Insignia Warning", "20 Darkon Insignia will be used to buy the \u0022Darkon Debris 2 (Reconstructed)\u0022 item, is this ok?", true, true, true) === true)) {
        Core.Logger("20 Darkon Insignia will be used to buy the \u0022Darkon Debris 2 (Reconstructed)\u0022 item, is this ok? (y/n)", true);
        (UseInsigs = true);
      }
    }
    if (!Core.CheckInventory("Darkon\u0027s Debris 2 (Reconstructed)")) {
      if (!Core.CheckInventory("Darkon\u0027s Debris 2 (Recovered)")) {
        this.Darkon.UnfinishedMusicalScore(22);
        Core.BuyItem("theworld", 2141, "Darkon\u0027s Debris 2 (Recovered)");
      }
      this.Darkon.BanditsCorrespondence(22);
      this.Darkon.SukisPrestiege(22);
      this.Darkon.AncientRemnant(22);
      this.Darkon.WheelofFortune(22, 0);
      if (!Core.CheckInventory("Darkon Insignia", 20)) {
        Core.Logger(" x20 \u0022Darkon Insignia\u0022 is Required to continue the quest, our Bots cannot *currently* kill this mob, use Grim (different client) \u0026 @InsertNameHere\u0027s ultra bot", true);
        return;
      }
      if (UseInsigs) {
        Core.BuyItem("ultradarkon", 2147, "Darkon\u0027s Debris 2 (Reconstructed)");
      } else {
        Core.Logger("You have 20 Darkon Insignia, but you didn\u0027t want to use them, so we will not buy the \u0022Darkon Debris 2 (Reconstructed)\u0022 item, do so yourself.", "No Insig Use", true);
        return;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DarkonDebris2ReconstructedPrerequisites();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
