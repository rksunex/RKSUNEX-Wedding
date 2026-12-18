# desk.css

Dashboard layout aur print rules.

[Sab files](README.md) · [Source code](../../studio/public/desk.css)

| Line | Code | Is line ka kaam |
| --- | --- | --- |
| [1](../../studio/public/desk.css#L1) | <code>#portal{overflow-wrap:anywhere;max-width:1200px;margin:auto;padding:6vw 5%;animation:lift .65s both}</code> | Desk width cap, word break aur entrance. |
| [2](../../studio/public/desk.css#L2) | <code>#portal section,#portal article{padding:24px;margin:20px 0;border:1px solid var(--edge);background:var(--dark)}</code> | Records aur summary ki common border aur surface. |
| [3](../../studio/public/desk.css#L3) | <code>#portal aside{display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;align-items:center}</code> | Toolbar wrap kar sakti hai. |
| [4](../../studio/public/desk.css#L4) | <code>#portal strong{color:var(--gold)}</code> | Important numbers gold. |
| [5](../../studio/public/desk.css#L5) | <code>#portal summary{font-size:1.65rem}</code> | Accordion heading size. |
| [6](../../studio/public/desk.css#L6) | <code>#portal dl{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:10px}</code> | Label-value pairs ke liye columns jinke andar text wrap hota hai. |
| [7](../../studio/public/desk.css#L7) | <code>#portal dd{white-space:pre-wrap;margin:0}</code> | Multiline schedule ka line break bachao. |
| [8](../../studio/public/desk.css#L8) | <code>#portal input,#portal textarea{margin-bottom:12px}</code> | Inputs ke beech gap. |
| [9](../../studio/public/desk.css#L9) | <code>#portal output{display:block;color:var(--gold);margin:12px auto}</code> | Save feedback ko distinct rakho. |
| [10](../../studio/public/desk.css#L10) | <code>#portal .ledger{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:16px}</code> | Metrics width ke mutabik wrap hote hain. |
| [11](../../studio/public/desk.css#L11) | <code>#portal .ledger strong{font:2rem var(--serif);display:block}</code> | Amount bada aur alag line par. |
| [12](../../studio/public/desk.css#L12) | <code>@media print{</code> | Agli styling keval print mein. |
| [13](../../studio/public/desk.css#L13) | <code>body,#portal,#portal article{background:white!important;color:black!important;padding:0;animation:none!important}</code> | White paper aur dark ink ke liye background badlo. |
| [14](../../studio/public/desk.css#L14) | <code>#portal strong,#portal p{color:black}</code> | Muted text ko print mein dark rakho. |
| [15](../../studio/public/desk.css#L15) | <code>header,button,aside,#portal section,article:not(.paper),details,output,#portal&gt;h2,#portal&gt;input{display:none!important}</code> | Controls aur nonselected articles ko print se hatao. |
| [16](../../studio/public/desk.css#L16) | <code>}</code> | Andar ka block yahan poora hota hai. |
