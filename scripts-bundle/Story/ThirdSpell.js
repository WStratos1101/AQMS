// Transpiled by AQMS Roslyn AST Transpiler from Story/ThirdSpell.cs
if (typeof Include === "function") Include("CoreStory.js");

var ThirdSpell = globalThis.ThirdSpell = class ThirdSpell {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Brainz n\u0027 Eggs", "Mana Token I", "Mana Token II", "Mana Token III", "Mana Token IV", "Mana Token V", "Mana Token VI", "Mana Token VI", "Mana Token VII", "Mana Token VIII", "Mana Token IX", "Mana Token X", "Mana Token XI", "Sun Token I", "Sun Token II", "Sun Token III", "Sun Token IV", "Sun Token V", "Sun Token VI", "Sun Token VII", "Sun Token VIII", "Heart of the Sun"] || [])));
    Core.SetOptions();
    this.StoryLine();
    Core.SetOptions(false);
  }
  StoryLine(HoTS = false) {
    const __self = this;
    Core.Logger(`Heart of the Sun Mode Enabled?: ${HoTS}`);
    if (HoTS) {
      this.HeartoftheSun();
    } else {
      if (Core.CheckInventory("Sun Token VIII", false)) {
        Core.Logger("Heart of the Sun Mode: False, \u0022Sun Token VIII\u0022 Owned.");
        return;
      }
      this.Story.LegacyQuestManager(QuestLogic, 4474, 4475, 4476, 4477, 4478, 4479, 4480, 4481, 4482, 4483, 4484, 4485, 4486, 4487, 4488, 4489, 4490, 4491, 4492, 4493);
      function QuestLogic() {
        switch (__self.Story.LegacyQuestID) {
          case 4474:
            Core.HuntMonster("doomwood", "Doomwood Treeant", "Braaaainz", 10);
            break;
          case 4475:
            Core.HuntMonster("thirdspell", "Mana Phoenix", "Mana Plane Monster Defeated", 12);
            break;
          case 4476:
            Core.HuntMonster("thirdspell", "Mana Phoenix", "Proxy Eggs", 8);
            break;
          case 4477:
            Core.GetMapItem(3668, 10, "thirdspell");
            break;
          case 4478:
            Core.HuntMonster("thirdspell", "Mana Phoenix", "Elemental Pathway Cleared", 20);
            break;
          case 4479:
            Core.HuntMonster("thirdspell", "Mana Phoenix", "Green Eye", 5);
            break;
          case 4480:
            Core.GetMapItem(3671, "thirdspell");
            break;
          case 4481:
            Core.GetMapItem(3675, "thirdspell");
            break;
          case 4482:
            Core.HuntMonster("thirdspell", "Mana Phoenix", "Abducted Mana Phoenix");
            break;
          case 4483:
            Core.GetMapItem(3672, "thirdspell");
            break;
          case 4484:
            Core.HuntMonster("thirdspell", "Great Solar Elemental", "Great Solar Elemental Defeated");
            break;
          case 4485:
            Core.HuntMonster("thirdspell", "Mana Phoenix", "Mana Phoenix Egg", 7);
            break;
          case 4486:
            Core.HuntMonster("thirdspell", "Great Solar Elemental", "Great Solar Elemental Defeated Again");
            break;
          case 4487:
            Core.GetMapItem(3673, 3, "thirdspell");
            break;
          case 4488:
            Core.KillMonster("thirdspell", "r12", "Left", "Living Fire", "Sun Monster Ember", 15);
            break;
          case 4489:
            Core.HuntMonster("thirdspell", "Sun Flare", "Sun Flare Defeated", 10);
            Core.KillMonster("thirdspell", "r12", "Left", "Living Fire", "Living Fire Defeated", 5);
            break;
          case 4490:
            Core.GetMapItem(3674, "thirdspell");
            break;
          case 4491:
            Core.AddDrop("Heart of the Sun");
            Core.HuntMonster("thirdspell", "Solar Incarnation ", "Heart of the Sun Received");
            break;
          case 4492:
            Core.GetMapItem(3676, "thirdspell");
            break;
          case 4493:
            __self.HeartoftheSun();
            Core.GetMapItem(3677, "thirdspell");
            break;
        }
      }
    }
  }
  HeartoftheSun() {
    if (Core.CheckInventory("Heart of the Sun")) {
      return;
    }
    Core.AddDrop("Brainz n\u0027 Eggs", "Mana Token I", "Mana Token II", "Mana Token III", "Mana Token IV", "Mana Token V", "Mana Token VI", "Mana Token VI", "Mana Token VII", "Mana Token VIII", "Mana Token IX", "Mana Token X", "Mana Token XI", "Sun Token I", "Sun Token II", "Sun Token III", "Sun Token IV", "Sun Token V", "Sun Token VI", "Heart of the Sun");
    Core.EquipClass(ClassType.Farm);
    if (!Core.CheckInventory("Heart of the Sun")) {
      if (!Core.CheckInventory("Sun Token V")) {
        if (!Core.CheckInventory("Sun Token IV")) {
          if (!Core.CheckInventory("Sun Token III")) {
            if (!Core.CheckInventory("Sun Token II")) {
              if (!Core.CheckInventory("Sun Token I")) {
                if (!Core.CheckInventory("Mana Token XI")) {
                  if (!Core.CheckInventory("Mana Token X")) {
                    if (!Core.CheckInventory("Mana Token IX")) {
                      if (!Core.CheckInventory("Mana Token VIII")) {
                        if (!Core.CheckInventory("Mana Token VII")) {
                          if (!Core.CheckInventory("Mana Token VI")) {
                            if (!Core.CheckInventory("Mana Token V")) {
                              if (!Core.CheckInventory("Mana Token IV")) {
                                if (!Core.CheckInventory("Mana Token III")) {
                                  if (!Core.CheckInventory("Mana Token II")) {
                                    if (!Core.CheckInventory("Mana Token I")) {
                                      if (!Core.CheckInventory("Brainz n\u0027 Eggs")) {
                                        Core.Logger("Token: Brainz n\u0027 Eggs");
                                        Core.EnsureAccept(4474);
                                        Core.HuntMonster("doomwood", "Doomwood Treeant", "Braaaainz", 10);
                                        Core.EnsureComplete(4474);
                                        Bot.Wait.ForPickup("Brainz n\u0027 Eggs");
                                      }
                                      Core.Logger("Token: Mana Token II");
                                      Core.EnsureAccept(4475);
                                      Core.HuntMonster("thirdspell", "Mana Phoenix", "Mana Plane Monster Defeated", 12);
                                      Core.EnsureComplete(4475);
                                      Bot.Wait.ForPickup("Mana Token I");
                                    }
                                    Core.Logger("Token: Mana Token III");
                                    Core.EnsureAccept(4476);
                                    Core.HuntMonster("thirdspell", "Mana Phoenix", "Proxy Eggs", 8);
                                    Core.EnsureComplete(4476);
                                    Bot.Wait.ForPickup("Mana Token II");
                                  }
                                  Core.Logger("Token: Mana Token IV");
                                  Core.EnsureAccept(4477);
                                  Core.GetMapItem(3668, 10, "thirdspell");
                                  Core.EnsureComplete(4477);
                                  Bot.Wait.ForPickup("Mana Token III");
                                }
                                Core.Logger("Token: Mana Token V");
                                Core.EnsureAccept(4478);
                                Core.HuntMonster("thirdspell", "Mana Phoenix", "Elemental Pathway Cleared", 20);
                                Core.EnsureComplete(4478);
                                Bot.Wait.ForPickup("Mana Token IV");
                              }
                              Core.Logger("Token: Mana Token VI");
                              Core.EnsureAccept(4479);
                              Core.HuntMonster("thirdspell", "Mana Phoenix", "Green Eye", 5);
                              Core.EnsureComplete(4479);
                              Bot.Wait.ForPickup("Mana Token V");
                            }
                            Core.Logger("Token: Mana Token VII");
                            Core.EnsureAccept(4480);
                            Core.GetMapItem(3671, "thirdspell");
                            Core.EnsureComplete(4480);
                            Bot.Wait.ForPickup("Mana Token VI");
                          }
                          Core.Logger("Token: Mana Token VIII");
                          Core.EnsureAccept(4481);
                          Core.GetMapItem(3675, "thirdspell");
                          Core.EnsureComplete(4481);
                          Bot.Wait.ForPickup("Mana Token VII");
                        }
                        Core.Logger("Token: Mana Token IX");
                        Core.EnsureAccept(4482);
                        Core.HuntMonster("thirdspell", "Mana Phoenix", "Abducted Mana Phoenix");
                        Core.EnsureComplete(4482);
                        Bot.Wait.ForPickup("Mana Token VIII");
                      }
                      Core.Logger("Token: Mana Token X");
                      Core.EnsureAccept(4483);
                      Core.GetMapItem(3672, "thirdspell");
                      Core.EnsureComplete(4483);
                      Bot.Wait.ForPickup("Mana Token IX");
                    }
                    Core.Logger("Token: Mana Token XI");
                    Core.EnsureAccept(4484);
                    Core.HuntMonster("thirdspell", "Great Solar Elemental", "Great Solar Elemental Defeated");
                    Core.EnsureComplete(4484);
                    Bot.Wait.ForPickup("Mana Token X");
                  }
                  Core.Logger("Token: Sun Token I");
                  Core.EnsureAccept(4485);
                  Core.HuntMonster("thirdspell", "Mana Phoenix", "Mana Phoenix Egg", 7);
                  Core.EnsureComplete(4485);
                  Bot.Wait.ForPickup("Mana Token XI");
                }
                Core.Logger("Token: Sun Token II");
                Core.EnsureAccept(4486);
                Core.HuntMonster("thirdspell", "Great Solar Elemental", "Great Solar Elemental Defeated Again");
                Core.EnsureComplete(4486);
                Bot.Wait.ForPickup("Sun Token I");
              }
              Core.Logger("Token: Sun Token III");
              Core.EnsureAccept(4487);
              Core.GetMapItem(3673, 3, "thirdspell");
              Core.EnsureComplete(4487);
              Bot.Wait.ForPickup("Sun Token II");
            }
            Core.Logger("Token: Sun Token IV");
            Core.EquipClass(ClassType.Solo);
            Core.EnsureAccept(4488);
            Core.KillMonster("thirdspell", "r12", "Left", "Living Fire", "Sun Monster Ember", 15);
            Core.EnsureComplete(4488);
            Bot.Wait.ForPickup("Sun Token III");
          }
          Core.Logger("Token: Sun Token V");
          Core.EnsureAccept(4489);
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("thirdspell", "Sun Flare", "Sun Flare Defeated", 10);
          Core.EquipClass(ClassType.Farm);
          Core.KillMonster("thirdspell", "r12", "Left", "Living Fire", "Living Fire Defeated", 5);
          Core.EnsureComplete(4489);
          Bot.Wait.ForPickup("Sun Token IV");
        }
        Core.Logger("Token: Sun Token VI");
        Core.EnsureAccept(4490);
        Core.GetMapItem(3674, "thirdspell");
        Core.EnsureComplete(4490);
        Bot.Wait.ForPickup("Sun Token V");
      }
      Core.Logger("Token: Heart of the Sun");
      Core.EnsureAccept(4491);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("thirdspell", "Solar Incarnation ", "Heart of the Sun Received");
      Core.EnsureComplete(4491);
      Bot.Wait.ForPickup("Heart of the Sun");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ThirdSpell();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
