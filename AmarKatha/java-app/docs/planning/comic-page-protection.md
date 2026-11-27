# Comic page protection

Open work. Do not treat the reader as a locked viewer until this is done.

A browser that can show a page can save the pixels. The goal is to stop casual saving and hotlinking, and to keep proof of what the creator uploaded. It is not a guarantee that a determined reader cannot copy a page.

## What exists now

- Chapter and glimpse images are served from public `/media/{key}` URLs. Anyone with the URL can download the file.
- The platform stores the creator's original and makes a WebP for reading. Re-encoding changes the bytes.
- Publish requires a copyright checkbox. The time is stored on the chapter or glimpse. There is no signed creator agreement and no signature over the file bytes.

## 1. Make downloading harder

Do these in order. Each one removes an easy path. None of them stops a screenshot.

1. Stop publishing permanent media URLs. The reader API should return a short-lived address, or stream the page only for a logged-in or anonymous reading session. Originals stay off the reader response. Readers get the display image only.
2. Keep the media store private. The app fetches bytes and sends them. A copied `/media/...` link should not keep working.
3. Send one page at a time for the page that is on screen, instead of handing the client every page URL up front.
4. Add a quiet account watermark on the display image (reader id, or a code that maps back to the session) so a leaked page can be traced. Put it where it does not spoil the art. This is separate from the creator signature below.

Skip right-click blocking and canvas tricks as the main control. They annoy readers and do not hold up.

## 2. Copyright notice: once, plus a checkbox per post

Copyright in India exists when the work is made. A platform checkbox does not create it, and skipping registration does not remove it. Registration and a lawyer-drafted agreement are evidence and contract questions, not something to invent in the app.

Recommended shape:

- **Once, at creator signup.** The creator accepts an agreement: they own the work or have permission, they keep ownership, and they license the platform to host and show it. Store who accepted it, which version, and when.
- **Again, on each chapter and glimpse publish.** Keep the checkbox that already exists. It ties that specific upload to the agreement. Record the file hashes next to `copyright_ack_at`.
- **Not a separate signed notice per comic, and not per page.** A second document for every series adds friction and does not prove more than the account agreement plus the hash of the files they uploaded.

Have a lawyer write the agreement before public creator signup. The sentences above are the product shape, not the legal text.

## 3. Signature: detached, on the creator's machine, not inside the pixels

Sign each page. Do not hide the signature in the image.

The WebP step rewrites the file, so a mark buried in the pixels is destroyed or stripped the first time the image is re-saved. A detached signature survives because it lives beside the file.

How it should work:

1. The creator's browser generates a signing key once (Web Crypto is enough; the private key never goes to the server). The server stores only the public key on the creator account.
2. Before upload, the browser hashes the original page bytes and signs that hash.
3. The server checks the signature, then stores the original, the hash, and the signature in the same transaction as the page row.
4. The WebP used for reading is a derivative. It is not the signed artifact. The signed artifact is the original bytes.

What this proves: the file in storage is the file that key signed at upload time. The platform cannot quietly swap the original later without breaking the signature.

What this does not prove: that the creator drew it, or that they had the right to upload it. Someone can sign a copy of someone else's page. Ownership stays with the agreement in section 2.

Readers never see the signature. There is nothing to print on the page.

If the creator loses the private key, they generate a new one and re-sign later uploads. Old pages keep the signature from the key that was active then.
