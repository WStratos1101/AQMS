// Transpiled by AQMS Roslyn AST Transpiler from Other/WOOOOOOOOOOOOOO.CS

var YeeaaahhBabbyyThaaatsWhatImTalkingAbout = globalThis.YeeaaahhBabbyyThaaatsWhatImTalkingAbout = class YeeaaahhBabbyyThaaatsWhatImTalkingAbout {
  constructor() {
    this.OptionsStorage = "WOOO";
    this.Options = [({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    Core.SetOptions();
    this.WOOOOOOOOOOOOOOO();
    Core.SetOptions(false);
  }
  WOOOOOOOOOOOOOOO() {
    let WOOOOODropsAC = ["Cr1tikal Hair", "Cr1tikal Hair \u002B Beard", "Cr1tikal Hat", "Cr1tikal Hat \u002B Beard", "Cr1tikal Hero", "Cr1tikal Meme Poster", "2D Moistverse House", "GIANT Mushroom Guard (R)", "GIANT Mushroom Guard (L)", "Major Mushroom Guard (L)", "Major Mushroom Guard (R)", "Treasure Chest"];
    let WOOOOODropsNonAC = ["YugiWOAH Card", "ARTX 3090 Controller", "ARTX Dome", "ARTX Shelf", "ARTX Twilly Pet", "CCCG Set", "Major Mushroom Pet", "Moist Water Bottle"];
    let FocussedArray = (Bot.Config.Get("AConly") ? WOOOOODropsAC : Array.from(WOOOOODropsAC.Concat(WOOOOODropsNonAC) || []));
    Core.RegisterQuests(8497);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(FocussedArray))) {
      Core.HuntMonster("Mverse", "Major Mushroom", "Dark Caster Card", 1, true);
      Core.HuntMonster("Mverse", "Major Mushroom", "Green-Eyes Red Dragon Card", 1, true);
      Core.HuntMonster("Mverse", "Major Mushroom", "Mirror Realm\u0027s Force Card", 1, true);
      Core.HuntMonster("Mverse", "Major Mushroom", "Drakath The Outlawed One Card", 1, true);
    }
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new YeeaaahhBabbyyThaaatsWhatImTalkingAbout();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
