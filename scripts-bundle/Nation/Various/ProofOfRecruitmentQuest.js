// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/ProofOfRecruitmentQuest.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("CoreStory.js");

var ProofOFRecruitmentQuest = globalThis.ProofOFRecruitmentQuest = class ProofOFRecruitmentQuest {
  constructor() {
    this.RequiredItems = ["ArchToken I", "ArchToken II", "Portal Key", "ArchToken III", "ArchToken IV", "ArchToken V", "ArchToken VI", "ArchToken VII", "ArchToken VIII", "ArchToken IX", "ArchToken X", "ArchToken XI"];
    this.Rewards = ["Tainted Gem", "Dark Crystal Shard", "Diamond of Nulgath", "Gem of Nulgath", "Unidentified 13"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    (Core.BankingBlackList.push(...(this.RequiredItems || [])));
    this.CompleteQuests();
    Core.SetOptions(false);
  }
  CompleteQuests() {
    this.LegacyQuest();
    Core.AddDrop(this.RequiredItems);
    Core.AddDrop(this.Rewards);
    for (let i = 0; (i < this.Rewards.length); i++) {
      if (Bot.Inventory.IsMaxStack(this.Rewards[i])) {
        Core.Logger(`${this.Rewards[i]} is max stack Checking next item in the "Proof of Recruitment" Quest's Rewards`);
      } else {
        Core.Logger(`farming ${this.Rewards[i]} till max stack from  "Proof of Recruitment Quest"`);
        if (!Core.CheckInventory("ArchToken XI")) {
          if (!Core.CheckInventory("ArchToken X")) {
            if (!Core.CheckInventory("ArchToken IX")) {
              if (!Core.CheckInventory("ArchToken VIII")) {
                if (!Core.CheckInventory("ArchToken VII")) {
                  if (!Core.CheckInventory("ArchToken VI")) {
                    if (!Core.CheckInventory("ArchToken V")) {
                      if (!Core.CheckInventory("ArchToken IV")) {
                        if (!Core.CheckInventory("ArchToken III")) {
                          if (!Core.CheckInventory("ArchToken II")) {
                            if (!Core.CheckInventory("ArchToken I")) {
                              Core.EnsureAccept(4751);
                              Core.HuntMonster("ArchPortal", "Skull Warrior", "Monsters Slain", 8);
                              Core.EnsureComplete(4751);
                            }
                            Core.EnsureAccept(4752);
                            if (!Core.CheckInventory("Doomwood Token", 5)) {
                              Core.Logger(`Can't Finish The quest as it requires "Doomwood Token x5 [temp item]"  which can only be obtained from DoomWood PVP Arena`, true, true);
                            }
                            Core.EnsureComplete(4752);
                          }
                          Core.EnsureAccept(4753);
                          this.Farm.BludrutBrawlBoss(30);
                          Core.EnsureComplete(4753);
                        }
                        Core.EnsureAccept(4754);
                        Core.HuntMonster("ArchPortal", "Legion Spy", "Defeated Legion Spies", 8);
                        Core.EnsureComplete(4754);
                      }
                      Core.EnsureAccept(4755);
                      Core.HuntMonster("citadel", "Death\u0027s Head", "Death\u0027s Head Head");
                      Core.HuntMonster("EvilWarDage ", "Infernalfiend", "Infernal Fiend Head");
                      Core.HuntMonster("EvilWarNul", "Nulgath\u0027s Redemption", "Nulgath\u0027s Redemption Head");
                      Core.EnsureComplete(4755);
                    }
                    Core.EnsureAccept(4756);
                    Core.HuntMonster("EvilWarNul", "Blade Master", "Blade Master\u0027s Blood");
                    Core.HuntMonster("EvilWarNul", "Undead Legend", "Legion\u0027s Crown");
                    Core.HuntMonster("EvilWarNul", "Laken", "Saber of the Traveler");
                    Core.EnsureComplete(4756);
                  }
                  Core.EnsureAccept(4757);
                  Core.GetMapItem(4178, 8, "ArchPortal");
                  Core.HuntMonster("Void", "Void Elemental", "Void Energy", 8);
                  Core.EnsureComplete(4757);
                }
                Core.EnsureAccept(4758);
                Core.HuntMonster("ArchPortal", "Skull Warrior", "Dusty Bone Marrow", 5);
                Core.HuntMonster("ArchPortal", "Legion Guard", "Mummified Gray Matter", 5);
                Core.EnsureComplete(4758);
              }
              Core.EnsureAccept(4759);
              Core.GetMapItem(4179, 12, "ArchPortal");
              Core.HuntMonster("ArchPortal", "Skull Warrior", "Legion Skull");
              Core.EnsureComplete(4759);
            }
            Core.EnsureAccept(4760);
            Core.HuntMonster("ArchPortal", "Legion Guard", "Undead Guards Souls", 8);
            Core.HuntMonster("ArchPortal", "Skull Warrior", "Skull Warriors Souls", 10);
            Core.HuntMonster("ArchPortal", "Legion Spy", "Hidden Legion Spy Souls", 6);
            Core.HuntMonster("citadel", "Death\u0027s Head", "Soul of the Death\u0027s Head");
            Core.EnsureComplete(4760);
          }
          Core.EnsureAccept(4761);
          Core.HuntMonster("ArchPortal", "High Legion Inquisitor", "High Legion Inquisitor Defeated");
          Core.EnsureComplete(4761);
        }
        while (!Bot.Inventory.IsMaxStack(this.Rewards[i])) {
          Core.EnsureAccept(4785);
          Core.KillMonster("shadowblast", "r13", "Left", "*", "Fiend Seal", 15, false);
          this.Nation.EmblemofNulgath(1);
          Core.HuntMonster("ArchPortal", "Skull Warrior", "Defeat the TR8T0R", 15);
          Core.EnsureComplete(4785);
        }
      }
    }
  }
  LegacyQuest() {
    const __self = this;
    this.Story.LegacyQuestManager(QuestLogic, Core.FromTo(4751, 4761));
    function QuestLogic() {
      switch (__self.Story.LegacyQuestID) {
        case 4751:
          Core.EnsureAccept(4751);
          Core.HuntMonster("ArchPortal", "Skull Warrior", "Monsters Slain", 8);
          Core.EnsureComplete(4751);
          Bot.Wait.ForPickup("ArchToken I");
          break;
        case 4752:
          Core.EnsureAccept(4752);
          if (!Core.CheckInventory("Doomwood Token", 5)) {
            Core.Logger(`Can't finish the quest as it requires 'Doomwood Token x5 [temp item]', which can only be obtained from DoomWood PVP Arena`, true, true);
          }
          Core.EnsureComplete(4752);
          Bot.Wait.ForPickup("ArchToken II");
          break;
        case 4753:
          Core.EnsureAccept(4753);
          __self.Farm.BludrutBrawlBoss(30);
          Core.EnsureComplete(4753);
          Bot.Wait.ForPickup("ArchToken III");
          break;
        case 4754:
          Core.EnsureAccept(4754);
          Core.HuntMonster("ArchPortal", "Legion Spy", "Defeated Legion Spies", 8);
          Core.EnsureComplete(4754);
          Bot.Wait.ForPickup("ArchToken IV");
          break;
        case 4755:
          Core.EnsureAccept(4755);
          Core.HuntMonster("citadel", "Death\u0027s Head", "Death\u0027s Head Head");
          Core.HuntMonster("EvilWarDage", "Infernalfiend", "Infernal Fiend Head");
          Core.HuntMonster("EvilWarNul", "Nulgath\u0027s Redemption", "Nulgath\u0027s Redemption Head");
          Core.EnsureComplete(4755);
          Bot.Wait.ForPickup("ArchToken V");
          break;
        case 4756:
          Core.EnsureAccept(4756);
          Core.HuntMonster("EvilWarNul", "Blade Master", "Blade Master\u0027s Blood");
          Core.HuntMonster("EvilWarNul", "Undead Legend", "Legion\u0027s Crown");
          Core.HuntMonster("EvilWarNul", "Laken", "Saber of the Traveler");
          Core.EnsureComplete(4756);
          Bot.Wait.ForPickup("ArchToken VI");
          break;
        case 4757:
          Core.EnsureAccept(4757);
          Core.GetMapItem(4178, 8, "ArchPortal");
          Core.HuntMonster("Void", "Void Elemental", "Void Energy", 8);
          Core.EnsureComplete(4757);
          Bot.Wait.ForPickup("ArchToken VII");
          break;
        case 4758:
          Core.EnsureAccept(4758);
          Core.HuntMonster("ArchPortal", "Skull Warrior", "Dusty Bone Marrow", 5);
          Core.HuntMonster("ArchPortal", "Legion Guard", "Mummified Gray Matter", 5);
          Core.EnsureComplete(4758);
          Bot.Wait.ForPickup("ArchToken VIII");
          break;
        case 4759:
          Core.EnsureAccept(4759);
          Core.GetMapItem(4179, 12, "ArchPortal");
          Core.HuntMonster("ArchPortal", "Skull Warrior", "Legion Skull");
          Core.EnsureComplete(4759);
          Bot.Wait.ForPickup("ArchToken IX");
          break;
        case 4760:
          Core.EnsureAccept(4760);
          Core.HuntMonster("ArchPortal", "Legion Guard", "Undead Guards Souls", 8);
          Core.HuntMonster("ArchPortal", "Skull Warrior", "Skull Warriors Souls", 10);
          Core.HuntMonster("ArchPortal", "Legion Spy", "Hidden Legion Spy Souls", 6);
          Core.HuntMonster("citadel", "Death\u0027s Head", "Soul of the Death\u0027s Head");
          Core.EnsureComplete(4760);
          Bot.Wait.ForPickup("ArchToken X");
          break;
        case 4761:
          Core.EnsureAccept(4761);
          Core.HuntMonster("ArchPortal", "High Legion Inquisitor", "High Legion Inquisitor Defeated");
          Core.EnsureComplete(4761);
          Bot.Wait.ForPickup("ArchToken XI");
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ProofOFRecruitmentQuest();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
