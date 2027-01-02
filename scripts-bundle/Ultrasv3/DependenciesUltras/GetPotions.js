// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv3/DependenciesUltras/GetPotions.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var PotionBuyerv2 = globalThis.PotionBuyerv2 = class PotionBuyerv2 {
  constructor() {
    this.OptionsStorage = "Potionv2";
    this.DontPreconfigure = true;
    this.Options = [({}), ({}), ({}), CoreBots.Instance.SkipOptions, ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.SecondaryPotions = ["Potent Malice Potion", "Potent Soul Potion"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push("Dragon Runestone"));
    (Core.BankingBlackList.push(...(this.SecondaryPotions || [])));
    Core.SetOptions();
    let maxAll = Bot.Config.Get("MaxAll");
    let potions = (maxAll ? ["Judgment Tonic", "Fortitude Tonic", "Fate Tonic", "Sage Tonic", "Potent Battle Elixir", "Potent Malevolence Elixir", "Potent Honor Potion", "Unstable Divine Elixir", "Divine Elixir", "Potent Revitalize Elixir", "Endurance Draught", "Felicitous Philtre", "Potent Destruction Elixir", "Body Tonic", "Soul Potion", "Unstable Battle Elixir", "Unstable Body Tonic", "Unstable Fate Tonic", "Unstable Keen Elixir", "Unstable Mastery Tonic", "Unstable Might Tonic", "Unstable Wise Tonic", "Might Tonic", "Malice Potion", "Potent Life Potion"] : null);
    let potionsFarm = (maxAll ? [] : null);
    let raw = (Bot.Config.Get("PotionQuant") ?? "");
    let potionQuant = 0;
    if (!int.TryParse(raw, potionQuant)) {
      Core.Logger(`Invalid PotionQuant '${raw}', defaulting to 300`);
      (potionQuant = 300);
    }
    (potionQuant = (maxAll ? 300 : potionQuant));
    this.INeedYourStrongestPotions(potions, potionsFarm, potionQuant, Bot.Config.Get("BuyReagents"));
    Core.SetOptions(false);
  }
  INeedYourStrongestPotions(Potions = null, PotionsFarm = null, PotionQuant = 300, BuyReagents = false, Seperate = false) {
    const __self = this;
    (BuyReagents = (Bot.Config.Get("BuyReagents") || BuyReagents));
    this.Farm.AlchemyREP(8);
    this.Farm.GoodREP();
    Core.Logger((BuyReagents ? "Method Choose: Buy Reagents" : "Farm Reagents"));
    let maxAll = Bot.Config.Get("MaxAll");
    (Potions = Potions ?? ["Judgment Tonic", "Fortitude Tonic", "Fate Tonic", "Sage Tonic", "Potent Battle Elixir", "Potent Malevolence Elixir", "Potent Honor Potion", "Unstable Divine Elixir", "Divine Elixir", "Potent Revitalize Elixir", "Endurance Draught", "Felicitous Philtre", "Potent Destruction Elixir", "Body Tonic", "Soul Potion", "Unstable Battle Elixir", "Unstable Body Tonic", "Unstable Fate Tonic", "Unstable Keen Elixir", "Unstable Mastery Tonic", "Unstable Might Tonic", "Unstable Wise Tonic", "Might Tonic", "Malice Potion", "Potent Life Potion"]);
    let potionSelection = ({});
    if (((((!Seperate && !maxAll) && !(potionSelection || []).some((p => p.Value())))) || ((PotionQuant < 1) || (PotionQuant > 300)))) {
      Core.Logger("No Potions selected or invalid quantity. Stopping.", true, true);
      return;
    }
    Core.AddDrop(Potions);
    Core.ToBank(this.SecondaryPotions);
    Core.AddDrop(this.SecondaryPotions);
    Core.Logger(`Selected: ${((Potions || []).filter((p => ((maxAll || Seperate) || potionSelection[p]()))) || []).join(", ")}`);
    for (const Potion of __iter(Potions)) {
      let shouldFarm = ((maxAll || Seperate) || potionSelection[Potion]());
      Core.Logger(`${Potion}: ${shouldFarm}`);
      if (!shouldFarm) {
        continue;
      }
      if (Core.CheckInventory(Potion, PotionQuant)) {
        continue;
      }
      Core.FarmingLogger(Potion, PotionQuant);
      let currTrait = CoreFarms.AlchemyTraits.Int;
      switch (Potion) {
        case "Fate Tonic":
        case "Sage Tonic":
          (currTrait = ((Potion === "Sage Tonic") ? CoreFarms.AlchemyTraits.Int : CoreFarms.AlchemyTraits.Luc));
          BulkGrind("Arashtite Ore", "Dried Slime");
          break;
        case "Potent Battle Elixir":
        case "Potent Malevolence Elixir":
          (currTrait = ((Potion === "Potent Malevolence Elixir") ? CoreFarms.AlchemyTraits.SPw : CoreFarms.AlchemyTraits.APw));
          BulkGrind("Doomatter", "Chaoroot");
          break;
        case "Potent Honor Potion":
        case "Malice Potion":
          (currTrait = CoreFarms.AlchemyTraits.Dam);
          BulkGrind("Chaoroot", "Chaos Entity");
          break;
        case "Potent Life Potion":
          (currTrait = CoreFarms.AlchemyTraits.Hea);
          BulkGrind("Dragon Scale", "Searbush");
          break;
        case "Might Tonic":
          (currTrait = CoreFarms.AlchemyTraits.Dam);
          BulkGrind("Chaos Entity", "Rhison Blood");
          break;
        case "Unstable Divine Elixir":
          if ((PotionQuant > 99)) {
            Core.Logger(`Max quant for [${Potion}] is [99] - Adjusting`);
            (PotionQuant = 99);
          }
          (currTrait = CoreFarms.AlchemyTraits.hOu);
          BulkGrind("Dragon Scale", "Lemurphant Tears");
          break;
        case "Divine Elixir":
          if ((PotionQuant > 99)) {
            Core.Logger(`Max quant for [${Potion}] is [99] - Adjusting`);
            (PotionQuant = 99);
          }
          (currTrait = CoreFarms.AlchemyTraits.hOu);
          BulkGrind("Dragon Scale", "Ice Vapor");
          break;
        case "Potent Revitalize Elixir":
          (currTrait = CoreFarms.AlchemyTraits.hRe);
          BulkGrind("Chaoroot", "Lemurphant Tears");
          break;
        case "Felicitous Philtre":
        case "Endurance Draught":
          Core.Logger(`[${Potion}] has no farm method, buying.`);
          this.Adv.BuyItem("alchemyacademy", 2036, Potion, PotionQuant);
          break;
        case "Potent Destruction Elixir":
          (currTrait = CoreFarms.AlchemyTraits.mRe);
          BulkGrind("Dried Slime", "Arashtite Ore");
          break;
        case "Body Tonic":
          (currTrait = CoreFarms.AlchemyTraits.End);
          BulkGrind("Roc Tongue", "Chaoroot");
          break;
        case "Soul Potion":
          (currTrait = CoreFarms.AlchemyTraits.Dam);
          BulkGrind("Necrot", "Nimblestem");
          break;
        case "Unstable Battle Elixir":
          (currTrait = CoreFarms.AlchemyTraits.APw);
          BulkGrind("Doomatter", "Nimblestem");
          break;
        case "Unstable Body Tonic":
          (currTrait = CoreFarms.AlchemyTraits.End);
          BulkGrind("Nimblestem", "Roc Tongue");
          break;
        case "Unstable Fate Tonic":
          (currTrait = CoreFarms.AlchemyTraits.Luc);
          BulkGrind("Dried Slime", "Trollola Nectar");
          break;
        case "Unstable Keen Elixir":
          (currTrait = CoreFarms.AlchemyTraits.Cri);
          BulkGrind("Trollola Nectar", "Doomatter");
          break;
        case "Unstable Mastery Tonic":
          (currTrait = CoreFarms.AlchemyTraits.Dex);
          BulkGrind("Chaos Entity", "Dried Slime");
          break;
        case "Unstable Might Tonic":
          (currTrait = CoreFarms.AlchemyTraits.Str);
          BulkGrind("Chaos Entity", "Fish Oil");
          break;
        case "Unstable Wise Tonic":
          (currTrait = 13);
          BulkGrind("Moglin Tears", "Rhison Blood");
          break;
        case "Judgment Tonic":
          (currTrait = 13);
          BulkGrind("Dragon Scale", "Moglin Tears", AlchemyRunes.Jera);
          break;
        case "Fortitude Tonic":
          (currTrait = CoreFarms.AlchemyTraits.End);
          BulkGrind("Necrot", "Roc Tongue", AlchemyRunes.Fehu);
          break;
        default:
          Core.Logger(`Unknown potion: ${Potion}`);
          break;
      }
      function BulkGrind(reagent1, reagent2, rune = AlchemyRunes.Gebo) {
        if ((Bot.ShouldStop() || Core.CheckInventory(Potion, PotionQuant))) {
          return;
        }
        GetIngredient(reagent1);
        GetIngredient(reagent2);
        Core.Join("alchemy");
        __self.Farm.AlchemyPacket(reagent1, reagent2, rune, currTrait, Potion, PotionQuant);
        Core.Logger(`Finished one crafting attempt for ${Potion}. Not retrying.`);
      }
      function GetIngredient(ingredient, ingreQuant = 30) {
        if (Core.CheckInventory(ingredient, ingreQuant)) {
          return;
        }
        Core.ToggleAggro(false);
        switch (ingredient) {
          case "Ice Vapor":
            if (!BuyReagents) {
              Core.KillMonster("lair", "Enter", "Spawn", "*", "Ice Vapor", 2, false, false);
            } else {
              __self.Adv.BuyItem("alchemyacademy", 397, 11478, ingreQuant, 2, 1235);
            }
            break;
          case "Moglin Tears":
            if ((!Core.IsMember && !BuyReagents)) {
              Core.Logger("Farming map is members only, buying the materials");
            }
            if ((!BuyReagents && Core.IsMember)) {
              Core.HuntMonster("twig", "Sweetish Fish", ingredient, ingreQuant, false);
            } else {
              __self.Adv.BuyItem("alchemyacademy", 397, 11472, ingreQuant, 2, 1229);
            }
            break;
          case "Lemurphant Tears":
            if (!BuyReagents) {
              Core.HuntMonster("ravinetemple", "Lemurphant", ingredient, ingreQuant, false);
            } else {
              __self.Adv.BuyItem("alchemyacademy", 397, 11479, ingreQuant, 2, 1236);
            }
            break;
          case "Dried Slime":
            if (!BuyReagents) {
              Core.HuntMonster("orecavern", "Crashroom", ingredient, ingreQuant, false);
            } else {
              __self.Adv.BuyItem("alchemyacademy", 397, 11474, ingreQuant, 2, 1231);
            }
            break;
          case "Arashtite Ore":
            if (!BuyReagents) {
              Core.HuntMonster("orecavern", "Deathmole", ingredient, ingreQuant, false);
            } else {
              __self.Adv.BuyItem("alchemyacademy", 397, 11473, ingreQuant, 2, 1230);
            }
            break;
          case "Chaos Entity":
            __self.Adv.BuyItem("alchemyacademy", 2114, 11482, ingreQuant, 1, 9740);
            break;
          case "Fish Oil":
            __self.Adv.BuyItem("alchemyacademy", 397, 11467, ingreQuant, 3, 1224);
            break;
          case "Doomatter":
            if (!BuyReagents) {
              if (Bot.Player.IsMember()) {
                Core.HuntMonster("Creepy", "Fear Feeder", ingredient, ingreQuant, false);
              } else {
                Core.HuntMonster("maul", "Creature Creation", ingredient, ingreQuant, false);
              }
            } else {
              __self.Adv.BuyItem("alchemyacademy", 397, 11477, ingreQuant, 2, 1234);
            }
            break;
          case "Chaoroot":
            if (!BuyReagents) {
              Core.HuntMonster("orecavern", "Naga Baas", ingredient, ingreQuant, false);
            } else {
              __self.Adv.BuyItem("tercessuinotlim", 1951, 11481, ingreQuant, 10, 7911);
            }
            break;
          case "Nimblestem":
            if (!BuyReagents) {
              Core.HuntMonster("mudluk", "Swamp Frogdrake", "Nimblestem", ingreQuant, false);
            } else {
              __self.Adv.BuyItem("alchemyacademy", 397, 11469, ingreQuant, 2, 1226);
            }
            break;
          case "Trollola Nectar":
            if (!BuyReagents) {
              Core.HuntMonster("bloodtusk", "Trollola Plant", ingredient, ingreQuant, false);
            } else {
              __self.Adv.BuyItem("alchemyacademy", 397, 11476, ingreQuant, 2, 1233);
            }
            break;
          case "Searbush":
            if (!BuyReagents) {
              Core.HuntMonster("mafic", "Living Fire", ingredient, ingreQuant, false);
            } else {
              __self.Adv.BuyItem("alchemyacademy", 397, 11468, ingreQuant, 2, 1225);
            }
            break;
          case "Dragon Scale":
            Core.AddDrop(11475);
            if (!BuyReagents) {
              while ((!Bot.ShouldStop() && !Core.CheckInventory(11475, ingreQuant))) {
                Core.KillMonster("lair", "Hole", "Center", "*", false, false);
              }
            } else {
              if (!Core.CheckInventory(11475, ingreQuant)) {
                __self.Adv.BuyItem("alchemyacademy", 397, 11475, ingreQuant, 2, 1232);
              }
            }
            break;
          case "Roc Tongue":
            if (!BuyReagents) {
              Core.HuntMonster("roc", "Rock Roc", ingredient, ingreQuant, false, false);
            } else {
              __self.Adv.BuyItem("alchemyacademy", 397, 11471, ingreQuant, 2, 1228);
            }
            break;
          case "Necrot":
            if (!BuyReagents) {
              Core.HuntMonster("deathsrealm", "Skeleton Fighter", ingredient, ingreQuant, false, false);
            } else {
              __self.Adv.BuyItem("alchemyacademy", 397, 11480, ingreQuant, 2, 1237);
            }
            break;
          case "Rhison Blood":
            if (!BuyReagents) {
              Core.HuntMonster("bloodtusk", "Rhison", ingredient, ingreQuant, false, false);
            } else {
              __self.Adv.BuyItem("alchemyacademy", 397, 11470, ingreQuant, 2, 1227);
            }
            break;
          default:
            Core.Logger(`Unknown ingredient: ${ingredient}`);
            break;
        }
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new PotionBuyerv2();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
