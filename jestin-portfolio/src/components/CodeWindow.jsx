import { useEffect, useState } from 'react'

// A live "editor" that types real-looking code, highlights it, then "runs" it.
// Edit SNIPS to show your own code.
const SNIPS = [
  {
    file: 'developer.js',
    out: '✓ ran developer.js · done in 12ms',
    code: `const developer = {
  name: "Jestin P. Joseph",
  role: "Software Developer",
  stack: ["Flutter", "React", "Python"],
  openToWork: true,
};

// let's build something great
developer.build("your next idea");`,
  },
  {
    file: 'syncora.dart',
    out: '✓ flutter analyze · no issues found',
    code: `class Syncora extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Dashboard(
      title: "Smart Inventory",
      data: supabase.from("products"),
      roles: ["admin", "staff"],
    );
  }
}`,
  },
  {
    file: 'api.py',
    out: '✓ GET /api/projects 200 OK · 38ms (Postman)',
    code: `@app.get("/api/projects")
def list_projects():
    # tested with Postman
    items = db.query("projects")
    return {
        "status": 200,
        "count": len(items),
    }`,
  },
]

const RX = /(\/\/.*|#.*)|("[^"]*")|\b(const|let|class|extends|def|return|new|true|false|import|from|void|async|await)\b|(@\w+)|\b(\d+)\b|\b([A-Za-z_]\w*)(?=\()/g

function highlight(src) {
  const out = []
  let last = 0
  let i = 0
  let m
  RX.lastIndex = 0
  while ((m = RX.exec(src))) {
    if (m.index > last) out.push(src.slice(last, m.index))
    const cls = m[1] ? 'cm' : m[2] ? 'st' : m[3] ? 'kw' : m[4] ? 'dc' : m[5] ? 'nu' : 'fn'
    out.push(<span key={i++} className={cls}>{m[0]}</span>)
    last = m.index + m[0].length
  }
  if (last < src.length) out.push(src.slice(last))
  return out
}

export default function CodeWindow() {
  const reduced = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion:reduce)').matches
  const [idx, setIdx] = useState(0)
  const [n, setN] = useState(reduced ? SNIPS[0].code.length : 0)
  const snip = SNIPS[idx]
  const done = n >= snip.code.length

  useEffect(() => {
    if (reduced) return
    const t = setTimeout(
      () => {
        if (!done) setN(n + 1)
        else {
          setIdx((idx + 1) % SNIPS.length)
          setN(0)
        }
      },
      done ? 2800 : snip.code[n] === '\n' ? 170 : 30
    )
    return () => clearTimeout(t)
  }, [n, idx, done, snip, reduced])

  const typed = snip.code.slice(0, n)
  const lines = typed.split('\n').length
  const nums = Array.from({ length: lines }, (_, i) => i + 1).join('\n')

  return (
    <div className="card codewin" aria-hidden="true">
      <div className="cw-bar">
        <i /><i /><i />
        <span className="cw-tab">{snip.file}</span>
      </div>
      <div className="cw-main">
        <pre className="cw-nums">{nums}</pre>
        <pre className="cw-code"><code>{highlight(typed)}<span className="caret" /></code></pre>
      </div>
      <div className={'cw-out' + (done ? ' show' : '')}>{snip.out}</div>
    </div>
  )
}
