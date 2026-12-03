const fs = require('fs');
const path = require('path');

const logDirectory = path.join(__dirname, '..', 'logs');

function getLatestLogFile() {
  if (!fs.existsSync(logDirectory)) {
    return null;
  }

  const logFiles = fs.readdirSync(logDirectory)
    .filter((file) => /^application-.*\.log$/.test(file))
    .map((file) => {
      const filePath = path.join(logDirectory, file);
      return { filePath, modifiedAt: fs.statSync(filePath).mtimeMs };
    })
    .sort((left, right) => right.modifiedAt - left.modifiedAt);

  return logFiles[0]?.filePath || null;
}

function summarizeLatestLog() {
  const latestLogFile = getLatestLogFile();
  if (!latestLogFile) {
    return null;
  }

  const contents = fs.readFileSync(latestLogFile, 'utf8');
  const summary = {};

  for (const line of contents.split('\n')) {
    if (!line.trim()) {
      continue;
    }

    try {
      const entry = JSON.parse(line);
      const level = String(entry.level || 'unknown').toUpperCase();
      summary[level] = (summary[level] || 0) + 1;
    } catch {
      summary.UNKNOWN = (summary.UNKNOWN || 0) + 1;
    }
  }

  return summary;
}

if (require.main === module) {
  const summary = summarizeLatestLog();
  if (!summary) {
    console.error('No se encontraron archivos de aplicación en la carpeta logs.');
    process.exitCode = 1;
  } else {
    console.table(Object.entries(summary).map(([level, count]) => ({ level, count })));
  }
}

module.exports = { getLatestLogFile, summarizeLatestLog };