// Transpiled by AQMS Roslyn AST Transpiler from Core/TaskExtensions.cs

var TaskExtensions = globalThis.TaskExtensions = class TaskExtensions {
  constructor() {
  }
  RunSafely(action, cancellationToken = null, timeoutMs = 30000) {
    return Task.Run((() => { try {   let cts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);   if ((timeoutMs > 0)) {     cts.CancelAfter(timeoutMs);   }   cts.Token.ThrowIfCancellationRequested();   action(); } catch (_err) { }  }), cancellationToken);
  }
  RunSafelyAsync(asyncAction, cancellationToken = null, timeoutMs = 30000) {
    return Task.Run((() => { try {   let cts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);   if ((timeoutMs > 0)) {     cts.CancelAfter(timeoutMs);   }   asyncAction(cts.Token); } catch (_err) { }  }), cancellationToken);
  }
};
TaskExtensions.RunSafely = (...__a) => __singleton("TaskExtensions").RunSafely(...__a);
TaskExtensions.RunSafelyAsync = (...__a) => __singleton("TaskExtensions").RunSafelyAsync(...__a);

