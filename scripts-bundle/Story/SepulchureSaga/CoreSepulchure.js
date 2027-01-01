// Transpiled by AQMS Roslyn AST Transpiler from Story/SepulchureSaga/CoreSepulchure.cs
if (typeof Include === "function") Include("CoreStory.js");

var CoreSepulchure = globalThis.CoreSepulchure = class CoreSepulchure {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    Core.RunCore();
    Core.SetOptions(false);
  }
  CompleteSS() {
    this.Alden();
    this.Lynaria();
    this.SepulchuresRise();
    this.ShadowfallRise();
  }
  Alden() {
    if (Core.isCompletedBefore(6342)) {
      return;
    }
    this.Story.PreLoad(this);
    Core.EquipClass(ClassType.Farm);
    this.Story.MapItemQuest(6332, "scarsgarde", 5860);
    if (!this.Story.QuestProgression(6333)) {
      Core.EnsureAccept(6333);
      Core.GetMapItem(5864, 6, "scarsgarde");
      Core.HuntMonster("scarsgarde", "VenomWing", "VenomWing Slain", 6);
      Core.EnsureComplete(6333);
    }
    this.Story.KillQuest(6334, "scarsgarde", "Garde Grif");
    if (!this.Story.QuestProgression(6335)) {
      Core.EnsureAccept(6335);
      Core.GetMapItem(5865, 5, "scarsgarde");
      Core.HuntMonster("scarsgarde", "Tree", "Tree Branch Obtained", 10);
      Core.EnsureComplete(6335);
    }
    if (!this.Story.QuestProgression(6336)) {
      Core.EnsureAccept(6336);
      Core.HuntMonster("scarsgarde", "Garde Watch", "Watch Slain", 5);
      Core.HuntMonster("scarsgarde", "Garde Pikeman", "Pike Slain", 5);
      Core.EnsureComplete(6336);
    }
    if (!this.Story.QuestProgression(6337)) {
      let dothis = Core.InitializeWithRetries((() => Bot.Quests.EnsureLoad(6337)));
      if ((dothis != null)) {
        Core.EnsureAccept(dothis.ID);
        for (const Item of __iter(dothis.Requirements)) {
          Core.HuntMonster("scarsgarde", "Garde Watch", Item.Name, Item.Quantity, Item.Temp);
        }
        Core.EnsureComplete(dothis.ID);
      } else {
        Core.Logger("Quest 6337 not found, try restarting the bot.");
        return;
      }
    }
    if (!this.Story.QuestProgression(6338)) {
      Core.EnsureAccept(6338);
      Core.KillMonster("scarsgarde", "r35", "Left", "Garde Knight", "Passcode A");
      Core.KillMonster("scarsgarde", "r35", "Left", "Garde Knight", "Passcode C");
      Core.KillMonster("scarsgarde", "r35", "Left", "Garde Pikeman", "Passcode B");
      this.Story.MapItemQuest(6338, "scarsgarde", [5866, 5867]);
    }
    this.Story.MapItemQuest(6339, "scarsgarde", 5868, 8);
    this.Story.MapItemQuest(6339, "scarsgarde", 5869);
    if (!this.Story.QuestProgression(6340)) {
      Core.EnsureAccept(6340);
      Core.HuntMonster("scarsgarde", "Garde Knight", "Knight Slain", 10);
      Core.HuntMonster("scarsgarde", "Garde Pikeman", "Pike Slain", 5);
      Core.EnsureComplete(6340);
    }
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(6341, "scarsgarde", "Garde Captain");
    if (!this.Story.QuestProgression(6342)) {
      Core.EnsureAccept(6342);
      Core.HuntMonster("scarsgarde", "Garde Knight", "Knight Slain", 3);
      Core.HuntMonster("scarsgarde", "Garde Watch", "Watch Slain", 3);
      Core.HuntMonster("scarsgarde", "Garde Pikeman", "Pike Slain", 3);
      Core.EnsureComplete(6342);
    }
  }
  Lynaria() {
    if (Core.isCompletedBefore(6353)) {
      return;
    }
    this.Story.PreLoad(this);
    Core.EquipClass(ClassType.Farm);
    this.Story.MapItemQuest(6343, "scarsgarde", 5861);
    if (!this.Story.QuestProgression(6344)) {
      Core.EnsureAccept(6344);
      Core.GetMapItem(5864, 6, "scarsgarde");
      Core.HuntMonster("scarsgarde", "VenomWing", "VenomWing Slain", 6);
      Core.EnsureComplete(6344);
    }
    this.Story.KillQuest(6345, "scarsgarde", "Garde Grif");
    if (!this.Story.QuestProgression(6346)) {
      Core.EnsureAccept(6346);
      Core.GetMapItem(5865, 5, "scarsgarde");
      Core.HuntMonster("scarsgarde", "Tree", "Tree Branch Obtained", 10);
      Core.EnsureComplete(6346);
    }
    if (!this.Story.QuestProgression(6347)) {
      Core.EnsureAccept(6347);
      Core.HuntMonster("scarsgarde", "Garde Watch", "Watch Slain", 5);
      Core.HuntMonster("scarsgarde", "Garde Pikeman", "Pike Slain", 5);
      Core.EnsureComplete(6347);
    }
    if (!this.Story.QuestProgression(6348)) {
      Core.EnsureAccept(6348);
      Core.HuntMonster("scarsgarde", "Garde Watch", "Watch Hood", 1);
      Core.HuntMonster("scarsgarde", "Garde Watch", "Watch Scarf", 1);
      Core.HuntMonster("scarsgarde", "Garde Watch", "Watch Tunic", 1);
      Core.HuntMonster("scarsgarde", "Garde Watch", "Watch Leggings", 1);
      Core.HuntMonster("scarsgarde", "Garde Watch", "Watch Boots", 1);
      Core.HuntMonster("scarsgarde", "Garde Watch", "Watch Dagger", 1);
      Core.HuntMonster("scarsgarde", "Garde Watch", "Watch Badge", 1);
      Core.EnsureComplete(6348);
    }
    if (!this.Story.QuestProgression(6349)) {
      Core.EnsureAccept(6349);
      Core.KillMonster("scarsgarde", "r35", "Left", "Garde Knight", "Passcode A");
      Core.KillMonster("scarsgarde", "r35", "Left", "Garde Knight", "Passcode C");
      Core.KillMonster("scarsgarde", "r35", "Left", "Garde Pikeman", "Passcode B");
      this.Story.MapItemQuest(6349, "scarsgarde", [5866, 5867]);
    }
    this.Story.MapItemQuest(6350, "scarsgarde", 5868, 8);
    this.Story.MapItemQuest(6350, "scarsgarde", 5869);
    if (!this.Story.QuestProgression(6351)) {
      Core.EnsureAccept(6351);
      Core.HuntMonster("scarsgarde", "Garde Knight", "Knight Slain", 10);
      Core.HuntMonster("scarsgarde", "Garde Pikeman", "Pike Slain", 5);
      Core.EnsureComplete(6351);
    }
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(6352, "scarsgarde", "Garde Captain");
    if (!this.Story.QuestProgression(6353)) {
      Core.EnsureAccept(6353);
      Core.HuntMonster("scarsgarde", "Garde Knight", "Knight Slain", 3);
      Core.HuntMonster("scarsgarde", "Garde Watch", "Watch Slain", 3);
      Core.HuntMonster("scarsgarde", "Garde Pikeman", "Pike Slain", 3);
      Core.EnsureComplete(6353);
    }
  }
  SepulchuresRise() {
    if (Core.isCompletedBefore(6408)) {
      return;
    }
    this.Story.PreLoad(this);
    Core.EquipClass(ClassType.Farm);
    this.Story.BuyQuest(6356, "valleyofdoom", 1599, "Valen Gear", 1);
    this.Story.KillQuest(6357, "valleyofdoom", "Shadow Imp");
    this.Story.KillQuest(6358, "valleyofdoom", "Shadow Imp");
    this.Story.MapItemQuest(6359, "valleyofdoom", 5873, 8);
    if (!this.Story.QuestProgression(6360)) {
      Core.EnsureAccept(6360);
      Core.HuntMonster("valleyofdoom", "Shadow Beast", "Shadow Beasts Slain", 8);
      Core.HuntMonster("valleyofdoom", "Shadow Person", "Shadow People Slain", 8);
      Core.EnsureComplete(6360);
    }
    this.Story.KillQuest(6361, "valleyofdoom", "Doom Guardian");
    this.Story.MapItemQuest(6362, "valleyofdoom", 5872);
    if (!this.Story.QuestProgression(6363)) {
      Core.EnsureAccept(6363);
      Core.KillMonster("valleyofdoom", "r7", "Left", "Doom Star", "Doomstar Destroyed");
      Core.KillMonster("valleyofdoom", "r7", "Left", "Doom Scythe", "Doomscythe Destroyed");
      Core.KillMonster("valleyofdoom", "r7", "Left", "Doom Axe", "Doomaxe Destroyed");
      Core.KillMonster("valleyofdoom", "r8", "Left", "Doom Blade", "Doom Blade Destroyed");
      Core.KillMonster("valleyofdoom", "r8", "Left", "Doom Knight Armor", "Doom Knight Armor Destroyed");
      Core.EnsureComplete(6363);
    }
    Core.EquipClass(ClassType.Solo);
    if (!this.Story.QuestProgression(6364)) {
      Core.EnsureAccept(6364);
      Core.HuntMonsterMapID("valleyofdoom", 25, "Doomknight Armor Defeated");
      Core.EnsureComplete(6364);
    }
    this.Story.MapItemQuest(6365, "guardiantower", 5871);
    this.Story.KillQuest(6366, "guardiantower", "Slime");
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(6367, "guardiantower", "Yargol Magebane");
    Core.Logger("Autocompleted");
    Core.EquipClass(ClassType.Farm);
    this.Story.KillQuest(6369, "valleyofdoom", "Shadow Imp");
    this.Story.MapItemQuest(6370, "ebonslate", 5895);
    this.Story.KillQuest(6371, "ebonslate", "Mind Con-Troll");
    this.Story.KillQuest(6372, "ebonslate", "Sp-Eye");
    this.Story.MapItemQuest(6373, "ebonslate", 5896);
    this.Story.KillQuest(6373, "ebonslate", "Ebonslate Guard");
    this.Story.MapItemQuest(6374, "ebonslate", 5897);
    this.Story.KillQuest(6374, "ebonslate", ["Lycan Brute", "Lycan Brute"]);
    this.Story.MapItemQuest(6375, "ebonslate", 5898);
    this.Story.KillQuest(6376, "ebonslate", "Ebonslate Knight");
    this.Story.KillQuest(6377, "ebonslate", "Mind Con-Troll");
    this.Story.MapItemQuest(6378, "ebonslate", 5899);
    this.Story.KillQuest(6379, "ebonslate", "Ebonslate Knight");
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(6380, "ebonslate", "Ebonslate Bruiser");
    if (this.Story.QuestProgression(6381)) {
      Core.EnsureAccept(6381);
      Core.Join("ebonslate", "r11", "Left");
      Bot.Combat.Kill("Dethrix");
      Core.Sleep(10000);
    }
    this.Story.KillQuest(6382, "guardiantowerb", "Slime");
    this.Story.KillQuest(6383, "guardiantowerb", "Slime");
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(6384, "guardiantowerb", "Yargol Magebane");
    Core.EquipClass(ClassType.Farm);
    this.Story.KillQuest(6385, "guardiantowerb", "Slime");
    if (!this.Story.QuestProgression(6386)) {
      Core.EnsureAccept(6386);
      Core.HuntMonster("guardiantowerb", "Guardian Selby", "Guardians Slain", 3);
      Core.HuntMonster("guardiantowerb", "Guardian Garen", "Guardian Garen\u0027s Key", 1);
      Core.EnsureComplete(6386);
    }
    if (!this.Story.QuestProgression(6387)) {
      Core.EnsureAccept(6387);
      Core.HuntMonster("guardiantowerb", "Guardian Garen", "Guardians Slain", 3);
      Core.HuntMonster("guardiantowerb", "Guardian Selby", "Guardian Selby\u0027s Key", 1);
      Core.EnsureComplete(6387);
    }
    if (!this.Story.QuestProgression(6388)) {
      Core.EnsureAccept(6388);
      Core.GetMapItem(5901, 1, "guardiantowerb");
      Core.HuntMonster("guardiantowerb", "Guardian Bolton", "Guardian Bolton Slain", 1);
      Core.EnsureComplete(6388);
    }
    this.Story.KillQuest(6389, "ebondungeon", "Ebonslate Imp");
    this.Story.MapItemQuest(6390, "ebondungeon", 5902);
    this.Story.KillQuest(6391, "ebondungeon", "Ebon Dungeon Guard");
    this.Story.KillQuest(6392, "ebondungeon", "Elite Dungeon Guard");
    this.Story.MapItemQuest(6393, "ebondungeon", [5903, 5904]);
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(6394, "ebondungeon", "Dethrix");
    this.Story.KillQuest(6395, "ebondungeon", "Ebon Dungeon Guard");
    this.Story.KillQuest(6399, "alteonfight", "King Alteon");
    this.Story.MapItemQuest(6400, "alteonfight", 5910);
    Core.EquipClass(ClassType.Farm);
    this.Story.KillQuest(6401, "darkplane", "Shadow Beast");
    this.Story.KillQuest(6402, "darkplane", "Guardian Knight");
    this.Story.KillQuest(6403, "darkplane", "Light Spirit");
    this.Story.KillQuest(6404, "darkplane", "Shadow Beast");
    this.Story.MapItemQuest(6405, "darkplane", 5911);
    this.Story.KillQuest(6406, "darkplane", "Guardian Knight");
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(6407, "darkplane", "Victorious");
    this.Story.KillQuest(6408, "darkplane", "Shadow Beast");
  }
  ShadowfallRise() {
    if (Core.isCompletedBefore(6592)) {
      return;
    }
    this.Story.PreLoad(this);
    Core.EquipClass(ClassType.Farm);
    this.Story.KillQuest(6539, "noxustower", "Slimeskull");
    this.Story.KillQuest(6540, "noxustower", "Doomwood Treeant");
    this.Story.KillQuest(6541, "noxustower", "Sanguine Souleater");
    this.Story.KillQuest(6542, "noxustower", "Lightguard Caster");
    this.Story.KillQuest(6543, "noxustower", "Lightguard Caster");
    if (!this.Story.QuestProgression(6544)) {
      Core.EnsureAccept(6544);
      Core.GetMapItem(6018, 4, "noxustower");
      Core.HuntMonster("noxustower", "Lightguard Caster", "Lightguard Scroll", 4);
      Core.EnsureComplete(6544);
    }
    this.Story.KillQuest(6545, "noxustower", "Lightguard Wolf");
    this.Story.KillQuest(6546, "noxustower", "Lightguard Paladin");
    if (!this.Story.QuestProgression(6547)) {
      Core.EnsureAccept(6547);
      Core.HuntMonster("noxustower", "Slimeskull", "Necrotic Ooze", 3);
      Core.HuntMonster("noxustower", "Lightguard Caster", "Lightguard Armor", 4);
      Core.HuntMonster("noxustower", "Doomwood Treeant", "Arcane Energy", 3);
      Core.EnsureComplete(6547);
    }
    this.Story.MapItemQuest(6548, "noxustower", 6019);
    this.Story.MapItemQuest(6549, "noxustower", 6020);
    this.Story.KillQuest(6550, "noxustower", "General Goldhammer");
    this.Story.KillQuest(6560, "lightguardwar", "Citadel Crusader");
    this.Story.KillQuest(6561, "lightguardwar", "Citadel Crusader");
    this.Story.KillQuest(6562, "lightguardwar", "Citadel Crusader");
    this.Story.KillQuest(6563, "lightguardwar", "Slimeskull");
    this.Story.KillQuest(6564, "lightguardwar", "Lightguard Engine");
    this.Story.KillQuest(6565, "lightguardwar", "Scorching Flame");
    this.Story.KillQuest(6566, "lightguardwar", "Citadel Crusader");
    this.Story.KillQuest(6567, "lightguardwar", "Sigrid Sunshield");
    if (!this.Story.QuestProgression(6581)) {
      Core.EnsureAccept(6581);
      Core.GetMapItem(6098, 8, "lumafortress");
      Core.HuntMonster("lumafortress", "Invasive Shadow", "Shadows Defeated", 8);
      Core.EnsureComplete(6581);
    }
    if (!this.Story.QuestProgression(6582)) {
      Core.EnsureAccept(6582);
      Core.GetMapItem(6099, 7, "lumafortress");
      Core.HuntMonster("lumafortress", "Light Treeant", "Glowmoss", 6);
      Core.EnsureComplete(6582);
    }
    this.Story.KillQuest(6583, "lumafortress", "Light Elemental");
    this.Story.KillQuest(6584, "lumafortress", "Hapless Skeleton");
    this.Story.KillQuest(6585, "lumafortress", "Light Treeant");
    if (!this.Story.QuestProgression(6586)) {
      Core.EnsureAccept(6586);
      Core.GetMapItem(6100, 1, "lumafortress");
      Core.HuntMonster("lumafortress", "Lightwing", "Brilliant Feather", 1);
      Core.EnsureComplete(6586);
    }
    this.Story.MapItemQuest(6587, "lumafortress", 6101);
    this.Story.KillQuest(6588, "lumafortress", "Light Elemental");
    this.Story.KillQuest(6589, "lumafortress", "Living Shadow");
    this.Story.KillQuest(6590, "lumafortress", "Skeleton Minion");
    if (!this.Story.QuestProgression(6591)) {
      Core.EnsureAccept(6591);
      Core.EquipClass(ClassType.Solo);
      Core.KillMonster("lumafortress", "r4", "Left", "Corrupted Luma", "Luma Defeated");
      Core.EnsureComplete(6591);
    }
    this.Story.KillQuest(6592, "lumafortress", "Light Elemental");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreSepulchure();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
