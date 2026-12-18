# style.css

WordPress block theme ka independent style.

[Sab files](README.md) · [Source code](../../wordpress/rk-royal/style.css)

| Line | Code | Is line ka kaam |
| --- | --- | --- |
| [1](../../wordpress/rk-royal/style.css#L1) | <code>/*</code> | Developer note hai. Iska alag runtime action nahi hai. |
| [2](../../wordpress/rk-royal/style.css#L2) | <code>Theme Name: RK Royal</code> | WordPress theme ka naam padhta hai. |
| [3](../../wordpress/rk-royal/style.css#L3) | <code>Version: 0.1.0</code> | Release number. |
| [4](../../wordpress/rk-royal/style.css#L4) | <code>Requires at least: 7.0</code> | Minimum WordPress. |
| [5](../../wordpress/rk-royal/style.css#L5) | <code>Requires PHP: 8.0</code> | Required PHP. |
| [6](../../wordpress/rk-royal/style.css#L6) | <code>License: GPL-2.0-or-later</code> | Theme licence. |
| [7](../../wordpress/rk-royal/style.css#L7) | <code>*/</code> | Header close. |
| [8](../../wordpress/rk-royal/style.css#L8) | <code>.rk-top{padding:20px 6%;border-bottom:1px solid #c69a52}</code> | Header padding aur divider. |
| [9](../../wordpress/rk-royal/style.css#L9) | <code>.rk-top a{text-decoration:none;color:#f2cd89}</code> | Navigation gold. |
| [10](../../wordpress/rk-royal/style.css#L10) | <code>.rk-hero{padding:8% 6%;min-height:78svh;isolation:isolate}</code> | Hero ki viewport height aur isolation. |
| [11](../../wordpress/rk-royal/style.css#L11) | <code>.rk-hero:before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#24010afa,transparent 88%);z-index:1}</code> | Readability ke liye shade. |
| [12](../../wordpress/rk-royal/style.css#L12) | <code>.rk-hero .wp-block-cover__inner-container{z-index:2}</code> | Text ko shade ke upar rakho. |
| [13](../../wordpress/rk-royal/style.css#L13) | <code>.rk-hero h1{font-size:clamp(42px,6vw,110px);line-height:1.04;margin:24px 0 38px}</code> | Responsive title size. |
| [14](../../wordpress/rk-royal/style.css#L14) | <code>em{color:#ffdb95}</code> | Italic highlight. |
| [15](../../wordpress/rk-royal/style.css#L15) | <code>.rk-area{padding:64px 7%;text-align:center}</code> | Section outer spacing. |
| [16](../../wordpress/rk-royal/style.css#L16) | <code>.rk-area h2{font-size:clamp(34px,4vw,65px);margin:0 0 38px}</code> | Section heading scale. |
| [17](../../wordpress/rk-royal/style.css#L17) | <code>.rk-area img{width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:50% 50% 0 0 / 36% 36% 0 0;border:1px solid #c69a52;transition:.5s}</code> | Image ko bordered arch mein crop karo. |
| [18](../../wordpress/rk-royal/style.css#L18) | <code>.rk-area img:hover{transform:translateY(-9px)}</code> | Hover par lift. |
| [19](../../wordpress/rk-royal/style.css#L19) | <code>.rk-form{max-width:480px;margin:auto;text-align:left}</code> | Form width limit aur text alignment. |
| [20](../../wordpress/rk-royal/style.css#L20) | <code>.rk-form input:not([type=checkbox]){padding:12px;width:100%;box-sizing:border-box;background:#fff7ea;border:1px solid #c69a52;font:inherit}</code> | Checkbox ko chhod kar text inputs full width. |
| [21](../../wordpress/rk-royal/style.css#L21) | <code>.rk-form button{cursor:pointer}</code> | Submit pointer. |
| [22](../../wordpress/rk-royal/style.css#L22) | <code>@media(max-width:700px){.rk-hero img{object-position:73% center!important}.rk-hero{align-items:flex-end}.rk-hero:before{background:linear-gradient(transparent,#26040e 95%)}}</code> | Phone hero ka crop aur lower text alignment. |
| [23](../../wordpress/rk-royal/style.css#L23) | <code>@media(prefers-reduced-motion:no-preference){</code> | Motion allowed ho tab ye rules chalenge. |
| [24](../../wordpress/rk-royal/style.css#L24) | <code>.rk-hero img{animation:rkZoom 14s ease-in-out infinite alternate}</code> | Slow background zoom. |
| [25](../../wordpress/rk-royal/style.css#L25) | <code>.rk-hero .wp-block-cover__inner-container{animation:rkRise 1.2s both}</code> | Heading lift. |
| [26](../../wordpress/rk-royal/style.css#L26) | <code>@supports(animation-timeline:view()){.rk-area&gt;*{animation:rkRise both;animation-timeline:view();animation-range:entry 0% entry 38%}}</code> | Supported browser mein scroll se reveal. |
| [27](../../wordpress/rk-royal/style.css#L27) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [28](../../wordpress/rk-royal/style.css#L28) | <code>@keyframes rkRise{from{opacity:0;transform:translateY(36px)}}</code> | Lift ki starting position. |
| [29](../../wordpress/rk-royal/style.css#L29) | <code>@keyframes rkZoom{to{transform:scale(1.08)}}</code> | Zoom ka final scale. |
| [30](../../wordpress/rk-royal/style.css#L30) | <code>.rk-hero p{font:12px Arial;letter-spacing:4px;color:#ffe0a5}</code> | City label ki tracking. |
