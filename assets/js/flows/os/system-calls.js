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
  "groups": [
    {
      "label": "User mode (ring 3)",
      "x": 20,
      "y": 20,
      "w": 240,
      "h": 380
    },
    {
      "label": "Kernel mode (ring 0)",
      "x": 330,
      "y": 20,
      "w": 650,
      "h": 380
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
          "note": "Application code calls the wrapper."
        },
        {
          "from": "libc",
          "to": "entry",
          "label": "rax=0 (read); syscall",
          "note": "The syscall instruction switches to ring 0 and jumps to the kernel entry point."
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
          "note": "File data is usually served from the page cache."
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
          "note": "An interrupt signals completion."
        },
        {
          "from": "vfs",
          "to": "libc",
          "label": "copy to buf; return 4096",
          "kind": "ok",
          "note": "Data is copied to user memory; sysret returns to user mode."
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
          "note": "A normal user tries to read a protected file."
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
          "note": "The kernel compares the process's uid with the file mode."
        },
        {
          "from": "vfs",
          "to": "app",
          "label": "-1, errno=EACCES",
          "kind": "err",
          "note": "Java throws AccessDeniedException."
        }
      ]
    }
  ]
};
