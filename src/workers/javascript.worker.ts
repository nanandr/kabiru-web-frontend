interface JavaScriptWorkerRequest {
  type: "run";
  runId: number;
  code: string;
}

interface JavaScriptWorkerResponse {
  type: "status" | "output" | "stderr" | "error" | "done";
  runId: number;
  text?: string;
}

interface WorkerScope {
  onmessage: ((event: MessageEvent<JavaScriptWorkerRequest>) => void) | null;
  postMessage: (message: JavaScriptWorkerResponse) => void;
}

const workerScope = self as unknown as WorkerScope;

function formatValue(value: unknown): string {
  if (typeof value === "string") {
    return value;
  }

  if (value === undefined) {
    return "undefined";
  }

  if (value === null) {
    return "null";
  }

  try {
    return JSON.stringify(value) ?? String(value);
  } catch {
    return String(value);
  }
}

workerScope.onmessage = async (event) => {
  const { runId, code } = event.data;

  const send = (type: JavaScriptWorkerResponse["type"], text?: string) => {
    workerScope.postMessage({
      type,
      runId,
      text,
    });
  };

  try {
    send("status", "Menyiapkan JavaScript Worker...");

    const write = (type: "output" | "stderr", values: unknown[]) => {
      send(type, values.map(formatValue).join(" "));
    };

    // console khusus yang diarahkan ke terminal Sandbox.
    const sandboxConsole = {
      log: (...values: unknown[]) => write("output", values),
      info: (...values: unknown[]) => write("output", values),
      debug: (...values: unknown[]) => write("output", values),
      warn: (...values: unknown[]) => write("stderr", values),
      error: (...values: unknown[]) => write("stderr", values),
    };

    send("status", "Menjalankan program JavaScript...");

    const pendingTimers = new Set<ReturnType<typeof setTimeout>>();
    let resolveAllTimers: (() => void) | null = null;

    const notifyIfIdle = () => {
      if (pendingTimers.size === 0 && resolveAllTimers) {
        const done = resolveAllTimers;
        resolveAllTimers = null;
        done();
      }
    };

    const trackedSetTimeout = (callback: (...args: unknown[]) => void, delay?: number, ...args: unknown[]) => {
      const id = globalThis.setTimeout(() => {
        pendingTimers.delete(id);
        try {
          callback(...args);
        } catch (err) {
          send("error", err instanceof Error ? (err.stack ?? err.message) : String(err));
        } finally {
          Promise.resolve().then(notifyIfIdle);
        }
      }, delay);

      pendingTimers.add(id);
      return id;
    };

    const trackedClearTimeout = (id?: ReturnType<typeof setTimeout>) => {
      if (id === undefined) return;
      globalThis.clearTimeout(id);
      pendingTimers.delete(id);
      Promise.resolve().then(notifyIfIdle);
    };

    // AsyncFunction mendukung top-level await.
    const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor as new (...args: string[]) => (...args: unknown[]) => Promise<unknown>;

    const execute = new AsyncFunction("console", "setTimeout", "clearTimeout", code);

    const result = await execute(sandboxConsole, trackedSetTimeout, trackedClearTimeout);

    // Beri kesempatan microtask & timer yang baru dijadwalkan untuk berjalan.
    await new Promise((resolve) => globalThis.setTimeout(resolve, 0));

    if (pendingTimers.size > 0) {
      await new Promise<void>((resolve) => {
        resolveAllTimers = resolve;
      });
    }

    if (result !== undefined) {
      write("output", [result]);
    }

    send("done", "Program selesai dijalankan.");
  } catch (error) {
    send("error", error instanceof Error ? (error.stack ?? error.message) : String(error));
  }
};
