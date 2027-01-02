// Transpiled by AQMS Roslyn AST Transpiler from Story/Lynaria/CoreLynaria.cs
if (typeof Include === "function") Include("CoreStory.js");

var CoreLynaria = globalThis.CoreLynaria = class CoreLynaria {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.RunCore();
  }
  DoAll() {
    this.BocklinGrove();
    this.BocklinCastle();
    this.BocklinSanctum();
  }
  BocklinGrove() {
    if (Core.isCompletedBefore(10239)) {
      return;
    }
    this.Story.PreLoad(this);
    let UseableMonsters = ["Wolf", "Spider", "Sp-Eye", "Garde Grif", "Undead Garde", "Garde Wraith", "Forsaken Necromancer", "Elder Necromancer"];
    if (!this.Story.QuestProgression(10230)) {
      Core.EnsureAccept(10230);
      Core.GetMapItem(14429, 1, "bocklingrove");
      Core.HuntMonster("bocklingrove", "Wolf", "Playfight with Wolves", 12);
      Core.EnsureComplete(10230);
    }
    if (!this.Story.QuestProgression(10231)) {
      Core.HuntMonsterQuest(10231, ["bocklingrove", UseableMonsters[1], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10232)) {
      Core.HuntMonsterQuest(10232, ["bocklingrove", UseableMonsters[2], ClassType.Farm]);
    }
    this.Story.MapItemQuest(10233, "bocklingrove", [14430, 14431]);
    if (!this.Story.QuestProgression(10234)) {
      Core.HuntMonsterQuest(10234, ["bocklingrove", UseableMonsters[3], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10235)) {
      Core.HuntMonsterQuest(10235, ["bocklingrove", UseableMonsters[4], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10236)) {
      Core.HuntMonsterQuest(10236, ["bocklingrove", UseableMonsters[5], ClassType.Farm]);
    }
    this.Story.MapItemQuest(10237, [[14432, 1, "bocklingrove"], [14433, 5, "bocklingrove"]]);
    if (!this.Story.QuestProgression(10238)) {
      Core.EnsureAccept(10238);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("bocklingrove", "Garde Wraith", "Wraith\u0027s Loyalty", 9);
      Core.HuntMonster("bocklingrove", "Undead Garde", "Undead Vaughn", 6);
      Core.EnsureComplete(10238);
    }
    if (!this.Story.QuestProgression(10239)) {
      Core.HuntMonsterQuest(10239, ["bocklingrove", UseableMonsters[7], ClassType.Solo]);
    }
  }
  BocklinCastle() {
    if (Core.isCompletedBefore(10252)) {
      return;
    }
    this.BocklinGrove();
    this.Story.PreLoad(this);
    let UseableMonsters = ["Undead Garde", "Garde Wraith", "Warped Revenant", "Forsaken Necromancer", "Faceless Ritualist", "Headless Knight"];
    if (!this.Story.QuestProgression(10243)) {
      if (!this.Story.QuestProgression(10243)) {
        Core.EnsureAccept(10243);
        Core.GetMapItem(14446, 1, "bocklincastle");
        Core.HuntMonster("bocklincastle", "Undead Garde", "Undead Sigils", 9);
        Core.EnsureComplete(10243);
      }
    }
    if (!this.Story.QuestProgression(10244)) {
      Core.HuntMonsterQuest(10244, ["bocklincastle", UseableMonsters[1], ClassType.Farm]);
    }
    this.Story.MapItemQuest(10245, "bocklincastle", [14451, 14447]);
    if (!this.Story.QuestProgression(10246)) {
      Core.EnsureAccept(10246);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("bocklincastle", "Undead Garde", "Undead Marrow", 6);
      Core.HuntMonster("bocklincastle", "Garde Wraith", "Wraith Cleared", 9);
      Core.EnsureComplete(10246);
    }
    if (!this.Story.QuestProgression(10247)) {
      Core.HuntMonsterQuest(10247, ["bocklincastle", UseableMonsters[2], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10248)) {
      Core.EnsureAccept(10248);
      Core.GetMapItem(14448, 1, "bocklincastle");
      Core.HuntMonster("bocklincastle", "Forsaken Necromancer", "Necromancer\u0027s Broken Soul", 1);
      Core.EnsureComplete(10248);
    }
    this.Story.MapItemQuest(10249, "bocklincastle", 14449, 6);
    if (!this.Story.QuestProgression(10250)) {
      Core.EnsureAccept(10250);
      Core.GetMapItem(14450, 1, "bocklincastle");
      Core.HuntMonster("bocklincastle", "Faceless Ritualist", "White Hood", 12);
      Core.EnsureComplete(10250);
    }
    if (!this.Story.QuestProgression(10251)) {
      Core.EnsureAccept(10251);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("bocklincastle", "Warped Revenant", "Warped Condensation", 9);
      Core.HuntMonster("bocklincastle", "Faceless Ritualist", "Duke\u0027s Crest", 6);
      Core.EnsureComplete(10251);
    }
    if (!this.Story.QuestProgression(10252)) {
      Core.HuntMonsterQuest(10252, ["bocklincastle", UseableMonsters[5], ClassType.Solo]);
    }
  }
  BocklinSanctum() {
    let UseableMonsters = ["Warped Revenant", "Faceless Ritualist", "Tarnished Scion", "Ghostly Servant", "Headless Rider", "Thronekeeper"];
    if (Core.isCompletedBefore(10265)) {
      return;
    }
    this.BocklinCastle();
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(10256)) {
      Core.HuntMonsterQuest(10256, ["bocklinsanctum", UseableMonsters[0], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10257)) {
      Core.HuntMonsterQuest(10257, ["bocklinsanctum", UseableMonsters[1], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10258)) {
      this.Story.MapItemQuest(10258, "bocklinsanctum", 14478, 6);
    }
    if (!this.Story.QuestProgression(10259)) {
      Core.EnsureAccept(10259);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("bocklinsanctum", "Faceless Ritualist", "Ritualist\u0027s Gold Rose", 6);
      Core.HuntMonster("bocklinsanctum", "Warped Revenant", "Revenant Appeased", 9);
      Core.EnsureComplete(10259);
    }
    if (!this.Story.QuestProgression(10260)) {
      Core.EquipClass(ClassType.Solo);
      if (!this.Story.QuestProgression(10260)) {
        Core.EnsureAccept(10260);
        Core.GetMapItem(14479, 1, "bocklinsanctum");
        Core.HuntMonster("bocklinsanctum", "Tarnished Scion", "Scion\u0027s Crest", 1);
        Core.EnsureComplete(10260);
      }
    }
    if (!this.Story.QuestProgression(10261)) {
      Core.EquipClass(ClassType.Farm);
      if (!this.Story.QuestProgression(10261)) {
        Core.EnsureAccept(10261);
        Core.GetMapItem(14480, 1, "bocklinsanctum");
        Core.HuntMonster("bocklinsanctum", "Ghostly Servant", "Ghost Appeased", 15);
        Core.EnsureComplete(10261);
      }
    }
    if (!this.Story.QuestProgression(10262)) {
      Core.HuntMonsterQuest(10262, ["bocklinsanctum", UseableMonsters[4], ClassType.Farm]);
    }
    if (!this.Story.QuestProgression(10263)) {
      this.Story.MapItemQuest(10263, "bocklinsanctum", [14481, 14482]);
    }
    if (!this.Story.QuestProgression(10264)) {
      Core.EnsureAccept(10264);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("bocklinsanctum", "Ghostly Servant", "Servant\u0027s Herb", 12);
      Core.HuntMonster("bocklinsanctum", "Headless Rider", "Rider\u0027s Fleur", 6);
      Core.EnsureComplete(10264);
    }
    if (!this.Story.QuestProgression(10265)) {
      Core.HuntMonsterQuest(10265, ["bocklinsanctum", UseableMonsters[5], ClassType.Solo]);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreLynaria();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
