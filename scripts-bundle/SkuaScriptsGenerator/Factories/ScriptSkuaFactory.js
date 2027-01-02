// Transpiled by AQMS Roslyn AST Transpiler from SkuaScriptsGenerator/Factories/ScriptSkuaFactory.cs

var ScriptSkuaFactory = globalThis.ScriptSkuaFactory = class ScriptSkuaFactory {
  constructor() {
  }
  Generate(type) {
    switch (type) {
      case "json":
        return __singleton("SkuaScriptsJsonWriter");
      case "info":
        return __singleton("SkuaScriptsInfoWriter");
      default:
        throw __singleton("Exception");
    }
  }
};

