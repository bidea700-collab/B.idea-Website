import { execFileSync } from "node:child_process";
import { platform } from "node:os";
import { resolve } from "node:path";

const workspace = resolve(process.cwd()).toLowerCase();
const port = process.env.PORT || "3000";

function run(command, args) {
  return execFileSync(command, args, {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  }).trim();
}

function powershellString(value) {
  return `'${String(value).replace(/'/g, "''")}'`;
}

function stopWindowsDevServer() {
  const script = `
$workspace = ${powershellString(workspace)}.ToLowerInvariant()
$port = [int]${powershellString(port)}
$connections = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue
foreach ($connection in $connections) {
  $pidValue = $connection.OwningProcess
  if (-not $pidValue) { continue }
  $process = Get-CimInstance Win32_Process -Filter "ProcessId = $pidValue" -ErrorAction SilentlyContinue
  if (-not $process -or -not $process.CommandLine) { continue }
  $commandLine = $process.CommandLine.ToLowerInvariant()
  if ($commandLine.Contains($workspace) -and $commandLine.Contains("next")) {
    Stop-Process -Id $pidValue -Force
    Write-Output "Stopped existing Next dev server on port $port (PID $pidValue)."
  }
}
exit 0
`;

  return run("powershell.exe", [
    "-NoProfile",
    "-ExecutionPolicy",
    "Bypass",
    "-Command",
    script,
  ]);
}

function stopUnixDevServer() {
  let pids = "";

  try {
    pids = run("sh", ["-c", `lsof -ti tcp:${port} -sTCP:LISTEN 2>/dev/null || true`]);
  } catch {
    return "";
  }

  const messages = [];

  for (const pid of pids.split(/\s+/).filter(Boolean)) {
    const commandLine = run("sh", [
      "-c",
      `ps -p ${pid} -o command= 2>/dev/null || true`,
    ]).toLowerCase();

    if (commandLine.includes(workspace) && commandLine.includes("next")) {
      run("kill", ["-9", pid]);
      messages.push(`Stopped existing Next dev server on port ${port} (PID ${pid}).`);
    }
  }

  return messages.join("\n");
}

const message =
  platform() === "win32" ? stopWindowsDevServer() : stopUnixDevServer();

if (message) {
  console.log(message);
}
