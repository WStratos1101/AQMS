// Transpiled by AQMS Roslyn AST Transpiler from Tools/ForDevelopers/GeneratorHelpers/Generatesupportutils.cs

var GeneratorSupportUtils = globalThis.GeneratorSupportUtils = class GeneratorSupportUtils {
  constructor() {
  }
  FindClosingBrace(source, openingBrace) {
    let depth = 0;
    for (let index = openingBrace; (index < source.length); index++) {
      if ((source[index] === "{")) {
        depth++;
      } else {
        if (((source[index] === "}") && (--depth === 0))) {
          return index;
        }
      }
    }
    return -1;
  }
  ReadInt(value, names) {
    let parsed = null;
    for (const name of __iter(names)) {
      if (int.TryParse(((__c => __c == null ? null : String(__c))(value[name])), null)) {
        return parsed;
      }
    }
    return 0;
  }
};
GeneratorSupportUtils.FindClosingBrace = (...__a) => __singleton("GeneratorSupportUtils").FindClosingBrace(...__a);
GeneratorSupportUtils.ReadInt = (...__a) => __singleton("GeneratorSupportUtils").ReadInt(...__a);

