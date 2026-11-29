// ─────────────────────────────────────────────────────────────────────────
//  v2v-bible downloads — site configuration
//
//  This is the ONLY file you need to edit after setting up Cloudflare R2.
//  1. Upload the two .zip files to your R2 bucket.
//  2. Enable public access (R2.dev subdomain) or attach a custom domain.
//  3. Paste that public base URL into R2_BASE_URL below (no trailing slash).
// ─────────────────────────────────────────────────────────────────────────

// Example (R2.dev):  "https://pub-xxxxxxxxxxxx.r2.dev"
// Example (custom):  "https://files.your-domain.com"
const R2_BASE_URL = "https://pub-a1042dd765cc4fd7a08126de8815b418.r2.dev";

const DOWNLOADS = [
  {
    file: "BSB_verses_ck.zip",
    title: "Berean Standard Bible",
    subtitle: "English · verse-by-verse audio (BSB)",
    sizeBytes: 4279130772,
    lang: "en",
  },
  {
    file: "KRV_verses_jk.zip",
    title: "개역한글 성경 (Korean Revised Version)",
    subtitle: "한국어 · 절별 음성 (KRV)",
    sizeBytes: 4824331808,
    lang: "ko",
  },
  {
    file: "KJV_verses_tb.zip",
    title: "King James Version",
    subtitle: "English · verse-by-verse audio (KJV)",
    sizeBytes: 5521141778,
    lang: "en",
  },
];
