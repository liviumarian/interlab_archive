# interlab-archive

A rebuild of **interlab-inc.com** -- a US manufacturer of critical cleaning and
wet-chemistry process equipment -- as the site stood on **1 February 2012**.
Every page here was recovered from the Internet Archive's Wayback Machine.

This is a reference copy, not a live site. Interlab is no longer in business,
nothing on these pages is current, and the addresses and phone numbers they
carry are dead. It is kept as a record of the work.

## Viewing it

Open `index.html` in a browser, or serve the folder:

```
python -m http.server 8000
```

## How it differs from the original

- **One page per product category.** The original site gave each process its own
  thin sub-page; those are now headed sections on their parent page. All text is
  carried over verbatim.
- **Contact and News pages removed** -- there is no one to contact and no news.
- **Fluid layout**, so it reflows on a narrow screen instead of scrolling sideways.
- **Windows-1252 converted to UTF-8**, which is what keeps the registered-trademark
  marks and curly quotes intact on a modern web host.
- Every page states what it is, in a strip above the header and in the footer.

## What the archive did not keep

Twenty-three photographs and six sub-sections were never crawled and are not
recoverable from any archive. The missing sub-sections are marked where they
belong; the missing photographs are simply absent. **All surviving text is
complete and original** -- nothing has been paraphrased or invented.

## Provenance

Source: `https://web.archive.org/web/20120201103050/http://interlab-inc.com/`

Files were fetched with the Wayback Machine's `id_` modifier, which returns the
originally archived bytes without the archive's toolbar or URL rewriting.

Static site, no build step and no dependencies. `.nojekyll` is present so GitHub
Pages serves the files as they are.
