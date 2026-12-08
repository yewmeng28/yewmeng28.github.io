# yewmeng28.github.io
Portfolio website and home to personal projects!

## Pages

- **Home** – introduction and tech stack
- **Projects** – personal and group projects
- **Resume** – view and download my resume
- **Tools** – free utilities that run entirely in your browser (files are never uploaded):
  - **PDF compressor** – pages are rasterised to JPEG and the PDF is rebuilt (`pdf.js` + `pdf-lib`). Text in the output is not selectable.
  - **PDF merge/split** – combine PDFs in a chosen order, or extract pages and ranges (`pdf-lib`). Page content stays as-is, so text remains selectable.
  - **Image compressor** – re-encode to JPEG, PNG or WebP (and AVIF where the browser can encode it) with adjustable quality and max size, with a before/after preview. Opens JPEG, PNG, WebP, GIF, BMP, AVIF, SVG and ICO, plus HEIC and TIFF in Safari. Not supported: RAW camera files, PSD, EPS. Animated images keep only their first frame.
  - **Video compressor** – re-encode to MP4, WebM, MOV or MKV using the browser's WebCodecs encoder (`mediabunny`), with resolution and quality options. Opens MP4, MOV, WebM, MKV, MPEG-TS, OGV and 3GP. Not supported: AVI, WMV, FLV, or codecs the browser can't decode (e.g. HEVC in some browsers). Needs a recent Chrome, Edge or Safari.
- **Contact** – contact form sent via EmailJS

## Local development

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build
npm run preview   # serve the production build locally
```

Requires a `.env` with `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` and `VITE_EMAILJS_PUBLIC_KEY` for the contact form.
