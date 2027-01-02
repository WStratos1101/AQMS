// Transpiled by AQMS Roslyn AST Transpiler from Tools/FindBestPing.cs

var FindBestPing = globalThis.FindBestPing = class FindBestPing {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(Bot) {
    Core.SetOptions(true);
    try {
      let result = this.FindTopThreeServers();
      Bot.Log(result);
    } finally {
      Core.SetOptions(false);
    }
  }
  FindTopThreeServers() {
    let servers = Bot.Servers.GetServers(true);
    let versionCheck = Encoding.UTF8.GetBytes("\u003Cmsg t=\u0027sys\u0027\u003E\u003Cbody action=\u0027verChk\u0027 r=\u00270\u0027\u003E\u003Cver v=\u0027165\u0027 /\u003E\u003C/body\u003E\u003C/msg\u003E\u0000");
    let pingResults = [];
    for (const server of __iter((servers || []).filter((server => ((server.Online && !(!(server.IP) || String(server.IP).trim().length === 0)) && (server.Port > 0)))))) {
      let samples = [];
      for (let sample = 0; (sample < 3); sample++) {
        try {
          let stopwatch = Stopwatch.StartNew();
          let client = __singleton("TcpClient");
          client.ConnectAsync(server.IP, server.Port).WaitAsync(TimeSpan.FromMilliseconds(2500));
          let stream = client.GetStream();
          stream.WriteAsync(versionCheck.AsMemory());
          stream.FlushAsync();
          let timeout = __singleton("CancellationTokenSource");
          let buffer = [];
          let response = __singleton("StringBuilder");
          while (!timeout.IsCancellationRequested) {
            let bytesRead = stream.ReadAsync(buffer.AsMemory(), timeout.Token);
            if ((bytesRead === 0)) {
              break;
            }
            if ((buffer[0] !== 0)) {
              response.Append(buffer[0]);
              continue;
            }
            let message = String(response);
            response.Clear();
            if (((message || []).includes("action=\u0027apiOK\u0027") || (message || []).includes("action=\u0022apiOK\u0022"))) {
              stopwatch.Stop();
              (samples.push(stopwatch.Elapsed.TotalMilliseconds));
              break;
            }
            if (((message || []).includes("action=\u0027apiKO\u0027") || (message || []).includes("action=\u0022apiKO\u0022"))) {
              break;
            }
          }
        } catch (_err) {
        }
      }
      if ((samples.length === 0)) {
        continue;
      }
      samples.Sort();
      let medianPing = Math.Round(samples[(samples.length / 2)], MidpointRounding.AwayFromZero);
      (pingResults.push([server, medianPing]));
    }
    let bestServers = Array.from(pingResults.OrderBy((result => result.Ping)).ThenBy((result => result.Server.Name), StringComparer.OrdinalIgnoreCase).Take(3) || []);
    if ((bestServers.length === 0)) {
      return "Could not determine an optimal server, all hosts failed their AQW handshake.";
    }
    return (`Top ${bestServers.length} servers by AQW handshake latency:${"\n"}` + ((bestServers || []).map(((result, index) => `${(index + 1)}. ${result.Server.Name} (${result.Server.IP}) - ${result.Ping}ms`)) || []).join("\n"));
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new FindBestPing();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
