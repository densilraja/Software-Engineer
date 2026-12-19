# Design: File Storage and Sync (Google Drive / Dropbox)

> **Level:** Advanced · Save a file on your laptop and see it on your phone a few seconds later.

## In one line

Files are split into chunks stored by content hash in object storage, a metadata service keeps file versions as lists of chunk hashes, and a notification channel tells other devices to pull only the chunks that changed.

## Real-life analogy

A library that stores each page once. A new edition of a book is just a new list of page numbers; only the changed pages are printed.

## Why it exists

Re-uploading a whole 200 MB file after a one-line change wastes bandwidth. Users expect resumable uploads, history, sharing and sync across devices.

## How it works

- Client splits a file into 4 MB chunks and computes SHA-256 for each.
- It asks the metadata service which hashes are missing; uploads only those to S3 via presigned URLs (dedup across versions and even users).
- Metadata DB (SQL, sharded by user/workspace): `files(id, owner, path)`, `versions(file_id, version, chunk_list, size, created_at)`, `shares(file_id, user_id, role)`.
- Committing a new version publishes `FileChanged` to a queue; a notification service pushes to the user's other devices over a long-poll or WebSocket connection.
- Other devices fetch the new chunk list, download only missing chunks, and rebuild the file.
- Conflicts (two devices edit offline) keep both: "report (Ravi's phone conflicted copy).xlsx".

## Small example

Ravi edits a 200 MB spreadsheet; only 2 chunks out of 50 change. The laptop uploads 8 MB, the phone downloads 8 MB, and version 14 is created.

## Hands-on: more code and commands

```java
List<String> hashes = new ArrayList<>();
try (InputStream in = Files.newInputStream(path)) {
    byte[] buf = new byte[4 * 1024 * 1024];
    int n;
    while ((n = in.readNBytes(buf, 0, buf.length)) > 0) {
        MessageDigest md = MessageDigest.getInstance("SHA-256");
        md.update(buf, 0, n);
        hashes.add(HexFormat.of().formatHex(md.digest()));
    }
}
Set<String> missing = metadataClient.missingChunks(hashes);   // server answers
```

## Real project use

- Document storage in HR and finance apps, invoice archives.
- Backup tools use the same content-addressed chunks.

## Common mistakes

- Storing file bytes in the database.
- Uploading whole files on every change.
- Polling the server every few seconds from every device.
- Last-write-wins that silently loses an offline edit.

## Interview corner

<details><summary>How does deduplication work?</summary>

Chunks are stored under their content hash. If a hash already exists, the chunk is not uploaded again; versions only reference hashes.
</details>

<details><summary>How do other devices learn about changes?</summary>

A notification service keeps a long-poll or WebSocket connection per device and sends "file X changed"; the device then pulls metadata and missing chunks.
</details>

## Quick revision

- Chunk, hash, upload only missing chunks.
- Metadata: files, versions as chunk lists, shares.
- Notify other devices, download missing chunks, keep conflicted copies.
