# File Systems

> A file system organises bytes on a disk into **files** and **directories**, tracks free space, stores metadata (owner, permissions, timestamps) and keeps everything consistent after crashes.

## Layers
```text
open("/home/densil/notes.md")
 → VFS (common interface: ext4, xfs, btrfs, NFS, overlayfs)
 → specific file system → block layer / I/O scheduler → device driver → disk
```

## Inodes (Unix)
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

## Path resolution
`/home/densil/notes.md`: root inode (2) → read directory → find `home` → its inode → `densil` → … → `notes.md` inode → data blocks. Directory entries are cached (dentry cache) to make this fast.

## Allocation methods
| Method | How | Pros / cons |
|---|---|---|
| Contiguous | One run of blocks | Fast sequential; external fragmentation |
| Linked (FAT) | Each block points to next | No fragmentation; slow random access |
| Indexed (inodes) | Index block lists data blocks | Fast random access; index overhead |
| Extents (ext4, xfs) | (start, length) ranges | Compact metadata for large files |

Free space tracked with **bitmaps**.

## Crash consistency: journaling
Writing a file touches several structures (bitmap, inode, data, directory). A crash in the middle leaves inconsistencies. **Journaling** writes intended changes to a log first, commits, then applies them; on reboot the journal is replayed.
- ext4 default `data=ordered`: metadata journaled, data written before metadata commit.
- Copy-on-write file systems (btrfs, ZFS) never overwrite in place.

## Durability
`write()` only reaches the **page cache**. `fsync()` forces data to disk; databases and Kafka rely on it (or on replication) for durability.

## Real-world view
"No space left on device" with free GBs often means **inodes are exhausted** (millions of tiny files). Containers use overlayfs layers; Kubernetes volumes mount ext4/xfs block devices or NFS/EFS.

## Interview questions
<details><summary>Where is a file's name stored?</summary>In the directory entry, not the inode; that's why hard links can give one inode several names.</details>
<details><summary>Why does a file system need journaling?</summary>So that a crash in the middle of multi-step metadata updates can be recovered quickly by replaying or discarding journal entries instead of a full scan.</details>
<details><summary>Does write() guarantee data is on disk?</summary>No, only in the page cache; call fsync for durability.</details>

## Quick recap
- VFS → file system → blocks; inode = metadata + block map.
- Directories map names to inodes.
- Journaling or copy-on-write for crash consistency; fsync for durability.
