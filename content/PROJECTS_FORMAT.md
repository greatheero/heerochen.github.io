# Projects Markdown Format

`content/projects.md` is the only file you edit. `js/projects.js` renders it into the Projects page; styling lives in `css/hfe.css` (`.project-*`).

| You write | Becomes |
|---|---|
| `# Projects` | Ignored (the page title is in index.html) |
| `## Title` | One project row (title as `<h2>`) |
| `![alt](path)` on its own line | The project icon, shown on the right |
| `**Label:** text` | Paragraph with a bold lead-label |
| Any other paragraph / list / link | Normal body text |

To add a project, append a new `## Title` block. Test locally with `python3 -m http.server`.
