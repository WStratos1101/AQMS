// Transpiled by AQMS Roslyn AST Transpiler from Story/MemetsRealm/CoreMemet.cs
if (typeof Include === "function") Include("CoreStory.js");

var MemetsRealm = globalThis.MemetsRealm = class MemetsRealm {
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
    this.BeachParty();
    this.FreakiTiki();
    this.MoonLab();
    this.Spookeasy();
    this.DreamMaster();
    this.NightmareMem();
    this.ZorbasPalace();
    this.ByroDax();
  }
  BeachParty() {
    if (Core.isCompletedBefore(7009)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(7000, "beachparty", "Solar Elemental");
    this.Story.KillQuest(7001, "beachparty", "Boiling Elemental");
    if (!this.Story.QuestProgression(7002)) {
      Core.EnsureAccept(7002);
      Core.GetMapItem(6563, 7, "beachparty");
      Core.HuntMonster("beachparty", "Water Elemental", "Refreshing Water", 7);
      Core.EnsureComplete(7002);
    }
    if (!this.Story.QuestProgression(7003)) {
      Core.EnsureAccept(7003);
      Core.GetMapItem(6564, 8, "beachparty");
      Core.HuntMonster("beachparty", "Sun Flare", "Sun Flare Slain", 8);
      Core.EnsureComplete(7003);
    }
    this.Story.KillQuest(7004, "beachparty", "Solar Elemental");
    this.Story.KillQuest(7005, "beachparty", "Frozen Water");
    this.Story.KillQuest(7006, "beachparty", "Palm Treeant");
    this.Story.MapItemQuest(7007, "beachparty", 6565, 8);
    if (!this.Story.QuestProgression(7008)) {
      Core.EnsureAccept(7008);
      Core.GetMapItem(6566, 8, "beachparty");
      Core.HuntMonster("beachparty", "Frozen Water", "Elemental Ice Chunks", 8);
      Core.EnsureComplete(7008);
    }
    this.Story.KillQuest(7009, "beachparty", "Steaming Dragon");
  }
  FreakiTiki() {
    if (Core.isCompletedBefore(5571)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(5558, "yulgar", 5034);
    this.Story.KillQuest(5559, "thespan", "Minx Fairy");
    this.Story.MapItemQuest(5560, "freakitiki", 5038);
    if (!this.Story.QuestProgression(5561)) {
      Core.EnsureAccept(5561);
      Core.GetMapItem(5035, 5, "freakitiki");
      Core.HuntMonster("freakitiki", "Spineapple", "Crushed Spineapple", 6);
      Core.HuntMonster("freakitiki", "Palm Treeant", "Coconut Milk", 3);
      Core.EnsureComplete(5561);
    }
    if (!this.Story.QuestProgression(5562)) {
      Core.EnsureAccept(5562);
      Core.HuntMonster("pirates", "Undead Pirate", "Bone Powder", 5);
      Core.HuntMonster("pirates", "Undead Pirate", "Pirate Spice", 5);
      Core.EnsureComplete(5562);
    }
    this.Story.MapItemQuest(5563, "freakitiki", 5039);
    if (!this.Story.QuestProgression(5564)) {
      Core.EnsureAccept(5564);
      Core.GetMapItem(5036, 5, "freakitiki");
      Core.HuntMonster("freakitiki", "Tiki Sneak", "Tiki Sneak Venom", 3);
      Core.HuntMonster("freakitiki", "Palm Treeant", "Bananas", 6);
      Core.EnsureComplete(5564);
    }
    this.Story.KillQuest(5565, "fotia", "Fotia Spirit");
    this.Story.MapItemQuest(5566, "freakitiki", 5040);
    if (!this.Story.QuestProgression(5567)) {
      Core.EnsureAccept(5567);
      Core.HuntMonster("freakitiki", "Sneak Venom", "Sneak Venom Gathered", 3);
      Core.HuntMonster("freakitiki", "Sugar Imp", "Sugar Imp Slain", 3);
      Core.HuntMonster("freakitiki", "Spicy Heat", "Spicy Heat Slain", 3);
      Core.EnsureComplete(5567);
    }
    this.Story.MapItemQuest(5568, "freakitiki", 5037);
    if (!this.Story.QuestProgression(5569)) {
      Core.EnsureAccept(5569);
      Core.HuntMonsterMapID("freakitiki", 22, "Subdue Memehano");
      Core.EnsureComplete(5569);
      Core.Logger("Completed Quest: [5569] - \u0022Tire Him Out!\u0022");
    }
    if (!this.Story.QuestProgression(5570)) {
      Core.EnsureAccept(5570);
      Core.HuntMonsterMapID("freakitiki", 22, "Subdue Memehano");
      Core.EnsureComplete(5570);
      Core.Logger("Completed Quest: [5570] - \u0022Chase Him Down!\u0022");
    }
    if (!this.Story.QuestProgression(5571)) {
      Core.EnsureAccept(5571);
      Core.HuntMonsterMapID("freakitiki", 32, "Subdue Memehano");
      Core.EnsureComplete(5571);
      Core.Logger("Completed Quest: [5571] - \u0022Get Him CALM!\u0022");
    }
  }
  MoonLab() {
    if (Core.isCompletedBefore(6103)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(6091, "moonlab", 5523);
    this.Story.MapItemQuest(6092, "moonlab", 5524);
    this.Story.KillQuest(6093, "moonlab", "Infected Rodent");
    if (!this.Story.QuestProgression(6094)) {
      Core.EnsureAccept(6094);
      Core.GetMapItem(5527, 5, "moonlab");
      Core.HuntMonster("moonlab", "Chlorine Trifluoride", "Chlorine Trifluoride", 1);
      Core.EnsureComplete(6094);
    }
    if (!this.Story.QuestProgression(6095)) {
      Core.EnsureAccept(6095);
      Core.GetMapItem(5525, 8, "moonlab");
      Core.GetMapItem(5526, 1, "moonlab");
      Core.HuntMonster("moonlab", "Slime Mold", "Burn the Wandering Slime Molds", 8);
      Core.EnsureComplete(6095);
    }
    if (!this.Story.QuestProgression(6096)) {
      Core.EnsureAccept(6096);
      Core.GetMapItem(5528, 8, "moonlab");
      Core.HuntMonster("moonlab", "Engorged Slime Mold", "Cage Key", 8);
      Core.EnsureComplete(6096);
    }
    this.Story.KillQuest(6097, "moonlab", "Infected Cat");
    this.Story.MapItemQuest(6098, "moonlab", [5529, 5530]);
    if (!this.Story.QuestProgression(6099)) {
      Core.EnsureAccept(6099);
      Core.GetMapItem(5531, 3, "moonlab");
      Core.HuntMonster("moonlab", "Mutated Slime Mold", "Mutated Slime Mold Destroyed", 6);
      Core.EnsureComplete(6099);
    }
    if (!this.Story.QuestProgression(6100)) {
      Core.EnsureAccept(6100);
      Core.HuntMonster("moonlab", "Infected Scientist", "Infected Scientist Slain", 5);
      Core.HuntMonster("moonlab", "Infected Scientist", "Storage Room Key", 1);
      Core.EnsureComplete(6100);
    }
    this.Story.MapItemQuest(6101, "moonlab", [5532, 5533]);
    this.Story.KillQuest(6102, "moonlab", "Escaped Experiment");
    this.Story.KillQuest(6103, "moonlab", "Nightmare Zorbak");
  }
  Spookeasy() {
    if (Core.isCompletedBefore(6661)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(6656, "spookeasy", "Happy Cloud");
    this.Story.KillQuest(6657, "spookeasy", "Happy Balloon");
    this.Story.KillQuest(6658, "spookeasy", "Nightmare Goo");
    this.Story.KillQuest(6659, "spookeasy", "Nightmare Shade");
    if (!this.Story.QuestProgression(6660)) {
      Core.EnsureAccept(6660);
      Core.KillMonster("spookeasy", "r6", "Left", "*", "Dream Dust", 8);
      Core.EnsureComplete(6660);
    }
    this.Story.KillQuest(6661, "spookeasy", "Nightmare Goo");
  }
  DreamMaster() {
    if (Core.isCompletedBefore(6668)) {
      return;
    }
    this.Spookeasy();
    this.Story.PreLoad(this);
    this.Story.KillQuest(6662, "dreammaster", "Prison Wall");
    if (!this.Story.QuestProgression(6663)) {
      Core.EnsureAccept(6663);
      Core.GetMapItem(6176, 1, "dreammaster");
      Core.HuntMonster("dreammaster", "Guard Llama", "Guards Defeated", 3);
      Core.EnsureComplete(6663);
    }
    this.Story.KillQuest(6664, "dreammaster", "Sparkle Guard");
    this.Story.KillQuest(6665, "dreammaster", "Guard Llama");
    this.Story.KillQuest(6666, "dreammaster", "Sparkle Guard");
    this.Story.MapItemQuest(6667, "dreammaster", [6177, 6178]);
    this.Story.KillQuest(6668, "dreammaster", "Calico Cobby");
  }
  NightmareMem() {
    if (Core.isCompletedBefore(4157)) {
      return;
    }
    if (!Core.IsMember) {
      Core.Logger("You need to be a member for complete the /nightmare questline.");
      return;
    }
    this.Story.PreLoad(this);
    this.Story.KillQuest(4143, "Nightmare", "Bobble Clown");
    this.Story.KillQuest(4144, "Nightmare", "Crazy Clown");
    this.Story.KillQuest(4145, "Nightmare", "Castle Spider");
    if (!this.Story.QuestProgression(4146)) {
      Core.EnsureAccept(4146);
      Core.HuntMonster("nightmare", "Wrasp", "Grappling Hook");
      Core.HuntMonster("nightmare", "Sneak", "Rope");
      Core.EnsureComplete(4146);
    }
    this.Story.MapItemQuest(4147, "Nightmare", 3262);
    this.Story.KillQuest(4148, "Nightmare", "Germs");
    this.Story.KillQuest(4149, "Nightmare", "Needle");
    this.Story.KillQuest(4150, "Nightmare", "Broken Toy");
    if (!this.Story.QuestProgression(4151)) {
      Core.EnsureAccept(4151);
      Core.HuntMonster("nightmare", "Unearthed Skeleton", "Skeleton Deboned", 8);
      Core.HuntMonster("nightmare", "Rotfeeder Worm", "Rotfeeder squished", 4);
      Core.EnsureComplete(4151);
    }
    this.Story.KillQuest(4152, "Nightmare", "Fire Imp");
    this.Story.KillQuest(4153, "Nightmare", "Flame Elemental");
    if (!this.Story.QuestProgression(4154)) {
      Core.EnsureAccept(4154);
      Core.HuntMonster("nightmare", "Anglerfish", "Anglerfish Defeated", 6);
      Core.HuntMonster("nightmare", "Deep Dweller", "Deep Dweller defeated");
      Core.HuntMonster("nightmare", "Merdraconian", "Merdraconian Defeated", 6);
      Core.EnsureComplete(4154);
    }
    this.Story.KillQuest(4155, "Nightmare", "Unearthed Skeleton");
    this.Story.KillQuest(4156, "Nightmare", "Nothing");
    this.Story.KillQuest(4157, "Nightmare", "Devourax");
  }
  ZorbasPalace() {
    if (Core.isCompletedBefore(7484)) {
      return;
    }
    this.Story.KillQuest(7474, "zorbaspalace", "Cactus Creeper");
    this.Story.KillQuest(7475, "zorbaspalace", "Oasis Monkey");
    this.Story.MapItemQuest(7476, "zorbaspalace", 7301, 10);
    this.Story.KillQuest(7477, "zorbaspalace", "Palace Enforcer");
    this.Story.KillQuest(7478, "zorbaspalace", "Cactus Creeper");
    this.Story.KillQuest(7479, "zorbaspalace", "Thwompcat");
    this.Story.KillQuest(7480, "zorbaspalace", "Oasis Monkey");
    this.Story.KillQuest(7481, "zorbaspalace", "Palace Enforcer");
    this.Story.MapItemQuest(7476, "zorbaspalace", 7304);
    this.Story.KillQuest(7481, "zorbaspalace", "Lem-or");
    this.Story.KillQuest(7481, "zorbaspalace", "Zorba the Bakk");
  }
  ByroDax() {
    if (Core.isCompletedBefore(7535)) {
      return;
    }
    this.Story.PreLoad(this);
    this.Story.MapItemQuest(7523, "byrodax", 7395);
    this.Story.KillQuest(7524, "byrodax", "Security Droid");
    this.Story.MapItemQuest(7525, "byrodax", 7396);
    if (!this.Story.QuestProgression(7526)) {
      Core.EnsureAccept(7526);
      Core.HuntMonster("byrodax", "Mutated Critter", "Mutated Animal Slain", 5);
      Core.HuntMonster("byrodax", "Mutated Treeant", "Mutated Plant Slain", 5);
      Core.EnsureComplete(7526);
    }
    if (!this.Story.QuestProgression(7527)) {
      Core.EnsureAccept(7527);
      Core.HuntMonster("byrodax", "Mutated Treeant", "Rubber", 8);
      Core.HuntMonster("byrodax", "Security Droid", "Oil", 4);
      Core.EnsureComplete(7527);
    }
    this.Story.MapItemQuest(7528, "byrodax", 7397, 10);
    this.Story.KillQuest(7529, "byrodax", "Mutated Treeant");
    this.Story.KillQuest(7530, "byrodax", "Security Droid");
    if (!this.Story.QuestProgression(7531)) {
      Core.EnsureAccept(7531);
      Core.GetMapItem(7398, 1, "byrodax");
      Core.HuntMonster("byrodax", "Space Goop", "Space Goop", 10);
      Core.EnsureComplete(7531);
    }
    this.Story.MapItemQuest(7532, "byrodax", 7399, 10);
    if (!this.Story.QuestProgression(7533)) {
      Core.EnsureAccept(7533);
      Core.HuntMonster("byrodax", "Mutated Treeant", "Mutated Beings Cleaned", 5);
      Core.HuntMonster("byrodax", "Space Goop", "Space-Goop Cleaned", 5);
      Core.EnsureComplete(7533);
    }
    this.Story.MapItemQuest(7534, "byrodax", 7400);
    this.Story.KillQuest(7535, "byrodax", "Byro-Dax Monstrosity");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MemetsRealm();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
