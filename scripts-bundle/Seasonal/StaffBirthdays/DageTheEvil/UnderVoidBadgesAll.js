// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/StaffBirthdays/DageTheEvil/UnderVoidBadgesAll.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Seasonal/StaffBirthdays/DageTheEvil/CoreDageBirthday.js");

var UnderVoidBadgesAll = globalThis.UnderVoidBadgesAll = class UnderVoidBadgesAll {
  constructor() {
    this.badge1 = "Conquest Victor";
    this.badge2 = "War Victor";
    this.badge3 = "Famine Victor";
    this.badge4 = "Death Victor";
    this.Bot = Bot;
    this.Core = Core;
  }
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Dage() { return __singleton("CoreDageBirthday"); }
  set Dage(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DoAll();
    Core.SetOptions(false);
  }
  DoAll() {
    this.ConquestVictor();
    this.WarVictor();
    this.FamineVitor();
    this.DeathVictor();
  }
  ConquestVictor() {
    if (!Core.isSeasonalMapActive("undervoid")) {
      return;
    }
    this.Dage.Undervoid();
    Core.EquipClass(ClassType.Solo);
    Core.AddDrop("Conquest\u0027s Pride");
    if (Core.HasWebBadge(this.badge1)) {
      Core.Logger(`Already have the ${this.badge1} badge`);
      return;
    } else {
      if (this.Daily.CheckDailyv2(3411)) {
        Core.Logger(`Doing UnderVoid Quest for ${this.badge1} badge`);
        Core.EnsureAccept(3411);
        Core.HuntMonster("undervoid", "Conquest", "Conquest Defeated");
        Core.EnsureComplete(3411);
        if (Core.CheckInventory("Conquest\u0027s Pride", 7)) {
          Core.ChainComplete(3415);
        }
      }
    }
  }
  WarVictor() {
    if ((!Core.isSeasonalMapActive("undervoid") || !Core.isCompletedBefore(3415))) {
      Core.Logger((!Core.isSeasonalMapActive("undervoid") ? `Map not Avaiable` : `Quest Not Unlocked Yet. each Daily takes 7x the previou (wtf i know right)`));
      return;
    }
    this.Dage.Undervoid();
    Core.EquipClass(ClassType.Solo);
    Core.AddDrop("War\u0027s Pride");
    if (Core.HasWebBadge(this.badge2)) {
      Core.Logger(`Already have the ${this.badge2} badge`);
      return;
    } else {
      if (this.Daily.CheckDailyv2(3412)) {
        Core.Logger(`Doing UnderVoid Quest for ${this.badge2} badge`);
        Core.EnsureAccept(3412);
        Core.HuntMonster("undervoid", "War", "War Defeated");
        Core.EnsureComplete(3412);
        if (Core.CheckInventory("War\u0027s Pride", 7)) {
          Core.ChainComplete(3416);
        }
      }
    }
  }
  FamineVitor() {
    if ((!Core.isSeasonalMapActive("undervoid") || !Core.isCompletedBefore(3416))) {
      Core.Logger((!Core.isSeasonalMapActive("undervoid") ? `Map not Avaiable` : `Quest Not Unlocked Yet. each Daily takes 7x the previou (wtf i know right)`));
      return;
    }
    this.Dage.Undervoid();
    Core.EquipClass(ClassType.Solo);
    Core.AddDrop("Famine\u0027s Pride");
    if (Core.HasWebBadge(this.badge3)) {
      Core.Logger(`Already have the ${this.badge3} badge`);
      return;
    } else {
      if (this.Daily.CheckDailyv2(3413)) {
        Core.Logger(`Doing UnderVoid Quest for ${this.badge3} badge`);
        Core.EnsureAccept(3413);
        Core.HuntMonster("undervoid", "Famine", "Famine Defeated");
        Core.EnsureComplete(3413);
        if (Core.CheckInventory("Famine\u0027s Pride", 7)) {
          Core.ChainComplete(3417);
        }
      }
    }
  }
  DeathVictor() {
    if ((!Core.isSeasonalMapActive("undervoid") || !Core.isCompletedBefore(3417))) {
      Core.Logger((!Core.isSeasonalMapActive("undervoid") ? `Map not Avaiable` : `Quest Not Unlocked Yet. each Daily takes 7x the previou (wtf i know right)`));
      return;
    }
    this.Dage.Undervoid();
    Core.EquipClass(ClassType.Solo);
    Core.AddDrop("Death\u0027s Pride");
    if (Core.HasWebBadge(this.badge4)) {
      Core.Logger(`Already have the ${this.badge4} badge`);
      return;
    } else {
      if (this.Daily.CheckDailyv2(3414)) {
        Core.Logger(`Doing UnderVoid Quest for ${this.badge4} badge`);
        Core.EnsureAccept(3414);
        Core.HuntMonster("undervoid", "Death", "Death Defeated");
        Core.EnsureComplete(3414);
        if (Core.CheckInventory("Death\u0027s Pride", 7)) {
          Core.ChainComplete(3418);
        }
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UnderVoidBadgesAll();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
