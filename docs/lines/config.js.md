# config.js

Content yahan badlein. Tier ka naam badle to dono backends ki allowlist bhi badlein.

[Sab files](README.md) · [Source code](../../studio/public/config.js)

| Line | Code | Is line ka kaam |
| --- | --- | --- |
| [1](../../studio/public/config.js#L1) | <code>// Sabse pehle yahan copy, images aur base planning fees badlein. Amount rupees mein hai.</code> | Developer note hai. Iska alag runtime action nahi hai. |
| [2](../../studio/public/config.js#L2) | <code>export const studio = {</code> | Apni shared studio settings export karo. |
| [3](../../studio/public/config.js#L3) | <code>name: 'RKSUNEX Wedding',</code> | Reusable brand name. HTML title aur wordmark abhi static hain. |
| [4](../../studio/public/config.js#L4) | <code>email: 'rksunex@gmail.com',</code> | Mail links aur failure message ki public email. |
| [5](../../studio/public/config.js#L5) | <code>city: 'Indore, Madhya Pradesh',</code> | Contact mein dikhne wala location. |
| [6](../../studio/public/config.js#L6) | <code>whatsapp: '', // Sirf verified number, country code ke saath. Empty par link hide hota hai.</code> | Number blank hone par WhatsApp link chhupa rahega. |
| [7](../../studio/public/config.js#L7) | <code>};</code> | Object ya function expression ko yahin khatam karte hain. |
| [8](../../studio/public/config.js#L8) | <code>export const packages = [</code> | Dropdown aur pricing cards ke liye ordered package list. |
| [9](../../studio/public/config.js#L9) | <code>['Intimate', 75000, 'An at-home wedding or a single ceremony', 'One event • Up to 100 guests', 'Vendor coordination', 'Ceremony styling brief', 'On-site event lead'],</code> | Intimate · Package ka naam, rupees mein starting fee, audience aur features. Zero ka matlab quote required. |
| [10](../../studio/public/config.js#L10) | <code>['Signature', 175000, 'A full weekend with family and friends', 'Two days • Up to 300 guests', 'Venue &amp; vendor sourcing', 'Design for three functions', 'Guest arrival coordination'],</code> | Signature · Package ka naam, rupees mein starting fee, audience aur features. Zero ka matlab quote required. |
| [11](../../studio/public/config.js#L11) | <code>['Royal', 350000, 'A destination celebration across venues', 'Three days • Up to 500 guests', 'Location scouting', 'Hospitality desk &amp; logistics', 'Full production management'],</code> | Royal · Package ka naam, rupees mein starting fee, audience aur features. Zero ka matlab quote required. |
| [12](../../studio/public/config.js#L12) | <code>['Bespoke', 0, 'A celebration built around your brief', 'Flexible scale • Any location', 'Custom planning proposal', 'Personalised event schedule', 'Dedicated coordinator'],</code> | Bespoke · Package ka naam, rupees mein starting fee, audience aur features. Zero ka matlab quote required. |
| [13](../../studio/public/config.js#L13) | <code>];</code> | Is data list ka end. |
| [14](../../studio/public/config.js#L14) | <code>// [service name, photo key, detail]</code> | Developer note hai. Iska alag runtime action nahi hai. |
| [15](../../studio/public/config.js#L15) | <code>export const services = [</code> | Services list ki shuruaat. |
| [16](../../studio/public/config.js#L16) | <code>['Wedding planning', 'vows', 'We start with a family meeting to map out your rituals, priorities and budget. You get a calendar of decisions, from venue holds to the final guest list.'],</code> | Wedding planning · Service title, photo ki key aur open panel ki copy. |
| [17](../../studio/public/config.js#L17) | <code>['Destination weddings', 'lake', 'Compare properties by room inventory, travel time and weather cover. We plan transfers, check-ins and a rain alternative for outdoor vows.'],</code> | Destination weddings · Service title, photo ki key aur open panel ki copy. |
| [18](../../studio/public/config.js#L18) | <code>['Décor &amp; styling', 'mandap', 'Choose a colour story, florals and lighting for each function. We translate the references you love into a mandap plan and a vendor brief.'],</code> | Décor & styling · Service title, photo ki key aur open panel ki copy. |
| [19](../../studio/public/config.js#L19) | <code>['Guest hospitality', 'palace', 'Room allocations, airport pickups, welcome hampers and an on-site help desk for your family and friends.'],</code> | Guest hospitality · Service title, photo ki key aur open panel ki copy. |
| [20](../../studio/public/config.js#L20) | <code>['Photography &amp; films', 'couple', 'We shortlist creative teams around your preferred style and build a shot list for family portraits, intimate rituals and the dance floor.'],</code> | Photography & films · Service title, photo ki key aur open panel ki copy. |
| [21](../../studio/public/config.js#L21) | <code>['Menus &amp; catering', 'table', 'From Indori poha breakfasts to midnight kulfi, we coordinate tastings, dietary requests and the service schedule.'],</code> | Menus & catering · Service title, photo ki key aur open panel ki copy. |
| [22](../../studio/public/config.js#L22) | <code>['Music &amp; entertainment', 'sangeet', 'Artist enquiries, choreography rehearsals, sound checks and the cues for your sangeet entrances.'],</code> | Music & entertainment · Service title, photo ki key aur open panel ki copy. |
| [23](../../studio/public/config.js#L23) | <code>['Wedding day coordination', 'haldi', 'We take over vendor calls, keep the baraat and ceremony on time and handle last-minute changes with a single point of contact.'],</code> | Wedding day coordination · Service title, photo ki key aur open panel ki copy. |
| [24](../../studio/public/config.js#L24) | <code>];</code> | Is data list ka end. |
| [25](../../studio/public/config.js#L25) | <code>// Pehli teen photos homepage slideshow mein bhi aati hain.</code> | Developer note hai. Iska alag runtime action nahi hai. |
| [26](../../studio/public/config.js#L26) | <code>export const gallery = [</code> | Hero aur gallery ke liye image metadata. |
| [27](../../studio/public/config.js#L27) | <code>['vows','Palace vows','Rituals'],</code> | vows · WebP file stem, viewer caption aur filter group. |
| [28](../../studio/public/config.js#L28) | <code>['lake','Dusk on the lake','Spaces'],</code> | lake · WebP file stem, viewer caption aur filter group. |
| [29](../../studio/public/config.js#L29) | <code>['sangeet','A dance under lights','Celebrations'],</code> | sangeet · WebP file stem, viewer caption aur filter group. |
| [30](../../studio/public/config.js#L30) | <code>['haldi','Marigold showers','Celebrations'],</code> | haldi · WebP file stem, viewer caption aur filter group. |
| [31](../../studio/public/config.js#L31) | <code>['mandap','Under a canopy of roses','Spaces'],</code> | mandap · WebP file stem, viewer caption aur filter group. |
| [32](../../studio/public/config.js#L32) | <code>['mehndi','Mehndi &amp; roses','Rituals'],</code> | mehndi · WebP file stem, viewer caption aur filter group. |
| [33](../../studio/public/config.js#L33) | <code>['table','Dinner by candlelight','Spaces'],</code> | table · WebP file stem, viewer caption aur filter group. |
| [34](../../studio/public/config.js#L34) | <code>['couple','A quiet moment','Rituals'],</code> | couple · WebP file stem, viewer caption aur filter group. |
| [35](../../studio/public/config.js#L35) | <code>['palace','The grand arrival','Spaces'],</code> | palace · WebP file stem, viewer caption aur filter group. |
| [36](../../studio/public/config.js#L36) | <code>];</code> | Is data list ka end. |
| [37](../../studio/public/config.js#L37) | <code>export const questions = [</code> | Common questions ki list. |
| [38](../../studio/public/config.js#L38) | <code>['How far ahead should we start?', 'Six to twelve months gives you a wider choice of venues. For a closer date, share your city and guest count so we can prioritise availability.'],</code> | How far ahead should we start? · FAQ ka question summary mein aur answer open hone par dikhta hai. |
| [39](../../studio/public/config.js#L39) | <code>['Are venue and food included?', 'The prices here cover planning and coordination. Venue, accommodation, catering, artists, décor materials, travel and applicable taxes are quoted separately before you commit.'],</code> | Are venue and food included? · FAQ ka question summary mein aur answer open hone par dikhta hai. |
| [40](../../studio/public/config.js#L40) | <code>['Can we book just one function?', 'Yes. Select Intimate for a single ceremony, or Bespoke if you already have vendors and need a smaller scope.'],</code> | Can we book just one function? · FAQ ka question summary mein aur answer open hone par dikhta hai. |
| [41](../../studio/public/config.js#L41) | <code>['How do we reserve a date?', 'Send an enquiry, review your written proposal and agree on the terms. A date is reserved only after written confirmation and the agreed advance. The website does not take payment.'],</code> | How do we reserve a date? · FAQ ka question summary mein aur answer open hone par dikhta hai. |
| [42](../../studio/public/config.js#L42) | <code>['Do you travel outside Indore?', 'Yes. Include the destination in your enquiry and we will discuss local suppliers and travel costs.'],</code> | Do you travel outside Indore? · FAQ ka question summary mein aur answer open hone par dikhta hai. |
| [43](../../studio/public/config.js#L43) | <code>];</code> | Is data list ka end. |
