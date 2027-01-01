// Transpiled by AQMS Roslyn AST Transpiler from Story/Summer2015AdventureMap/CoreSummer.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var CoreSummer = globalThis.CoreSummer = class CoreSummer {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.RunCore();
  }
  DoAll() {
    this.DreadSpace();
    this.Deadmoor();
    this.Beleen();
    this.Collector();
    this.LivingDungeon();
    this.LunaCove();
    this.CyserosSecret();
  }
  DreadSpace(ReplicatorMerge = false) {
    if (Core.isCompletedBefore(4286)) {
      return;
    }
    this.Story.PreLoad(this);
    Core.Join("dreadspace");
    this.Story.ChainQuest(4263);
    if (!this.Story.QuestProgression(4264)) {
      Core.EnsureAccept(4264);
      Core.KillMonster("dreadspace", "r4", "Left", "*", "Proof of Undead");
      Core.EnsureComplete(4264);
    }
    if (!this.Story.QuestProgression(4265)) {
      Core.EnsureAccept(4265);
      Core.KillMonster("dreadspace", "r4", "Left", "*", "Space Zombie Gun", 10);
      Core.EnsureComplete(4265);
    }
    if (!this.Story.QuestProgression(4266)) {
      Core.EnsureAccept(4266);
      Core.KillMonster("dreadspace", "r4", "Left", "*", "Troopers Interrogated", 5);
      Core.EnsureComplete(4266);
    }
    if (!this.Story.QuestProgression(4267)) {
      Core.EnsureAccept(4267);
      Core.HuntMonster("dreadspace", "Defense Turret", "Defense Turret deactivated", 6);
      Core.HuntMonster("dreadspace", "Vaderix", "Alien defeated", 6);
      Core.EnsureComplete(4267);
    }
    this.Story.KillQuest(4268, "dreadspace", "Cyber Horg");
    if (!this.Story.QuestProgression(4269)) {
      Core.EnsureAccept(4269);
      Core.HuntMonster("dreadspace", "Undead Space Warrior", "Holodeck Force Field", 7);
      Core.HuntMonster("dreadspace", "Undead Star Ranger", "Holodeck EbilCorp AI");
      Core.HuntMonster("dreadspace", "Undead Space Marine", "Holodeck Projector", 7);
      Core.HuntMonster("dreadspace", "Cyber Horg", "Holodeck Power Source");
      Core.EnsureComplete(4269);
    }
    if (!this.Story.QuestProgression(4270)) {
      Core.EnsureAccept(4270);
      Core.HuntMonster("dreadspace", "Dra\u0027gorn", "Bamboo Tube", 1);
      Core.HuntMonster("dreadspace", "Dra\u0027gorn", "Pointed Diamonds", 10);
      Core.HuntMonster("dreadspace", "Dra\u0027gorn", "Black Powder", 10);
      Core.EnsureComplete(4270);
    }
    if (!this.Story.QuestProgression(4271)) {
      Core.EnsureAccept(4271);
      Core.HuntMonster("dreadspace", "Red Trobble", "Red Space Fabric", 6, false, false);
      this.Adv.BuyItem("dreadspace", 1010, "Red Space Crew Shirt");
      Core.EnsureComplete(4271);
    }
    if (!this.Story.QuestProgression(4273)) {
      Core.EnsureAccept(4273);
      Core.HuntMonster("dreadspace", "Holo Gunslinger", "Cowboy defeated", 5, false);
      Core.HuntMonster("dreadspace", "Vaderix", "Alien defeated", 5, false);
      Core.EnsureComplete(4273);
    }
    if (!this.Story.QuestProgression(4272)) {
      Core.EnsureAccept(4272);
      Core.HuntMonster("dreadspace", "Holo Gunslinger", "J6\u0027s Helmet");
      Core.EnsureComplete(4272);
      if (ReplicatorMerge) {
        return;
      }
    }
    this.Story.KillQuest(4274, "dreadspace", "Jack");
    this.Story.KillQuest(4275, "dreadspace", "Old Twilly");
    this.Story.KillQuest(4276, "dreadspace", "Hologram Turret");
    this.Story.MapItemQuest(4277, "dreadspace", 3423, 6);
    this.Story.KillQuest(4278, "dreadspace", "Trobble");
    this.Story.KillQuest(4279, "dreadspace", "Defense Turret");
    this.Story.KillQuest(4280, "dreadspace", "Vaderix");
    this.Story.KillQuest(4281, "dreadspace", "Undead Space Marine");
    this.Story.KillQuest(4282, "dreadspace", "Undead Space Marine");
    if (!this.Story.QuestProgression(4283)) {
      Core.EnsureAccept(4283);
      Core.HuntMonster("dreadspace", "Undead Space Marine", "Undead Space Marine defeated", 3);
      Core.HuntMonster("dreadspace", "Undead Space Warrior", "Undead Space Warrior defeated", 3);
      Core.HuntMonster("dreadspace", "Cyber Horg", "Cyber Horg defeated", 3);
      Core.HuntMonster("dreadspace", "Vaderix", "Vaderix defeated", 7);
      Core.EnsureComplete(4283);
    }
    this.Story.KillQuest(4284, "dreadspace", "Cyber Horg");
    this.Story.KillQuest(4285, "dreadspace", "Dread Space");
    this.Story.KillQuest(4286, "dreadspace", "Cyborg Beast Core");
  }
  Deadmoor() {
    if (Core.isCompletedBefore(4307)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(4296, "deadmoor", 3457);
    this.Story.KillQuest(4297, "deadmoor", "Deadmoor Wraith");
    this.Story.KillQuest(4298, "deadmoor", "Toxic Souleater");
    this.Story.MapItemQuest(4299, "deadmoor", 3448);
    this.Story.KillQuest(4300, "deadmoor", "Nightmare");
    this.Story.MapItemQuest(4301, "deadmoor", 3459);
    this.Story.MapItemQuest(4302, "deadmoor", [3449, 3450, 3451, 3452, 3453, 3454]);
    this.Story.KillQuest(4303, "deadmoor", "Toxic Souleater");
    this.Story.MapItemQuest(4304, "deadmoor", 3455, 7);
    this.Story.KillQuest(4305, "deadmoor", "Geist");
    this.Story.MapItemQuest(4306, "deadmoor", [3458, 3460, 3461, 3462, 3463, 3464, 3465]);
    this.Story.KillQuest(4307, "deadmoor", "Banshee Mallora");
  }
  Beleen(ChaosFuzzyUnlockOnly = false) {
    if (Core.isCompletedBefore(4330)) {
      return;
    }
    Core.AddDrop("Chaos Fuzzies");
    if (!this.Story.QuestProgression(4312)) {
      this.Story.MapItemQuest(4312, "Drearia", 3485);
      Core.KillMonster("drearia", "r6", "Left", "Dark Makai", "Dark Makai Notes");
      Core.KillMonster("drearia", "r6", "Left", "Evil Elemental", "Evil Elemental Notes");
      Core.KillMonster("drearia", "r6", "Left", "Green Rat", "Green Rat Notes");
      Core.EnsureComplete(4312);
    }
    this.Story.KillQuest(4313, "Drearia", "Dark Makai");
    if (!this.Story.QuestProgression(4314)) {
      Core.EnsureAccept(4314);
      Core.GetMapItem(3466, 1, "Drearia");
      Core.HuntMonster("drearia", "Dark Makai", "Front Door Key", 1);
      Core.EnsureComplete(4314);
    }
    if (!this.Story.QuestProgression(4315)) {
      Core.EnsureAccept(4315);
      Core.GetMapItem(3467, 1, "Drearia");
      Core.HuntMonster("drearia", "Green Rat", "Defeated Varmint", 3);
      Core.EnsureComplete(4315);
    }
    this.Story.MapItemQuest(4316, "Drearia", 3468);
    this.Story.MapItemQuest(4317, "SwordHavenPink", 3469);
    if (!this.Story.QuestProgression(4318)) {
      Core.EnsureAccept(4318);
      Core.GetMapItem(3486, 5, "SwordHavenPink");
      Core.HuntMonster("swordhavenpink", "Pink Slime", "Squished Pink Slime", 8);
      Core.EnsureComplete(4318);
    }
    this.Story.KillQuest(4319, "SewerPink", "Pink Rat");
    this.Story.KillQuest(4320, "SewerPink", "Cutie Grumbley");
    if (!this.Story.QuestProgression(4321)) {
      Core.EnsureAccept(4321);
      Core.GetMapItem(3470, 1, "PineWoodPink");
      Core.HuntMonster("pinewoodpink", "Pink Grizzly", "Pink Teddy Bear", 5);
      Core.EnsureComplete(4321);
    }
    if (!this.Story.QuestProgression(4322)) {
      Core.EnsureAccept(4322);
      Core.GetMapItem(3471, 5, "PineWoodPink");
      Core.HuntMonster("pinewoodpink", "Pink Shell Turtle", "Bows", 5);
      Core.EnsureComplete(4322);
    }
    this.Story.KillQuest(4323, "PineWoodPink", "Sparkletooth");
    this.Story.MapItemQuest(4324, "Citadel", 3472);
    if (ChaosFuzzyUnlockOnly) {
      return;
    }
    if (!Core.isCompletedBefore(4325)) {
      Core.EnsureAccept(4325);
      while ((!Bot.ShouldStop() && !Core.CheckInventory("Chaos Fuzzies", 30))) {
        Core.GetMapItem(3481, "Citadel");
      }
      Core.EnsureComplete(4325);
    }
    this.Story.KillQuest(4326, "Pastelia", "Happy Cloud");
    this.Story.KillQuest(4327, "Pastelia", "Cutie Makai");
    this.Story.KillQuest(4328, "Pastelia", "Pink Rat");
    this.Story.MapItemQuest(4329, "Pastelia", 3473);
    this.Story.KillQuest(4330, "Pastelia", "Chaos Queen Beleen");
  }
  Collector() {
    if (Core.isCompletedBefore(1348)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(1293, "Terrarium", 586);
    this.Story.KillQuest(1294, "Terrarium", "Dustbunny of Doom");
    this.Story.MapItemQuest(1295, "Terrarium", 587, 10);
    this.Story.MapItemQuest(1296, "Terrarium", 588, 12);
    this.Story.KillQuest(1297, "Terrarium", "Death on Wings");
    this.Story.MapItemQuest(1298, "Terrarium", [589, 590, 591, 592, 593]);
    this.Story.MapItemQuest(1299, "Terrarium", [593, 594, 595, 596, 604]);
    this.Story.KillQuest(1300, "Terrarium", "Death on Wings");
    if (!this.Story.QuestProgression(1308)) {
      Core.EnsureAccept(1308);
      Core.HuntMonster("terrarium", "Doppleganger Of Fred", "Doppelganger Demolished!", 1);
      Core.HuntMonster("terrarium", "Doppleganger of Will", "Doppelganger Destroyed!", 1);
      Core.EnsureComplete(1308);
    }
    this.Story.MapItemQuest(1309, "Terrarium", 604);
    this.Story.KillQuest(1339, "prehistoric", "Gigantosaurus");
    this.Story.MapItemQuest(1340, "prehistoric", 630, 11);
    this.Story.KillQuest(1341, "prehistoric", "Gigantosaurus");
    this.Story.MapItemQuest(1342, "prehistoric", 631, 4);
    this.Story.KillQuest(1343, "prehistoric", "Mother TerrorDOOMKill");
    this.Story.KillQuest(1344, "Future", "Alien Dino");
    this.Story.MapItemQuest(1345, "Future", 632, 2);
    this.Story.MapItemQuest(1346, "Future", 633, 7);
    if (!this.Story.QuestProgression(1347)) {
      Core.EnsureAccept(1347);
      Core.HuntMonster("Future", "Red-Eyed Alien", "Small Fragment Acquired", 5);
      Core.HuntMonster("Future", "Red-Eyed Alien", "Medium Piece Acquired", 5);
      Core.EnsureComplete(1347);
    }
    if (!this.Story.QuestProgression(1348)) {
      Core.EnsureAccept(1348);
      Core.HuntMonster("Future", "The Collector", "Collector Vanquished");
      Core.EnsureComplete(1348);
    }
  }
  LivingDungeon() {
    if (Core.isCompletedBefore(4384)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.ChainQuest(4348);
    this.Story.KillQuest(4349, "livingdungeon", "Root of Evil");
    this.Story.KillQuest(4350, "livingdungeon", "Seed Spitter");
    if (!this.Story.QuestProgression(4351)) {
      Core.EnsureAccept(4351);
      Core.HuntMonster("livingdungeon", "Evil Plant Horror", "It\u0027s a CLUE!", 10);
      Core.EnsureComplete(4351);
    }
    this.Story.KillQuest(4352, "livingdungeon", "Weeping Widowmaker");
    this.Story.KillQuest(4353, "livingdungeon", "Chia Warrior");
    if (!this.Story.QuestProgression(4354)) {
      Core.EnsureAccept(4354);
      Core.HuntMonster("livingdungeon", "Titan Decay", "Titan Decay defeated", 5);
      Core.HuntMonster("livingdungeon", "Seed Spitter", "Seed Spitter de-seeded", 5);
      Core.HuntMonster("livingdungeon", "Evil Plant Horror", "Evil Plant Horror defeated", 5);
      Core.EnsureComplete(4354);
    }
    this.Story.KillQuest(4355, "livingdungeon", "Evil Tree Faerie");
    this.Story.KillQuest(4356, "livingdungeon", "Vulchurion");
    if (!this.Story.QuestProgression(4357)) {
      Core.EnsureAccept(4357);
      Core.HuntMonster("livingdungeon", "Evil Plant Horror", "Magic Tree Bark", 10);
      Core.EnsureComplete(4357);
    }
    if (!this.Story.QuestProgression(4358)) {
      Core.EnsureAccept(4358);
      Core.HuntMonster("livingdungeon", "Evil Plant Horror", "Titan\u0027s Heart", 1);
      Core.EnsureComplete(4358);
    }
    this.Story.KillQuest(4359, "livingdungeon", "Drayko");
    if (!this.Story.QuestProgression(4360)) {
      Core.EnsureAccept(4360);
      Core.HuntMonster("livingdungeon", "Evil Plant Horror", "Monsters defeated", 15);
      Core.EnsureComplete(4360);
    }
    if (!this.Story.QuestProgression(4361)) {
      Core.EnsureAccept(4361);
      Core.HuntMonster("livingdungeon", "Evil Plant Horror", "Tree Titan Brain Chunk", 10);
      Core.EnsureComplete(4361);
    }
    this.Story.KillQuest(4362, "treetitanbattle", "Dakka the Dire Dragon");
    this.Story.KillQuest(4363, "livingdungeon", "Lil\u0027 Poot");
    this.Story.KillQuest(4364, "livingdungeon", "Epic Drop");
    Core.AddDrop("Wooden Ring", "Salad!", "Weeping Widowmaker Bone", "Chia in a pot!", "Fairy Phone", "Vulchurion Quill", "Drayko\u0027s Medallion", "Giant Dakka Fang");
    if (!Core.CheckInventory("Drayko\u0027s Medallion")) {
      Core.Logger("Drayko\u0027s Medallion not found, finding it for you");
      Core.EnsureAccept(4383);
      if (!Core.CheckInventory("Vulchurion Quill")) {
        Core.Logger("Vulchurion Quill not found, finding it for you");
        Core.EnsureAccept(4382);
        if (!Core.CheckInventory("Fairy Phone")) {
          Core.Logger("Fairy Phone not found, finding it for you");
          Core.EnsureAccept(4381);
          if (!Core.CheckInventory("Chia in a pot!")) {
            Core.Logger("Chia in a pot! not found, finding it for you");
            Core.EnsureAccept(4380);
            if (!Core.CheckInventory("Weeping Widowmaker Bone")) {
              Core.Logger("Weeping Widowmaker Bone not found, finding it for you");
              Core.EnsureAccept(4379);
              if (!Core.CheckInventory("Salad!")) {
                Core.Logger("Salad! not found, finding it for you");
                Core.EnsureAccept(4378);
                if (!Core.CheckInventory("Wooden Ring")) {
                  Core.Logger("Wooden Ring not found, finding it for you");
                  Core.EnsureAccept(4377);
                  Core.HuntMonster("livingdungeon", "Root of Evil", "Wooden Ring Piece", 5);
                  Core.EnsureComplete(4377);
                  Bot.Wait.ForPickup("Wooden Ring");
                  Core.Sleep(1000);
                }
                Core.HuntMonster("livingdungeon", "Evil Plant Horror", "Evil Plant Horror Leaf", 6);
                Core.EnsureComplete(4378);
                Bot.Wait.ForPickup("Salad!");
                Core.Sleep(1000);
              }
              Core.HuntMonster("livingdungeon", "Weeping Widowmaker", "Widowmaker deboned", 5);
              Core.EnsureComplete(4379);
              Bot.Wait.ForPickup("Weeping Widowmaker Bone");
              Core.Sleep(1000);
            }
            Core.HuntMonster("livingdungeon", "Chia Warrior", "Chia Warrior defeated", 3);
            Core.EnsureComplete(4380);
            Bot.Wait.ForPickup("Chia in a pot!");
            Core.Sleep(1000);
          }
          Core.HuntMonster("livingdungeon", "Evil Tree Faerie", "Fairy Purse", 5);
          Core.EnsureComplete(4381);
          Bot.Wait.ForPickup("Fairy Phone");
          Core.Sleep(1000);
        }
        Core.HuntMonster("livingdungeon", "Vulchurion", "Vulchurion Feather", 3);
        Core.EnsureComplete(4382);
        Bot.Wait.ForPickup("Vulchurion Quill");
        Core.Sleep(1000);
      }
      Core.HuntMonster("livingdungeon", "Drayko", "Drayko Defeated... again");
      Core.EnsureComplete(4383);
      Bot.Wait.ForPickup("Drarko\u0027s Medalion");
      Core.Sleep(1000);
    }
    if (!this.Story.QuestProgression(4384)) {
      Core.Logger("Giant Dakka Fang not found, finding it for you");
      Core.EnsureAccept(4384);
      Core.HuntMonster("treetitanbattle", "Dakka the Dire Dragon", "Dakka Defeated... again");
      Core.EnsureComplete(4384);
    }
  }
  LunaCove() {
    if (Core.CheckInventory("Your Moonstone")) {
      return;
    }
    Core.AddDrop("Ritual Items", "Stale Chips", "Air Pump", "Shiny Stone", "Were Hair", "For the Horde!", "Werewolf Discovery", "Stolen Lycanstone", "Gravefang\u0027s Elixir", "Dis-Lycan this", "Your Moonstone");
    if (!Core.CheckInventory("Your Moonstone")) {
      if (!Core.CheckInventory("Dis-Lycan this")) {
        if (!Core.CheckInventory("Gravefang\u0027s Elixir")) {
          if (!Core.CheckInventory("Stolen Lycanstone")) {
            if (!Core.CheckInventory("Werewolf Discovery")) {
              if (!Core.CheckInventory("For the Horde!")) {
                if (!Core.CheckInventory("Were Hair")) {
                  if (!Core.CheckInventory("Shiny Stone")) {
                    if (!Core.CheckInventory("Air Pump")) {
                      if (!Core.CheckInventory("Stale Chips")) {
                        if (!Core.CheckInventory("Ritual Items")) {
                          Core.EnsureAccept(4389);
                          Core.HuntMonster("lunacove", "Cove Warrior", "Ritual Materials", 15);
                          Core.HuntMonster("lunacove", "Plessie", "Plessie Fang Tooth");
                          Core.HuntMonster("lunacove", "Island Girl", "Candle", 5);
                          Core.EnsureComplete(4389);
                          Bot.Wait.ForPickup("Ritual Items");
                        }
                        Core.EnsureAccept(4390);
                        Core.GetMapItem(3533, 10, "lunacove");
                        Core.HuntMonster("lunacove", "Cove Fisher", "Bag of Chips");
                        Core.EnsureComplete(4390);
                        Bot.Wait.ForPickup("Stale Chips");
                      }
                      Core.EnsureAccept(4391);
                      Core.HuntMonster("lunacove", "Lunar Villager", "Chips", 3);
                      Core.EnsureComplete(4391);
                      Bot.Wait.ForPickup("Air Pump");
                    }
                    Core.EnsureAccept(4392);
                    Core.HuntMonster("lunacove", "Lunar Villager", "Villager Chastised", 10);
                    Core.HuntMonster("lunacove", "Beach Ball", "Deflated Beach Balls", 5);
                    Core.EnsureComplete(4392);
                    Bot.Wait.ForPickup("Shiny Stone");
                  }
                  Core.EnsureAccept(4393);
                  Core.HuntMonster("lunacove", "Coral Merdraconian", "Coral Branch", 3);
                  Core.HuntMonster("lunacove", "Plessie", "Plessie Scale", 2);
                  Core.EnsureComplete(4393);
                  Bot.Wait.ForPickup("Were Hair");
                }
                Core.EnsureAccept(4395);
                Core.GetMapItem(3534, 7, "lunacove");
                Core.EnsureComplete(4395);
                Bot.Wait.ForPickup("For the Horde!");
              }
              Core.EnsureAccept(4394);
              Core.HuntMonster("lunacove", "Horde Knight", "Horde Knight Defeated", 7);
              Core.HuntMonster("lunacove", "Horde Lycan", "Horde Lycan Defeated", 8);
              Core.EnsureComplete(4394);
              Bot.Wait.ForPickup("Werewolf Discovery");
            }
            Core.EnsureAccept(4396);
            Core.HuntMonster("lunacove", "Horde Knight", "Lycanstone");
            Core.EnsureComplete(4396);
            Bot.Wait.ForPickup("Stolen Lycanstone");
          }
          Core.EnsureAccept(4397);
          Core.HuntMonster("lunacove", "Gravefang", "Gravefang Defeated");
          Core.EnsureComplete(4397);
          Bot.Wait.ForPickup("Gravefang\u0027s Elixir");
        }
        Core.EnsureAccept(4398);
        Core.HuntMonster("lunacove", "Beach Werewolf", "Beach Werewolf Defeated", 6);
        Core.HuntMonster("lunacove", "Lunar Lycan", "Lunar Lycan Subdued", 6);
        Core.EnsureComplete(4398);
        Bot.Wait.ForPickup("Dis-Lycan this");
      }
      Core.EnsureAccept(4399);
      Core.HuntMonster("lunacove", "Moonrock", "Moon Rock Smashed");
      Core.EnsureComplete(4399);
      Bot.Wait.ForPickup("Your Moonstone");
    }
  }
  CyserosSecret() {
    if (Core.isCompletedBefore(4375)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(4365, "goose", "Queen\u0027s Sage");
    this.Story.KillQuest(4366, "goose", "Chris P. Bacon");
    this.Story.KillQuest(4367, "goose", "Queen\u0027s Sage");
    this.Story.KillQuest(4368, "goose", "Sock Gorilla");
    this.Story.KillQuest(4369, "goose", "Can of Paint");
    this.Story.KillQuest(4370, "goose", "Queen\u0027s ArchSage");
    this.Story.MapItemQuest(4371, "goose", 3562);
    this.Story.MapItemQuest(4372, "goose", 3561, 8);
    this.Story.KillQuest(4373, "goose", "Queen\u0027s Sage");
    this.Story.KillQuest(4374, "goose", "Can of Paint");
    this.Story.KillQuest(4375, "goose", "Ancient Goose");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreSummer();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
