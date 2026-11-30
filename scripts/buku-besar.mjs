import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, renameSync, writeFileSync } from 'node:fs';
import { dirname, join, posix, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const output = 'BUKU-BESAR.md';
const overview = 'docs/catatan/arah-proyek.md';
const folders = ['docs', 'anti-slop', 'catatan', 'notes', 'src/assets'];

export function isLedgerSource(path) {
  const normalized = path.replaceAll('\\', '/');
  const parts = normalized.split('/');
  if (parts.some(part => part.startsWith('.') || part === 'node_modules')) return false;
  if (!/\.(md|txt)$/i.test(normalized) || normalized.toUpperCase() === output.toUpperCase()) return false;
  return parts.length === 1 || normalized === 'supabase/CONTRACT.md'
    || folders.some(folder => normalized.startsWith(`${folder}/`));
}

export function syncLedger(root, { check = false } = {}) {
  const paths = [];
  function collect(folder, recursive) {
    if (!existsSync(join(root, folder))) return;
    for (const entry of readdirSync(join(root, folder), { withFileTypes: true })) {
      if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
      const path = folder ? `${folder}/${entry.name}` : entry.name;
      if (entry.isDirectory() && recursive) collect(path, true);
      if (entry.isFile() && isLedgerSource(path)) paths.push(path);
    }
  }
  collect('', false);
  folders.forEach(folder => collect(folder, true));
  if (existsSync(join(root, 'supabase/CONTRACT.md'))) paths.push('supabase/CONTRACT.md');
  paths.sort((a, b) => a < b ? -1 : a > b ? 1 : 0);
  const sources = paths.map(path => {
    const body = readFileSync(join(root, path), 'utf8').replace(/^\uFEFF/, '').replaceAll('\r\n', '\n');
    const hash = createHash('sha256').update(body).digest('hex').slice(0, 12);
    const title = body.match(/^#\s+(.+)$/m)?.[1] ?? path.split('/').at(-1);
    return { path, body, hash, title };
  });
  const link = path => path.split('/').map(encodeURIComponent).join('/');
  const table = sources.map((source, i) => `| ${i + 1} | [${source.path}](${link(source.path)}) | ${source.hash} |`).join('\n');
  const archive = sources.map((source, i) => {
    const longestFence = Math.max(2, ...Array.from(source.body.matchAll(/`+/g), match => match[0].length));
    const fence = '`'.repeat(longestFence + 1);
    const title = source.title.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
    return `### ${i + 1}. ${source.path}\n\nSumber: [buka dokumen asli](${link(source.path)}). Sidik isi: ${source.hash}.\n\n<details>\n<summary>${title}</summary>\n\n${fence}markdown\n${source.body.trimEnd()}\n${fence}\n\n</details>`;
  }).join('\n\n');
  const summary = sources.find(source => source.path === overview);
  if (!summary) throw new Error(`Sumber arah proyek belum tersedia: ${overview}`);
  const summaryBody = summary.body.replace(/(\[[^\]\n]*\]\()([^\s)]+)(\))/g, (match, start, href, end) => {
    if (/^(?:[a-z][a-z0-9+.-]*:|\/|#)/i.test(href)) return match;
    return `${start}${posix.normalize(posix.join(posix.dirname(overview), href))}${end}`;
  });
  const content = `# Buku Besar Dashboard Pandangan Jogja\n\n` +
    `Dokumen gabungan otomatis. Ringkasan arah disusun pada 16 November 2026 (Asia/Jakarta).\n\n` +
    `Buku ini menyatukan **${sources.length} dokumen sumber**. Bagian awal berisi arah dan keputusan; bagian akhir menyimpan isi lengkap seluruh sumber, termasuk riwayat yang sudah diganti.\n\n` +
    `Jangan mengedit hasil gabungan ini langsung. Ubah [arah proyek](${overview}), tambahkan catatan di docs/catatan/, atau perbarui dokumen sumber, lalu jalankan bun run notes:sync. Saat bun run dev aktif, perubahan catatan digabung otomatis; bun run build juga melakukan sinkronisasi.\n\n` +
    `## Isi buku\n\n- [Arah, keputusan, dan prioritas](#arah-keputusan-dan-prioritas)\n- [Daftar sumber](#daftar-sumber)\n- [Arsip lengkap catatan](#arsip-lengkap-catatan)\n\n` +
    `## Arah, keputusan, dan prioritas\n\n${summaryBody.trimEnd()}\n\n` +
    `## Daftar sumber\n\nSidik isi berubah ketika isi sumber berubah. Daftar dan salinan di bawah dibuat ulang dari berkas yang tersedia; tanggal berkas bukan bukti persetujuan atau verifikasi.\n\n` +
    `| No. | Dokumen | SHA-256 (12 karakter) |\n| --- | --- | --- |\n${table}\n\n` +
    `## Arsip lengkap catatan\n\nBuka lipatan tiap dokumen untuk membaca salinan lengkap. Isi dipertahankan sebagai teks Markdown agar kode dan tautan asli tidak berubah. Tautan relatif di dalam salinan mengikuti lokasi dokumen sumber; gunakan tautan dokumen asli untuk menavigasinya. Status lama tetap merupakan riwayat, bukan keputusan aktif.\n\n${archive}\n`;
  const target = join(root, output);
  const changed = !existsSync(target) || readFileSync(target, 'utf8') !== content;
  if (changed && !check) {
    const temporary = join(root, `.BUKU-BESAR.${process.pid}.tmp`);
    writeFileSync(temporary, content, 'utf8');
    renameSync(temporary, target);
  }
  return { count: sources.length, changed };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const check = process.argv.includes('--check');
  const result = syncLedger(root, { check });
  console.log(`${output}: ${result.count} sumber, ${result.changed ? (check ? 'perlu sinkronisasi' : 'diperbarui') : 'sudah sinkron'}.`);
  if (check && result.changed) process.exitCode = 1;
}

export function ledgerPlugin() {
  let root;
  return {
    name: 'buku-besar',
    configResolved(config) { root = config.root; },
    buildStart() { syncLedger(root); },
    configureServer(server) {
      server.watcher.add(folders.map(folder => join(root, folder)));
      const onChange = (_event, path) => {
        if (!isLedgerSource(relative(root, path))) return;
        try {
          const result = syncLedger(root);
          if (result.changed) server.config.logger.info(`[buku-besar] ${result.count} sumber digabung.`);
        } catch (error) {
          server.config.logger.error(`[buku-besar] ${error.message}`);
        }
      };
      server.watcher.on('all', onChange);
      server.httpServer?.once('close', () => server.watcher.off('all', onChange));
    },
  };
}
