// 엑스 커맨더(rts01)에 번외 미니게임으로 넣을 폴더를 만든다: node tools/op.js <rts01 저장소>/walk
// 한국어 index.html과 영어 en.html(글만 바뀐 js/en)을 만든다. 번역표는 i18n/en.json, 바꾸는 도구는 rts01의 tools/i18n.js.
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..'), out = process.argv[2];
if (!out) throw new Error('쓸 폴더를 적어 주세요');
const I18N = require(path.resolve(out, '../tools/i18n.js')), rd = f => fs.readFileSync(path.join(root, f), 'utf8');
const JS = ['sim', 'levels', 'ai', 'art', 'net', 'main'], src = Object.fromEntries(JS.map(f => [f, rd(f + '.js')])), html = rd('index.html');
const ver = require('crypto').createHash('sha1').update(Object.values(src).join('') + html + rd('i18n/en.json')).digest('hex').slice(0, 7);
const ART = { mine: 'bg_mine', canyon: 'bg_train', fortress: 'bg_fortress', hero0: 'hero_cadet', hero1: 'hero_ironcadet', hero2: 'hero_sporecadet', run0: 'hero_cadet_run', run1: 'hero_ironcadet_run', run2: 'hero_sporecadet_run', mir: 'face_mir' };
for (const a of Object.values(ART)) if (!fs.existsSync(path.join(out, '../art/sp', a + '.webp'))) throw new Error('그림 없음: ' + a);
const art = JSON.stringify(Object.fromEntries(Object.entries(ART).map(([k, v]) => [k, `../art/sp/${v}.webp`])));
const T = I18N.make(JSON.parse(rd('i18n/en.json')));
const w = (f, s) => { const p = path.join(out, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); };
fs.rmSync(out, { recursive: true, force: true });
for (const f of JS) { w(`js/${f}.js`, src[f]); const e = I18N.js(src[f], f, T); if (e !== src[f]) w(`js/en/${f}.js`, e); }
w('js/peerjs.min.js', rd('vendor/peerjs.min.js')); w('js/peerjs-LICENSE', rd('vendor/peerjs-LICENSE'));
const GUARD = "<script>/* 주소로 바로 열면 본 게임으로 */try{if(parent===window||!parent.WalkHost)location.replace('../index.html')}catch(e){location.replace('../index.html')}</script>";
const page = en => { let h = html.replace(/<meta name="claude:search"[^>]*>\n/, ''); if (en) h = I18N.html(h, T).replace('<html lang="ko">', '<html lang="en">');
  h = h.replace('<head>', `<head><!-- walk01 저장소의 tools/op.js가 만든 파일 -->${GUARD}<script>window.WALK_ART=${art};window.PEER_JS_URL='js/peerjs.min.js'</script>`);
  return h.replace(/src="(\w+)\.js\?v=\d+"/g, (_, f) => `src="js/${en && fs.existsSync(path.join(out, `js/en/${f}.js`)) ? 'en/' : ''}${f}.js?v=${ver}"`); };
w('index.html', page(false)); w('en.html', page(true));
w('README.md', `# 번외 미니게임 「워크 커맨더」

이 폴더는 \`walk01\` 저장소의 \`node tools/op.js <이 저장소>/walk\`로 만든 파일이다. 여기서 직접 고치지 않는다.

- \`index.html\` 한국어, \`en.html\` 영어. 그림은 \`../art/sp\`를 함께 쓴다.
- 여는 곳: \`src/ui/app/walk.js\`(iframe). 이야기 순서와 상관없이 첫 화면에 늘 보인다.
- 기록 키 \`walk\`: \`{ stars, ai, facs, mute }\`.
- 주소로 바로 열면 본 게임 첫 화면으로 돌려보낸다.
`);
if (T.missing.length) { console.log('영어 번역 빠짐 ' + T.missing.length); for (const m of new Set(T.missing)) console.log(m); } else console.log('완료 ' + ver);
