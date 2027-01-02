// Transpiled by AQMS Roslyn AST Transpiler from Other/Various/SecondSpeakerPrismaticSeams.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");

var SecondSpeakerPrismaticSeams = globalThis.SecondSpeakerPrismaticSeams = class SecondSpeakerPrismaticSeams {
  constructor() {
    this.OptionsStorage = "SecondSpeakerPrismaticSeams";
    this.DontPreconfigure = true;
    this.Options = [({}), CoreBots.Instance.SkipOptions];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  get SoW() { return __singleton("CoreSoW"); }
  set SoW(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.Example();
    Core.SetOptions(false);
  }
  Example(TestMode = false) {
    Core.Logger(((((__c => __c == null ? null : __c.Get("Use Public Boss"))(Bot.Config)) === true) ? "Public Boss is enabled, THIS IS VERY RISKY!" : "Public Boss room Disabled"), ((((__c => __c == null ? null : __c.Get("Use Public Boss"))(Bot.Config)) === true) ? "****WARNING***" : "****INFO***"));
    this.SoW.TimestreamWar();
    if ((((__c => __c == null ? null : __c.Get("Use Public Boss"))(Bot.Config)) === true)) {
      Core.Logger("Joining whitemap then back to streamwar to avoid being stuck in private room from doing the story.");
      Core.Join("whitemap");
      (Core.PrivateRooms = false);
    }
    Core.Join("streamwar", (((__c => __c == null ? null : __c.Get("Use Public Boss"))(Bot.Config)) === true));
    Core.Logger(("This Script will use the class you have set as your \u0060SoloClass\u0060 in your CBO options.(options \u003E corebots \u003E solo class)\n" + "If you want to use a different class, change your CBO options."));
    Core.EquipClass(ClassType.Solo);
    Core.AddDrop("Prismatic Seams");
    Core.RegisterQuests(8815);
    Core.FarmingLogger("Prismatic Seams", 2000);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Prismatic Seams", 2000))) {
      if ((Bot.Map.Name() !== "streamwar")) {
        Core.Join("streamwar", (((__c => __c == null ? null : __c.Get("Use Public Boss"))(Bot.Config)) === true));
        Bot.Wait.ForMapLoad("streamwar");
      }
      if ((Bot.Player.Cell() !== "r5")) {
        Core.Jump("r5", "Left");
        Bot.Wait.ForCellChange("r5");
      }
      Bot.Combat.Attack("Second Speaker");
      Core.Sleep(500);
      if (Core.CheckInventory("Prismatic Seams", 2000)) {
        break;
      }
    }
    Core.Sleep(1500);
    Core.Jump("r4", "Right");
    Core.CancelRegisteredQuests();
    Bot.Wait.ForPickup("Prismatic Seams");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SecondSpeakerPrismaticSeams();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
