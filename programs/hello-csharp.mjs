import { dotnet } from "./dotnet/_framework/dotnet.js";

export async function run(print, ready) {
    const runtime = await dotnet.withModuleConfig({ print, printErr: print }).create();
    ready();
    const exitCode = await runtime.runMain(runtime.getConfig().mainAssemblyName, []);
    if (exitCode) throw new Error("C# exited with status " + exitCode);
}
