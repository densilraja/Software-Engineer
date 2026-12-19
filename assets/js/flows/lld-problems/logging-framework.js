FLOWS["lld-problems/logging-framework"] = {
  "title": "A log call passing level filters and appenders",
  "nodes": [
    {
      "id": "app",
      "label": "OrderService",
      "sub": "log.info(...)",
      "icon": "🧑‍💻",
      "x": 110,
      "y": 250,
      "w": 160
    },
    {
      "id": "logger",
      "label": "Logger",
      "sub": "level = INFO",
      "icon": "📝",
      "x": 360,
      "y": 250,
      "w": 140
    },
    {
      "id": "fmt",
      "label": "Formatter",
      "sub": "time [LEVEL] msg",
      "icon": "🧾",
      "x": 600,
      "y": 90,
      "w": 160
    },
    {
      "id": "console",
      "label": "ConsoleAppender",
      "sub": "all levels",
      "icon": "🖥️",
      "x": 880,
      "y": 160,
      "w": 180
    },
    {
      "id": "file",
      "label": "FileAppender",
      "sub": "WARN and above",
      "icon": "📁",
      "x": 880,
      "y": 360,
      "w": 170
    },
    {
      "id": "drop",
      "label": "Dropped",
      "sub": "below level",
      "icon": "🗑️",
      "x": 360,
      "y": 440,
      "w": 140
    }
  ],
  "scenarios": [
    {
      "name": "Log messages",
      "steps": [
        {
          "from": "app",
          "to": "logger",
          "label": "debug(\"cart loaded\")",
          "note": "DEBUG is below the logger's INFO level."
        },
        {
          "from": "logger",
          "to": "drop",
          "label": "filtered",
          "kind": "warn",
          "note": "The message is dropped before any formatting work is done.",
          "vars": {
            "DEBUG": "dropped"
          }
        },
        {
          "from": "app",
          "to": "logger",
          "label": "error(\"payment failed\")",
          "note": "An ERROR message arrives."
        },
        {
          "from": "logger",
          "to": "fmt",
          "label": "format once",
          "note": "It is formatted with timestamp, level and thread.",
          "vars": {
            "Line": "\"12:05 ERROR payment failed\""
          }
        },
        {
          "from": "fmt",
          "to": "console",
          "label": "write",
          "kind": "ok",
          "note": "Each appender has its own minimum level. The console takes everything.",
          "vars": {
            "Console": "written"
          }
        },
        {
          "from": "fmt",
          "to": "file",
          "label": "write",
          "kind": "ok",
          "note": "The file appender accepts WARN and ERROR, so this one is written to disk too.",
          "vars": {
            "File": "written"
          }
        }
      ]
    }
  ]
};
