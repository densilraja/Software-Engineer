FLOWS["os/system-calls"] = {
  "title": "read() from user space into the kernel and back",
  "nodes": [
    {
      "id": "app",
      "label": "Java app",
      "sub": "Files.readString()",
      "icon": "☕",
      "w": 170,
      "x": 120,
      "y": 100
    },
    {
      "id": "libc",
      "label": "libc / JVM",
      "sub": "syscall wrapper",
      "icon": "📚",
      "w": 160,
      "x": 120,
      "y": 330
    },
    {
      "id": "entry",
      "label": "Kernel entry",
      "sub": "syscall table",
      "icon": "🚪",
      "w": 160,
      "x": 440,
      "y": 330
    },
    {
      "id": "vfs",
      "label": "VFS / sys_read",
      "sub": "permission check",
      "icon": "🗂️",
      "w": 170,
      "x": 440,
      "y": 100
    },
    {
      "id": "cache",
      "label": "Page cache",
      "sub": "RAM",
      "icon": "🧠",
      "x": 760,
      "y": 100
    },
    {
      "id": "disk",
      "label": "Disk driver",
      "sub": "NVMe",
      "icon": "💽",
      "x": 760,
      "y": 330
    }
  ],
  "scenarios": [
    {
      "name": "read()",
      "steps": [
        {
          "from": "app",
          "to": "libc",
          "label": "read(fd, buf, 4096)",
          "note": "Application code calls the wrapper.",
          "vars": {
            "Asked": "4096 bytes"
          }
        },
        {
          "from": "libc",
          "to": "entry",
          "label": "rax=0 (read); syscall",
          "note": "The syscall instruction switches to ring 0 and jumps to the kernel entry point.",
          "vars": {
            "Mode": "kernel (ring 0)"
          }
        },
        {
          "from": "entry",
          "to": "vfs",
          "label": "table[0] → sys_read",
          "note": "The kernel validates the fd and the user buffer address."
        },
        {
          "from": "vfs",
          "to": "cache",
          "label": "page cached?",
          "note": "File data is usually served from the page cache.",
          "vars": {
            "Page_cache": "miss"
          }
        },
        {
          "from": "cache",
          "to": "disk",
          "label": "miss → read block",
          "kind": "warn",
          "note": "On a miss the thread blocks while the disk does DMA."
        },
        {
          "from": "disk",
          "to": "cache",
          "label": "block loaded",
          "note": "An interrupt signals completion.",
          "vars": {
            "Block": "loaded"
          }
        },
        {
          "from": "vfs",
          "to": "libc",
          "label": "copy to buf; return 4096",
          "kind": "ok",
          "note": "Data is copied to user memory; sysret returns to user mode.",
          "vars": {
            "Returned": "4096 bytes"
          }
        },
        {
          "from": "libc",
          "to": "app",
          "label": "bytes",
          "kind": "ok",
          "note": "Unbuffered tiny reads would repeat this whole trip each time."
        }
      ]
    },
    {
      "name": "Blocked by permissions",
      "steps": [
        {
          "from": "app",
          "to": "libc",
          "label": "open(\"/etc/shadow\")",
          "note": "A normal user tries to read a protected file.",
          "vars": {
            "File": "/etc/shadow"
          }
        },
        {
          "from": "libc",
          "to": "entry",
          "label": "syscall openat",
          "note": "Enter the kernel."
        },
        {
          "from": "entry",
          "to": "vfs",
          "label": "check permissions",
          "note": "The kernel compares the process's uid with the file mode.",
          "vars": {
            "Permission": "denied"
          }
        },
        {
          "from": "vfs",
          "to": "app",
          "label": "-1, errno=EACCES",
          "kind": "err",
          "note": "Java throws AccessDeniedException.",
          "vars": {
            "Result": "-1, EACCES"
          }
        }
      ]
    }
  ]
};
