// Transpiled by AQMS Roslyn AST Transpiler from Story/ElegyofMadness(Darkon)/4AstraviaJudgement.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/ElegyofMadness(Darkon)/CoreAstravia.js");

var CompleteAstraviaJudgement = globalThis.CompleteAstraviaJudgement = class CompleteAstraviaJudgement {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Astravia() { return __singleton("CoreAstravia"); }
  set Astravia(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Astravia.AstraviaJudgement();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CompleteAstraviaJudgement();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
