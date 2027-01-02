// Transpiled by AQMS Roslyn AST Transpiler from Nation/AFDL/EnoughDOOMforanArchfiend.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Nation/AFDL/WillpowerExtraction.js");
if (typeof Include === "function") Include("Nation/AFDL/NulgathDemandsWork.js");
if (typeof Include === "function") Include("Nation/Various/GoldenHanzoVoid.js");

var EnoughDOOMforanArchfiend = globalThis.EnoughDOOMforanArchfiend = class EnoughDOOMforanArchfiend {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get WillpowerExtraction() { return __singleton("WillpowerExtraction"); }
  set WillpowerExtraction(_v) {}
  get NulgathDemandsWork() { return __singleton("NulgathDemandsWork"); }
  set NulgathDemandsWork(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(this.Nation.bagDrops || [])));
    (Core.BankingBlackList.push(...(["ArchFiend DoomLord", "Undead Essence", "Chaorruption Essence", "Essence Potion", "Essence of Klunk", "Living Star Essence", "Bone Dust", "Undead Energy"] || [])));
    Core.SetOptions();
    this.AFDL();
    Core.SetOptions(false);
  }
  AFDL() {
    if (Core.CheckInventory("ArchFiend DoomLord", false)) {
      return;
    }
    let NDWRequiredItems = ["DoomLord\u0027s War Mask", "ShadowFiend Cloak", "Locks of the DoomLord", "Doomblade of Destruction"];
    Core.AddDrop(this.Nation.bagDrops);
    Core.AddDrop("ArchFiend DoomLord", "Undead Essence", "Chaorruption Essence", "Essence Potion", "Essence of Klunk", "Living Star Essence", "Bone Dust", "Undead Energy", "DoomLord\u0027s War Mask", "ShadowFiend Cloak", "Locks of the DoomLord", "Doomblade of Destruction");
    this.Farm.Experience(75);
    this.Nation.FarmUni13(1);
    this.Nation.ApprovalAndFavor(0, 1);
    this.NulgathDemandsWork.NDWQuest(NDWRequiredItems);
    this.NulgathDemandsWork.NDWQuest(["Unidentified 35"]);
    this.Nation.FarmBloodGem(10);
    this.Nation.FarmVoucher(false);
    this.Nation.EssenceofNulgath(100);
    this.Farm.BattleUnderB("Undead Essence", 1000);
    Core.EnsureAccept(5260);
    Core.EquipClass(ClassType.Farm);
    Core.HuntMonster("orecavern", "Chaorrupted Good Soldier", "Chaorruption Essence", 75, false);
    Core.HuntMonster("starsinc", "Living Star", "Living Star Essence", 100, false);
    if (!Core.CheckInventory("Aelita\u0027s Emerald")) {
      Core.BuyItem("yulgar", 16, "Aelita\u0027s Emerald");
    }
    this.Adv.BuyItem("alchemyacademy", 2115, "Essence Potion", 5, 8580);
    this.Nation.ApprovalAndFavor(0, 5000);
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("evilwardage", "Klunk", "Essence of Klunk", false);
    Core.ChainComplete(5260);
    Bot.Wait.ForPickup("ArchFiend DoomLord");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EnoughDOOMforanArchfiend();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
