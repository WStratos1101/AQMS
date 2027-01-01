// Transpiled by AQMS Roslyn AST Transpiler from Farm/BuyScrolls.cs
if (typeof Include === "function") Include("CoreFarms.js");

var Scrolls = globalThis.Scrolls = { Fireball: 2295, Shadowburn: 2296, PlasmaBolt: 2297, DarkEnergy: 2298, SsikarisBreath: 2299, ShadowBolt: 2300, DiamondCage: 2301, Exorcise: 2302, AcidRain: 2303, HeartBeat: 2304, Corrosion: 2305, CrushingWave: 2306, WindStrike: 2307, ArcLightning: 2308, SpiritRend: 2309, DarkArc: 2310, Chains: 2311, Eclipse: 2312, Purge: 2313, ScorchedSteel: 2314, FireBolt: 2315, HolyBolt: 2316, BlessedShard: 2317, Frostbite: 2318, Geyser: 2319, FireFlare: 2320, FrostFlare: 2321, PlagueFlare: 2322, ChargedFlare: 2323, DoomFlare: 2324, HolyFlare: 2325, BlindingLight: 2326, GuardianBlast: 2327, ShadowBlade: 2328, FuriousGale: 2329, Enrage: 2330, Decay: 2331, DeathPact: 2332, CantorsLament: 2333, PulseCompression: 2334, Dissonance: 2335, SoulCrush: 2336, VoidStrike: 2337, PsychicWave: 2338, ChaosFog: 2339, Torment: 2340, ShiftBurn: 2341, FreezingFlame: 2342, FireStorm: 2343, Mystify: 2344, Wither: 2345, Underworld: 2346, EtherealSlumber: 2347, EtherealCurse: 2348, DarkGrip: 2349, Weaken: 2350, TalonTwisting: 2351, Petrify: 2352, Cripple: 2353 };
var BuyScrolls = globalThis.BuyScrolls = class BuyScrolls {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "BuyScrolls";
    this.Options = [({}), ({}), ({}), CoreBots.Instance.SkipOptions];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.BuyScroll(Bot.Config.Get("scrollSelect"), Bot.Config.Get("scrollAmount"));
    Core.SetOptions(false);
  }
  BuyScroll(scroll, quant = -1, useMysticParchment = false) {
    (useMysticParchment = (useMysticParchment || Bot.Config.Get("UseMysticParchment")));
    let QuestData = Core.InitializeWithRetries((() => Core.EnsureLoad(scroll)));
    if ((QuestData == null)) {
      Core.Logger(`Quest for ${scroll} not found, please report this to the devs.`);
      return;
    }
    let scrollName = ((QuestData.Rewards || [])[0] ?? null).Name;
    let maxStack = ((QuestData.Rewards || [])[0] ?? null).MaxStack;
    (quant = (((quant === -1) || (quant > maxStack)) ? maxStack : quant));
    if (Core.CheckInventory(scrollName, quant)) {
      return;
    }
    let ink = ((QuestData.Requirements || [])[0] ?? null).Name;
    Core.Logger(`Getting you ${quant}x ${scrollName}`);
    Core.AddDrop(scrollName);
    this.Farm.SpellCraftingREP(5);
    let gatherMaterials = (!useMysticParchment ? (() => { if (!Core.CheckInventory(ink, 5)) {   if (!Core.CheckInventory("Arcane Quill", 1)) {     if (!Core.CheckInventory("Gold Voucher 500k", 2)) {       this.Farm.Gold(1000000);       Core.BuyItem("spellcraft", 693, "Gold Voucher 500k", 2);     }     Core.BuyItem("spellcraft", 693, 17391, 10, 7686, 1);   }   Core.BuyItem("spellcraft", 622, ink, 5); }  }) : (() => { Core.KillMonster("tercessuinotlim", "m2", "Left", "*", "Mystic Parchment", (quant / 10), false); Core.BuyItem("spellcraft", 549, ink, 5);  }));
    while ((!Bot.ShouldStop() && !Core.CheckInventory(scrollName, quant))) {
      gatherMaterials();
      Core.EnsureAccept(QuestData.ID);
      Core.EnsureCompleteMulti(QuestData.ID);
      Bot.Wait.ForDrop(scrollName);
      Bot.Wait.ForPickup(scrollName);
      Core.Logger(`${scrollName} x${Bot.Inventory.GetQuantity(scrollName)}/${quant}`);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new BuyScrolls();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
