import Foundation

enum CoreBotsRuntime {
    static let source: String = #"""
    var _dropsWhitelist = [];
        var _registeredQuests = [];
        var __singletonCache = {};
        var killAds = false;

        function __iter(x) {
            if (x == null) return [];
            if (Array.isArray(x) || typeof x === "string") return x;
            if (x.__pairs && Array.isArray(x.__pairs)) return x.__pairs;
            if (typeof Symbol !== "undefined" && typeof x[Symbol.iterator] === "function") return x;
            if (typeof x === "object") {
                var keys = Object.keys(x);
                var out = [];
                for (var i = 0; i < keys.length; i++) {
                    out.push({ Key: keys[i], Value: x[keys[i]] });
                }
                return out;
            }
            return [];
        }
        globalThis.__iter = __iter;

        function __makeSafeStub(name) {
            var fn = function() { return __safeStub; };
            return new Proxy(fn, {
                get: function(target, prop) {
                    if (prop === Symbol.toPrimitive) return function() { return ""; };
                    if (prop === "length") return 0;
                    if (prop === "Options" || prop === "MergeOptions" || prop === "Players") return [];
                    if (prop === "OptionsStorage") return name || "default";
                    if (prop in target) return target[prop];
                    return __safeStub;
                },
                set: function() { return true; }
            });
        }
        var __safeStub = __makeSafeStub("stub");

        var __creatingSingleton = {};
        function __singleton(className) {
            if (!className) return __safeStub;
            if (className === "CoreBots") return Core;
            if (className === "CoreStory") return Story;
            if (className === "IScriptInterface") return Bot;
            if (__singletonCache[className]) return __singletonCache[className];
            var ctor = globalThis[className];
            if (typeof ctor === "function") {
                if (__creatingSingleton[className]) return __makeSafeStub(className);
                __creatingSingleton[className] = true;
                try {
                    var inst = new ctor();
                    __singletonCache[className] = inst;
                    return inst;
                } catch (e) {
                    var fallbackInst = Object.create(ctor.prototype);
                    __singletonCache[className] = fallbackInst;
                    return fallbackInst;
                } finally {
                    delete __creatingSingleton[className];
                }
            }
            var fallback = __makeSafeStub(className);
            __singletonCache[className] = fallback;
            return fallback;
        }
        globalThis.__singleton = __singleton;

        var ClassType = { Solo: 0, Farm: 1, None: 2, Dodge: 3 };
        var ClassUseMode = { Base: 0, Atk: 1, Def: 2, Farm: 3, Solo: 4, Supp: 5, Dodge: 6 };
        var mergeOptionsEnum = { all: 0, acOnly: 1, maxMaterial: 2, select: 3 };
        var ItemCategory = {
            Sword: 0, Axe: 1, Dagger: 2, Gun: 3, Bow: 4, Mace: 5, Polearm: 6, Staff: 7, Wand: 8,
            Class: 9, Armor: 10, Helm: 11, Cape: 12, Pet: 13, Amulet: 14, Necklace: 15, Note: 16,
            Resource: 17, Item: 18, QuestItem: 19, ServerUse: 20, House: 21, WallItem: 22, FloorItem: 23,
            Enhancement: 24, Misc: 25, Gauntlet: 26, HandGun: 27, Rifle: 28, Whip: 29, Unknown: 30
        };
        var BoostType = { Gold: 0, Class: 1, Reputation: 2, Experience: 3 };
        var StringComparison = {
            OrdinalIgnoreCase: { __ignoreCase: true },
            Ordinal: { __ignoreCase: false },
            InvariantCultureIgnoreCase: { __ignoreCase: true },
            CurrentCultureIgnoreCase: { __ignoreCase: true }
        };
        var StringComparer = {
            OrdinalIgnoreCase: { __ignoreCase: true },
            Ordinal: { __ignoreCase: false },
            InvariantCultureIgnoreCase: { __ignoreCase: true }
        };
        function __isIgnoreCase(cmp) {
            return !!(cmp && (cmp.__ignoreCase === true || cmp === true));
        }
        function __normalizeMap(map) {
            return String(map || "").trim().replace(/-(?:\d+|1e\d+)$/i, "").toLowerCase();
        }
        var BindingFlags = { Public: 16, NonPublic: 32, Instance: 4, Static: 8, IgnoreCase: 1 };
        var BadgeCategory = { EpicHero: 0, Battle: 1, Support: 2, Exclusive: 3, Legendary: 4, Heromart: 5, Artix: 6, Other: 7 };
        var EnhancementType = { Lucky: 0, Wizard: 1, Fighter: 2, Hybrid: 3, Healer: 4, SpellBreaker: 5, Thief: 6, Adventurer: 7 };
        var WeaponSpecial = { None: 0, Spiral_Carve: 1, Awe_Blast: 2, Health_Vamp: 3, Mana_Vamp: 4, Powerword_DIE: 5, Valiance: 6, Arcanas_Concerto: 7, Elysium: 8, Acheron: 9, Praxis: 10, Dauntless: 11, Ravenous: 12, Smite: 13, Lacerate: 14, Forge: 15 };
        var CapeSpecial = { None: 0, Forge: 1, Absolution: 2, Vainglory: 3, Avarice: 4, Penitence: 5, Lament: 6 };
        var HelmSpecial = { None: 0, Forge: 1, Vim: 2, Examen: 3, Anima: 4, Pneuma: 5, Hearty: 6 };
        var GameState = { Idle: 1, InCombat: 2, Dead: 0 };
        var DayOfWeek = { Sunday: 0, Monday: 1, Tuesday: 2, Wednesday: 3, Thursday: 4, Friday: 5, Saturday: 6 };
        var TaskStatus = { Created: 0, WaitingForActivation: 1, WaitingToRun: 2, Running: 3, WaitingForChildrenToComplete: 4, RanToCompletion: 5, Canceled: 6, Faulted: 7 };
        var GameActions = { LoadShop: 0, LoadEnhShop: 1, LoadHairShop: 2, EquipItem: 3, UnequipItem: 4, BuyItem: 5, SellItem: 6, GetMapItem: 7, TryQuestComplete: 8, AcceptQuest: 9, DoIA: 10, Rest: 11, Who: 12, Transfer: 13 };
        var Alignment = { Good: 1, Evil: 2, Chaos: 3, Neutral: 0 };
        var CultureInfo = {
            InvariantCulture: { DateTimeFormat: { GetMonthName: function(m) { return ["","January","February","March","April","May","June","July","August","September","October","November","December"][m] || ""; } } },
            CurrentCulture: { DateTimeFormat: { GetMonthName: function(m) { return ["","January","February","March","April","May","June","July","August","September","October","November","December"][m] || ""; } } },
            CurrentUICulture: { DateTimeFormat: { GetMonthName: function(m) { return ["","January","February","March","April","May","June","July","August","September","October","November","December"][m] || ""; } } }
        };
        var Convert = {
            ToInt32: function(v) { return parseInt(v, 10) || 0; },
            ToInt64: function(v) { return parseInt(v, 10) || 0; },
            ToDouble: function(v) { return parseFloat(v) || 0; },
            ToSingle: function(v) { return parseFloat(v) || 0; },
            ToBoolean: function(v) { return !!v && v !== "false" && v !== "0"; },
            ToString: function(v) { return String(v ?? ""); },
            ToBase64String: function(b) { return Array.isArray(b) ? b.join("") : String(b ?? ""); }
        };
        var Enum = {
            GetValues: function(e) { return Object.values(e || {}); },
            GetNames: function(e) { return Object.keys(e || {}); },
            Parse: function(e, s) { return (e && s in e) ? e[s] : 0; },
            TryParse: function() { return false; }
        };
        var Skua = { Version: "2.7.0", Core: { Scripts: { ScriptMap: { LockedRoomNumber: 0 } } } };
        var ClientFileSources = { SkuaScriptsDIR: "/scripts", SkuaOptionsDIR: "/options", SkuaDIR: "/skua" };
        var int = { Parse: function(s) { return parseInt(s, 10) || 0; }, TryParse: function() { return false; }, MaxValue: 2147483647, MinValue: -2147483648 };
        var long = { Parse: function(s) { return parseInt(s, 10) || 0; }, TryParse: function() { return false; }, MaxValue: 9007199254740991, MinValue: -9007199254740991 };
        var double = { Parse: function(s) { return parseFloat(s) || 0; }, TryParse: function() { return false; } };
        var float = { Parse: function(s) { return parseFloat(s) || 0; }, TryParse: function() { return false; } };
        var decimal = { Parse: function(s) { return parseFloat(s) || 0; }, TryParse: function() { return false; } };
        var string = {
            Empty: "",
            IsNullOrEmpty: function(s) { return s == null || String(s).length === 0; },
            IsNullOrWhiteSpace: function(s) { return s == null || String(s).trim().length === 0; },
            Join: function(sep, arr) { return Array.isArray(arr) ? arr.join(String(sep ?? "")) : ""; },
            Equals: function(a, b, cmp) { return __isIgnoreCase(cmp) ? String(a ?? "").toLowerCase() === String(b ?? "").toLowerCase() : String(a ?? "") === String(b ?? ""); },
            Concat: function() { return Array.prototype.slice.call(arguments).join(""); }
        };
        var char = { IsDigit: function(c) { return /^[0-9]$/.test(String(c || "")); }, IsLetter: function(c) { return /^[a-zA-Z]$/.test(String(c || "")); } };

        if (!Date.prototype.AddDays) Date.prototype.AddDays = function(d) { return new Date(this.getTime() + (d || 0) * 86400000); };
        if (!Date.prototype.AddHours) Date.prototype.AddHours = function(h) { return new Date(this.getTime() + (h || 0) * 3600000); };
        if (!Date.prototype.AddMinutes) Date.prototype.AddMinutes = function(m) { return new Date(this.getTime() + (m || 0) * 60000); };
        if (!Date.prototype.AddSeconds) Date.prototype.AddSeconds = function(s) { return new Date(this.getTime() + (s || 0) * 1000); };
        if (!Date.prototype.AddMilliseconds) Date.prototype.AddMilliseconds = function(ms) { return new Date(this.getTime() + (ms || 0)); };
        if (!Object.getOwnPropertyDescriptor(Date.prototype, "Year")) Object.defineProperty(Date.prototype, "Year", { get: function() { return this.getFullYear(); }, configurable: true });
        if (!Object.getOwnPropertyDescriptor(Date.prototype, "Month")) Object.defineProperty(Date.prototype, "Month", { get: function() { return this.getMonth() + 1; }, configurable: true });
        if (!Object.getOwnPropertyDescriptor(Date.prototype, "Day")) Object.defineProperty(Date.prototype, "Day", { get: function() { return this.getDate(); }, configurable: true });
        if (!Object.getOwnPropertyDescriptor(Date.prototype, "Hour")) Object.defineProperty(Date.prototype, "Hour", { get: function() { return this.getHours(); }, configurable: true });
        if (!Object.getOwnPropertyDescriptor(Date.prototype, "Minute")) Object.defineProperty(Date.prototype, "Minute", { get: function() { return this.getMinutes(); }, configurable: true });
        if (!Object.getOwnPropertyDescriptor(Date.prototype, "Second")) Object.defineProperty(Date.prototype, "Second", { get: function() { return this.getSeconds(); }, configurable: true });
        if (!Object.getOwnPropertyDescriptor(Date.prototype, "DayOfWeek")) Object.defineProperty(Date.prototype, "DayOfWeek", { get: function() { return this.getDay(); }, configurable: true });

        var DateTime = {
            get Now() { return new Date(); },
            get UtcNow() { return new Date(); },
            get Today() { var d = new Date(); d.setHours(0, 0, 0, 0); return d; },
            MinValue: new Date(0),
            Parse: function(s) { var d = new Date(s); return isNaN(d.getTime()) ? new Date(0) : d; }
        };
        var DateTimeOffset = {
            get UtcNow() { return { ToUnixTimeSeconds: function() { return Math.floor(Date.now() / 1000); }, ToUnixTimeMilliseconds: function() { return Date.now(); } }; },
            get Now() { return { ToUnixTimeSeconds: function() { return Math.floor(Date.now() / 1000); }, ToUnixTimeMilliseconds: function() { return Date.now(); } }; }
        };
        var FileAttributes = { ReadOnly: 1, Hidden: 2, System: 4, Directory: 16, Archive: 32, Normal: 128 };
        var Ioc = {
            Default: {
                GetRequiredService: function() { return __safeStub; },
                GetService: function() { return __safeStub; }
            }
        };
        function ReferenceEquals(a, b) { return a === b; }
        var TimeSpan = {
            Zero: 0,
            MaxValue: Number.MAX_SAFE_INTEGER,
            MinValue: Number.MIN_SAFE_INTEGER,
            FromDays: function(d) { return d * 86400000; },
            FromHours: function(h) { return h * 3600000; },
            FromMinutes: function(m) { return m * 60000; },
            FromSeconds: function(s) { return s * 1000; },
            FromMilliseconds: function(ms) { return ms; }
        };

        function Stopwatch() {
            this._start = 0;
            this._elapsed = 0;
            this.IsRunning = false;
        }
        Stopwatch.StartNew = function() {
            var sw = new Stopwatch();
            sw.Start();
            return sw;
        };
        Stopwatch.prototype.Start = function() {
            if (!this.IsRunning) {
                this._start = Date.now();
                this.IsRunning = true;
            }
        };
        Stopwatch.prototype.Stop = function() {
            if (this.IsRunning) {
                this._elapsed += (Date.now() - this._start);
                this.IsRunning = false;
            }
        };
        Stopwatch.prototype.Reset = function() {
            this._elapsed = 0;
            this._start = 0;
            this.IsRunning = false;
        };
        Stopwatch.prototype.Restart = function() {
            this._elapsed = 0;
            this._start = Date.now();
            this.IsRunning = true;
        };
        Object.defineProperty(Stopwatch.prototype, "ElapsedMilliseconds", {
            get: function() { return this._elapsed + (this.IsRunning ? (Date.now() - this._start) : 0); },
            configurable: true
        });
        Object.defineProperty(Stopwatch.prototype, "ElapsedSeconds", {
            get: function() { return this.ElapsedMilliseconds / 1000; },
            configurable: true
        });
        Object.defineProperty(Stopwatch.prototype, "Elapsed", {
            get: function() {
                var ms = this.ElapsedMilliseconds;
                return {
                    TotalMilliseconds: ms,
                    TotalSeconds: ms / 1000,
                    TotalMinutes: ms / 60000,
                    TotalHours: ms / 3600000,
                    Seconds: Math.floor(ms / 1000) % 60,
                    Minutes: Math.floor(ms / 60000) % 60,
                    Hours: Math.floor(ms / 3600000),
                    ToString: function() { return (ms / 1000).toFixed(2) + "s"; }
                };
            },
            configurable: true
        });

        var Encoding = {
            UTF8: {
                GetBytes: function(s) { return Array.from(String(s ?? "")); },
                GetString: function(b) { return Array.isArray(b) ? b.join("") : String(b ?? ""); }
            },
            ASCII: {
                GetBytes: function(s) { return Array.from(String(s ?? "")); },
                GetString: function(b) { return Array.isArray(b) ? b.join("") : String(b ?? ""); }
            }
        };
        function StringBuilder(init) {
            this._parts = init ? [String(init)] : [];
        }
        StringBuilder.prototype.Append = function(s) { this._parts.push(String(s ?? "")); return this; };
        StringBuilder.prototype.AppendLine = function(s) { this._parts.push(String(s ?? "") + "\n"); return this; };
        StringBuilder.prototype.Clear = function() { this._parts = []; return this; };
        StringBuilder.prototype.ToString = function() { return this._parts.join(""); };
        Object.defineProperty(StringBuilder.prototype, "Length", { get: function() { return this._parts.join("").length; }, configurable: true });

        var __vfs = {};
        var File = {
            Exists: function(p) { return Object.prototype.hasOwnProperty.call(__vfs, String(p)); },
            ReadAllText: function(p) { return __vfs[String(p)] || ""; },
            ReadAllLines: function(p) { var t = __vfs[String(p)] || ""; return t ? t.split("\n") : []; },
            WriteAllText: function(p, c) { __vfs[String(p)] = String(c ?? ""); },
            WriteAllLines: function(p, arr) { __vfs[String(p)] = (arr || []).join("\n"); },
            AppendAllText: function(p, c) { __vfs[String(p)] = (__vfs[String(p)] || "") + String(c ?? ""); },
            Delete: function(p) { delete __vfs[String(p)]; },
            GetLastWriteTimeUtc: function() { return new Date(); }
        };
        var Directory = {
            Exists: function() { return true; },
            CreateDirectory: function() {},
            GetFiles: function() { return []; },
            GetDirectories: function() { return []; }
        };
        var Console = { WriteLine: function(m) { Log(String(m)); } };
        function Random() {}
        Random.prototype.Next = function(a, b) {
            if (b !== undefined) return Math.floor(Math.random() * (b - a)) + a;
            if (a !== undefined) return Math.floor(Math.random() * a);
            return Math.floor(Math.random() * 2147483647);
        };
        Random.prototype.NextDouble = function() { return Math.random(); };
        var Task = { Delay: function(ms) { Sleep(ms || 100); }, Run: function(fn) { try { if (typeof fn === "function") fn(); } catch (e) {} } };
        var Thread = { Sleep: function(ms) { Sleep(ms || 100); } };
        var Path = {
            Combine: function() { return Array.prototype.slice.call(arguments).join("/"); },
            GetFileName: function(p) { return String(p || "").split("/").pop(); },
            GetFileNameWithoutExtension: function(p) { return String(p || "").split("/").pop().replace(/\.[^.]+$/, ""); },
            GetDirectoryName: function(p) { return String(p || "").split("/").slice(0, -1).join("/"); },
            GetFullPath: function(p) { return String(p || ""); },
            GetRelativePath: function(relTo, p) { var a = String(relTo || ""), b = String(p || ""); return b.indexOf(a) === 0 ? b.slice(a.length).replace(/^\/+/, "") : b; }
        };
        var Environment = {
            UserName: "Player",
            NewLine: "\n",
            CurrentDirectory: "/",
            SpecialFolder: { ApplicationData: "/app", LocalApplicationData: "/local", MyDocuments: "/docs" },
            GetFolderPath: function() { return "/"; }
        };

        var System = {
            Convert: Convert,
            DayOfWeek: DayOfWeek,
            DateTime: DateTime,
            DateTimeOffset: DateTimeOffset,
            TimeSpan: TimeSpan,
            Environment: Environment,
            Math: Math,
            Random: Random,
            StringComparison: StringComparison,
            StringComparer: StringComparer,
            Diagnostics: { Stopwatch: Stopwatch },
            Security: {
                Cryptography: {
                    SHA256: { Create: function() { return { ComputeHash: function() { return []; } }; }, HashData: function() { return []; } },
                    MD5: { Create: function() { return { ComputeHash: function() { return []; } }; }, HashData: function() { return []; } }
                }
            },
            Text: { Encoding: Encoding, StringBuilder: StringBuilder },
            Reflection: { BindingFlags: BindingFlags },
            IO: { File: File, Directory: Directory, Path: Path },
            Globalization: { CultureInfo: CultureInfo },
            Threading: {
                Thread: Thread,
                Interlocked: {
                    Exchange: function(a, b) { return b; },
                    Increment: function(a) { return (a || 0) + 1; },
                    Decrement: function(a) { return (a || 0) - 1; }
                },
                Tasks: { Task: Task, TaskStatus: TaskStatus }
            }
        };

        if (!Object.getOwnPropertyDescriptor(Number.prototype, "Value")) {
            Object.defineProperty(Number.prototype, "Value", { get: function() { return this.valueOf(); }, configurable: true });
        }
        if (!Object.getOwnPropertyDescriptor(Boolean.prototype, "Value")) {
            Object.defineProperty(Boolean.prototype, "Value", { get: function() { return this.valueOf(); }, configurable: true });
        }
        if (!Function.prototype.Invoke) {
            Function.prototype.Invoke = function() { return this.apply(null, arguments); };
        }
        if (!Object.getOwnPropertyDescriptor(Object.prototype, "GetType")) {
            Object.defineProperty(Object.prototype, "GetType", {
                value: function() {
                    var self = this;
                    return {
                        Name: (self && self.constructor && self.constructor.name) ? self.constructor.name : "Object",
                        GetMethod: function(name) {
                            var fn = self && self[name];
                            if (typeof fn !== "function" && self) {
                                var lower = String(name || "").toLowerCase();
                                var proto = Object.getPrototypeOf(self) || self;
                                var keys = Object.getOwnPropertyNames(proto).concat(Object.keys(self));
                                for (var i = 0; i < keys.length; i++) {
                                    if (keys[i].toLowerCase() === lower && typeof self[keys[i]] === "function") {
                                        fn = self[keys[i]];
                                        break;
                                    }
                                }
                            }
                            if (typeof fn === "function") {
                                return {
                                    Name: name,
                                    Invoke: function(target, args) { return fn.apply(target || self, Array.isArray(args) ? args : []); }
                                };
                            }
                            return null;
                        },
                        GetProperty: function(name) {
                            return { GetValue: function(target) { return (target || self)[name]; } };
                        },
                        GetField: function(name) {
                            return null;
                        }
                    };
                },
                writable: true,
                configurable: true,
                enumerable: false
            });
        }
        if (!Object.getOwnPropertyDescriptor(Object.prototype, "ToString")) {
            Object.defineProperty(Object.prototype, "ToString", {
                value: function() { return String(this); },
                writable: true,
                configurable: true,
                enumerable: false
            });
        }
        if (!Object.getOwnPropertyDescriptor(Object.prototype, "TryGetValue")) {
            Object.defineProperty(Object.prototype, "TryGetValue", {
                value: function(key) { return this != null && Object.prototype.hasOwnProperty.call(this, key); },
                writable: true,
                configurable: true,
                enumerable: false
            });
        }

        if (!Math.Ceiling) Math.Ceiling = Math.ceil;
        if (!Math.Floor) Math.Floor = Math.floor;
        if (!Math.Round) Math.Round = Math.round;
        if (!Math.Min) Math.Min = Math.min;
        if (!Math.Max) Math.Max = Math.max;
        if (!Math.Abs) Math.Abs = Math.abs;
        if (!Math.Clamp) Math.Clamp = function(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); };

        function __defArr(name, fn) {
            if (!Array.prototype[name]) {
                Object.defineProperty(Array.prototype, name, { value: fn, writable: true, configurable: true, enumerable: false });
            }
        }
        if (!Array.Empty) Array.Empty = function() { return []; };
        if (!Object.getOwnPropertyDescriptor(Array.prototype, "Count")) {
            Object.defineProperty(Array.prototype, "Count", { get: function() { return this.length; }, configurable: true });
        }
        if (!Object.getOwnPropertyDescriptor(Array.prototype, "Length")) {
            Object.defineProperty(Array.prototype, "Length", { get: function() { return this.length; }, configurable: true });
        }
        __defArr("ToDictionary", function(keyFn, valFn) {
            var d = {};
            var pairs = [];
            for (var i = 0; i < this.length; i++) {
                var k = typeof keyFn === "function" ? keyFn(this[i]) : i;
                var v = typeof valFn === "function" ? valFn(this[i]) : this[i];
                var keyStr = (k && typeof k === "object") ? (k.Name || k.ID || JSON.stringify(k)) : String(k);
                d[keyStr] = v;
                pairs.push({ Key: k, Value: v });
            }
            Object.defineProperty(d, "__pairs", { value: pairs, enumerable: false });
            Object.defineProperty(d, "OrderBy", { value: function(fn) { return pairs.slice().sort(function(a, b) { var av = fn(a), bv = fn(b); return av < bv ? -1 : av > bv ? 1 : 0; }); }, enumerable: false });
            Object.defineProperty(d, "OrderByDescending", { value: function(fn) { return pairs.slice().sort(function(a, b) { var av = fn(a), bv = fn(b); return av > bv ? -1 : av < bv ? 1 : 0; }); }, enumerable: false });
            Object.defineProperty(d, "Where", { value: function(fn) { return pairs.filter(fn); }, enumerable: false });
            Object.defineProperty(d, "Select", { value: function(fn) { return pairs.map(fn); }, enumerable: false });
            Object.defineProperty(d, "First", { value: function(fn) { return fn ? pairs.find(fn) : pairs[0]; }, enumerable: false });
            Object.defineProperty(d, "FirstOrDefault", { value: function(fn) { return (fn ? pairs.find(fn) : pairs[0]) ?? null; }, enumerable: false });
            Object.defineProperty(d, "Any", { value: function(fn) { return fn ? pairs.some(fn) : pairs.length > 0; }, enumerable: false });
            Object.defineProperty(d, "ToList", { value: function() { return pairs.slice(); }, enumerable: false });
            Object.defineProperty(d, "Keys", { get: function() { return pairs.map(function(p) { return p.Key; }); }, enumerable: false });
            Object.defineProperty(d, "Values", { get: function() { return pairs.map(function(p) { return p.Value; }); }, enumerable: false });
            return d;
        });
        __defArr("GroupBy", function(keyFn) {
            var map = {};
            var order = [];
            for (var i = 0; i < this.length; i++) {
                var item = this[i];
                var rawKey = typeof keyFn === "function" ? keyFn(item) : item;
                var hash = (rawKey !== null && typeof rawKey === "object") ? JSON.stringify(rawKey) : (typeof rawKey + ":" + String(rawKey));
                if (!Object.prototype.hasOwnProperty.call(map, hash)) {
                    var grp = [];
                    grp.Key = rawKey;
                    map[hash] = grp;
                    order.push(grp);
                }
                map[hash].push(item);
            }
            return order;
        });
        __defArr("OrderBy", function(fn) {
            var copy = this.slice();
            if (typeof fn !== "function") return copy.sort();
            return copy.sort(function(a, b) {
                var av = fn(a), bv = fn(b);
                return av < bv ? -1 : av > bv ? 1 : 0;
            });
        });
        __defArr("OrderByDescending", function(fn) {
            var copy = this.slice();
            if (typeof fn !== "function") return copy.sort().reverse();
            return copy.sort(function(a, b) {
                var av = fn(a), bv = fn(b);
                return av > bv ? -1 : av < bv ? 1 : 0;
            });
        });
        __defArr("ThenBy", function(fn) { return this.OrderBy(fn); });
        __defArr("ThenByDescending", function(fn) { return this.OrderByDescending(fn); });
        __defArr("FindIndex", Array.prototype.findIndex);
        __defArr("Zip", function(other, fn) {
            var out = [];
            var b = Array.isArray(other) ? other : [];
            var len = Math.min(this.length, b.length);
            for (var i = 0; i < len; i++) {
                out.push(typeof fn === "function" ? fn(this[i], b[i]) : [this[i], b[i]]);
            }
            return out;
        });
        __defArr("DistinctBy", function(fn) {
            var seen = {};
            var out = [];
            for (var i = 0; i < this.length; i++) {
                var k = typeof fn === "function" ? fn(this[i]) : this[i];
                var hash = (k !== null && typeof k === "object") ? JSON.stringify(k) : String(k);
                if (!seen[hash]) { seen[hash] = true; out.push(this[i]); }
            }
            return out;
        });
        __defArr("Contains", function(x) { return this.indexOf(x) >= 0; });
        __defArr("FirstOrDefault", function(pred) { return (pred ? this.find(pred) : this[0]) ?? null; });
        __defArr("First", function(pred) { return (pred ? this.find(pred) : this[0]) ?? null; });
        __defArr("LastOrDefault", function(pred) {
            if (!pred) return this.length > 0 ? this[this.length - 1] : null;
            for (var i = this.length - 1; i >= 0; i--) if (pred(this[i])) return this[i];
            return null;
        });
        __defArr("Last", function(pred) { return this.LastOrDefault(pred); });
        __defArr("SingleOrDefault", function(pred) { return this.FirstOrDefault(pred); });
        __defArr("Single", function(pred) { return this.First(pred); });
        __defArr("Any", function(pred) { return pred ? this.some(pred) : this.length > 0; });
        __defArr("All", function(pred) { return pred ? this.every(pred) : true; });
        __defArr("Where", Array.prototype.filter);
        __defArr("Select", Array.prototype.map);
        __defArr("SelectMany", function(fn) {
            var out = [];
            for (var i = 0; i < this.length; i++) {
                var sub = typeof fn === "function" ? fn(this[i]) : this[i];
                if (Array.isArray(sub)) {
                    for (var j = 0; j < sub.length; j++) out.push(sub[j]);
                }
            }
            return out;
        });
        __defArr("Sum", function(fn) {
            var total = 0;
            for (var i = 0; i < this.length; i++) {
                var v = typeof fn === "function" ? fn(this[i]) : this[i];
                total += (Number(v) || 0);
            }
            return total;
        });
        __defArr("Min", function(fn) {
            if (this.length === 0) return 0;
            var best = typeof fn === "function" ? fn(this[0]) : this[0];
            for (var i = 1; i < this.length; i++) {
                var v = typeof fn === "function" ? fn(this[i]) : this[i];
                if (v < best) best = v;
            }
            return best;
        });
        __defArr("Max", function(fn) {
            if (this.length === 0) return 0;
            var best = typeof fn === "function" ? fn(this[0]) : this[0];
            for (var i = 1; i < this.length; i++) {
                var v = typeof fn === "function" ? fn(this[i]) : this[i];
                if (v > best) best = v;
            }
            return best;
        });
        __defArr("Average", function(fn) { return this.length === 0 ? 0 : this.Sum(fn) / this.length; });
        __defArr("Reverse", function() { return this.slice().reverse(); });
        __defArr("ToList", function() { return this.slice(); });
        __defArr("ToArray", function() { return this.slice(); });
        __defArr("ToHashSet", function() { return Array.from(new Set(this)); });
        __defArr("FindAll", Array.prototype.filter);
        __defArr("Find", function(pred) { return this.find(pred) ?? null; });
        __defArr("Exists", Array.prototype.some);
        __defArr("Concat", Array.prototype.concat);
        __defArr("Distinct", function() { return Array.from(new Set(this)); });
        __defArr("RemoveAll", function(pred) {
            if (typeof pred !== "function") return 0;
            var before = this.length;
            var kept = this.filter(function(x) { return !pred(x); });
            this.length = 0;
            for (var i = 0; i < kept.length; i++) this.push(kept[i]);
            return before - kept.length;
        });
        __defArr("Add", Array.prototype.push);
        __defArr("AddRange", function(arr) { if (arr) for (var i = 0; i < arr.length; i++) this.push(arr[i]); });
        __defArr("Remove", function(x) { var idx = this.indexOf(x); if (idx >= 0) { this.splice(idx, 1); return true; } return false; });
        __defArr("TakeLast", function(n) { return n <= 0 ? [] : this.slice(-n); });
        __defArr("Take", function(n) { return this.slice(0, Math.max(0, n)); });
        __defArr("Skip", function(n) { return this.slice(Math.max(0, n)); });
        __defArr("SkipWhile", function(pred) { var i = 0; while (i < this.length && pred(this[i])) i++; return this.slice(i); });
        __defArr("TakeWhile", function(pred) { var out = []; for (var i = 0; i < this.length && pred(this[i]); i++) out.push(this[i]); return out; });
        __defArr("UnionWith", function(arr) { if (arr) for (var i = 0; i < arr.length; i++) if (this.indexOf(arr[i]) < 0) this.push(arr[i]); });
        __defArr("Except", function(other) { var s = new Set(other || []); return this.filter(function(x) { return !s.has(x); }); });
        __defArr("Intersect", function(other) { var s = new Set(other || []); return this.filter(function(x) { return s.has(x); }); });
        __defArr("Append", function(x) { return this.concat([x]); });
        __defArr("Cast", function() { return this.slice(); });
        __defArr("OfType", function() { return this.slice(); });
        __defArr("Clear", function() { this.length = 0; });

        if (!Object.getOwnPropertyDescriptor(String.prototype, "Length")) {
            Object.defineProperty(String.prototype, "Length", { get: function() { return this.length; }, configurable: true });
        }
        if (!String.prototype.ToLower) String.prototype.ToLower = function() { return this.toLowerCase(); };
        if (!String.prototype.ToUpper) String.prototype.ToUpper = function() { return this.toUpperCase(); };
        if (!String.prototype.Trim) String.prototype.Trim = function() { return this.trim(); };
        if (!String.prototype.Substring) String.prototype.Substring = function(start, len) { return len === undefined ? this.substring(start) : this.substr(start, len); };
        if (!String.prototype.Contains) String.prototype.Contains = function(s, cmp) { return __isIgnoreCase(cmp) ? this.toLowerCase().indexOf(String(s).toLowerCase()) >= 0 : this.indexOf(String(s)) >= 0; };
        if (!String.prototype.StartsWith) String.prototype.StartsWith = function(s, cmp) { return __isIgnoreCase(cmp) ? this.toLowerCase().indexOf(String(s).toLowerCase()) === 0 : this.indexOf(String(s)) === 0; };
        if (!String.prototype.EndsWith) String.prototype.EndsWith = function(s, cmp) { return __isIgnoreCase(cmp) ? this.toLowerCase().endsWith(String(s).toLowerCase()) : this.endsWith(String(s)); };
        if (!String.prototype.Equals) String.prototype.Equals = function(o, cmp) { return __isIgnoreCase(cmp) ? String(this).toLowerCase() === String(o).toLowerCase() : String(this) === String(o); };
        if (!String.prototype.Split) String.prototype.Split = function(sep) { return this.split(sep); };
        if (!String.prototype.Replace) String.prototype.Replace = function(a, b) { return String(this).split(String(a)).join(String(b ?? "")); };
        if (!String.prototype.IndexOf) String.prototype.IndexOf = function(s, startOrCmp, cmp) {
            if (startOrCmp && typeof startOrCmp === "object") {
                return __isIgnoreCase(startOrCmp) ? this.toLowerCase().indexOf(String(s).toLowerCase()) : this.indexOf(String(s));
            }
            var from = typeof startOrCmp === "number" ? startOrCmp : 0;
            return __isIgnoreCase(cmp) ? this.toLowerCase().indexOf(String(s).toLowerCase(), from) : this.indexOf(String(s), from);
        };
        if (!String.prototype.LastIndexOf) String.prototype.LastIndexOf = function(s) { return this.lastIndexOf(String(s)); };
        if (!String.prototype.FormatForCompare) String.prototype.FormatForCompare = function() { return this.trim().toLowerCase(); };
        if (!String.prototype.PadLeft) String.prototype.PadLeft = function(n, ch) { return this.padStart(n, ch || " "); };
        if (!String.prototype.PadRight) String.prototype.PadRight = function(n, ch) { return this.padEnd(n, ch || " "); };
        if (!String.prototype.join) Object.defineProperty(String.prototype, "join", { value: function() { return String(this); }, writable: true, configurable: true, enumerable: false });
        var Enumerable = {
            Empty: function() { return []; },
            Range: function(start, count) {
                var a = [];
                for (var i = 0; i < count; i++) a.push(start + i);
                return a;
            }
        };

        if (typeof Bot !== "undefined") {
            if (!Bot.Config) {
                Bot.Config = {
                    Options: [],
                    MultipleOptions: [{ Key: "Generic", Value: [{ Category: "Generic", Name: "mode" }] }],
                    Get: function(catOrKey, optName) {
                        var c = String(catOrKey || "");
                        var n = String(optName || "");
                        if (c === "Generic" && n === "mode") return mergeOptionsEnum.all;
                        if (c === "mode" || n === "mode") return mergeOptionsEnum.all;
                        if (c === "Setup" && n === "ClassChoice") return 0;
                        if (c === "ClassChoice" || n === "ClassChoice") return 0;
                        if (c === "SkipOptions" || n === "SkipOptions") return true;
                        if (c === "UsePotions" || n === "UsePotions") return true;
                        if (c === "DoEnhancements" || n === "DoEnhancements") return false;
                        if (c === "scrollSelect" || n === "scrollSelect") return 2330;
                        if (c === "scrollAmount" || n === "scrollAmount") return -1;
                        return false;
                    },
                    Set: function(key, val) {},
                    Configure: function() {}
                };
            }
            if (!Bot.Lite) {
                Bot.Lite = {
                    FreezeMonsterPosition: false,
                    DisableFX: false,
                    UntargetSelf: true,
                    UntargetDead: true,
                    ReacceptQuest: false,
                    SmoothBackground: false,
                    CustomDropsUI: false
                };
            }
            if (!Bot.Events) {
                Bot.Events = {
                    RunToArea: function() {},
                    MonsterKilled: function() {},
                    ExtensionPacketReceived: function() {}
                };
            }
            if (!Bot.Handlers) {
                Bot.Handlers = { RegisterHandler: function() {}, Clear: function() {} };
            }
            if (!Bot.Skills) {
                Bot.Skills = {
                    StartAdvanced: function() {},
                    Start: function() {},
                    Stop: function() {},
                    UseSkill: function(i) { return Bot.Combat.UseSkill(i); }
                };
            }
            if (!Bot.Options) Bot.Options = {};
            if (!Bot.Quests) Bot.Quests = {};
            if (!Bot.Drops) Bot.Drops = {};
            if (!Bot.Inventory) Bot.Inventory = {};
            if (!Bot.Bank) Bot.Bank = {};
            if (!Bot.House) Bot.House = {};
            if (!Bot.Shop) Bot.Shop = { Load: function() {}, Buy: function() {}, Sell: function() {}, GetItems: function() { return []; }, GetID: function() { return 0; }, GetName: function() { return ""; }, GetIsLoaded: function() { return false; } };

            Bot.Shops = {
                get ID() { return typeof Bot.Shop.GetID === "function" ? Bot.Shop.GetID() : 0; },
                get Name() { return typeof Bot.Shop.GetName === "function" ? Bot.Shop.GetName() : ""; },
                get IsLoaded() { return typeof Bot.Shop.GetIsLoaded === "function" ? !!Bot.Shop.GetIsLoaded() : false; },
                get Items() { return typeof Bot.Shop.GetItems === "function" ? (Bot.Shop.GetItems() || []) : []; },
                Load: function(id) { if (typeof Bot.Shop.Load === "function") Bot.Shop.Load(id); },
                BuyItem: function(nameOrId, qty) { if (typeof Bot.Shop.Buy === "function") Bot.Shop.Buy(nameOrId, qty || 1); },
                SellItem: function(idOrName) { if (typeof Bot.Shop.Sell === "function") Bot.Shop.Sell(idOrName); }
            };

            Bot.TempInv = {
                get Items() { return typeof Bot.Inventory.GetTempItems === "function" ? (Bot.Inventory.GetTempItems() || []) : []; },
                GetQuantity: function(item) {
                    if (typeof item === "number") {
                        var found = (Bot.TempInv.Items || []).find(function(x) { return x.ID === item; });
                        return found ? (found.Quantity || 0) : 0;
                    }
                    return typeof Bot.Inventory.TempQuantity === "function" ? Bot.Inventory.TempQuantity(String(item)) : 0;
                },
                Contains: function(item, qty) { return Bot.TempInv.GetQuantity(item) >= (qty || 1); },
                includes: function(item) { return Bot.TempInv.GetQuantity(item) >= 1; }
            };

            var _nativeHouseContains = typeof Bot.House.Contains === "function" ? Bot.House.Contains : function() { return false; };
            var _nativeHouseGetItems = typeof Bot.House.GetItems === "function" ? Bot.House.GetItems : function() { return []; };
            Bot.House = {
                get Items() { return _nativeHouseGetItems() || []; },
                Contains: function(item, qty) { return _nativeHouseContains(String(item), qty || 1); },
                includes: function(item) { return _nativeHouseContains(String(item), 1); },
                FreeSlots: 50
            };

            function __matchAura(list, name) {
                var lower = String(name || "").trim().toLowerCase();
                if (!lower || !Array.isArray(list)) return null;
                for (var i = 0; i < list.length; i++) {
                    var a = list[i];
                    var n = String((a && (a.nam || a.name || a.Name)) || "").trim().toLowerCase();
                    if (n === lower) return a;
                }
                return null;
            }
            Bot.Self = {
                get Auras() { return (Bot.AurasNative && typeof Bot.AurasNative.GetSelfAuras === "function") ? (Bot.AurasNative.GetSelfAuras() || []) : []; },
                HasActiveAura: function(name) { return __matchAura(Bot.Self.Auras, name) !== null; },
                GetAura: function(name) { return __matchAura(Bot.Self.Auras, name); },
                GetAuraValue: function(name) { var a = __matchAura(Bot.Self.Auras, name); return a ? (Number(a.val ?? a.Value ?? 1) || 0) : 0; }
            };
            Bot.Target = {
                get Auras() { return (Bot.AurasNative && typeof Bot.AurasNative.GetTargetAuras === "function") ? (Bot.AurasNative.GetTargetAuras() || []) : []; },
                HasActiveAura: function(name) { return __matchAura(Bot.Target.Auras, name) !== null; },
                GetAura: function(name) { return __matchAura(Bot.Target.Auras, name); },
                GetAuraValue: function(name) { var a = __matchAura(Bot.Target.Auras, name); return a ? (Number(a.val ?? a.Value ?? 1) || 0) : 0; }
            };

            if (!Bot.UltraBossHelper) {
                Bot.UltraBossHelper = { EnableCounterAttack: function() {}, DisableCounterAttack: function() {}, Enable: function() {}, Disable: function() {} };
            }
            if (!Bot.Boosts) {
                Bot.Boosts = { GetBoostID: function() { return 0; }, UseBoost: function() {}, Start: function() {}, Stop: function() {}, UsingBoost: function() { return false; }, Enabled: false };
            }
            if (!Bot.Random) {
                Bot.Random = new Random();
            }
            if (Bot.Combat && !Bot.Combat.CancelAutoAttack) {
                Bot.Combat.CancelAutoAttack = function() { Bot.Combat.CancelTarget(); };
            }

            if (Bot.Player) {
                Object.defineProperty(Bot.Player, "CurrentClass", {
                    get: function() {
                        if (typeof Bot.Player.GetCurrentClass === "function") {
                            return Bot.Player.GetCurrentClass() || { Name: "Generic", Rank: 10, ID: 0 };
                        }
                        return { Name: "Generic", Rank: 10, ID: 0 };
                    },
                    configurable: true
                });
                Object.defineProperty(Bot.Player, "CurrentClassRank", {
                    get: function() {
                        var cc = Bot.Player.CurrentClass;
                        return (cc && typeof cc.Rank === "number") ? cc.Rank : 10;
                    },
                    configurable: true
                });
                Object.defineProperty(Bot.Player, "Target", {
                    get: function() { return typeof Bot.Player.GetTarget === "function" ? (Bot.Player.GetTarget() || null) : null; },
                    configurable: true
                });
                Object.defineProperty(Bot.Player, "HasTarget", {
                    get: function() { return Bot.Player.Target !== null; },
                    configurable: true
                });
                Object.defineProperty(Bot.Player, "X", {
                    get: function() { return (Bot.Flash && typeof Bot.Flash.GetGameObject === "function") ? (Number(Bot.Flash.GetGameObject("world.myAvatar.pMC.x")) || 0) : 0; },
                    configurable: true
                });
                Object.defineProperty(Bot.Player, "Y", {
                    get: function() { return (Bot.Flash && typeof Bot.Flash.GetGameObject === "function") ? (Number(Bot.Flash.GetGameObject("world.myAvatar.pMC.y")) || 0) : 0; },
                    configurable: true
                });
                Object.defineProperty(Bot.Player, "Position", {
                    get: function() { return { X: Bot.Player.X, Y: Bot.Player.Y }; },
                    configurable: true
                });
                if (!Bot.Player.SetSpawnPoint) Bot.Player.SetSpawnPoint = function() {};
                if (!Bot.Player.IsLoggedIn) {
                    Bot.Player.IsLoggedIn = function() {
                        return typeof Bot.Player.LoggedIn === "function" ? Bot.Player.LoggedIn() : Boolean(Bot.Player.LoggedIn);
                    };
                }
            }

            if (Bot.Map) {
                Object.defineProperty(Bot.Map, "FullName", {
                    get: function() { return typeof Bot.Map.GetFullName === "function" ? Bot.Map.GetFullName() : Bot.Map.Name(); },
                    configurable: true
                });
                Object.defineProperty(Bot.Map, "RoomID", {
                    get: function() { return typeof Bot.Map.GetRoomID === "function" ? Bot.Map.GetRoomID() : 1; },
                    configurable: true
                });
                if (!Bot.Map.PlayerNames) Bot.Map.PlayerNames = [];
                if (!Bot.Map.PlayerExists) Bot.Map.PlayerExists = function() { return false; };
                if (!Bot.Map.TryGetPlayer) Bot.Map.TryGetPlayer = function() { return false; };
            }

            Bot.Monsters = {
                get CurrentMonsters() { return Bot.Combat.Monsters() || []; },
                get CurrentAvailableMonsters() { return Bot.Combat.Monsters() || []; },
                get MapMonsters() { return (Bot.Combat.AllMonsters ? Bot.Combat.AllMonsters() : Bot.Combat.Monsters()) || []; },
                TryGetMonster: function(name) {
                    var list = Bot.Monsters.MapMonsters;
                    var lower = String(name || "").toLowerCase();
                    return list.some(function(m) { return String(m.Name || m.name || "").toLowerCase().indexOf(lower) >= 0; });
                }
            };

            if (!Bot.Send) {
                Bot.Send = { Packet: function(p) { Bot.SendPacket(String(p)); } };
            }
            if (!Bot.Flash) {
                Bot.Flash = {
                    GetGameObject: function() { return null; },
                    SetGameObject: function() {},
                    Call: function() { return null; },
                    CallGameFunction: function() { return null; }
                };
            }

            if (!Bot.Reputation) {
                Bot.Reputation = {
                    GetRank: function() { return 0; },
                    HasRank: function() { return false; },
                    GetFactions: function() { return []; }
                };
            }
            Object.defineProperty(Bot.Reputation, "FactionList", {
                get: function() { return typeof Bot.Reputation.GetFactions === "function" ? (Bot.Reputation.GetFactions() || []) : []; },
                configurable: true
            });
            Object.defineProperty(Bot.Reputation, "ReputationList", {
                get: function() { return Bot.Reputation.FactionList; },
                configurable: true
            });

            if (!Bot.Quests.CanCompleteFullCheck) Bot.Quests.CanCompleteFullCheck = function(id) { return typeof Bot.Quests.CanComplete === "function" ? !!Bot.Quests.CanComplete(id) : false; };
            if (!Bot.Quests.IsAvailable) Bot.Quests.IsAvailable = function(id) { return !(Bot.Quests.IsDailyComplete && Bot.Quests.IsDailyComplete(id)); };
            if (!Bot.Quests.IsUnlocked) Bot.Quests.IsUnlocked = function() { return true; };
            if (!Bot.Quests.IsDailyComplete) Bot.Quests.IsDailyComplete = function() { return false; };
            if (!Bot.Quests.HasBeenCompleted) Bot.Quests.HasBeenCompleted = function() { return false; };
            if (!Bot.Quests.HasAchievement) Bot.Quests.HasAchievement = function() { return false; };
            if (!Bot.Quests.Abandon) Bot.Quests.Abandon = function() {};
            if (!Bot.Quests.UpdateQuest) Bot.Quests.UpdateQuest = function(id) { Bot.Quests.Load([id]); };
            if (!Bot.Quests.EnsureLoad) Bot.Quests.EnsureLoad = function(id) { return Core.EnsureLoad(id); };
            if (!Bot.Quests.UnregisterQuests) Bot.Quests.UnregisterQuests = function() {};
            if (!Bot.Quests.Tree) Bot.Quests.Tree = [];
            if (!Bot.Quests.Active) Bot.Quests.Active = [];

            var _nativePickup = typeof Bot.Drops.Pickup === "function" ? Bot.Drops.Pickup : function() {};
            Bot.Drops.Pickup = function() {
                for (var i = 0; i < arguments.length; i++) {
                    var a = arguments[i];
                    if (Array.isArray(a)) {
                        for (var j = 0; j < a.length; j++) _nativePickup(String(a[j]));
                    } else if (a != null) {
                        _nativePickup(String(a));
                    }
                }
            };
            Object.defineProperty(Bot.Drops, "CurrentDrops", {
                get: function() { return typeof Bot.Drops.GetCurrentDrops === "function" ? (Bot.Drops.GetCurrentDrops() || []) : []; },
                configurable: true
            });
            Bot.Drops.Exists = function(name) {
                var lower = String(name || "").toLowerCase();
                return (Bot.Drops.CurrentDrops || []).some(function(d) { return String(d || "").toLowerCase() === lower; });
            };
            if (!Bot.Drops.Add) Bot.Drops.Add = function() { Core.AddDrop.apply(Core, arguments); };
            if (!Bot.Drops.Remove) Bot.Drops.Remove = function() {};
            if (!Bot.Drops.Start) Bot.Drops.Start = function() {};
            if (!Bot.Drops.Stop) Bot.Drops.Stop = function() {};

            if (!Bot.Servers) Bot.Servers = { SetLoginInfo: function() {}, GetServers: function() { return []; }, ServerList: [] };
            if (!Bot.Accounts) Bot.Accounts = { GetAllAccounts: function() { return []; } };
            Object.defineProperty(Bot, "ShouldExit", {
                get: function() { return Bot.ShouldStop(); },
                configurable: true
            });
            if (!Bot.Stop) Bot.Stop = function() {};
            if (!Bot.StopSync) Bot.StopSync = function() { Bot.Stop(); };
            if (!Bot.StopAsync) Bot.StopAsync = function() { Bot.Stop(); };

            var _nativeInvContains = typeof Bot.Inventory.Contains === "function" ? Bot.Inventory.Contains : function() { return false; };
            var _nativeInvQty = typeof Bot.Inventory.GetQuantity === "function" ? Bot.Inventory.GetQuantity : function() { return 0; };
            Bot.Inventory.Contains = function(item, qty) { return _nativeInvContains(String(item), qty || 1); };
            Bot.Inventory.GetQuantity = function(item) { return _nativeInvQty(String(item)); };
            Object.defineProperty(Bot.Inventory, "Items", {
                get: function() { return typeof Bot.Inventory.GetItems === "function" ? (Bot.Inventory.GetItems() || []) : []; },
                configurable: true
            });
            Bot.Inventory.GetItem = function(nameOrId) {
                var s = String(nameOrId ?? "").trim();
                var lower = s.toLowerCase();
                return (Bot.Inventory.Items || []).find(function(i) {
                    return String(i.ID) === s || String(i.Name || "").toLowerCase() === lower;
                }) || null;
            };
            Bot.Inventory.EnsureToBank = function() {
                for (var i = 0; i < arguments.length; i++) {
                    var a = arguments[i];
                    if (Array.isArray(a)) {
                        for (var j = 0; j < a.length; j++) if (typeof Bot.Bank.FromInventory === "function") Bot.Bank.FromInventory(String(a[j]));
                    } else if (a != null && typeof Bot.Bank.FromInventory === "function") {
                        Bot.Bank.FromInventory(String(a));
                    }
                }
            };
            Bot.Inventory.EquipUsableItem = function(name) { if (name && typeof Bot.Inventory.Equip === "function") Bot.Inventory.Equip(String(name)); };
            if (!Bot.Inventory.TempQuantity) Bot.Inventory.TempQuantity = function(name) { return Bot.TempInv.GetQuantity(name); };
            if (!Bot.Inventory.IsMaxStack) Bot.Inventory.IsMaxStack = function(name) {
                var it = Bot.Inventory.GetItem(name);
                return it ? (it.MaxStack > 0 && it.Quantity >= it.MaxStack) : false;
            };
            if (!Bot.Inventory.IsFavorited) Bot.Inventory.IsFavorited = function() { return false; };
            if (!Bot.Inventory.IsEquipped) Bot.Inventory.IsEquipped = function(name) {
                var lower = String(name || "").toLowerCase();
                return (Bot.Inventory.Items || []).some(function(i) { return i.Equipped && (String(i.Name || "").toLowerCase() === lower || String(i.ID) === lower); });
            };
            if (!Bot.Inventory.includes) Bot.Inventory.includes = function(x) { return Bot.Inventory.Contains(String(x), 1); };

            var _nativeBankContains = typeof Bot.Bank.Contains === "function" ? Bot.Bank.Contains : function() { return false; };
            Bot.Bank.Contains = function(item, qty) { return _nativeBankContains(String(item), qty || 1); };
            Object.defineProperty(Bot.Bank, "Items", {
                get: function() { return typeof Bot.Bank.GetItems === "function" ? (Bot.Bank.GetItems() || []) : []; },
                configurable: true
            });
            Object.defineProperty(Bot.Bank, "Loaded", {
                get: function() { return typeof Bot.Bank.GetLoaded === "function" ? !!Bot.Bank.GetLoaded() : false; },
                configurable: true
            });
            Bot.Bank.EnsureToInventory = function(item) {
                if (item != null && typeof Bot.Bank.ToInventory === "function") {
                    Bot.Bank.ToInventory(String(item));
                    Sleep(300);
                }
            };
            Bot.Bank.EnsureToBank = function(item) {
                if (item != null && typeof Bot.Bank.FromInventory === "function") {
                    Bot.Bank.FromInventory(String(item));
                    Sleep(300);
                }
            };
            if (!Bot.Bank.includes) Bot.Bank.includes = function(x) { return Bot.Bank.Contains(String(x), 1); };

            if (!Bot.ShowMessageBox) {
                Bot.ShowMessageBox = function(msg, title) { Log("[" + (title || "Notice") + "] " + msg); return { Text: "Auto Mode", TextInput: "" }; };
            }

            Bot.Wait = {
                ForMapLoad: function(map, timeoutMs) {
                    var target = __normalizeMap(map);
                    var limit = (timeoutMs && timeoutMs > 60) ? timeoutMs : ((timeoutMs || 20) * 250);
                    if (limit > 10000) limit = 10000;
                    var waited = 0;
                    while (!Bot.ShouldStop() && waited < limit) {
                        if (__normalizeMap(Bot.Map.Name()) === target) return true;
                        Sleep(250);
                        waited += 250;
                    }
                    return __normalizeMap(Bot.Map.Name()) === target;
                },
                ForCell: function(cell, timeoutMs) {
                    var target = String(cell || "").toLowerCase();
                    var limit = (timeoutMs && timeoutMs > 60) ? timeoutMs : ((timeoutMs || 15) * 250);
                    var waited = 0;
                    while (!Bot.ShouldStop() && waited < limit) {
                        if (Bot.Player.Cell().toLowerCase() === target) return true;
                        Sleep(200);
                        waited += 200;
                    }
                    return Bot.Player.Cell().toLowerCase() === target;
                },
                ForCellChange: function(cell, timeoutMs) { return Bot.Wait.ForCell(cell, timeoutMs); },
                ForPickup: function(item, timeoutMs) { Sleep(Math.min((timeoutMs && timeoutMs > 60) ? timeoutMs : 500, 1000)); return true; },
                ForDrop: function(item, timeoutMs) { Sleep(Math.min((timeoutMs && timeoutMs > 60) ? timeoutMs : 500, 1000)); return true; },
                ForItemBuy: function(timeoutMs) { Sleep(Math.min((timeoutMs && timeoutMs > 60) ? timeoutMs : 600, 1200)); return true; },
                ForItemEquip: function(item, timeoutMs) { Sleep(400); return true; },
                ForItemSell: function(timeoutMs) { Sleep(400); return true; },
                ForBankLoad: function(timeoutMs) {
                    return Bot.Wait.ForTrue(function() { return Bot.Bank.Loaded; }, timeoutMs || 12);
                },
                ForQuestLoad: function(id, timeoutMs) {
                    return Bot.Wait.ForTrue(function() { return Bot.Quests.Get && Bot.Quests.Get(id) != null; }, timeoutMs || 12);
                },
                ForMonsterSpawn: function(name, timeoutMs) {
                    return Bot.Wait.ForTrue(function() {
                        var mons = Bot.Monsters.CurrentAvailableMonsters || [];
                        if (!name || name === "*") return mons.some(function(m) { return m.Alive || m.alive; });
                        var lower = String(name).toLowerCase();
                        return mons.some(function(m) { return (m.Alive || m.alive) && String(m.Name || m.name || "").toLowerCase().indexOf(lower) >= 0; });
                    }, timeoutMs || 16);
                },
                ForPlayerCount: function(count, timeoutMs) { Sleep(400); return true; },
                ForQuestAccept: function(id) { Sleep(400); return Bot.Quests.IsInProgress(id); },
                ForQuestComplete: function(id) { Sleep(500); return true; },
                ForTrue: function(fn, timeout) {
                    var limit = (timeout && timeout > 60) ? timeout : ((timeout || 20) * 250);
                    if (limit > 8000) limit = 8000;
                    var waited = 0;
                    while (!Bot.ShouldStop() && waited < limit) {
                        if (fn && fn()) return true;
                        Sleep(250);
                        waited += 250;
                    }
                    return !!(fn && fn());
                },
                ForActionCooldown: function() { Sleep(300); },
                ForCombatExit: function() { Sleep(600); }
            };
        }

        var _CoreImpl = {
            get IsMember() { return typeof Bot.Player.IsMember === "function" ? !!Bot.Player.IsMember() : false; },
            SoloClass: "Generic",
            FarmClass: "Generic",
            PrivateRooms: true,
            PrivateRoomNumber: 99999,
            InventoryBagFreeSlots: 50,
            SkipOptions: "SkipOptions",
            Badges: [],
            BankingBlackList: [],
            CompiledScript: function() { return ""; },
            Username: function() { return typeof Bot.Player.Username === "function" ? Bot.Player.Username() : ""; },
            FromTo: function(start, end) {
                var a = [];
                var s = parseInt(start, 10) || 0;
                var e = parseInt(end, 10) || s;
                if (s <= e) {
                    for (var i = s; i <= e; i++) a.push(i);
                } else {
                    for (var j = s; j >= e; j--) a.push(j);
                }
                return a;
            },
            PointsToLevel: function(pts) {
                var table = [0, 900, 3600, 10000, 22500, 44100, 78400, 129600, 202500, 302500];
                var p = Number(pts) || 0;
                for (var r = table.length - 1; r >= 0; r--) {
                    if (p >= table[r]) return r + 1;
                }
                return 1;
            },
            _CalcBuyQuantity: function(item, quant) {
                var desired = Math.max(1, Number(quant) || 1);
                var id = item && item.ID;
                var maxStack = (item && item.MaxStack > 0) ? item.MaxStack : 99999;
                var have = id ? (Bot.Inventory.GetQuantity(String(id)) + (Bot.Bank.Contains(String(id), 1) ? 1 : 0)) : 0;
                return Math.max(0, Math.min(desired, maxStack - have));
            },
            GetShopItems: function(map, shopId) {
                if (map) Core.Join(map);
                if (!shopId) return Bot.Shops.Items || [];
                for (var attempt = 0; attempt < 3 && !Bot.ShouldStop(); attempt++) {
                    if (Bot.Shops.IsLoaded && Bot.Shops.ID === shopId) {
                        var loaded = Bot.Shops.Items || [];
                        if (loaded.length > 0) return loaded;
                    }
                    Bot.Shops.Load(shopId);
                    Bot.Wait.ForTrue(function() {
                        return Bot.Shops.IsLoaded && Bot.Shops.ID === shopId && (Bot.Shops.Items || []).length > 0;
                    }, 12);
                    var items = Bot.Shops.Items || [];
                    if (Bot.Shops.ID === shopId && items.length > 0) return items;
                    Sleep(350);
                }
                return Bot.Shops.Items || [];
            },
            isSeasonalMapActive: function(map, log) {
                if (!map) return true;
                var target = __normalizeMap(map);
                if (__normalizeMap(Bot.Map.Name()) === target) return true;
                Core.Join(map);
                var active = __normalizeMap(Bot.Map.Name()) === target;
                if (!active && log !== false) {
                    Core.Logger("Seasonal map '" + map + "' is not currently active.");
                }
                return active;
            },
            QuestRewards: function(questId) {
                var q = Core.EnsureLoad(questId);
                return (q && Array.isArray(q.Rewards)) ? q.Rewards.map(function(r) { return r.Name; }).filter(Boolean) : [];
            },
            HasAchievement: function(id, ia) {
                return typeof Bot.Quests.HasAchievement === "function" ? !!Bot.Quests.HasAchievement(id, ia || "ia0") : false;
            },
            HasWebBadge: function() { return false; },
            Faction: function(name) {
                var lower = String(name || "").toLowerCase();
                return (Bot.Reputation.FactionList || []).find(function(f) { return String(f.Name || "").toLowerCase() === lower; }) || null;
            },
            HasClassEquipped: function(name) {
                var cc = Bot.Player.CurrentClass;
                return cc ? String(cc.Name || "").toLowerCase() === String(name || "").toLowerCase() : false;
            },
            CheckClassRank: function(cur, name) {
                var cc = Bot.Player.CurrentClass;
                return (cc && typeof cc.Rank === "number") ? cc.Rank : 10;
            },
            AntiLag: function(on) { Bot.Options.LagKiller(!!on); },
            Boot: function() { Log("[Core] Boot"); },
            RunCore: function() { Log("[Core] RunCore"); },
            SetOptions: function(disableClassSwap) {
                if (disableClassSwap === false) {
                    Bot.Combat.CancelTarget();
                    return;
                }
                Bot.Options.InfiniteRange(true);
                Log("[Core] Options applied.");
            },
            CBOBool: function(name, fallback) { return !!fallback; },
            CBOInt: function(name, fallback) { return fallback || 0; },
            CBOString: function(name, fallback) { return fallback || ""; },
            OneTimeMessage: function(title, msg) { Log("[" + title + "] " + msg); },
            Logger: function(msg) { Log("[Core] " + msg); },
            Log: function(msg) { Log("[Core] " + msg); },
            DebugLogger: function(msg) { Log("[Debug] " + msg); },
            Sleep: function(ms) { Sleep(ms || 500); },
            CancelTarget: function() { Bot.Combat.CancelTarget(); },
            Cast: function(skill) { Bot.Combat.UseSkill(skill); },
            Equip: function(item) { if (item) Bot.Inventory.Equip(String(item)); },
            EquipConsumable: function(item) { if (item) Bot.Inventory.Equip(String(item)); },
            UsePotion: function() {},
            EnableSkills: function() {},
            DisableSkills: function() {},
            CanWeAggro: function() { return true; },
            ByPassCheck: function() { return false; },
            SavedState: function() {},
            CheckSaveState: function() { return false; },
            ExecuteSaveState: function() {},
            GetItemProperty: function(item, prop) {
                var it = Bot.Inventory.GetItem(item);
                return (it && prop in it) ? it[prop] : null;
            },
            dynamicQuant: function(item, isTemp) {
                return isTemp ? Bot.TempInv.GetQuantity(item) : Bot.Inventory.GetQuantity(String(item));
            },
            Unbank: function() {
                if (typeof Bot.Bank.ToInventory !== "function") return;
                for (var i = 0; i < arguments.length; i++) {
                    var arg = arguments[i];
                    if (Array.isArray(arg)) {
                        for (var j = 0; j < arg.length; j++) Bot.Bank.ToInventory(String(arg[j]));
                    } else if (typeof arg === "string" || typeof arg === "number") {
                        Bot.Bank.ToInventory(String(arg));
                    }
                }
            },
            ToBank: function() {
                if (typeof Bot.Bank.FromInventory !== "function") return;
                for (var i = 0; i < arguments.length; i++) {
                    var arg = arguments[i];
                    if (Array.isArray(arg)) {
                        for (var j = 0; j < arg.length; j++) Bot.Bank.FromInventory(String(arg[j]));
                    } else if (typeof arg === "string" || typeof arg === "number") {
                        Bot.Bank.FromInventory(String(arg));
                    }
                }
            },
            ToHouse: function() {},
            SellItem: function(item, all, quant) {
                if (item != null) Bot.Shops.SellItem(item);
            },
            SendPackets: function(pkt, times, toClient) {
                if (!pkt) return;
                var n = Math.max(1, Math.min(20, times || 1));
                for (var i = 0; i < n && !Bot.ShouldStop(); i++) {
                    Bot.SendPacket(String(pkt));
                    Sleep(350);
                }
            },
            Pickup: function() { Bot.Drops.Pickup.apply(Bot.Drops, arguments); },
            WaitForDrop: function(item) { Bot.Wait.ForDrop(item); },
            ChangePublicRoom: function() {},
            IsCompletedBefore: function(questId) {
                return typeof Bot.Quests.HasBeenCompleted === "function" ? !!Bot.Quests.HasBeenCompleted(questId) : false;
            },
            isCompletedBefore: function(questId) {
                return typeof Bot.Quests.HasBeenCompleted === "function" ? !!Bot.Quests.HasBeenCompleted(questId) : false;
            },
            InitializeWithRetries: function(fn) {
                try { return typeof fn === "function" ? fn() : null; } catch (e) { return null; }
            },
            EnsureLoad: function(questId) {
                if (typeof questId !== "number" || !isFinite(questId) || questId <= 0) {
                    return null;
                }
                if (typeof Bot.Quests.Get === "function") {
                    var cached = Bot.Quests.Get(questId);
                    if (cached && cached.ID) return cached;
                }
                Bot.Quests.Load([questId]);
                if (typeof Bot.Quests.Get === "function") {
                    for (var i = 0; i < 4 && !Bot.ShouldStop(); i++) {
                        var q = Bot.Quests.Get(questId);
                        if (q && q.ID) return q;
                        Sleep(250);
                    }
                }
                return { ID: questId, Name: "Quest", Requirements: [], Rewards: [], AcceptRequirements: [] };
            },
            RequireQuest: function() {},
            AddDrop: function() {
                function pushName(val) {
                    if (typeof val === "string" && val.length > 0) {
                        if (_dropsWhitelist.indexOf(val) < 0) _dropsWhitelist.push(val);
                    } else if (typeof val === "number" && val > 0) {
                        var idKey = String(val);
                        if (_dropsWhitelist.indexOf(idKey) < 0) _dropsWhitelist.push(idKey);
                        var shopList = Bot.Shops.Items || [];
                        for (var s = 0; s < shopList.length; s++) {
                            var si = shopList[s];
                            if (si.ID === val && si.Name) { pushName(si.Name); return; }
                            if (Array.isArray(si.Requirements)) {
                                for (var r = 0; r < si.Requirements.length; r++) {
                                    if (si.Requirements[r].ID === val && si.Requirements[r].Name) {
                                        pushName(si.Requirements[r].Name);
                                        return;
                                    }
                                }
                            }
                        }
                    }
                }
                for (var i = 0; i < arguments.length; i++) {
                    var arg = arguments[i];
                    if (Array.isArray(arg)) {
                        for (var j = 0; j < arg.length; j++) pushName(arg[j]);
                    } else {
                        pushName(arg);
                    }
                }
                if (_dropsWhitelist.length > 0) {
                    Bot.Drops.RejectExcept(_dropsWhitelist);
                }
            },
            Join: function(map, cell, pad) {
                if (!map) return;
                var c = (typeof cell === "string" && cell.length > 0) ? cell : "Enter";
                var p = (typeof pad === "string" && pad.length > 0) ? pad : "Spawn";
                var targetMap = __normalizeMap(map);
                if (__normalizeMap(Bot.Map.Name()) !== targetMap) {
                    Log("[Core] Joining " + map + " (" + c + ")");
                    Bot.Map.Join(map, c, p);
                    Bot.Wait.ForMapLoad(map, 6000);
                    Sleep(650);
                    if (c !== "Enter" && Bot.Player.Cell().toLowerCase() !== c.toLowerCase()) {
                        Bot.Map.Jump(c, p);
                        Sleep(500);
                    }
                } else if (c !== "Enter" && Bot.Player.Cell().toLowerCase() !== c.toLowerCase()) {
                    Bot.Map.Jump(c, p);
                    Sleep(500);
                }
            },
            Jump: function(cell, pad) {
                var c = (typeof cell === "string" && cell.length > 0) ? cell : "Enter";
                var p = (typeof pad === "string" && pad.length > 0) ? pad : "Left";
                Bot.Map.Jump(c, p);
                Sleep(400);
            },
            ChooseBestCell: function(monster) {
                var lower = String(monster || "*").toLowerCase();
                var mons = Bot.Monsters.MapMonsters || [];
                for (var i = 0; i < mons.length; i++) {
                    var m = mons[i];
                    var mName = String(m.Name || m.name || "").toLowerCase();
                    var mCell = m.Cell || m.cell || "";
                    if (mCell && (lower === "*" || mName.indexOf(lower) >= 0)) {
                        Core.Jump(mCell, "Left");
                        return mCell;
                    }
                }
                return Bot.Player.Cell();
            },
            CheckInventory: function(item, quantityOrAny, toInv) {
                function hasSingle(singleItem, qty, shouldUnbank) {
                    var key = String(singleItem);
                    if (Bot.Inventory.Contains(key, qty)) return true;
                    if (Bot.Bank.Contains(key, qty)) {
                        if (shouldUnbank) Bot.Bank.EnsureToInventory(key);
                        return true;
                    }
                    return false;
                }
                if (Array.isArray(item)) {
                    var checkAny = (typeof quantityOrAny === "boolean") ? quantityOrAny : false;
                    var qty = (typeof quantityOrAny === "number") ? quantityOrAny : 1;
                    var shouldUnbank = (typeof toInv === "boolean") ? toInv : false;
                    if (item.length === 0) return true;
                    for (var i = 0; i < item.length; i++) {
                        var has = hasSingle(item[i], qty, shouldUnbank);
                        if (checkAny && has) return true;
                        if (!checkAny && !has) return false;
                    }
                    return !checkAny;
                }
                var singleQty = (typeof quantityOrAny === "number") ? quantityOrAny : 1;
                var singleUnbank = (typeof quantityOrAny === "boolean") ? quantityOrAny : ((typeof toInv === "boolean") ? toInv : false);
                return hasSingle(item, singleQty, singleUnbank);
            },
            EquipClass: function(classType) {},
            EnsureAccept: function() {
                var allOk = true;
                for (var i = 0; i < arguments.length; i++) {
                    var q = arguments[i];
                    if (Array.isArray(q)) {
                        for (var j = 0; j < q.length; j++) {
                            if (typeof q[j] === "number" && q[j] > 0) {
                                Bot.Quests.EnsureAccept(q[j]);
                                if (!Bot.Quests.IsInProgress(q[j])) allOk = false;
                            }
                        }
                    } else if (typeof q === "number" && q > 0) {
                        Bot.Quests.EnsureAccept(q);
                        if (!Bot.Quests.IsInProgress(q)) allOk = false;
                    }
                }
                return allOk;
            },
            _EnsureQuestAccepted: function(questId) {
                if (!questId || questId <= 0) return true;
                if (Bot.Quests.IsInProgress(questId)) return true;
                Core.EnsureAccept(questId);
                if (Bot.Quests.IsInProgress(questId)) return true;

                if (!Bot.ShouldStop()) {
                    Bot.Combat.CancelTarget();
                    Core.JumpWait();
                    Sleep(900);
                    Core.EnsureAccept(questId);
                }
                if (!Bot.Quests.IsInProgress(questId)) {
                    Log("[Quest] Skipping combat: quest #" + questId + " could not be accepted.");
                    return false;
                }
                return true;
            },
            EnsureAcceptmultiple: function() {
                Core.EnsureAccept.apply(Core, arguments);
            },
            AbandonQuest: function() {
                for (var i = 0; i < arguments.length; i++) {
                    var q = arguments[i];
                    if (Array.isArray(q)) {
                        for (var j = 0; j < q.length; j++) Bot.Quests.Abandon(q[j]);
                    } else if (typeof q === "number") {
                        Bot.Quests.Abandon(q);
                    }
                }
            },
            ResetQuest: function(id) {
                if (typeof id === "number" && id > 0) {
                    Bot.Quests.Abandon(id);
                    Sleep(300);
                    Bot.Quests.EnsureAccept(id);
                }
            },
            EnsureComplete: function(questId, itemId) {
                Bot.Quests.EnsureComplete(questId, itemId === undefined ? -1 : itemId);
            },
            EnsureCompleteChoose: function(questId, chooseItems) {
                var chosenId = -1;
                if (Array.isArray(chooseItems) && chooseItems.length > 0) {
                    var q = Core.EnsureLoad(questId);
                    if (q && Array.isArray(q.Rewards)) {
                        for (var i = 0; i < chooseItems.length; i++) {
                            var want = String(chooseItems[i] || "").toLowerCase();
                            var match = q.Rewards.find(function(r) { return String(r.Name || "").toLowerCase() === want; });
                            if (match && match.ID > 0) { chosenId = match.ID; break; }
                        }
                    }
                }
                Bot.Quests.EnsureComplete(questId, chosenId);
            },
            EnsureCompleteMulti: function(questId, quant) {
                var n = quant || 1;
                for (var i = 0; i < n && !Bot.ShouldStop(); i++) {
                    if (!Bot.Quests.CanComplete(questId)) break;
                    Bot.Quests.EnsureComplete(questId, -1);
                    Sleep(400);
                }
            },
            RegisterQuests: function() {
                for (var i = 0; i < arguments.length; i++) {
                    var q = arguments[i];
                    if (Array.isArray(q)) {
                        for (var j = 0; j < q.length; j++) {
                            if (typeof q[j] === "number" && _registeredQuests.indexOf(q[j]) < 0) _registeredQuests.push(q[j]);
                        }
                    } else if (typeof q === "number" && _registeredQuests.indexOf(q) < 0) {
                        _registeredQuests.push(q);
                    }
                }
                if (_registeredQuests.length > 0) {
                    Bot.Quests.Load(_registeredQuests);
                    for (var k = 0; k < _registeredQuests.length; k++) {
                        Bot.Quests.EnsureAccept(_registeredQuests[k]);
                    }
                }
            },
            CancelRegisteredQuests: function() {
                _registeredQuests = [];
            },
            _EnsureRegisteredQuests: function() {
                if (_registeredQuests.length === 0) return true;
                var anyAccepted = false;
                for (var r = 0; r < _registeredQuests.length && !Bot.ShouldStop(); r++) {
                    var rqid = _registeredQuests[r];
                    if (!Bot.Quests.IsInProgress(rqid)) Bot.Quests.EnsureAccept(rqid);
                    if (Bot.Quests.IsInProgress(rqid)) anyAccepted = true;
                }
                return anyAccepted;
            },
            _TurnInRegisteredQuests: function() {
                for (var i = 0; i < _registeredQuests.length && !Bot.ShouldStop(); i++) {
                    var qid = _registeredQuests[i];
                    if (Bot.Quests.CanComplete(qid)) {
                        Bot.Quests.EnsureComplete(qid, -1);
                        Bot.Quests.EnsureAccept(qid);
                    }
                }
            },
            KillMonster: function(map, cell, pad, monster, item, quant, isTemp) {
                Core.Join(map, cell, pad);
                if (typeof quant === "boolean") { isTemp = quant; quant = 1; }
                if (typeof item === "boolean") { item = null; quant = 1; }
                if (_registeredQuests.length > 0 && !Core._EnsureRegisteredQuests()) {
                    Log("[Quest] Registered quest(s) could not be accepted; skipping KillMonster.");
                    return;
                }
                if (!item) {
                    if (typeof monster === "number") {
                        Bot.Combat.AttackID(monster);
                        Bot.Combat.SkillRotation();
                    } else {
                        Bot.Combat.Kill(monster || "*");
                    }
                    return;
                }
                if (!isTemp) Core.AddDrop(item);
                var targetQty = quant || 1;
                while (!Bot.ShouldStop()) {
                    if (!Bot.Player.IsLoggedIn()) { Sleep(1000); continue; }
                    var have = isTemp ? Bot.TempInv.GetQuantity(item) : Bot.Inventory.GetQuantity(String(item));
                    if (have >= targetQty) break;
                    if (_registeredQuests.length > 0 && !Core._EnsureRegisteredQuests()) {
                        Log("[Quest] Registered quest(s) could not be accepted; stopping KillMonster loop.");
                        break;
                    }
                    if (typeof monster === "number") {
                        Bot.Combat.AttackID(monster);
                        Bot.Combat.SkillRotation();
                    } else {
                        Bot.Combat.Kill(monster || "*");
                    }
                    if (_dropsWhitelist.length > 0) Bot.Drops.RejectExcept(_dropsWhitelist);
                    Core._TurnInRegisteredQuests();
                    Sleep(250);
                }
            },
            HuntMonster: function(map, monster, item, quant, isTemp) {
                Core.Join(map, "Enter", "Spawn");
                if (typeof quant === "boolean") { isTemp = quant; quant = 1; }
                if (typeof item === "boolean") { item = null; quant = 1; }
                if (_registeredQuests.length > 0 && !Core._EnsureRegisteredQuests()) {
                    Log("[Quest] Registered quest(s) could not be accepted; skipping HuntMonster.");
                    return;
                }
                if (!item) {
                    Bot.Combat.Hunt(monster || "*");
                    return;
                }
                if (!isTemp) Core.AddDrop(item);
                var targetQty = quant || 1;
                while (!Bot.ShouldStop()) {
                    if (!Bot.Player.IsLoggedIn()) { Sleep(1000); continue; }
                    var have = isTemp ? Bot.TempInv.GetQuantity(item) : Bot.Inventory.GetQuantity(String(item));
                    if (have >= targetQty) break;
                    if (_registeredQuests.length > 0 && !Core._EnsureRegisteredQuests()) {
                        Log("[Quest] Registered quest(s) could not be accepted; stopping HuntMonster loop.");
                        break;
                    }
                    Bot.Combat.Hunt(monster || "*");
                    if (_dropsWhitelist.length > 0) Bot.Drops.RejectExcept(_dropsWhitelist);
                    Core._TurnInRegisteredQuests();
                    Sleep(250);
                }
            },
            HuntMonsterQuest: function(questId) {
                if (!questId) return;
                Core.EnsureLoad(questId);
                if (!Core._EnsureQuestAccepted(questId)) return;
                var pairs = [];
                var idx = 1;
                if (typeof arguments[idx] === "boolean") idx++;
                if (typeof arguments[idx] === "string") {
                    pairs.push([arguments[idx], arguments[idx + 1] || "*"]);
                } else {
                    for (; idx < arguments.length; idx++) {
                        var arg = arguments[idx];
                        if (Array.isArray(arg) && arg.length >= 2) {
                            pairs.push([arg[0], arg[1]]);
                        }
                    }
                }
                if (pairs.length === 0) return;
                var guard = 0;
                while (!Bot.ShouldStop() && !Bot.Quests.CanComplete(questId) && guard < 200) {
                    if (!Bot.Quests.IsInProgress(questId) && !Core._EnsureQuestAccepted(questId)) return;
                    for (var p = 0; p < pairs.length && !Bot.ShouldStop(); p++) {
                        if (Bot.Quests.CanComplete(questId)) break;
                        Core.HuntMonster(pairs[p][0], pairs[p][1]);
                    }
                    guard++;
                    if (Bot.Quests.CanComplete(questId)) break;
                    Sleep(200);
                }
                if (Bot.Quests.CanComplete(questId)) {
                    Core.EnsureComplete(questId);
                }
            },
            KillEscherion: function(item, quant, isTemp) { Core.HuntMonster("escherion", "Escherion", item || "Escherion's Helm", quant || 1, !!isTemp); },
            KillVath: function(item, quant, isTemp) { Core.HuntMonster("stalagbite", "Vath", item, quant || 1, !!isTemp); },
            KillKitsune: function(item, quant, isTemp) { Core.HuntMonster("kitsune", "Kitsune", item, quant || 1, !!isTemp); },
            KillXiang: function(item, quant, isTemp) { Core.HuntMonster("mirrorportal", "Chaos Lord Xiang", item, quant || 1, !!isTemp); },
            KillTibicenas: function(item, quant, isTemp) { Core.HuntMonster("djinn", "Tibicenas", item, quant || 1, !!isTemp); },
            KillLedgermayne: function(item, quant, isTemp) { Core.HuntMonster("ledgermayne", "Ledgermayne", item, quant || 1, !!isTemp); },
            DarkMakaiItem: function(item, quant) { Core.HuntMonster("tercessuinotlim", "Dark Makai", item, quant || 1, false); },
            HuntMonsterMapID: function(map, mapId, item, quant, isTemp) {
                Core.Join(map, "Enter", "Spawn");
                if (typeof quant === "boolean") { isTemp = quant; quant = 1; }
                if (typeof item === "boolean") { item = null; quant = 1; }
                var targetQty = quant || 1;
                while (!Bot.ShouldStop()) {
                    if (!Bot.Player.IsLoggedIn()) { Sleep(1000); continue; }
                    if (item) {
                        var have = isTemp ? Bot.TempInv.GetQuantity(item) : Bot.Inventory.GetQuantity(String(item));
                        if (have >= targetQty) break;
                    }
                    Bot.Combat.AttackID(mapId);
                    Bot.Combat.SkillRotation();
                    Sleep(350);
                    if (!item) break;
                }
            },
            SmartKillMonster: function(questId, map, monsters, quant) {
                if (!Core._EnsureQuestAccepted(questId)) return;
                var list = Array.isArray(monsters) ? monsters : [monsters || "*"];
                var guard = 0;
                while (!Bot.ShouldStop() && !Bot.Quests.CanComplete(questId) && guard < 100) {
                    if (!Bot.Quests.IsInProgress(questId) && !Core._EnsureQuestAccepted(questId)) return;
                    for (var i = 0; i < list.length && !Bot.ShouldStop(); i++) {
                        if (Bot.Quests.CanComplete(questId)) break;
                        Core.HuntMonster(map, list[i]);
                    }
                    guard++;
                    if (Bot.Quests.CanComplete(questId)) break;
                }
                if (Bot.Quests.CanComplete(questId)) Core.EnsureComplete(questId);
            },
            KillQuest: function(questId, map, monster) {
                Story.KillQuest(questId, map, monster);
            },
            GetMapItem: function(itemId, quant, map) {
                if (map) Core.Join(map);
                var n = quant || 1;
                for (var i = 0; i < n && !Bot.ShouldStop(); i++) {
                    Bot.Map.GetMapItem(itemId);
                    Sleep(750);
                }
            },
            GetMapItems: function(items, map) {
                if (map) Core.Join(map);
                for (const entry of __iter(items)) {
                    if (Bot.ShouldStop()) break;
                    if (Array.isArray(entry)) {
                        Core.GetMapItem(entry[0], entry[1] || 1, null);
                    } else if (typeof entry === "number") {
                        Core.GetMapItem(entry, 1, null);
                    } else if (entry && typeof entry === "object") {
                        var id = entry.Item1 ?? entry.Key ?? entry.ID ?? 0;
                        var qty = entry.Item2 ?? entry.Value ?? entry.Quantity ?? 1;
                        if (id) Core.GetMapItem(id, qty, null);
                    }
                }
            },
            BuyItem: function(map, shopId, itemNameOrId, quant) {
                if (map) Core.Join(map);
                if (shopId && (!Bot.Shops.IsLoaded || Bot.Shops.ID !== shopId)) {
                    Bot.Shops.Load(shopId);
                    Bot.Wait.ForTrue(function() { return Bot.Shops.IsLoaded && Bot.Shops.ID === shopId; }, 10);
                }
                Bot.Shops.BuyItem(itemNameOrId, quant || 1);
                Bot.Wait.ForItemBuy();
            },
            FarmingLogger: function(item, quant) {
                var have = Bot.Inventory.GetQuantity(String(item));
                Log("[Farm] " + item + ": " + have + "/" + (quant || 1));
            },
            Rest: function() {
                Bot.Player.Rest();
                Sleep(1200);
            },
            JumpWait: function() {
                Bot.Map.Jump("Enter", "Spawn");
                Sleep(500);
            },
            ChainComplete: function(questId) {
                Core.EnsureAccept(questId);
                Core.EnsureComplete(questId);
            }
        };

        var Core = new Proxy(_CoreImpl, {
            get: function(target, prop) {
                if (prop in target) return target[prop];
                if (typeof prop === "symbol") return undefined;
                return function() { return false; };
            }
        });

        var Farm = {
            Experience: function(level) {
                Log("[Farm] Experience target level " + (level || 100));
                Core.Join("icestormunder", "r1", "Left");
                while (!Bot.ShouldStop() && Bot.Player.Level() < (level || 100)) {
                    Bot.Combat.Kill("*");
                    Sleep(300);
                }
            },
            Gold: function(quant) {
                Log("[Farm] Gold target " + (quant || 1000000));
                Core.Join("battlegrounde", "r2", "Left");
                while (!Bot.ShouldStop() && Bot.Player.Gold() < (quant || 1000000)) {
                    Bot.Combat.Kill("*");
                    Sleep(300);
                }
            }
        };

        var _StoryImpl = {
            PreLoad: function() {},
            QuestProgression: function(questId) {
                if (!questId) return false;
                Core.EnsureLoad(questId);
                return Core.isCompletedBefore(questId);
            },
            LegacyQuestManager: function(fn) {
                var ids = [];
                for (var i = 1; i < arguments.length; i++) {
                    var a = arguments[i];
                    if (Array.isArray(a)) {
                        for (var j = 0; j < a.length; j++) if (typeof a[j] === "number") ids.push(a[j]);
                    } else if (typeof a === "number") {
                        ids.push(a);
                    }
                }
                if (ids.length > 0) Bot.Quests.Load(ids);
                try { if (typeof fn === "function") fn(); } catch (e) { Log("[Story] LegacyQuestManager error: " + e); }
            },
            KillQuest: function(questId, map, monster) {
                if (Story.QuestProgression(questId)) return;
                if (Bot.Quests.CanComplete(questId)) {
                    Core.EnsureComplete(questId);
                    return;
                }
                if (!Core._EnsureQuestAccepted(questId)) return;
                var list = Array.isArray(monster) ? monster : [monster || "*"];
                var guard = 0;
                while (!Bot.ShouldStop() && !Bot.Quests.CanComplete(questId) && guard < 120) {
                    if (!Bot.Quests.IsInProgress(questId) && !Core._EnsureQuestAccepted(questId)) return;
                    for (var i = 0; i < list.length && !Bot.ShouldStop(); i++) {
                        if (Bot.Quests.CanComplete(questId)) break;
                        Core.HuntMonster(map, list[i]);
                    }
                    guard++;
                    if (Bot.Quests.CanComplete(questId)) break;
                }
                if (Bot.Quests.CanComplete(questId)) Core.EnsureComplete(questId);
            },
            MapItemQuest: function(questId, map, mapItemId, quant) {
                if (Story.QuestProgression(questId)) return;
                if (!Core._EnsureQuestAccepted(questId)) return;
                if (Array.isArray(mapItemId)) {
                    if (map) Core.Join(map);
                    for (var i = 0; i < mapItemId.length && !Bot.ShouldStop(); i++) {
                        Core.GetMapItem(mapItemId[i], quant || 1, null);
                    }
                } else {
                    Core.GetMapItem(mapItemId, quant || 1, map);
                }
                if (Bot.Quests.CanComplete(questId)) Core.EnsureComplete(questId);
            },
            BuyQuest: function(questId, map, shopId, itemName, quant) {
                if (Story.QuestProgression(questId)) return;
                if (!Core._EnsureQuestAccepted(questId)) return;
                Core.BuyItem(map, shopId, itemName, quant || 1);
                if (Bot.Quests.CanComplete(questId)) Core.EnsureComplete(questId);
            },
            ChainQuest: function(questId) {
                if (Story.QuestProgression(questId)) return;
                if (!Core._EnsureQuestAccepted(questId)) return;
                Core.EnsureComplete(questId);
            }
        };
        var Story = new Proxy(_StoryImpl, {
            get: function(target, prop) {
                if (prop in target) return target[prop];
                if (typeof prop === "symbol") return undefined;
                return function() { return false; };
            }
        });

        var Adv = {
            BuyItem: Core.BuyItem,
            BestGear: function() {},
            SmartEnhance: function() {},
            EnhanceItem: function() {},
            StartBuyAllMerge: function() {}
        };

        var Daily = {};
        var CoreBots = { Instance: Core };
    """#
}
