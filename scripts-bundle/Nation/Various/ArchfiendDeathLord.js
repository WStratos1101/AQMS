// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/ArchfiendDeathLord.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/Nation/Fiendshard.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Nation/AFDL/WillpowerExtraction.js");
if (typeof Include === "function") Include("Story/Nation/Originul.js");

var RewardChoice = globalThis.RewardChoice = { All: 1, Archfiend_DeathLord: 54366, Champion_Ender_of_Nulgath: 54377, Doomblade_of_Genocide: 54379, Deathlord_Blade_of_Nulgath: 54380, Archfiend_Annihilator_of_Death: 54381, Corpse_Hijacker_of_Nulgath: 54382, Soul_Jacker_of_Nulgath: 54383, Archfiendish_Spear_of_Death: 54384, Undeathly_SoulReaper_of_Nulgath: 54385, Dual_FiendLords_Claymores: 54386 };
var ArchfiendDeathLord = globalThis.ArchfiendDeathLord = class ArchfiendDeathLord {
  constructor() {
    this.OptionsStorage = "ArchfiendDeathLord";
    this.DontPreconfigure = true;
    this.Options = [({}), ({}), CoreBots.Instance.SkipOptions];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Fiendshard() { return __singleton("Fiendshard_Story"); }
  set Fiendshard(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get Willpower() { return __singleton("WillpowerExtraction"); }
  set Willpower(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetArm(Bot.Config.Get("OnlyArmor"), Bot.Config.Get("RewardChoice"));
    Core.SetOptions(false);
  }
  GetArm(OnlyArmor, Reward) {
    if (((Reward !== RewardChoice.All) && Core.CheckInventory(Reward, false))) {
      return;
    } else {
      if ((OnlyArmor && (Reward === RewardChoice.All))) {
        Core.Logger("With \u0022OnlyArmor\u0022 Please Select the \u0022Archfiend DeathLord\u0022 Option from the list.", true, true);
      }
    }
    this.Fiendshard.Fiendshard_QuestlineP1();
    if ((Reward === RewardChoice.All)) {
      Core.Logger(`Section: Farm all`);
      let skipFirstItem = true;
      for (const item of __iter(Enum.GetValues("RewardChoice"))) {
        let itemName = Enum.GetName("RewardChoice", item);
        Bot.Drops.Add(String(itemName || "").replaceAll("_", " "));
        if (skipFirstItem) {
          (skipFirstItem = false);
          continue;
        }
        if (Core.CheckInventory(item, false)) {
          continue;
        }
        Core.FarmingLogger(String(itemName || "").replaceAll("_", " "), 1);
        while ((!Bot.ShouldStop() && !Core.CheckInventory(item, false))) {
          Core.EnsureAccept(7900);
          this.Nation.FarmBloodGem(20);
          this.Nation.FarmUni13(5);
          this.Nation.FarmTotemofNulgath(3);
          this.Nation.FarmVoucher(false);
          this.Nation.FarmDiamondofNulgath(150);
          this.Nation.FarmGemofNulgath(50);
          this.Willpower.Unidentified34(10);
          Core.EnsureComplete(7900, item);
          Bot.Wait.ForPickup(item);
        }
      }
    } else {
      Core.Logger(`Section: AFDL2 (Archfiend DeathLord)`);
      Core.FarmingLogger(String(String(Reward) || "").replaceAll("_", " "), 1);
      while ((!Bot.ShouldStop() && !Core.CheckInventory(Reward, false))) {
        Core.EnsureAccept(7900);
        this.Nation.FarmBloodGem(20);
        this.Nation.FarmUni13(5);
        this.Nation.FarmTotemofNulgath(3);
        this.Nation.FarmVoucher(false);
        this.Nation.FarmDiamondofNulgath(150);
        this.Nation.FarmGemofNulgath(50);
        this.Willpower.Unidentified34(10);
        Core.EnsureComplete(7900, Reward);
        Bot.Wait.ForPickup(Reward);
      }
    }
  }
};
ArchfiendDeathLord.RewardChoice = RewardChoice;
ArchfiendDeathLord.prototype.RewardChoice = RewardChoice;

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ArchfiendDeathLord();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
