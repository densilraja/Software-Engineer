# File Systems

> **Level:** Intermediate · A file system organises bytes on a disk into files and directories, tracks free space, stores metadata (owner, permissions, timestamps) and keeps everything consistent after…

## In one line

A file system organises bytes on a disk into files and directories, tracks free space, stores metadata (owner, permissions, timestamps) and keeps everything consistent after…

## Real-life analogy

Think of the OS like a station master at a busy railway junction, keeping every train (process) on its track without collisions.

## Why it exists

- **Without it:** Without **File Systems**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A file system organises bytes on a disk into files and directories, tracks free space, stores metadata (owner, permissions, timestamps) and keeps everything consistent after…

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Path lookup**

1. **Process** → **VFS** (`open("/home/densil/notes.md")`): The VFS resolves the path component by component.
2. **VFS** → **/ (inode 2)** (`lookup "home"`): Start at the root inode and read its directory entries.
3. **/ (inode 2)** → **home (131)** (`inode 131`): Each directory maps names to inode numbers.
4. **home (131)** → **densil (402)** (`inode 402`): Results are cached in the dentry cache for next time.
5. **densil (402)** → **inode 812** (`notes.md → 812`): Permissions are checked against the process's uid.
6. **VFS** → **Process** (`fd = 3`): A file descriptor references the open file.

**Journaled append**

7. **Process** → **VFS** (`write + fsync`): Appending needs new data blocks, a bitmap update and an inode size change.
8. **VFS** → **Data blocks** (`write data first`): In ordered mode, data goes to its final location before the metadata commits.
9. **VFS** → **Journal** (`log: bitmap, inode 812 size`): Metadata changes are written to the journal and committed.
10. **Journal** (`power loss here?`): After reboot, committed transactions are replayed; incomplete ones are discarded.
11. **Journal** → **inode 812** (`checkpoint to real location`): Later the changes are applied in place and the journal space is reused.

## Small example

```text
open("/home/densil/notes.md")
 → VFS (common interface: ext4, xfs, btrfs, NFS, overlayfs)
 → specific file system → block layer / I/O scheduler → device driver → disk
```

**Expected output:** Runs cleanly and confirms the expected behaviour for File Systems.

## Hands-on: more code and commands

### Inodes (Unix)

An **inode** stores a file's metadata and pointers to its data blocks; the **name** lives in the directory.
| Inode field | Example |
|---|---|
| Type, permissions | `-rw-r--r--` |
| Owner, group | uid 1000 |
| Size, timestamps | 4.2 KB, mtime |
| Link count | 1 |
| Block pointers | 12 direct, 1 indirect, 1 double, 1 triple (ext2/3) or **extents** (ext4) |

```text
directory "notes/" = { "a.md" → inode 812, "b.md" → inode 977 }
ls -i  shows inode numbers;  df -i  shows inode usage
```
- **Hard link**: another directory entry pointing to the same inode.
- **Symbolic link**: a small file containing a path.

## Real project use

When a **production Spring Boot server** suddenly hits 100% CPU or runs out of RAM at 2 AM, this explains what the kernel is doing.

## Common mistakes

- Copy-on-write file systems (btrfs, ZFS) never overwrite in place.
- Skipping the basics of **File Systems** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **File Systems** locally.

## Interview corner

<details><summary>Where is a file's name stored?</summary>
In the directory entry, not the inode; that's why hard links can give one inode several names.
</details>

<details><summary>Why does a file system need journaling?</summary>
So that a crash in the middle of multi-step metadata updates can be recovered quickly by replaying or discarding journal entries instead of a full scan.
</details>

<details><summary>Does write() guarantee data is on disk?</summary>
No, only in the page cache; call fsync for durability.
</details>

## Quick revision

- **What it is:** A file system organises bytes on a disk into files and directories, tracks free space, stores metadata (owner, permissions, timestamps) and keeps everything consistent after…
- VFS → file system → blocks; inode = metadata + block map.
- Directories map names to inodes.
- Journaling or copy-on-write for crash consistency; fsync for durability.
- **Hard link**: another directory entry pointing to the same inode.

<details><summary>Quick comparison table (extra reference)</summary>

| Inode field | Example |
|---|---|
| Type, permissions | `-rw-r--r--` |
| Owner, group | uid 1000 |
| Size, timestamps | 4.2 KB, mtime |
| Link count | 1 |
| Block pointers | 12 direct, 1 indirect, 1 double, 1 triple (ext2/3) or **extents** (ext4) |

</details>
