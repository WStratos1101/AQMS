// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/KingsEcho.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Story/AgeOfRuin/CoreAOR.js");
if (typeof Include === "function") Include("Other/MergeShops/BocklinTreasuryMerge.js");
if (typeof Include === "function") Include("Story/Lynaria/CoreLynaria.js");
if (typeof Include === "function") Include("Other/MergeShops/BocklinGroveMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/BocklinArmoryMerge.js");
if (typeof Include === "function") Include("Story/SepulchureSaga/CoreSepulchure.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");

var KingsEcho = globalThis.KingsEcho = class KingsEcho {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  get AOR() { return __singleton("CoreAOR"); }
  set AOR(_v) {}
  get BTM() { return __singleton("BocklinTreasuryMerge"); }
  set BTM(_v) {}
  get LOC() { return __singleton("Core13LoC"); }
  set LOC(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions(true);
    this.GetKE();
    Core.SetOptions(false);
  }
  GetKE(rankup = true) {
    if (Core.CheckInventory("King\u0027s Echo")) {
      if (rankup) {
        this.Adv.RankUpClass("King\u0027s Echo");
      }
      return;
    }
    this.Farm.Experience(80);
    this.LOC.Complete13LOC(true);
    this.Farm.GoodREP();
    this.Farm.SwordhavenREP();
    this.BTM.BuyAllMerge("Alden\u0027s Liberation Armor");
    if (!Core.isCompletedBefore(10439)) {
      this.AOR.TerminaTemple(true, true);
      let q = Core.InitializeWithRetries((() => Core.EnsureLoad(10439)));
      if ((q == null)) {
        Core.Logger("Failed to load the quest: 10439");
        return;
      }
      for (const item of __iter(q.AcceptRequirements)) {
        if (Core.CheckInventory(item.ID)) {
          continue;
        }
        switch (item.Name) {
          case "King Alteon\u0027s Crown":
            if (!Core.isCompletedBefore(8361)) {
              Bot.Quests.UpdateQuest(8361);
            }
            Core.EnsureAccept(10440);
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("transformation", "Queen of Monsters", "Calcified Tear", 60, false);
            Core.HuntMonster("dreadhaven", "Slugwrath", "Whispers of Chaos", 40, false);
            Core.HuntMonster("ultradrakath", "Champion of Chaos", "Trace of Chaos", 13, false);
            Core.EnsureComplete(10440);
            break;
          case "Royal Dragon Sword":
            Core.AddDrop("Endured Against Chaos", "Endured Against a Fallen Friend", "Endured Against the Great Dragon", "Endured Against the Defiler", "Endured Against the Monster King");
            Core.Join("portal");
            Core.EnsureAccept(10442);
            if (!Bot.Quests.IsInProgress(10442)) {
              Core.Logger("The Path of the King [10442] could not be accepted.", true, true);
              return;
            }
            Core.EquipClass(ClassType.Farm);
            Core.KillMonster("chaoswar", "r9", "Left", "*", "Endured Against Chaos", 113, false);
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("falcontower", "Sepulchure", "Endured Against a Fallen Friend", 100, false);
            Core.HuntMonster("naoisegrave", "Volgritian", "Endured Against the Great Dragon", 70, false);
            Core.HuntMonster((Core.IsMember ? "shattersword" : "infernalarena"), (Core.IsMember ? "Graveclaw the Defiler" : "Destructive Defiler"), "Endured Against the Defiler", 100, false);
            Core.HuntMonster("ebondungeon", "Dethrix", "Endured Against the Monster King", 90, false);
            Core.EnsureComplete(10442);
            break;
          case "Alteon\u0027s Reforged Armor":
            Core.EnsureAccept(10441);
            this.Farm.Voucher("Gold Voucher 500k", 100);
            Core.EquipClass(ClassType.Farm);
            Core.KillMonster("thelimacity", "r5", "Center", "*", "Dwarven Gold", 30, false);
            Core.KillMonster("liatarahill", "r9", "Left", "*", "Skye Gold", 50, false);
            Core.KillMonster("atlaskingdom", "r2", "Left", "*", "Atlas Gold", 75, false);
            Core.EquipClass(ClassType.Solo);
            Core.KillMonster("camlan", "r9", "Left", "*", "Camlan Gold", 120, false);
            Core.EnsureComplete(10441);
            break;
          case "Alden\u0027s Mace":
            Core.BuyItem("castle", 2631, 96387);
            break;
        }
      }
      Core.EnsureAccept(10438);
      Core.GetMapItem(15048, 1, "terminatemple");
      Core.EnsureComplete(10438);
      Core.ChainComplete(10439);
      Core.BuyItem("TerminaTemple", 2630, 95742);
      if (rankup) {
        this.Adv.RankUpClass("King\u0027s Echo");
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new KingsEcho();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
