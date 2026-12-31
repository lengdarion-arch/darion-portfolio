// Edit this file to maintain all projects. No duplicate case studies across rooms.
// Add original images/videos to public/media/<slug> and reference their paths in media arrays.
export const departments=[
{id:'ux',name:'UX & Interactive Design',short:'UX & Interactive Design',object:'draft',description:'Digital experiences, interactive design and research-led storytelling.'},
{id:'photo',name:'Photography',short:'Photography',object:'camera',description:'Product, studio, architecture and behind the scenes photography.'},
{id:'ad',name:'Advertising & Campaigns',short:'Advertising',object:'noticeboard',description:'Campaign ideas, copywriting and creative execution.'},
{id:'research',name:'Research & Strategy',short:'Research',object:'filingcabinet',description:'Consumer insights, analysis and strategic direction.'},
{id:'graphic',name:'Graphic Design',short:'Graphic Design',object:'sketchbook',description:'Visual identity, illustration, information and layout design.'},
{id:'video',name:'Video & Content Production',short:'Video',object:'television',description:'Cinematography, editing and screen-based storytelling.'}
];
const make=(id,name,tier,categories,discipline,summary,contribution,sections={},media=[])=>({id,name,tier,categories,discipline,summary,contribution,sections,media,status:'academic'});
export const projects=[
make('adidas','Adidas',1,['ad'],'Integrated Campaign','A proposed campaign celebrating the everyday choices that help people see themselves as athletes.','Campaign strategy, audience insight development and advertising ideas.',{ad:[['Challenge','Position Adidas as a brand for everyday athletes.'],['Audience','Young adults aged 18–30 balancing activity with busy routines.'],['Insight','Small achievements help develop confidence and an athletic identity.'],['Creative direction','Celebrate progress through ordinary moments of movement.']],research:[['Objective','Understand motivations and barriers to everyday exercise.'],['Focus','Confidence, resilience, consistent habits and time constraints.'],['Application','Connect audience insights with the campaign message.']]}),
make('handle-with-care','Handle With Care',1,['ad'],'Integrated Campaign','A proposed retail kindness campaign encouraging considerate, respectful and mindful shopping.','Campaign strategy and selected visual and digital executions.',{ad:[['Objective','Encourage responsible conduct in retail spaces.'],['Campaign pillars','Shop Considerately, Shop Respectfully and Shop Mindfully.'],['Direction','Make small acts of retail responsibility easy to recognise and practise.']],research:[['Behavioural barriers','Convenience, complacency, learned habits and limited awareness.'],['Application','Use insights to shape campaign touchpoints.']],graphic:[['Visual approach','Friendly retail-focused visuals and an approachable campaign character.'],['Deliverables','Selected mock advertisements and digital touchpoints.']]}),
make("nintendo","Nintendo",1,["research"],"Consumer Research & Campaign Strategy","An unofficial research project examining Nintendo’s position in the gaming industry, consumer purchasing behaviour and opportunities to strengthen brand engagement and loyalty.","Survey and interview analysis, research synthesis and campaign ideation.",{"research":[["Consumer research","Understanding gaming habits, spending preferences and purchasing motivations."],["Brand analysis","Identifying Nintendo’s competitive strengths and opportunities for growth."],["Strategic planning","Connecting consumer needs with relevant marketing opportunities."],["Campaign development","Creating interactive experiences informed by research findings."]]},[
{type:'image',src:import.meta.env.BASE_URL+'media/nintendo/01-cover.webp',caption:"Nintendo consumer research",alt:"Nintendo consumer research"},
{type:'image',src:import.meta.env.BASE_URL+'media/nintendo/02-perceptual-map.webp',caption:"Competitive positioning",alt:"Competitive positioning"},
{type:'image',src:import.meta.env.BASE_URL+'media/nintendo/03-value.webp',caption:"Value-conscious spending",alt:"Value-conscious spending"},
{type:'image',src:import.meta.env.BASE_URL+'media/nintendo/04-social-gaming.webp',caption:"Social gaming and community engagement",alt:"Social gaming and community engagement"},
{type:'image',src:import.meta.env.BASE_URL+'media/nintendo/05-exclusive-games.webp',caption:"Exclusive franchises and personalised experiences",alt:"Exclusive franchises and personalised experiences"},
{type:'image',src:import.meta.env.BASE_URL+'media/nintendo/06-survey-methods.webp',caption:"Survey methodology",alt:"Survey methodology"},
{type:'image',src:import.meta.env.BASE_URL+'media/nintendo/07-word-cloud.webp',caption:"Nintendo brand associations",alt:"Nintendo brand associations"},
{type:'image',src:import.meta.env.BASE_URL+'media/nintendo/08-media-channels.webp',caption:"Preferred channels for Nintendo updates",alt:"Preferred channels for Nintendo updates"},
{type:'image',src:import.meta.env.BASE_URL+'media/nintendo/09-differentiation.webp',caption:"Nintendo’s perceived differentiation",alt:"Nintendo’s perceived differentiation"},
{type:'image',src:import.meta.env.BASE_URL+'media/nintendo/10-competitor-comparison.webp',caption:"Comparison with PlayStation and Xbox",alt:"Comparison with PlayStation and Xbox"},
{type:'image',src:import.meta.env.BASE_URL+'media/nintendo/11-switchsafari-stages.webp',caption:"SwitchSafari campaign stages",alt:"SwitchSafari campaign stages"},
{type:'image',src:import.meta.env.BASE_URL+'media/nintendo/12-switchsafari.webp',caption:"SwitchSafari campaign mockup",alt:"SwitchSafari campaign mockup"},
{type:'image',src:import.meta.env.BASE_URL+'media/nintendo/13-switch-replay.webp',caption:"Switch Replay campaign mockup",alt:"Switch Replay campaign mockup"}
]),
make('spotlight','SPotlight',1,['ux'],'OOH Concept & Digital Prototype',"SPotlight is a proposed interactive digital campus directory for Singapore Polytechnic, combining real-time event promotion, campus navigation and environmental awareness within an out-of-home advertising experience.",'Experience planning and interactive prototype development.',{"ux":[["Creative concept development","Transforming an OOH advertising medium into a multifunctional campus directory."],["Experience planning","Connecting event discovery, facility bookings and campus navigation."],["Interactive prototyping","Demonstrating how students could navigate and interact with the proposed interface."],["Environmental awareness","Incorporating route options based on shade, shelter and accessibility."]]},[{type:'image',src:import.meta.env.BASE_URL+'media/spotlight/overview.webp',caption:"SPotlight — proposal overview",alt:"SPotlight — proposal overview"},{type:'image',src:import.meta.env.BASE_URL+'media/spotlight/location.webp',caption:"Proposed campus terminal locations",alt:"Proposed campus terminal locations"},{type:'image',src:import.meta.env.BASE_URL+'media/spotlight/technology.webp',caption:"Proposed technology and environmental sensors",alt:"Proposed technology and environmental sensors"},{type:'image',src:import.meta.env.BASE_URL+'media/spotlight/navigation.webp',caption:"3D directory, smart routes and environmental insights",alt:"3D directory, smart routes and environmental insights"},{type:'image',src:import.meta.env.BASE_URL+'media/spotlight/event-marketing.webp',caption:"Event marketing and participation",alt:"Event marketing and participation"},{type:'image',src:import.meta.env.BASE_URL+'media/spotlight/operation.webp',caption:"Interactive operation cycle",alt:"Interactive operation cycle"},{type:'image',src:import.meta.env.BASE_URL+'media/spotlight/dmc-application.webp',caption:"Digital media and communications application",alt:"Digital media and communications application"},{type:'image',src:import.meta.env.BASE_URL+'media/spotlight/sdg-alignment.webp',caption:"SDG 13 and 15 alignment",alt:"SDG 13 and 15 alignment"}]),
make('xp-nails','XP Nails',2,['ad'],'Client Social Media Creative','Social media creative work for XP Nails.','Static social media posts.',{ad:[['Deliverable','Selected static social media posts.']]}),
make('pokepals','PokéPals',1,['ux'],'Interactive E-Commerce Experience',"PokéPals is an unofficial Pokémon-themed e-commerce landing page concept designed for children aged 6–12. It encourages playful discovery of Pokémon plushies through character-led storytelling, interactive product showcases and a shopping experience centred on choosing a companion.",'Landing page design, copywriting, interaction design and Figma prototyping.',{"ux":[["Audience-centred design","Designing a playful browsing experience for children aged 6–12, while considering the role of parents in purchasing decisions."],["Visual storytelling","Using character-led compositions, colour, themed copy and recurring Poké Ball motifs to build a consistent identity."],["E-commerce experience","Presenting featured collections, personalisation, product prices, seasonal deals, benefits and mock reviews within a cohesive landing page."],["Interactive prototyping","Demonstrating animated reveals, carousel navigation, pop-ups and transitions in Figma."]]},[
{type:'image',src:import.meta.env.BASE_URL+'media/pokepals/04_Hero.webp',caption:"Hero — Choose Your PokéPal",alt:"Hero — Choose Your PokéPal"},
{type:'image',src:import.meta.env.BASE_URL+'media/pokepals/05_Starter_collection.webp',caption:"A Classic Collection — starter trio",alt:"A Classic Collection — starter trio"},
{type:'image',src:import.meta.env.BASE_URL+'media/pokepals/09_Snorlax.webp',caption:"A Gentle Giant — Snorlax",alt:"A Gentle Giant — Snorlax"},
{type:'image',src:import.meta.env.BASE_URL+'media/pokepals/10_Personalisation.webp',caption:"Your Own PikaPal — personalised name tag",alt:"Your Own PikaPal — personalised name tag"},
{type:'image',src:import.meta.env.BASE_URL+'media/pokepals/06_Product_gallery.webp',caption:"Other Products — plushie gallery and prices",alt:"Other Products — plushie gallery and prices"},
{type:'image',src:import.meta.env.BASE_URL+'media/pokepals/07_Seasonal_deals.webp',caption:"Christmas promotion — seasonal offer",alt:"Christmas promotion — seasonal offer"},
{type:'image',src:import.meta.env.BASE_URL+'media/pokepals/08_Product_benefits.webp',caption:"Why Plush? — interactive benefits",alt:"Why Plush? — interactive benefits"},
{type:'image',src:import.meta.env.BASE_URL+'media/pokepals/08_Why_Plush_Companion.webp',caption:"Why Plush? — A Companion for All Ages pop-up",alt:"A Companion for All Ages: a pop-up showing a person relaxing with a plushie and explaining shared nostalgia across generations"},
{type:'image',src:import.meta.env.BASE_URL+'media/pokepals/08_Customer_Reviews.webp',caption:"Customer review concept — parent reassurance",alt:"Customer review concept — parent reassurance"},
{type:'image',src:import.meta.env.BASE_URL+'media/pokepals/09_Final_Call_To_Action.webp',caption:"PokéPals Promise — final call to action and footer",alt:"PokéPals Promise — final call to action and footer"},
{type:'image',src:import.meta.env.BASE_URL+'media/pokepals/02_Landing_page_layout.webp',caption:"Landing page layout — overview",alt:"Landing page layout — overview"},
{type:'image',src:import.meta.env.BASE_URL+'media/pokepals/03_Wireframe.webp',caption:"Early wireframe — supplementary planning",alt:"Early wireframe — supplementary planning"},
{type:'video',src:import.meta.env.BASE_URL+'media/pokepals/01_Hero_Reveal.mp4',poster:import.meta.env.BASE_URL+'media/pokepals/01_Hero_Reveal.webp',caption:"Hero reveal"},
{type:'video',src:import.meta.env.BASE_URL+'media/pokepals/02_Starter_Collection.mp4',poster:import.meta.env.BASE_URL+'media/pokepals/02_Starter_Collection.webp',caption:"Starter collection"},
{type:'video',src:import.meta.env.BASE_URL+'media/pokepals/03_Snorlax_Feature.mp4',poster:import.meta.env.BASE_URL+'media/pokepals/03_Snorlax_Feature.webp',caption:"Snorlax feature"},
{type:'video',src:import.meta.env.BASE_URL+'media/pokepals/04_Pikachu_Personalisation.mp4',poster:import.meta.env.BASE_URL+'media/pokepals/04_Pikachu_Personalisation.webp',caption:"Pikachu personalisation"},
{type:'video',src:import.meta.env.BASE_URL+'media/pokepals/05_Product_Carousel.mp4',poster:import.meta.env.BASE_URL+'media/pokepals/05_Product_Carousel.webp',caption:"Product carousel"},
{type:'video',src:import.meta.env.BASE_URL+'media/pokepals/06_Seasonal_Offer.mp4',poster:import.meta.env.BASE_URL+'media/pokepals/06_Seasonal_Offer.webp',caption:"Seasonal offer"},
{type:'video',src:import.meta.env.BASE_URL+'media/pokepals/07_Why_Plush_Popups.mp4',poster:import.meta.env.BASE_URL+'media/pokepals/07_Why_Plush_Popups.webp',caption:"Why Plush? — interactive pop-ups"},
{type:'video',src:import.meta.env.BASE_URL+'media/pokepals/08_Customer_Reviews.mp4',poster:import.meta.env.BASE_URL+'media/pokepals/08_Customer_Reviews.webp',caption:"Customer review section"},
{type:'video',src:import.meta.env.BASE_URL+'media/pokepals/09_Final_Call_To_Action.mp4',poster:import.meta.env.BASE_URL+'media/pokepals/09_Final_Call_To_Action.webp',caption:"PokéPals Promise and final CTA"}
]),
make("photography-behind-the-scenes","Behind the Scenes",3,['photo'],"Studio Setups & Photography Process","A look at the studio setups and practical lighting arrangements behind the portrait and product photography exercises.",'',{},[{type:'image',src:import.meta.env.BASE_URL+"media/photography-behind-the-scenes/portrait-lighting-studio.webp",caption:"Studio portrait lighting setup",alt:"Studio portrait lighting setup"},{type:'image',src:import.meta.env.BASE_URL+"media/photography-behind-the-scenes/key-light-diagram.webp",caption:"Key light placement diagram",alt:"Key light placement diagram"},{type:'image',src:import.meta.env.BASE_URL+"media/photography-behind-the-scenes/product-shoot.webp",caption:"Positioning the coffee machine for a product shoot",alt:"Positioning the coffee machine for a product shoot"},{type:'image',src:import.meta.env.BASE_URL+"media/photography-behind-the-scenes/white-backdrop.webp",caption:"White backdrop, reflectors and softboxes",alt:"White backdrop, reflectors and softboxes"},{type:'image',src:import.meta.env.BASE_URL+"media/photography-behind-the-scenes/green-background.webp",caption:"Product lighting setup with green background",alt:"Product lighting setup with green background"},{type:'image',src:import.meta.env.BASE_URL+"media/photography-behind-the-scenes/coloured-lighting.webp",caption:"Experimenting with coloured lighting and reflectors",alt:"Experimenting with coloured lighting and reflectors"}]),
make('melaka-brochure','Moving in Melaka',1,['graphic'],'Travel Brochure & Editorial Design',"A travel brochure showcasing Melaka’s cultural heritage, architecture and local experiences through original photography, editorial design and written content.",'Editorial layout, travel photography and written content.',{graphic:[["Travel photography","Capturing Melaka’s local markets, heritage architecture and traditional craftsmanship."],["Editorial design","Creating a distinctive publication through composition, typography and graphic elements."],["Visual storytelling","Selecting and arranging original photographs to showcase different aspects of Melaka."],["Travel copywriting","Complementing the photographs with informative descriptions of locations and cultural experiences."]]},[{type:'image',src:import.meta.env.BASE_URL+'media/melaka-brochure/cover.webp',caption:"Cover — Moving in Melaka",alt:"Cover — Moving in Melaka"},{type:'image',src:import.meta.env.BASE_URL+'media/melaka-brochure/page-04.webp',caption:"Page 4 — Jonker Street Night Market",alt:"Page 4 — Jonker Street Night Market"},{type:'image',src:import.meta.env.BASE_URL+'media/melaka-brochure/page-05.webp',caption:"Page 5 — A Street That Transforms After Sunset",alt:"Page 5 — A Street That Transforms After Sunset"},{type:'image',src:import.meta.env.BASE_URL+'media/melaka-brochure/page-06.webp',caption:"Page 6 — A Multicultural Feast on the Streets",alt:"Page 6 — A Multicultural Feast on the Streets"},{type:'image',src:import.meta.env.BASE_URL+'media/melaka-brochure/page-09.webp',caption:"Page 9 — Gan Hong Hoe Market",alt:"Page 9 — Gan Hong Hoe Market"},{type:'image',src:import.meta.env.BASE_URL+'media/melaka-brochure/page-10.webp',caption:"Page 10 — A Market Built on History and Daily Life",alt:"Page 10 — A Market Built on History and Daily Life"},{type:'image',src:import.meta.env.BASE_URL+'media/melaka-brochure/page-12.webp',caption:"Page 12 — A Community Rooted in Craft and Familiarity",alt:"Page 12 — A Community Rooted in Craft and Familiarity"},{type:'image',src:import.meta.env.BASE_URL+'media/melaka-brochure/page-13.webp',caption:"Page 13 — A Market Full of Senses",alt:"Page 13 — A Market Full of Senses"},{type:'image',src:import.meta.env.BASE_URL+'media/melaka-brochure/page-15.webp',caption:"Page 15 — Pottery Making",alt:"Page 15 — Pottery Making"},{type:'image',src:import.meta.env.BASE_URL+'media/melaka-brochure/page-17.webp',caption:"Page 17 — Patience and Precision",alt:"Page 17 — Patience and Precision"},{type:'image',src:import.meta.env.BASE_URL+'media/melaka-brochure/page-18.webp',caption:"Page 18 — Function Meets Creativity",alt:"Page 18 — Function Meets Creativity"},{type:'image',src:import.meta.env.BASE_URL+'media/melaka-brochure/page-20.webp',caption:"Page 20 — Peranakan Sandal Making",alt:"Page 20 — Peranakan Sandal Making"},{type:'image',src:import.meta.env.BASE_URL+'media/melaka-brochure/page-21.webp',caption:"Page 21 — A Living Symbol of Art and Elegance",alt:"Page 21 — A Living Symbol of Art and Elegance"}]),
make('melaka-promo-videos','Melaka Promo Videos',1,['video'],'Travel Video Production','Two short promotional videos showcasing Melaka.','Travel video production and editing.',{video:[['Deliverables','Two short travel videos presented together.'],['Production focus','Shot selection, pacing and colour continuity.']]}),
make('toastology','Toastology',1,['graphic'],'An Illustrated Guide to Kaya Toast',"An illustrated infographic exploring kaya toast as a familiar part of Singapore’s food culture, presenting information through playful visuals and an approachable layout.",'Infographic design, illustration, mascot development and visual storytelling.',{graphic:[["Toasty","A mascot designed to bring personality to the infographic."],["Local identity","A National Day inspired visual direction celebrating Singapore’s breakfast culture."],["Information design","Combining illustration, typography and layout to communicate information clearly."]]},[{type:'image',src:import.meta.env.BASE_URL+'media/toastology/final.webp',caption:"Toastology — Final infographic",alt:"Toastology — Final infographic"},{type:'image',src:import.meta.env.BASE_URL+'media/toastology/background.webp',caption:"Creative process — Background pattern",alt:"Creative process — Background pattern"},{type:'image',src:import.meta.env.BASE_URL+'media/toastology/layout.webp',caption:"Creative process — Layout and colour palette",alt:"Creative process — Layout and colour palette"},{type:'image',src:import.meta.env.BASE_URL+'media/toastology/illustrations.webp',caption:"Creative process — Illustrated icons and ingredients",alt:"Creative process — Illustrated icons and ingredients"}]),
make('wellplayed','WellPlayed',1,['graphic'],'Card Game & Visual Identity',"WellPlayed is a multiplayer card game that combines wellness and play, encouraging healthier routines, face-to-face interaction and a better balance between digital and offline activities. Players use activity cards to build shared routines, complete challenges and earn points through activities such as badminton, painting and cardio boxing.",'Card graphics, visual identity and selected design elements.',{graphic:[["Wellness through play","Turning everyday activities into interactive challenges that encourage healthier habits."],["Card design","Combining recognisable illustrations, typography and colour to communicate activities clearly."],["Visual identity","Developing a cohesive and approachable appearance that reflects the game's focus on wellness."],["Physical prototyping","Bringing the concept to life through playable cards and a demonstration booth."]]},[{type:'image',src:import.meta.env.BASE_URL+'media/wellplayed/game-box.webp',caption:"Finished game box — Physical prototype",alt:"Finished game box — Physical prototype"},{type:'image',src:import.meta.env.BASE_URL+'media/wellplayed/poster.webp',caption:"WellPlayed — Exhibition promotional poster",alt:"WellPlayed — Exhibition promotional poster"},{type:'image',src:import.meta.env.BASE_URL+'media/wellplayed/football.webp',caption:"Physical activity card — Football",alt:"Physical activity card — Football"},{type:'image',src:import.meta.env.BASE_URL+'media/wellplayed/painting.webp',caption:"Mental activity card — Painting illustration",alt:"Mental activity card — Painting illustration"},{type:'image',src:import.meta.env.BASE_URL+'media/wellplayed/wild-card.webp',caption:"Wild card — Design template",alt:"Wild card — Design template"},{type:'image',src:import.meta.env.BASE_URL+'media/wellplayed/card-backs.webp',caption:"WellPlayed branding — Card back print sheet",alt:"WellPlayed branding — Card back print sheet"},{type:'image',src:import.meta.env.BASE_URL+'media/wellplayed/participation-cards.webp',caption:"Illustrated participation cards — Print sheet",alt:"Illustrated participation cards — Print sheet"},{type:'image',src:import.meta.env.BASE_URL+'media/wellplayed/prototype-set.webp',caption:"Printed cards and packaging — Physical prototype",alt:"Printed cards and packaging — Physical prototype"}]),
make("product-photography","Product Photography",1,['photo'],"Commercial Photography & Product Styling","A commercial photography project featuring JBL headphones, exploring how different visual styles can communicate product versatility, complement different lifestyles and appeal to consumers.",'',{},[{type:'image',src:import.meta.env.BASE_URL+"media/product-photography/formal-lifestyle-coffee.webp",caption:"Formal lifestyle — headphones with coffee and formal attire",alt:"Formal lifestyle — headphones with coffee and formal attire"},{type:'image',src:import.meta.env.BASE_URL+"media/product-photography/formal-lifestyle-flatlay.webp",caption:"Formal lifestyle — headphones and suit styling",alt:"Formal lifestyle — headphones and suit styling"},{type:'image',src:import.meta.env.BASE_URL+"media/product-photography/dramatic-portrait-01.webp",caption:"Dramatic black and white — model portrait",alt:"Dramatic black and white — model portrait"},{type:'image',src:import.meta.env.BASE_URL+"media/product-photography/dramatic-portrait-02.webp",caption:"Dramatic black and white — side lighting and profile",alt:"Dramatic black and white — side lighting and profile"},{type:'image',src:import.meta.env.BASE_URL+"media/product-photography/dramatic-headphones.webp",caption:"Dramatic black and white — controlled highlights",alt:"Dramatic black and white — controlled highlights"},{type:'image',src:import.meta.env.BASE_URL+"media/product-photography/dramatic-smoke.webp",caption:"Dramatic black and white — smoke and product detail",alt:"Dramatic black and white — smoke and product detail"},{type:'image',src:import.meta.env.BASE_URL+"media/product-photography/outdoor-mockup.webp",caption:"Conceptual outdoor advertising mockup",alt:"Conceptual outdoor advertising mockup"},{type:'image',src:import.meta.env.BASE_URL+"media/product-photography/social-mockup.webp",caption:"Conceptual Instagram mockup (illustrative engagement figures)",alt:"Conceptual Instagram mockup (illustrative engagement figures)"}]),
make("portrait-photography","Studio Photography",1,['photo'],"Portraiture, Product Photography & Lighting Techniques","A collection of studio photography exercises exploring how lighting, subject positioning, composition and image editing can influence the visual presentation of people and products.",'',{},[{type:'image',src:import.meta.env.BASE_URL+"media/portrait-photography/formal-attire-detail.webp",caption:"Elegant and sophisticated — formal attire detail",alt:"Elegant and sophisticated — formal attire detail"},{type:'image',src:import.meta.env.BASE_URL+"media/portrait-photography/nature-portrait.webp",caption:"Nature inspired — low key portrait with floral prop",alt:"Nature inspired — low key portrait with floral prop"},{type:'image',src:import.meta.env.BASE_URL+"media/portrait-photography/yellow-green-portrait.webp",caption:"Duotone portrait — yellow and green lighting",alt:"Duotone portrait — yellow and green lighting"},{type:'image',src:import.meta.env.BASE_URL+"media/portrait-photography/purple-blue-portrait.webp",caption:"Duotone portrait — blue and purple lighting",alt:"Duotone portrait — blue and purple lighting"},{type:'image',src:import.meta.env.BASE_URL+"media/portrait-photography/chair-portrait.webp",caption:"Coloured lighting — seated portrait",alt:"Coloured lighting — seated portrait"},{type:'image',src:import.meta.env.BASE_URL+"media/portrait-photography/teal-portrait.webp",caption:"Coloured lighting — seated model",alt:"Coloured lighting — seated model"},{type:'image',src:import.meta.env.BASE_URL+"media/portrait-photography/jbl-red-blue.webp",caption:"JBL speaker — red and blue lighting",alt:"JBL speaker — red and blue lighting"},{type:'image',src:import.meta.env.BASE_URL+"media/portrait-photography/jbl-red.webp",caption:"JBL speaker — low key product photograph",alt:"JBL speaker — low key product photograph"},{type:'image',src:import.meta.env.BASE_URL+"media/portrait-photography/jbl-camouflage.webp",caption:"JBL speaker — green highlights and reflection",alt:"JBL speaker — green highlights and reflection"},{type:'image',src:import.meta.env.BASE_URL+"media/portrait-photography/flyco-blue.webp",caption:"Flyco shaver — blue lighting",alt:"Flyco shaver — blue lighting"},{type:'image',src:import.meta.env.BASE_URL+"media/portrait-photography/flyco-warm-cool.webp",caption:"Flyco shaver — warm and cool reflections",alt:"Flyco shaver — warm and cool reflections"},{type:'image',src:import.meta.env.BASE_URL+"media/portrait-photography/nescafe-coffee-machine.webp",caption:"Nescafé Dolce Gusto — red and blue product lighting",alt:"Nescafé Dolce Gusto — red and blue product lighting"}]),
make('delete-this-memory','Delete This Memory',2,['video'],'Student Content Production','A student-led social media channel built around relatable stories and media literacy.','Video editing, thumbnails, carousels, production support and performance analysis.',{video:[['Role','Editor & Analyst.'],['Production','Short-form video editing and supporting production work.'],['Analysis','Use post performance to inform later creative decisions.']],graphic:[['Deliverables','Selected thumbnails and carousel graphics.']]}),
make("home-at-hokkien","Home@Hokkien",2,["research"],"Primary Research & Cultural Insights","Home@Hokkien is a research project looking at how younger Singaporeans connect with Hokkien culture and how familiar local dishes can encourage greater interest in their heritage.","Primary and secondary research, interview analysis, affinity mapping and concept development.",{"research":[["Primary research","Gathering perspectives through interviews across generations."],["Secondary research","Studying the history and evolution of Hokkien culture."],["Research synthesis","Grouping interview responses to identify recurring themes and insights."],["Concept development","Turning research findings into a cultural initiative centred on food and family."]]},[
{type:'image',src:import.meta.env.BASE_URL+'media/home-at-hokkien/01-bak-kut-teh.webp',caption:"Bak Kut Teh: dish of focus",alt:"Bak Kut Teh: dish of focus"},
{type:'image',src:import.meta.env.BASE_URL+'media/home-at-hokkien/02-hokkien-culture.webp',caption:"Why Hokkien culture?",alt:"Why Hokkien culture?"},
{type:'image',src:import.meta.env.BASE_URL+'media/home-at-hokkien/03-qualities.webp',caption:"Cultural qualities",alt:"Cultural qualities"},
{type:'image',src:import.meta.env.BASE_URL+'media/home-at-hokkien/04-research-question.webp',caption:"Research question",alt:"Research question"},
{type:'image',src:import.meta.env.BASE_URL+'media/home-at-hokkien/05-interviews.webp',caption:"Interview participant profiles",alt:"Interview participant profiles"},
{type:'image',src:import.meta.env.BASE_URL+'media/home-at-hokkien/06-methodology.webp',caption:"Primary research rationale",alt:"Primary research rationale"},
{type:'image',src:import.meta.env.BASE_URL+'media/home-at-hokkien/07-affinity-map.webp',caption:"Affinity mapping",alt:"Affinity mapping"},
{type:'image',src:import.meta.env.BASE_URL+'media/home-at-hokkien/08-insight.webp',caption:"Key cultural insight",alt:"Key cultural insight"},
{type:'image',src:import.meta.env.BASE_URL+'media/home-at-hokkien/09-home-hokkien.webp',caption:"Home@Hokkien workshop concept",alt:"Home@Hokkien workshop concept"}
]),
make('mr-bean','Mr Bean',2,['research'],'Brand Analysis & International Expansion',"An unofficial study of how Mr Bean built its brand identity in Singapore and how its existing strengths could be applied to a new market in Bangkok, Thailand.",'Brand analysis, consumer research and proposed market expansion strategy.',{"research":[["Brand analysis","Understanding Mr Bean’s identity, evolution and marketing approach."],["Consumer research","Exploring brand perceptions through surveys and perceptual mapping."],["Market expansion","Identifying opportunities for Mr Bean in Bangkok."],["Campaign localisation","Adapting the brand experience to Thai culture through creative marketing initiatives."]]},[
{type:'image',src:import.meta.env.BASE_URL+'media/mr-bean/01-cover.webp',caption:"Brand analysis — proposal cover",alt:"Brand analysis — proposal cover"},
{type:'image',src:import.meta.env.BASE_URL+'media/mr-bean/03-origins.webp',caption:"Mr Bean’s beginnings",alt:"Mr Bean’s beginnings"},
{type:'image',src:import.meta.env.BASE_URL+'media/mr-bean/04-growth.webp',caption:"Brand growth and product offerings",alt:"Brand growth and product offerings"},
{type:'image',src:import.meta.env.BASE_URL+'media/mr-bean/06-products.webp',caption:"Product presentation",alt:"Product presentation"},
{type:'image',src:import.meta.env.BASE_URL+'media/mr-bean/07-identity.webp',caption:"Visual identity and product innovation",alt:"Visual identity and product innovation"},
{type:'image',src:import.meta.env.BASE_URL+'media/mr-bean/08-personality.webp',caption:"Brand personality",alt:"Brand personality"},
{type:'image',src:import.meta.env.BASE_URL+'media/mr-bean/10-campaign.webp',caption:"Bean It & Sure-Win It campaign",alt:"Bean It & Sure-Win It campaign"},
{type:'image',src:import.meta.env.BASE_URL+'media/mr-bean/12-local-marketing.webp',caption:"Health and local culture in marketing",alt:"Health and local culture in marketing"},
{type:'image',src:import.meta.env.BASE_URL+'media/mr-bean/15-survey.webp',caption:"Consumer survey findings",alt:"Consumer survey findings"},
{type:'image',src:import.meta.env.BASE_URL+'media/mr-bean/16-perceptual-map.webp',caption:"Competitive perceptual map",alt:"Competitive perceptual map"},
{type:'image',src:import.meta.env.BASE_URL+'media/mr-bean/19-bangkok.webp',caption:"Bangkok market selection",alt:"Bangkok market selection"},
{type:'image',src:import.meta.env.BASE_URL+'media/mr-bean/20-demographics.webp',caption:"Target market demographics",alt:"Target market demographics"},
{type:'image',src:import.meta.env.BASE_URL+'media/mr-bean/21-songkran.webp',caption:"Songkran launch concept",alt:"Songkran launch concept"},
{type:'image',src:import.meta.env.BASE_URL+'media/mr-bean/23-social-media.webp',caption:"Social media campaign mock-up",alt:"Social media campaign mock-up"},
{type:'image',src:import.meta.env.BASE_URL+'media/mr-bean/24-tuk-tuk.webp',caption:"Promotional tuk-tuk concept",alt:"Promotional tuk-tuk concept"}
]),
make("instant-noodles","Singapore Instant Noodle Market",2,["research"],"Market Research & Product Strategy","A research project examining Singapore’s instant noodle market, changing consumer preferences and opportunities for new brands entering the industry.","Secondary research, consumer trend interpretation and concept development.",{"research":[["Market analysis","Assessing industry trends and regional market demand."],["Competitor research","Evaluating established brands and their competitive strengths."],["Consumer insights","Identifying changing preferences and potential market gaps."],["Communication strategy","Translating research findings into brand concepts and targeted marketing initiatives."]]},[
{type:'image',src:import.meta.env.BASE_URL+'media/instant-noodles/01-cover.webp',caption:"Secondary research: instant noodle market",alt:"Secondary research: instant noodle market"},
{type:'image',src:import.meta.env.BASE_URL+'media/instant-noodles/02-market.webp',caption:"Singapore market demand",alt:"Singapore market demand"},
{type:'image',src:import.meta.env.BASE_URL+'media/instant-noodles/03-healthier.webp',caption:"Healthier convenience foods",alt:"Healthier convenience foods"},
{type:'image',src:import.meta.env.BASE_URL+'media/instant-noodles/04-local-flavours.webp',caption:"Flavour innovation and local identity",alt:"Flavour innovation and local identity"},
{type:'image',src:import.meta.env.BASE_URL+'media/instant-noodles/05-premium.webp',caption:"Premium noodle experiences",alt:"Premium noodle experiences"},
{type:'image',src:import.meta.env.BASE_URL+'media/instant-noodles/06-simply-spore.webp',caption:"Simply S’pore communication strategy",alt:"Simply S’pore communication strategy"},
{type:'image',src:import.meta.env.BASE_URL+'media/instant-noodles/07-happy-mee.webp',caption:"A Happy Mee communication strategy",alt:"A Happy Mee communication strategy"}
]),
make('sp-mad-video','SP MAD Promotional Video',2,['video'],'Promotional Video','A student production introducing SP’s Media, Arts & Design experience.','Co-direction and camera work.',{video:[['Concept','A playful reverse-psychology approach to promoting the school.'],['Contribution','Co-director and cameraman.']]}),
make('business-as-usual','Coffee Run',2,['video'],'Microdrama Production','A four-episode Chinese New Year situational comedy following a daughter’s coffee run for her mother.','Story development and production support.',{video:[['Format','Four short vertical episodes.'],['Story','A seemingly simple coffee run becomes a series of everyday obstacles.'],['Role','Boom operator and camera operator.']]}),
make('grabfood','GrabFood',2,['graphic'],'Trendjacking Advertisements','Two conceptual advertisements inspired by current affairs and online conversations.','Advertisement concept and creative execution.',{graphic:[['Deliverables','Two conceptual advertisements.'],['Focus','Visual communication and copywriting.']]},[{type:'image',src:import.meta.env.BASE_URL+'media/grabfood/heritage.webp',caption:"Love Heritage, Hate Hassle? — Final advertisement",alt:"Love Heritage, Hate Hassle? — Final advertisement"},{type:'image',src:import.meta.env.BASE_URL+'media/grabfood/match.webp',caption:"Match or Meal Time? — Final advertisement",alt:"Match or Meal Time? — Final advertisement"},{type:'image',src:import.meta.env.BASE_URL+'media/grabfood/hawker-research.webp',caption:"Research — Drama in the Heartlands",alt:"Research — Drama in the Heartlands"},{type:'image',src:import.meta.env.BASE_URL+'media/grabfood/world-cup-research.webp',caption:"Research — Football Fever",alt:"Research — Football Fever"},{type:'image',src:import.meta.env.BASE_URL+'media/grabfood/hotel-research.webp',caption:"Research — Football fan culture",alt:"Research — Football fan culture"}]),
make('kopi-kompanion','Your Kopi Kompanion',3,['graphic'],'Card Game Illustration & Packaging Design',"Your Kopi Kompanion is a coffee-themed guessing card game designed to encourage social interaction among seniors through familiar local kopitiam drinks, bringing people together through play, conversation and shared memories.",'Selected illustrations, typography and packaging graphics.',{"graphic":[["Card illustration","Creating recognisable visuals representing familiar kopitiam drinks."],["Accessible design","Using clear layouts and multilingual content to accommodate different players."],["Packaging design","Developing a cohesive visual identity inspired by local coffee culture."],["Physical prototyping","Bringing the card designs and packaging together into a physical product."]]},[{type:'image',src:import.meta.env.BASE_URL+'media/kopi-kompanion/packaging-artwork.webp',caption:"Final packaging artwork — kopi mascot",alt:"Final packaging artwork — kopi mascot"},{type:'image',src:import.meta.env.BASE_URL+'media/kopi-kompanion/multilingual-cards.webp',caption:"Drink illustrations and multilingual answer cards",alt:"Drink illustrations and multilingual answer cards"},{type:'image',src:import.meta.env.BASE_URL+'media/kopi-kompanion/concept.webp',caption:"Initial card game concept",alt:"Initial card game concept"},{type:'image',src:import.meta.env.BASE_URL+'media/kopi-kompanion/first-prototype.webp',caption:"First physical prototype",alt:"First physical prototype"},{type:'image',src:import.meta.env.BASE_URL+'media/kopi-kompanion/revised-cards.webp',caption:"Revised prototype with cards",alt:"Revised prototype with cards"},{type:'image',src:import.meta.env.BASE_URL+'media/kopi-kompanion/revised-box.webp',caption:"Revised packaging prototype",alt:"Revised packaging prototype"},{type:'image',src:import.meta.env.BASE_URL+'media/kopi-kompanion/design-development.webp',caption:"Design process, gameplay and feedback",alt:"Design process, gameplay and feedback"}]),
make('connections-that-care','Connections That Care',3,['graphic'],'Social Awareness Campaign & Poster Design',"A proposed social awareness campaign aimed at fostering greater acceptance of foreign domestic workers (FDWs) in Singapore, challenging stereotypes and encouraging more inclusive shared public spaces, particularly among youths aged 13–25.",'Selected poster design contributions.',{"graphic":[["Human-centred messaging","Challenging stereotypes through relatable everyday experiences."],["Poster design","Combining imagery and copy to communicate social issues."],["Visual storytelling","Highlighting the personal lives of domestic workers beyond their work."],["Integrated communication","Connecting physical posters with digital storytelling through QR codes."]]},[{type:'image',src:import.meta.env.BASE_URL+'media/connections-that-care/window-cleaning.webp',caption:"Window cleaning — concept poster (placeholder QR/contact details)",alt:"Window cleaning — concept poster (placeholder QR/contact details)"},{type:'image',src:import.meta.env.BASE_URL+'media/connections-that-care/sunday-rest.webp',caption:"Sunday rest day — concept poster (placeholder QR/contact details)",alt:"Sunday rest day — concept poster (placeholder QR/contact details)"},{type:'image',src:import.meta.env.BASE_URL+'media/connections-that-care/breakfast.webp',caption:"Preparing breakfast — concept poster (placeholder QR/contact details)",alt:"Preparing breakfast — concept poster (placeholder QR/contact details)"},{type:'image',src:import.meta.env.BASE_URL+'media/connections-that-care/household-cleaning.webp',caption:"Household cleaning — concept poster (placeholder QR/contact details)",alt:"Household cleaning — concept poster (placeholder QR/contact details)"},{type:'image',src:import.meta.env.BASE_URL+'media/connections-that-care/social-media.webp',caption:"Instagram concept mockups — simulated engagement figures",alt:"Instagram concept mockups — simulated engagement figures"},{type:'image',src:import.meta.env.BASE_URL+'media/connections-that-care/problem-statement.webp',caption:"Project statement",alt:"Project statement"},{type:'image',src:import.meta.env.BASE_URL+'media/connections-that-care/research.webp',caption:"Research findings",alt:"Research findings"},{type:'image',src:import.meta.env.BASE_URL+'media/connections-that-care/persona.webp',caption:"Research persona",alt:"Research persona"},{type:'image',src:import.meta.env.BASE_URL+'media/connections-that-care/persona-challenges.webp',caption:"Persona challenges",alt:"Persona challenges"},{type:'image',src:import.meta.env.BASE_URL+'media/connections-that-care/key-insight.webp',caption:"Key insight: greater understanding",alt:"Key insight: greater understanding"},{type:'image',src:import.meta.env.BASE_URL+'media/connections-that-care/campaign-concept.webp',caption:"Campaign concept: Learn, Connect and Continue",alt:"Campaign concept: Learn, Connect and Continue"}]),
make("architecture-photography","Architecture & Urban Photography",1,['photo'],"Architectural Photography & Visual Storytelling","A photographic essay titled Identity, exploring Singapore's collective national identity through familiar architecture, public infrastructure and iconic landmarks that shape our everyday experiences and shared sense of belonging.",'',{},[{type:'image',src:import.meta.env.BASE_URL+"media/architecture-photography/clementi.webp",caption:"Clementi HDB flats — rhythm and repetition",alt:"Clementi HDB flats — rhythm and repetition"},{type:'image',src:import.meta.env.BASE_URL+"media/architecture-photography/woodlands-north.webp",caption:"Woodlands North MRT station — symmetry and balance",alt:"Woodlands North MRT station — symmetry and balance"},{type:'image',src:import.meta.env.BASE_URL+"media/architecture-photography/little-india.webp",caption:"Little India — unity and urban layers",alt:"Little India — unity and urban layers"},{type:'image',src:import.meta.env.BASE_URL+"media/architecture-photography/esplanade.webp",caption:"Esplanade — architectural patterns",alt:"Esplanade — architectural patterns"},{type:'image',src:import.meta.env.BASE_URL+"media/architecture-photography/national-gallery.webp",caption:"National Gallery Singapore — rule of thirds",alt:"National Gallery Singapore — rule of thirds"},{type:'image',src:import.meta.env.BASE_URL+"media/architecture-photography/merlion.webp",caption:"Merlion — contrast and scale",alt:"Merlion — contrast and scale"},{type:'image',src:import.meta.env.BASE_URL+"media/architecture-photography/rain-vortex.webp",caption:"Jewel Changi Airport — leading lines",alt:"Jewel Changi Airport — leading lines"},{type:'image',src:import.meta.env.BASE_URL+"media/architecture-photography/identity-collage.webp",caption:"Identity — final photographic essay collage",alt:"Identity — final photographic essay collage"}]),
];
projects.find(p=>p.id==='instant-noodles').caseStudy={
  "about": "A research project examining Singapore’s instant noodle market, changing consumer preferences and opportunities for new brands entering the industry.",
  "processLabel": "Research & Strategy Process",
  "process": [
    {
      "title": "Market research",
      "paragraphs": [
        "I studied the instant noodle industry across Singapore and Asia, focusing on market demand, consumption patterns and the competitive strengths of established brands such as Maggi, Nissin, Indomie and Nongshim.",
        "The research identified opportunities in healthier convenience foods, locally inspired flavours and premium noodle experiences.",
        "These findings informed two proposed brand concepts and their communication strategies:"
      ]
    },
    {
      "title": "Simply S’pore: Tasting Tradition with Every Slurp",
      "paragraphs": [
        "Connecting younger consumers with Singapore’s food heritage through familiar hawker flavours, digital storytelling and interactive packaging."
      ]
    },
    {
      "title": "A Happy Mee: Meal Prep Made Easy",
      "paragraphs": [
        "Positioning healthier instant noodles as a convenient meal option for consumers with busy, active lifestyles.",
        "Both concepts combined audience targeting, brand messaging and digital engagement to address different consumer needs."
      ]
    }
  ],
  "highlights": [
    [
      "Market analysis",
      "Assessing industry trends and regional market demand."
    ],
    [
      "Competitor research",
      "Evaluating established brands and their competitive strengths."
    ],
    [
      "Consumer insights",
      "Identifying changing preferences and potential market gaps."
    ],
    [
      "Communication strategy",
      "Translating research findings into brand concepts and targeted marketing initiatives."
    ]
  ],
  "skills": [
    "Market Research",
    "Competitor Analysis",
    "Consumer Insights",
    "Strategic Planning",
    "Communication Strategy",
    "Data Interpretation"
  ]
};
projects.find(p=>p.id==='home-at-hokkien').caseStudy={
  "about": "Home@Hokkien is a research project looking at how younger Singaporeans connect with Hokkien culture and how familiar local dishes can encourage greater interest in their heritage.",
  "processLabel": "Research & Strategy Process",
  "process": [
    {
      "title": "Primary and secondary research",
      "paragraphs": [
        "Through primary and secondary research, I examined the history of Bak Kut Teh, the evolution of Hokkien cuisine and how traditional customs are practised today.",
        "Interviews with youths, home cooks and a former Bak Kut Teh stall owner provided different perspectives on cultural practices across generations."
      ]
    },
    {
      "title": "Research synthesis",
      "paragraphs": [
        "Using affinity mapping, interview responses were grouped into common themes. This revealed that while younger Singaporeans had less exposure to Hokkien dialect and customs, they remained familiar with its cuisine."
      ]
    },
    {
      "title": "Home@Hokkien",
      "paragraphs": [
        "These findings informed Home@Hokkien, a proposed virtual cooking workshop where families learn to prepare Bak Kut Teh with guidance from hawkers while discovering Hokkien phrases, traditions and stories.",
        "Proposed partnerships with MCCY and MOE would encourage participation through cultural incentives and school programmes."
      ]
    }
  ],
  "highlights": [
    [
      "Primary research",
      "Gathering perspectives through interviews across generations."
    ],
    [
      "Secondary research",
      "Studying the history and evolution of Hokkien culture."
    ],
    [
      "Research synthesis",
      "Grouping interview responses to identify recurring themes and insights."
    ],
    [
      "Concept development",
      "Turning research findings into a cultural initiative centred on food and family."
    ]
  ],
  "skills": [
    "Primary Research",
    "Secondary Research",
    "User Interviews",
    "Affinity Mapping",
    "Critical Thinking",
    "Concept Development"
  ]
};
projects.find(p=>p.id==='nintendo').caseStudy={
  "about": "An unofficial research project examining Nintendo’s position in the gaming industry, consumer purchasing behaviour and opportunities to strengthen brand engagement and loyalty.",
  "processLabel": "Research & Strategy Process",
  "process": [
    {
      "title": "Consumer research and positioning",
      "paragraphs": [
        "I analysed consumer surveys, interviews and secondary research to understand gaming habits, spending preferences, brand perceptions and the factors influencing console and game purchases.",
        "The findings highlighted the importance of affordable gaming experiences, opportunities for social interaction and exclusive franchises that distinguish Nintendo from its competitors. These insights informed two proposed marketing campaigns."
      ]
    },
    {
      "title": "SwitchSafari",
      "paragraphs": [
        "An interactive Pokémon themed adventure across Singapore featuring hidden plushies, QR clues and multiplayer challenges at different locations. Participants could earn game discounts and exclusive rewards, encouraging both physical exploration and social engagement."
      ]
    },
    {
      "title": "Switch Replay",
      "paragraphs": [
        "A personalised annual gaming recap inspired by Spotify Wrapped, showcasing players’ gaming habits, favourite genres and achievements. Interactive pop-ups, personalised game recommendations and discounts were incorporated to encourage community participation, repeat purchases and social sharing."
      ]
    }
  ],
  "highlights": [
    [
      "Consumer research",
      "Understanding gaming habits, spending preferences and purchasing motivations."
    ],
    [
      "Brand analysis",
      "Identifying Nintendo’s competitive strengths and opportunities for growth."
    ],
    [
      "Strategic planning",
      "Connecting consumer needs with relevant marketing opportunities."
    ],
    [
      "Campaign development",
      "Creating interactive experiences informed by research findings."
    ]
  ],
  "skills": [
    "Consumer Research",
    "Competitor Analysis",
    "Data Interpretation",
    "Strategic Planning",
    "Campaign Development",
    "Creative Ideation"
  ]
};
projects.find(p=>p.id==='mr-bean').caseStudy={
  "about": "An unofficial study of how Mr Bean built its brand identity in Singapore and how its existing strengths could be applied to a new market in Bangkok, Thailand.",
  "processLabel": "Research & Strategy Process",
  "process": [
    {
      "title": "Brand identity and positioning",
      "paragraphs": [
        "I explored how Mr Bean grew from a local soya bean stall into an international brand, looking at how its playful mascot, healthier product offerings and locally inspired campaigns reflect its friendly personality and Singaporean roots. A consumer survey and perceptual map were also developed to assess its competitive positioning."
      ]
    },
    {
      "title": "Market selection",
      "paragraphs": [
        "Bangkok was selected for its vibrant food culture, tourism appeal and growing interest in healthier food options."
      ]
    },
    {
      "title": "Songkran launch strategy",
      "paragraphs": [
        "To introduce Mr Bean to the Thai market, I proposed a Songkran-themed launch featuring social media promotions, locally inspired flavours and repurposed tuk-tuks distributing complimentary refreshments during the festival."
      ]
    }
  ],
  "highlights": [
    [
      "Brand analysis",
      "Understanding Mr Bean’s identity, evolution and marketing approach."
    ],
    [
      "Consumer research",
      "Exploring brand perceptions through surveys and perceptual mapping."
    ],
    [
      "Market expansion",
      "Identifying opportunities for Mr Bean in Bangkok."
    ],
    [
      "Campaign localisation",
      "Adapting the brand experience to Thai culture through creative marketing initiatives."
    ]
  ],
  "skills": [
    "Brand Strategy",
    "Market Research",
    "Consumer Insights",
    "Strategic Planning",
    "Campaign Development",
    "Copywriting"
  ]
};
projects.find(p=>p.id==='pokepals').caseStudy={
  "about": "PokéPals is an unofficial Pokémon-themed e-commerce landing page concept designed for children aged 6–12. It encourages playful discovery of Pokémon plushies through character-led storytelling, interactive product showcases and a shopping experience centred on choosing a companion.",
  "process": [
    {
      "title": "Visual identity and hero reveal",
      "paragraphs": [
        "I used vibrant colours, playful copy and Poké Ball-inspired shapes throughout the interface to capture the spirit of Pokémon. The animated hero reveal opens a Poké Ball to reveal plushies, while the “Adopt Now” call to action frames shopping as finding a companion."
      ]
    },
    {
      "title": "Product discovery and personalisation",
      "paragraphs": [
        "The featured carousel introduces the original starter trio, a giant Snorlax plushie and a customisable Pikachu with a personalised name tag. Each feature has its own colour palette, composition and character-led copy. A horizontal product gallery presents additional plushies alongside their prices for easy browsing."
      ]
    },
    {
      "title": "Promotions, benefits and reassurance",
      "paragraphs": [
        "A Christmas-themed promotional section highlights a proposed 25% discount, while the “Why Plush?” section uses interactive pop-ups to introduce product benefits. A mock customer review section is designed to reassure parents, and the PokéPals Promise closes the experience with a final adoption call to action, newsletter sign-up and social links."
      ]
    },
    {
      "title": "Interaction and prototyping",
      "paragraphs": [
        "I used Figma to develop the landing page and demonstrate animated reveals, carousel navigation, pop-ups, section links and transitions, making exploration feel playful while keeping the shopping journey clear."
      ]
    }
  ],
  "highlights": [
    [
      "Audience-centred design",
      "Designing a playful browsing experience for children aged 6–12, while considering the role of parents in purchasing decisions."
    ],
    [
      "Visual storytelling",
      "Using character-led compositions, colour, themed copy and recurring Poké Ball motifs to build a consistent identity."
    ],
    [
      "E-commerce experience",
      "Presenting featured collections, personalisation, product prices, seasonal deals, benefits and mock reviews within a cohesive landing page."
    ],
    [
      "Interactive prototyping",
      "Demonstrating animated reveals, carousel navigation, pop-ups and transitions in Figma."
    ]
  ],
  "skills": [
    "UX/UI Design",
    "Web Design",
    "Interaction Design",
    "Visual Communication",
    "Digital Prototyping",
    "Copywriting"
  ],
  "prototypeLink": "https://www.figma.com/proto/mvIGoYGNQwmP02NclDqPwS?node-id=1-3"
};
projects.find(p=>p.id==='spotlight').caseStudy={
  "about": "SPotlight is a proposed interactive digital campus directory for Singapore Polytechnic, combining real-time event promotion, campus navigation and environmental awareness within an out-of-home advertising experience.",
  "process": [
    {
      "title": "Concept and campus experience",
      "paragraphs": [
        "The concept explored how overlooked spaces around campus could be turned into useful communication points, helping students discover upcoming events, locate facilities and navigate the campus."
      ]
    },
    {
      "title": "Interactive prototype",
      "paragraphs": [
        "I developed an interactive digital prototype where users could explore events, register for activities, book facilities and compare different routes based on speed, shade, shelter and accessibility."
      ]
    },
    {
      "title": "Interface and environmental awareness",
      "paragraphs": [
        "The interface was designed with convenience in mind, making information easy to access while encouraging students to consider more environmentally conscious ways of navigating the campus."
      ]
    }
  ],
  "highlights": [
    [
      "Creative concept development",
      "Transforming an OOH advertising medium into a multifunctional campus directory."
    ],
    [
      "Experience planning",
      "Connecting event discovery, facility bookings and campus navigation."
    ],
    [
      "Interactive prototyping",
      "Demonstrating how students could navigate and interact with the proposed interface."
    ],
    [
      "Environmental awareness",
      "Incorporating route options based on shade, shelter and accessibility."
    ]
  ],
  "skills": [
    "UX/UI Design",
    "Concept Development",
    "Interaction Design",
    "Experience Planning",
    "Digital Prototyping",
    "Visual Communication"
  ],
  "prototypeUrl": "https://spotlight-campus-prototype-lengdarion-1655.vercel.app/"
};
projects.find(p=>p.id==='kopi-kompanion').caseStudy={
  "about": "Your Kopi Kompanion is a coffee-themed guessing card game designed to encourage social interaction among seniors through familiar local kopitiam drinks, bringing people together through play, conversation and shared memories.",
  "process": [
    {
      "title": "Gameplay and accessibility",
      "paragraphs": [
        "Inspired by familiar card games such as Snap and UNO, the game uses illustrated clues to help players identify different kopitiam drinks. Multilingual answers and customisable wild cards were incorporated to make the game more accessible."
      ]
    },
    {
      "title": "Visual direction",
      "paragraphs": [
        "The visual direction centred on recognisable drink illustrations, clear typography and a warm beige-and-brown colour palette inspired by local coffee culture."
      ]
    },
    {
      "title": "Packaging refinement",
      "paragraphs": [
        "Following feedback, the packaging was refined into a sturdier box featuring a playful kopi mascot, giving the game a more distinctive and approachable identity."
      ]
    }
  ],
  "highlights": [
    [
      "Card illustration",
      "Creating recognisable visuals representing familiar kopitiam drinks."
    ],
    [
      "Accessible design",
      "Using clear layouts and multilingual content to accommodate different players."
    ],
    [
      "Packaging design",
      "Developing a cohesive visual identity inspired by local coffee culture."
    ],
    [
      "Physical prototyping",
      "Bringing the card designs and packaging together into a physical product."
    ]
  ],
  "skills": [
    "Graphic Design",
    "Illustration",
    "Packaging Design",
    "Typography",
    "Visual Communication",
    "Inclusive Design"
  ]
};
projects.find(p=>p.id==='connections-that-care').caseStudy={
  "about": "A proposed social awareness campaign aimed at fostering greater acceptance of foreign domestic workers (FDWs) in Singapore, challenging stereotypes and encouraging more inclusive shared public spaces, particularly among youths aged 13–25.",
  "process": [
    {
      "title": "Campaign focus",
      "paragraphs": [
        "The campaign addresses misconceptions surrounding domestic workers’ Sunday gatherings, highlighting their importance as opportunities to rest, reconnect with friends and find a sense of belonging."
      ]
    },
    {
      "title": "Poster design and messaging",
      "paragraphs": [
        "The poster series depicts familiar activities such as preparing breakfast, cleaning windows and maintaining households, alongside how domestic workers spend their rest days. The aim was to encourage viewers to see domestic workers beyond their occupational roles, with QR codes directing them towards personal stories and documentary content."
      ]
    },
    {
      "title": "Learn, Connect and Continue",
      "paragraphs": [
        "The designs supported the campaign’s three stages: Learn, Connect and Continue, raising awareness through education, encouraging interactions through community activities and sustaining connections through ongoing programmes and social media."
      ]
    }
  ],
  "highlights": [
    [
      "Human-centred messaging",
      "Challenging stereotypes through relatable everyday experiences."
    ],
    [
      "Poster design",
      "Combining imagery and copy to communicate social issues."
    ],
    [
      "Visual storytelling",
      "Highlighting the personal lives of domestic workers beyond their work."
    ],
    [
      "Integrated communication",
      "Connecting physical posters with digital storytelling through QR codes."
    ]
  ],
  "skills": [
    "Graphic Design",
    "Visual Communication",
    "Campaign Development",
    "Copywriting",
    "Visual Storytelling"
  ]
};
projects.find(p=>p.id==='melaka-brochure').caseStudy={
  "about": "A travel brochure showcasing Melaka’s cultural heritage, architecture and local experiences through original photography, editorial design and written content.",
  "process": [
    {
      "title": "The study trip",
      "paragraphs": [
        "During a study trip to Melaka, I photographed various locations and cultural experiences, including the bustling Jonker Street Night Market, the daily activities at Gan Hong Hoe Market, traditional pottery-making and handmade Peranakan sandals."
      ]
    },
    {
      "title": "Editorial layout and visual identity",
      "paragraphs": [
        "When putting together the brochure, I selected photographs that best represented each experience and arranged them alongside short descriptions. I wanted each section to have its own character while maintaining a consistent visual identity throughout the brochure.",
        "I paid particular attention to the sizing and placement of photographs, typography and graphic elements, giving the brochure a distinctive look while ensuring the content remained easy to follow. I used zebra-crossing stripes as a recurring graphic motif to represent the journey through Melaka."
      ]
    }
  ],
  "highlights": [
    [
      "Travel photography",
      "Capturing Melaka’s local markets, heritage architecture and traditional craftsmanship."
    ],
    [
      "Editorial design",
      "Creating a distinctive publication through composition, typography and graphic elements."
    ],
    [
      "Visual storytelling",
      "Selecting and arranging original photographs to showcase different aspects of Melaka."
    ],
    [
      "Travel copywriting",
      "Complementing the photographs with informative descriptions of locations and cultural experiences."
    ]
  ],
  "skills": [
    "Editorial Design",
    "Layout Design",
    "Typography",
    "Travel Photography",
    "Visual Storytelling",
    "Copywriting"
  ]
};
projects.find(p=>p.id==='wellplayed').caseStudy={
  "about": "WellPlayed is a multiplayer card game that combines wellness and play, encouraging healthier routines, face-to-face interaction and a better balance between digital and offline activities. Players use activity cards to build shared routines, complete challenges and earn points through activities such as badminton, painting and cardio boxing.",
  "process": [
    {
      "title": "Wellness through gamification",
      "paragraphs": [
        "The concept was developed in response to concerns surrounding excessive screen time and unhealthy daily habits among students. Rather than presenting wellness as an obligation, we explored how gamification could make healthier habits more enjoyable and socially engaging."
      ]
    },
    {
      "title": "Visual direction",
      "paragraphs": [
        "The visual direction focused on distinct illustrations, complementary colours and clear card layouts, allowing players to easily identify activities and understand the gameplay."
      ]
    }
  ],
  "highlights": [
    [
      "Wellness through play",
      "Turning everyday activities into interactive challenges that encourage healthier habits."
    ],
    [
      "Card design",
      "Combining recognisable illustrations, typography and colour to communicate activities clearly."
    ],
    [
      "Visual identity",
      "Developing a cohesive and approachable appearance that reflects the game's focus on wellness."
    ],
    [
      "Physical prototyping",
      "Bringing the concept to life through playable cards and a demonstration booth."
    ]
  ],
  "skills": [
    "Graphic Design",
    "Visual Communication",
    "Game Design",
    "Concept Development",
    "Prototyping",
    "Collaboration"
  ]
};
projects.find(p=>p.id==='toastology').caseStudy={
  "about": "An illustrated infographic exploring kaya toast as a familiar part of Singapore’s food culture, presenting information through playful visuals and an approachable layout.",
  "process": [
    {
      "title": "National Day-inspired design",
      "paragraphs": [
        "The infographic draws inspiration from Singapore’s traditional breakfast culture, using a National Day theme to highlight the local identity of kaya toast."
      ]
    },
    {
      "title": "Toasty and visual storytelling",
      "paragraphs": [
        "A mascot named Toasty was developed to guide readers through the infographic, making the information more engaging and approachable. (and it looked cute.) A red and white colour palette reinforces the Singaporean identity, while illustrations and typography help organise the information into easily digestible sections."
      ]
    }
  ],
  "highlights": [
    [
      "Toasty",
      "A mascot designed to bring personality to the infographic."
    ],
    [
      "Local identity",
      "A National Day inspired visual direction celebrating Singapore’s breakfast culture."
    ],
    [
      "Information design",
      "Combining illustration, typography and layout to communicate information clearly."
    ]
  ],
  "skills": [
    "Graphic Design",
    "Visual Communication",
    "Layout Design",
    "Typography",
    "Adobe Illustrator",
    "Storytelling"
  ]
};
projects.find(p=>p.id==='grabfood').caseStudy={
  "about": "Two conceptual advertisements for GrabFood that draw on trending events and familiar Singaporean experiences to promote the convenience of food delivery through humour and wordplay.",
  "process": [
    {
      "title": "Drama in the Heartlands",
      "paragraphs": [
        "The disputes involving former actor Huang Yiliang at a local hawker centre sparked widespread discussion and humour online. The incident presented an opportunity to highlight how GrabFood allows consumers to enjoy their favourite hawker meals without the inconveniences of dining out.",
        "The headline “Love Heritage, Hate Hassle?” plays on Singaporeans’ appreciation for hawker culture while promoting the convenience of GrabFood’s Hawker Centre 2.0 initiative."
      ]
    },
    {
      "title": "Football Fever",
      "paragraphs": [
        "Inspired by a viral incident involving Mexican supporters disturbing the England team outside their hotel, the second advertisement draws on the excitement surrounding the 2026 FIFA World Cup.",
        "With Singaporean football fans staying up late to catch live matches, leaving to purchase supper could mean missing important moments. The headline “Match or Meal Time?” highlights this familiar dilemma, positioning GrabFood as a convenient way to enjoy both without interruption."
      ]
    }
  ],
  "highlights": [
    [
      "Love Heritage, Hate Hassle?",
      "A humorous take on local hawker centre drama and the simple pleasure of enjoying an uninterrupted meal."
    ],
    [
      "Match or Meal Time?",
      "Wordplay inspired by football, connecting food delivery with late night viewing habits."
    ],
    [
      "Contextual advertising",
      "Two approaches to trendjacking that connect current events with everyday consumer needs while keeping the brand relevant to the conversation."
    ]
  ],
  "skills": [
    "Copywriting",
    "Advertising",
    "Graphic Design",
    "Concept Development",
    "Visual Communication",
    "Consumer Behaviour"
  ]
};
projects.find(p=>p.id==='xp-nails').status='client';
// Distinguish actually produced student work from proposed academic concepts.
projects.filter(p=>['delete-this-memory','sp-mad-video'].includes(p.id)).forEach(p=>{p.status='student-led'});
projects.find(p=>p.id==="product-photography").caseStudy={
  "about": "A commercial photography project featuring JBL headphones, exploring how different visual styles can communicate product versatility, complement different lifestyles and appeal to consumers.",
  "processLabel": "Creative Process",
  "process": [
    {
      "title": "",
      "paragraphs": [
        "I developed three distinct photographic styles, each featuring two model photographs and two standalone product photographs."
      ]
    },
    {
      "title": "Formal Lifestyle",
      "paragraphs": [
        "Pairing the headphones with formal attire and props such as a suit jacket, handkerchief and cup of coffee to present them as a sophisticated accessory for formal occasions."
      ]
    },
    {
      "title": "Casual Lifestyle",
      "paragraphs": [
        "Using casual student attire, relaxed poses and everyday objects such as a laptop to showcase the headphones as a versatile accessory for work, study and leisure."
      ]
    },
    {
      "title": "Dramatic Black and White",
      "paragraphs": [
        "Using controlled side lighting, strong contrasts, reflections and subtle smoke effects to emphasise the headphones' design, branding and functional features while reflecting JBL's bold and modern aesthetic."
      ]
    },
    {
      "title": "Commercial Application",
      "paragraphs": [
        "Selected photographs were incorporated into digital advertising displays and social media mockups to demonstrate their potential use in commercial campaigns."
      ]
    }
  ],
  "highlights": [
    [
        "Versatile product styling",
        "Three photographic treatments position JBL headphones across formal, casual and dramatic settings."
    ],
    [
        "Controlled lighting",
        "Side lighting, reflections and contrast draw attention to product features."
    ],
    [
        "Commercial application",
        "Selected images were adapted into digital advertising and social media mockups."
    ]
],
  "skills": [
    "Commercial Photography",
    "Product Styling",
    "Art Direction",
    "Studio Lighting",
    "Photo Editing"
  ]
};
projects.find(p=>p.id==="portrait-photography").caseStudy={
  "about": "A collection of studio photography exercises exploring how lighting, subject positioning, composition and image editing can influence the visual presentation of people and products.",
  "processLabel": "Creative Process",
  "process": [
    {
      "title": "High Key Portraiture",
      "paragraphs": [
        "Inspired by UNIQLO's visual aesthetic, I experimented with hard and soft lighting, alongside broad and short lighting patterns, to explore four distinct themes: Denim Style, Hope & Optimism, Pure & Innocent and Elegant & Sophisticated."
      ]
    },
    {
      "title": "Low Key Portraiture",
      "paragraphs": [
        "Inspired by GAP's visual aesthetic, I used Rembrandt lighting, butterfly lighting and three point lighting to create expressive portraits across three themes: Nature Inspired, Vintage and Duotone."
      ]
    },
    {
      "title": "High Key Product Photography",
      "paragraphs": [
        "Featuring a Nescafé coffee machine, JBL speaker and Flyco shaver, light cones and controlled lighting created bright, clean product photographs suitable for ecommerce and promotional materials."
      ]
    },
    {
      "title": "Low Key Product Photography",
      "paragraphs": [
        "Using the same products, I explored darker backgrounds, controlled highlights and shadows to emphasise product details, textures and physical forms."
      ]
    },
    {
      "title": "Post Production",
      "paragraphs": [
        "I refined selected photographs using Adobe Camera Raw and Photoshop, applying exposure adjustments, colour correction, layer masking, retouching and creative image manipulation."
      ]
    }
  ],
  "highlights": [
    [
        "Portrait lighting",
        "High and low key portraits use different lighting patterns to convey mood and character."
    ],
    [
        "Studio product photography",
        "Controlled backgrounds and highlights emphasise the form of everyday products."
    ],
    [
        "Post production",
        "Exposure, colour correction and retouching refine the final photographs."
    ]
],
  "skills": [
    "Studio Photography",
    "Portrait Photography",
    "Product Photography",
    "Lighting Techniques",
    "Adobe Camera Raw",
    "Adobe Photoshop"
  ]
};
projects.find(p=>p.id==="architecture-photography").caseStudy={
  "about": "A photographic essay titled Identity, exploring Singapore's collective national identity through familiar architecture, public infrastructure and iconic landmarks that shape our everyday experiences and shared sense of belonging.",
  "processLabel": "Creative Process",
  "process": [
    {
      "title": "",
      "paragraphs": [
        "I photographed seven locations across Singapore, applying different principles of visual composition to capture the country's residential, cultural, historical and contemporary architectural landscape."
      ]
    },
    {
      "title": "Clementi HDB Flats",
      "paragraphs": [
        "Using rhythm through repeated windows and balconies to capture the uniformity of Singapore's residential architecture."
      ]
    },
    {
      "title": "Woodlands North MRT Station",
      "paragraphs": [
        "Exploring visual balance through the symmetry of seating, escalators and signage within Singapore's public transport infrastructure."
      ]
    },
    {
      "title": "Little India",
      "paragraphs": [
        "Using unity through repeated horizontal and vertical lines to capture the coexistence of traditional shophouses, residential buildings and commercial activity."
      ]
    },
    {
      "title": "Esplanade",
      "paragraphs": [
        "Highlighting patterns through its repeated triangular sunshades and curved glass panels, capturing its distinctive architectural character."
      ]
    },
    {
      "title": "National Gallery Singapore",
      "paragraphs": [
        "Applying the rule of thirds to emphasise the historic dome, reflecting Singapore's architectural and cultural heritage."
      ]
    },
    {
      "title": "Merlion",
      "paragraphs": [
        "Using contrast in scale and lighting to distinguish the iconic monument from its surrounding crowd."
      ]
    },
    {
      "title": "Jewel Changi Airport",
      "paragraphs": [
        "Using leading lines formed by the cascading water and ceiling beams to direct attention towards the Rain Vortex, showcasing Singapore's architectural innovation."
      ]
    },
    {
      "title": "Visual Storytelling",
      "paragraphs": [
        "Together, the photographs take viewers through familiar everyday spaces and internationally recognised landmarks, exploring how Singapore's built environment contributes to our collective identity and national pride."
      ]
    }
  ],
  "highlights": [
    [
        "Seven Singapore locations",
        "Connects everyday residential and public spaces with cultural and contemporary landmarks."
    ],
    [
        "Composition",
        "Rhythm, symmetry, unity, patterns, contrast and leading lines guide the viewer."
    ],
    [
        "Visual storytelling",
        "The photographic essay connects the built environment with Singapore’s collective identity."
    ]
],
  "skills": [
    "Architectural Photography",
    "Urban Photography",
    "Visual Composition",
    "Photographic Storytelling",
    "Photo Editing"
  ]
};
projects.find(p=>p.id==="photography-behind-the-scenes").caseStudy={
  "about": "A look at the studio setups and practical lighting arrangements behind the portrait and product photography exercises.",
  "processLabel": "Creative Process",
  "process": [
    {
      "title": "Portrait Lighting",
      "paragraphs": [
        "A studio setup and key light diagram show how the placement and direction of lighting help shape a portrait."
      ]
    },
    {
      "title": "Product Photography",
      "paragraphs": [
        "Behind the scenes photographs document the use of backgrounds, softboxes, reflectors and coloured lights to shape the visual presentation of products."
      ]
    }
  ],
  "highlights": [
    [
        "Practical studio setups",
        "Documents the arrangement of key lights, softboxes and reflectors."
    ],
    [
        "Lighting and styling",
        "Shows how backgrounds and lighting choices shape portrait and product imagery."
    ]
],
  "skills": [
    "Studio Lighting",
    "Set Styling",
    "Photography Production",
    "Collaboration"
  ]
};
Object.assign(projects.find(p=>p.id==="business-as-usual"),{
  "name": "Coffee Run",
  "discipline": "Branded Microdrama & Visual Storytelling",
  "summary": "A four episode microdrama developed in response to an academic brief for Ya Kun Kaya Toast, highlighting family relationships and everyday acts of care during Chinese New Year through situational comedy.",
  "media": [
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/coffee-run/01-concept-pitch.webp",
      "caption": "Concept pitch deck",
      "alt": "Concept pitch deck"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/coffee-run/02-the-brand.webp",
      "caption": "The Brand",
      "alt": "The Brand"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/coffee-run/03-genre.webp",
      "caption": "Genre",
      "alt": "Genre"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/coffee-run/04-the-object.webp",
      "caption": "The Object",
      "alt": "The Object"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/coffee-run/05-the-brand-message.webp",
      "caption": "The Brand Message",
      "alt": "The Brand Message"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/coffee-run/06-the-audience.webp",
      "caption": "The Audience",
      "alt": "The Audience"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/coffee-run/07-the-premise.webp",
      "caption": "The Premise",
      "alt": "The Premise"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/coffee-run/08-the-characters.webp",
      "caption": "The Characters",
      "alt": "The Characters"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/coffee-run/09-episode-beats.webp",
      "caption": "Episode Beats",
      "alt": "Episode Beats"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/coffee-run/10-wardrobe-and-styling.webp",
      "caption": "Wardrobe & Styling",
      "alt": "Wardrobe & Styling"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/coffee-run/11-locations.webp",
      "caption": "Locations",
      "alt": "Locations"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/coffee-run/12-feasibility-and-budget.webp",
      "caption": "Feasibility & Budget",
      "alt": "Feasibility & Budget"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/coffee-run/14-the-ask.webp",
      "caption": "The Ask",
      "alt": "The Ask"
    }
  ],
  "caseStudy": {
    "about": "A four episode microdrama developed in response to an academic brief for Ya Kun Kaya Toast, highlighting family relationships and everyday acts of care during Chinese New Year through situational comedy.",
    "sectioned": true,
    "process": [
      {
        "title": "Creative Concept",
        "paragraphs": [
          "The story follows Jess, a daughter who volunteers to collect a cup of kopi for her mother. What begins as a simple errand turns into a series of unexpected obstacles and comedic encounters.",
          "The narrative reflects Ya Kun's values of kinship, friendship and partnership through familiar situations rather than direct product promotion."
        ]
      },
      {
        "title": "Production Process",
        "paragraphs": [
          "Designed for vertical viewing, the series uses recurring visual elements, comedic timing and cliffhangers to connect each episode. Production involves concept development, scriptwriting, storyboarding, camera operation and audio recording."
        ]
      }
    ],
    "skills": [
      "Creative Writing",
      "Storyboarding",
      "Branded Storytelling",
      "Camera Operation",
      "Audio Recording"
    ],
    "highlights": [
    [
        "Branded storytelling",
        "Communicates Ya Kun’s values through a relatable Chinese New Year family errand."
    ],
    [
        "Vertical microdrama",
        "Four episodes use situational comedy, recurring visual elements and cliffhangers."
    ],
    [
        "Production planning",
        "Concept, scripts, storyboards, camera operation and audio recording support the series."
    ]
],
    "imageHeading": "Concept pitch deck"
  }
});
Object.assign(projects.find(p=>p.id==="sp-mad-video"),{
  "name": "SP MAD Promotional Video",
  "discipline": "Promotional Video Production & Creative Direction",
  "summary": "A promotional video introducing Singapore Polytechnic's Media, Arts & Design School through an unconventional and humorous approach.",
  "media": [
    {
      "type": "video",
      "src": import.meta.env.BASE_URL+"media/sp-mad-video/mad.mp4",
      "portrait": true,
      "poster": import.meta.env.BASE_URL+"media/sp-mad-video/mad.webp",
      "caption": "SP MAD Promotional Video"
    }
  ],
  "caseStudy": {
    "about": "A promotional video introducing Singapore Polytechnic's Media, Arts & Design School through an unconventional and humorous approach.",
    "sectioned": true,
    "process": [
      {
        "title": "Creative Concept",
        "paragraphs": [
          "The video uses reverse psychology to challenge the conventional school promotional format, presenting the MAD experience in a playful and memorable way."
        ]
      },
      {
        "title": "Production Process",
        "paragraphs": [
          "Creative direction, camera angles, framing and comedic timing complement the humorous delivery while showcasing the school's creative learning environment."
        ]
      }
    ],
    "skills": [
      "Creative Direction",
      "Videography",
      "Promotional Storytelling",
      "Shot Composition",
      "Collaborative Production"
    ],
    "highlights": [
    [
        "Reverse psychology",
        "An unconventional approach to school promotion makes the message playful and memorable."
    ],
    [
        "Creative execution",
        "Camera angles, framing and comedic timing support the humorous delivery."
    ]
]
  }
});
Object.assign(projects.find(p=>p.id==="delete-this-memory"),{
  "name": "Delete This Memory",
  "discipline": "Digital Content Creation & Audience Analytics",
  "summary": "A student managed social media channel covering relatable experiences and media literacy through entertaining and informative content.",
  "media": [
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/delete-this-memory/creator-profile-results.webp",
      "caption": "Creator profile and four week results",
      "alt": "Creator profile and four week results"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/delete-this-memory/organic-reach.webp",
      "caption": "Algorithmic logic and organic reach",
      "alt": "Algorithmic logic and organic reach"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/delete-this-memory/data-driven-pivot.webp",
      "caption": "Data driven content strategy",
      "alt": "Data driven content strategy"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/delete-this-memory/visual-production.webp",
      "caption": "Visual production and editing techniques",
      "alt": "Visual production and editing techniques"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/delete-this-memory/budget-next-steps.webp",
      "caption": "Budget and proposed next steps",
      "alt": "Budget and proposed next steps"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/delete-this-memory/jianhao-thumbnail.webp",
      "caption": "Jianhao Tan interview thumbnail",
      "alt": "Jianhao Tan interview thumbnail"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/delete-this-memory/steven-lim-thumbnail.webp",
      "caption": "Steven Lim interview thumbnail",
      "alt": "Steven Lim interview thumbnail"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/delete-this-memory/national-day-thumbnail.webp",
      "caption": "National Day interview thumbnail",
      "alt": "National Day interview thumbnail"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/delete-this-memory/marvel-carousel.webp",
      "caption": "Entertainment carousel",
      "alt": "Entertainment carousel"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/delete-this-memory/paiseh-carousel.webp",
      "caption": "Relatable Singaporean experiences",
      "alt": "Relatable Singaporean experiences"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/delete-this-memory/kiasu-carousel.webp",
      "caption": "Kiasu mindset carousel",
      "alt": "Kiasu mindset carousel"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/delete-this-memory/embarrassment-carousel.webp",
      "caption": "Embarrassing moments carousel",
      "alt": "Embarrassing moments carousel"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/delete-this-memory/ndp-post.webp",
      "caption": "National Day social post",
      "alt": "National Day social post"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/delete-this-memory/escape-route-carousel.webp",
      "caption": "The escape route carousel panel",
      "alt": "The escape route carousel panel"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/delete-this-memory/motivational-cta.webp",
      "caption": "Motivational carousel call to action",
      "alt": "Motivational carousel call to action"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/delete-this-memory/regret-carousel.webp",
      "caption": "Motivational carousel",
      "alt": "Motivational carousel"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/delete-this-memory/mrt-carousel.webp",
      "caption": "Relatable MRT experience",
      "alt": "Relatable MRT experience"
    }
  ],
  "caseStudy": {
    "about": "A student managed social media channel covering relatable experiences and media literacy through entertaining and informative content.",
    "sectioned": true,
    "process": [
      {
        "title": "Content Development",
        "paragraphs": [
          "Short videos, interviews and carousel posts present relevant topics in an accessible and engaging manner. Video editing, thumbnail design and carousel layouts establish a consistent visual identity across different content formats."
        ]
      },
      {
        "title": "Content Analysis",
        "paragraphs": [
          "Audience engagement and content performance are analysed to identify which topics and formats resonate with viewers, informing recommendations for future content."
        ]
      }
    ],
    "skills": [
      "Video Editing",
      "Digital Content Creation",
      "Social Media Analytics",
      "Visual Design",
      "Content Planning"
    ],
    "highlights": [
    [
        "Multi-format content",
        "Short videos, interviews and carousel posts cover relatable experiences and media literacy."
    ],
    [
        "Visual consistency",
        "Editing, thumbnails and carousel layouts establish a coherent channel identity."
    ],
    [
        "Performance analysis",
        "Engagement and content performance guide recommendations for future posts."
    ]
],
    "imageHeading": "Selected content & analytics"
  }
});
Object.assign(projects.find(p=>p.id==="melaka-promo-videos"),{
  "name": "Moving in Melaka",
  "discipline": "Travel Videography & Visual Storytelling",
  "summary": "A collection of two short travel videos capturing different sides of Melaka, Malaysia, from the everyday routines of a local wet market to the lively atmosphere of Jonker Street at night.",
  "media": [
    {
      "type": "video",
      "src": import.meta.env.BASE_URL+"media/melaka-promo-videos/wet-market.mp4",
      "portrait": true,
      "poster": import.meta.env.BASE_URL+"media/melaka-promo-videos/wet-market.webp",
      "caption": "Gan Hong Hoe Wet Market"
    },
    {
      "type": "video",
      "src": import.meta.env.BASE_URL+"media/melaka-promo-videos/jonker-street.mp4",
      "portrait": true,
      "poster": import.meta.env.BASE_URL+"media/melaka-promo-videos/jonker-street.webp",
      "caption": "Jonker Street Night Market"
    }
  ],
  "caseStudy": {
    "about": "A collection of two short travel videos capturing different sides of Melaka, Malaysia, from the everyday routines of a local wet market to the lively atmosphere of Jonker Street at night.",
    "sectioned": true,
    "process": [
      {
        "title": "Creative Direction",
        "paragraphs": [
          "Both videos feature black and white visuals accompanied by jazz music, creating a nostalgic atmosphere. The monochrome treatment emphasises textures, lighting and movement, while the jazz accompaniment complements the pacing of the footage."
        ]
      },
      {
        "title": "Wet Market",
        "paragraphs": [
          "Capturing local vendors, fresh produce, customer interactions and the everyday routines of the local community."
        ]
      },
      {
        "title": "Jonker Street Night Market",
        "paragraphs": [
          "Capturing the bustling crowds, street vendors, food stalls and illuminated surroundings of Melaka's nightlife."
        ]
      },
      {
        "title": "Editing & Visual Consistency",
        "paragraphs": [
          "Consistent colour grading, musical style, framing and editing maintain uniformity across both videos, bringing two contrasting environments together as a cohesive travel series."
        ]
      }
    ],
    "skills": [
      "Travel Videography",
      "Video Editing",
      "Colour Grading",
      "Visual Composition",
      "Visual Storytelling"
    ],
    "highlights": [
    [
        "Contrasting environments",
        "Captures everyday wet market routines and lively Jonker Street nightlife."
    ],
    [
        "Consistent visual style",
        "Black and white visuals and jazz create a nostalgic feel across both videos."
    ],
    [
        "Editing and pacing",
        "Framing, colour grading and pacing bring the two locations together as a cohesive travel series."
    ]
]
  }
});
Object.assign(projects.find(p=>p.id==="handle-with-care"),{
  "name": "Handle With Care",
  "discipline": "Integrated Digital Marketing & Social Awareness Campaign",
  "summary": "A proposed campaign for the Singapore Kindness Movement, encouraging young adults aged 18–35 to understand the challenges faced by apparel retail workers and adopt more considerate shopping habits.",
  "media": [
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/handle-with-care/proposal-cover.webp",
      "caption": "Singapore Kindness Movement proposal",
      "alt": "Singapore Kindness Movement proposal"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/handle-with-care/influence-map.webp",
      "caption": "Campaign influence map and budget priorities",
      "alt": "Campaign influence map and budget priorities"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/handle-with-care/october-schedule.webp",
      "caption": "Proposed October tactic schedule",
      "alt": "Proposed October tactic schedule"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/handle-with-care/awareness-kpis.webp",
      "caption": "Proposed awareness KPIs and targets",
      "alt": "Proposed awareness KPIs and targets"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/handle-with-care/kindness-clash.webp",
      "caption": "Kindness Clash livestream concept",
      "alt": "Kindness Clash livestream concept"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/handle-with-care/heatmap-website.webp",
      "caption": "Kindness Heatmap website mockup",
      "alt": "Kindness Heatmap website mockup"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/handle-with-care/retail-stories.webp",
      "caption": "Retail worker stories page mockup with illustrative content",
      "alt": "Retail worker stories page mockup with illustrative content"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/handle-with-care/app-dashboard.webp",
      "caption": "Care Points app dashboard mockup",
      "alt": "Care Points app dashboard mockup"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/handle-with-care/app-rewards.webp",
      "caption": "Care Points rewards mockup",
      "alt": "Care Points rewards mockup"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/handle-with-care/weekly-email.webp",
      "caption": "Personalised weekly email mockup",
      "alt": "Personalised weekly email mockup"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/handle-with-care/find-the-pins.webp",
      "caption": "Outdoor advertising teaser",
      "alt": "Outdoor advertising teaser"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/handle-with-care/pledge-display-portrait.webp",
      "caption": "Portrait outdoor pledge display mockup",
      "alt": "Portrait outdoor pledge display mockup"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/handle-with-care/pledge-display-landscape.webp",
      "caption": "Landscape outdoor pledge display mockup",
      "alt": "Landscape outdoor pledge display mockup"
    }
  ],
  "caseStudy": {
    "about": "A proposed campaign for the Singapore Kindness Movement, encouraging young adults aged 18–35 to understand the challenges faced by apparel retail workers and adopt more considerate shopping habits.",
    "processLabel": "Creative Process",
    "highlightsLabel": "Key Highlights",
    "imageHeading": "Campaign strategy & mockups",
    "process": [
      {
        "title": "Campaign Concept",
        "paragraphs": [
          "The campaign encourages kindness through experiences that allow shoppers to understand the pressures of working in apparel retail and recognise how small acts of consideration can make a difference."
        ]
      },
      {
        "title": "Digital Marketing",
        "paragraphs": [],
        "items": [
          [
            "Social Media Marketing",
            "First person videos showcasing everyday retail challenges, alongside Kindness Clash, a livestream event where content creators compete in retail challenges and audiences participate through interactive activities."
          ],
          [
            "SEO & SEM",
            "Search marketing and website optimisation to direct audiences towards retail worker stories, campaign activities, kindness pledges and the interactive Kindness Heatmap."
          ],
          [
            "Mobile Marketing",
            "A gamified campaign app where participants earn Care Points by completing activities and practising kindness, track regional rankings and redeem rewards."
          ],
          [
            "Email Marketing",
            "Personalised weekly updates featuring Care Point summaries, community achievements, rewards and upcoming events."
          ]
        ]
      },
      {
        "title": "Offline & Interactive Marketing",
        "paragraphs": [],
        "items": [
          [
            "Digital Outdoor Advertising",
            "Teaser advertisements highlighting participating locations, followed by dynamic displays visualising collective kindness pledges."
          ],
          [
            "Retail Escape Room",
            "Timed challenges involving clothing organisation, misplaced items and customer requests, simulating the pressures of retail work."
          ],
          [
            "Reflection Installation",
            "An interactive mirror presenting everyday scenarios from a retail worker’s perspective."
          ],
          [
            "Letters Behind the Counter",
            "An interactive installation allowing shoppers to submit appreciation messages for retail staff through physical and digital displays."
          ]
        ]
      }
    ],
    "highlights": [
      [
        "Integrated Marketing Strategy",
        "Connected online and offline experiences to guide audiences from awareness to active participation."
      ],
      [
        "Campaign Scheduling",
        "Planned a three month campaign around major shopping periods using continuity, flighting and pulsing strategies."
      ],
      [
        "Media Planning & Evaluation",
        "Developed an influence map to prioritise audience consideration, supported by budget allocation and measurable KPIs for each marketing tactic."
      ]
    ],
    "skills": [
      "Integrated Campaign Planning",
      "Digital Marketing",
      "Experiential Marketing",
      "Copywriting",
      "Advertising Design",
      "Media Planning"
    ]
  }
});
Object.assign(projects.find(p=>p.id==="xp-nails"),{
  "name": "XP Nail",
  "discipline": "Digital Marketing & Social Media Content Strategy",
  "summary": "A digital marketing proposal developed for XP Nail, a beauty technology brand offering instant nail polish as an alternative to traditional gel manicures and press-on nails. The project aims to strengthen brand awareness, address product misconceptions and increase audience engagement.",
  "media": [
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/xp-nails/proposal-cover.webp",
      "caption": "XP Nail digital marketing proposal",
      "alt": "XP Nail digital marketing proposal"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/xp-nails/brand-dna.webp",
      "caption": "Brand positioning and identity",
      "alt": "Brand positioning and identity"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/xp-nails/brand-personality.webp",
      "caption": "Chic, creative and confident brand personality",
      "alt": "Chic, creative and confident brand personality"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/xp-nails/tiktok-audit.webp",
      "caption": "TikTok social media audit",
      "alt": "TikTok social media audit"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/xp-nails/industry-trends.webp",
      "caption": "Beauty industry trends and research",
      "alt": "Beauty industry trends and research"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/xp-nails/transformation-trends.webp",
      "caption": "Beauty transformation content trends",
      "alt": "Beauty transformation content trends"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/xp-nails/target-audience.webp",
      "caption": "Target audience and platform selection",
      "alt": "Target audience and platform selection"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/xp-nails/tiktok-strategy.webp",
      "caption": "TikTok discovery and reach strategy",
      "alt": "TikTok discovery and reach strategy"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/xp-nails/instagram-strategy.webp",
      "caption": "Instagram trust and community strategy",
      "alt": "Instagram trust and community strategy"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/xp-nails/content-ratio.webp",
      "caption": "Proposed 80:20 content allocation",
      "alt": "Proposed 80:20 content allocation"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/xp-nails/art-direction.webp",
      "caption": "Art direction and visual identity",
      "alt": "Art direction and visual identity"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/xp-nails/your-xperience.webp",
      "caption": "Your Xperience community content concept",
      "alt": "Your Xperience community content concept"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/xp-nails/beauty-without-pain.webp",
      "caption": "Product comparison content mockup",
      "alt": "Product comparison content mockup"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/xp-nails/gel-nails-education.webp",
      "caption": "Nail care educational content mockup",
      "alt": "Nail care educational content mockup"
    }
  ],
  "caseStudy": {
    "about": "A digital marketing proposal developed for XP Nail, a beauty technology brand offering instant nail polish as an alternative to traditional gel manicures and press-on nails. The project aims to strengthen brand awareness, address product misconceptions and increase audience engagement.",
    "processLabel": "Creative Process",
    "highlightsLabel": "Key Highlights",
    "imageHeading": "Marketing proposal & content designs",
    "process": [
      {
        "title": "Social Media Audit",
        "paragraphs": [
          "An analysis of the brand’s existing social media presence identified inconsistent posting, limited community interaction and an overreliance on promotional content."
        ]
      },
      {
        "title": "Audience & Industry Research",
        "paragraphs": [
          "Research focused on consumers aged 16–30, particularly students and young working adults, alongside emerging beauty trends, consumer preferences and social media behaviours."
        ]
      },
      {
        "title": "Content Strategy",
        "paragraphs": [
          "Five content pillars were developed to address different audience needs:"
        ],
        "items": [
          [
            "Education",
            "Product tutorials and clarification of common misconceptions."
          ],
          [
            "Health",
            "Nail care awareness and product differentiation."
          ],
          [
            "Community",
            "Customer participation and user generated content."
          ],
          [
            "Trends",
            "Popular beauty trends and relatable lifestyle content."
          ],
          [
            "Convenience",
            "Showcasing how the product fits into everyday routines."
          ]
        ]
      },
      {
        "title": "Platform Strategy",
        "paragraphs": [
          "TikTok was prioritised for discovery and reach through short form videos and product demonstrations, while Instagram focused on building trust and community through visual content, testimonials and audience interactions."
        ]
      },
      {
        "title": "Art Direction & Content Design",
        "paragraphs": [
          "Social media mockups incorporated pink, black and white, bold typography and contemporary beauty imagery, reflecting XP Nail’s chic, creative and confident brand personality."
        ]
      }
    ],
    "highlights": [
      [
        "Strategic Content Allocation",
        "An 80:20 content ratio prioritising informative and engaging content over direct promotion, with education receiving the largest allocation."
      ],
      [
        "Community Engagement",
        "The Your Ideas. Your Style. Your Xperience concept encourages customers to share their nail designs and express their individuality."
      ],
      [
        "Research Informed Marketing",
        "Applied social media audit findings and industry trends to develop relevant content recommendations."
      ]
    ],
    "skills": [
      "Digital Marketing",
      "Social Media Auditing",
      "Content Strategy",
      "Copywriting",
      "Art Direction",
      "Graphic Design",
      "Audience Research"
    ]
  }
});
Object.assign(projects.find(p=>p.id==='adidas'), {
  "name": "Adidas: Find Your Pace",
  "discipline": "Integrated Advertising & Campaign Strategy",
  "summary": "An academic advertising campaign proposal for Adidas, positioning the brand beyond sportswear by showcasing its versatility across the everyday lifestyles of Singaporean young adults aged 18–30.",
  "media": [
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/adidas/01-cover.webp",
      "caption": "Academic campaign proposal",
      "alt": "Academic campaign proposal"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/adidas/02-audience.webp",
      "caption": "Target audience",
      "alt": "Target audience"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/adidas/03-perceptual-map.webp",
      "caption": "Competitor perceptual map (team assessment)",
      "alt": "Competitor perceptual map (team assessment)"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/adidas/04-aida.webp",
      "caption": "AIDA communication strategy",
      "alt": "AIDA communication strategy"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/adidas/05-big-idea.webp",
      "caption": "Find Your Pace campaign concept",
      "alt": "Find Your Pace campaign concept"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/adidas/06-ooh-overview.webp",
      "caption": "OOH creative direction",
      "alt": "OOH creative direction"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/adidas/07-bus-stops.webp",
      "caption": "Bus shelter concept",
      "alt": "Bus shelter concept"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/adidas/08-orchard.webp",
      "caption": "Orchard Crossing concept",
      "alt": "Orchard Crossing concept"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/adidas/09-mall-artwork.webp",
      "caption": "Mall billboard artwork",
      "alt": "Mall billboard artwork"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/adidas/10-mall-strategy.webp",
      "caption": "Mall billboard strategy",
      "alt": "Mall billboard strategy"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/adidas/11-placement.webp",
      "caption": "Bus shelter and Orchard placement mockups",
      "alt": "Bus shelter and Orchard placement mockups"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/adidas/12-scotts-square.webp",
      "caption": "Scotts Square billboard placement mockup",
      "alt": "Scotts Square billboard placement mockup"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/adidas/13-everyday-id.webp",
      "caption": "My Everyday ID activation proposal",
      "alt": "My Everyday ID activation proposal"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/adidas/14-id-card.webp",
      "caption": "Personalised ID card mockup",
      "alt": "Personalised ID card mockup"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/adidas/15-stations.webp",
      "caption": "Activation station flow",
      "alt": "Activation station flow"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/adidas/16-3d-ar.webp",
      "caption": "3D and AR activation layout visualisation",
      "alt": "3D and AR activation layout visualisation"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/adidas/17-publicity.webp",
      "caption": "Earned media and publicity strategy",
      "alt": "Earned media and publicity strategy"
    },
    {
      "type": "image",
      "src": import.meta.env.BASE_URL+"media/adidas/18-tvc.webp",
      "caption": "Television commercial proposal",
      "alt": "Television commercial proposal"
    }
  ],
  "caseStudy": {
    "about": "An academic advertising campaign proposal for Adidas, positioning the brand beyond sportswear by showcasing its versatility across the everyday lifestyles of Singaporean young adults aged 18–30.",
    "processLabel": "Creative Process",
    "highlightsLabel": "Key Highlights",
    "imageHeading": "Campaign proposal & creative executions",
    "process": [
      {
        "title": "Audience & Market Research",
        "paragraphs": [
          "Audience research, competitor analysis and perceptual mapping identified an opportunity for Adidas to become a more approachable lifestyle brand for young adults balancing studies, work and personal interests."
        ]
      },
      {
        "title": "Campaign Concept",
        "paragraphs": [
          "Find Your Pace. Live Every Moment. celebrates individuality and encourages young adults to embrace their own rhythm in life rather than feeling pressured to keep up with others."
        ]
      },
      {
        "title": "Outdoor Advertising (OOH)",
        "paragraphs": [
          "Three advertising concepts tailored to different environments:",
          "Monochrome imagery, selective colouring of footwear and bold typography establish a consistent visual identity across all three advertisements."
        ],
        "items": [
          [
            "Bus Stops",
            "Everyday moments of rest, recreation and movement presented through diagonal compositions."
          ],
          [
            "Orchard Crossing",
            "An Adidas-inspired pedestrian crossing representing different lifestyles within a bustling city."
          ],
          [
            "Mall Billboards",
            "A tightrope visual metaphor representing the balance between work, fitness and leisure."
          ]
        ]
      },
      {
        "title": "Guerrilla Advertising",
        "paragraphs": [
          "My Everyday ID is a proposed campus activation that begins with a mysterious unbranded printer before revealing an interactive Adidas experience.",
          "Participants complete a personality quiz, receive personalised ID cards with footwear recommendations and engage in interactive games, rewards and social sharing activities. A 3D and AR visualisation illustrates the spatial arrangement and participant journey."
        ]
      },
      {
        "title": "Television Commercial (TVC)",
        "paragraphs": [
          "A proposed 45–60 second commercial follows a young working adult rushing through his morning commute. Recurring footwear shots and contrasting editing rhythms reinforce Adidas’ relevance to everyday movement beyond sports."
        ]
      }
    ],
    "highlights": [
      [
        "Integrated Campaign Strategy",
        "Applied the AIDA model to connect audience attention, interest, desire and action across multiple advertising channels."
      ],
      [
        "Contextual Advertising",
        "Adapted visual concepts and messaging to specific locations and audience behaviours."
      ],
      [
        "Experiential Marketing",
        "Combined curiosity, personalisation and interactive experiences to encourage participation and earned media."
      ]
    ],
    "skills": [
      "Advertising Strategy",
      "Creative Copywriting",
      "Consumer Research",
      "Art Direction",
      "Advertising Design",
      "Experiential Marketing",
      "Visual Storytelling"
    ]
  }
});

// Freelance work: commissioned LinkedIn graphics, not an academic campaign.
const smartJunction = make('smart-junction','Smart Junction',1,['graphic'],'Corporate Social Media Design','LinkedIn carousel graphics for ST Engineering’s Smart Junctions traffic management solution.','Freelance graphic design and visual communication.',{},[
  ['01-cover.webp','Smart Junctions: redefining cities’ traffic signal control'],
  ['02-demand.webp','Challenge: adapting to real-time traffic demand'],
  ['03-hardware.webp','Challenge: legacy hardware and maintenance costs'],
  ['04-intelligence.webp','Solution: adding intelligence to traffic controllers'],
  ['05-management.webp','Solution: central traffic management'],
  ['06-event.webp','Singapore Urban Mobility Week 2026 event call to action'],
  ['07-layout-variant.webp','Alternative challenge slide layout']
].map(([file,caption])=>({type:'image',src:import.meta.env.BASE_URL+'media/smart-junction/'+file,caption,alt:caption})));
smartJunction.status='client';
smartJunction.caseStudy={
  about:'A LinkedIn carousel designed for ST Engineering during a freelance graphic design engagement in September 2026. It introduces Smart Junctions, an AI-driven traffic signal solution, by explaining the challenges of conventional controllers and the benefits of intelligent upgrades and centralised management.',
  imageHeading:'LinkedIn carousel & layout variation',
  process:[
    {title:'Visual communication',paragraphs:['A dark navy and cyan palette, bold typography and relevant imagery make technical information easier to follow while maintaining ST Engineering’s corporate identity.']},
    {title:'Carousel structure',paragraphs:['The sequence moves from traffic demand and ageing hardware to proposed solutions, ending with a call to action for Singapore Urban Mobility Week 2026. An alternative headline treatment illustrates the layout refinement.']}
  ],
  highlights:[['Corporate communication','Translated technical information into clear, accessible social media graphics.'],['Visual consistency','Maintained typography, colour, composition and hierarchy throughout the carousel.']],
  skills:['Graphic Design','Corporate Communications','Visual Hierarchy','Social Media Design','Typography']
};
projects.push(smartJunction);

// Concise process copy keeps the work and its most important design decisions in focus.
const conciseProcess=(id,parts)=>{projects.find(p=>p.id===id).caseStudy.process=parts.map(([title,paragraph])=>({title,paragraphs:[paragraph]}))};
conciseProcess('pokepals',[
 ['Visual identity and hero reveal','Vibrant colours, playful copy and Poké Ball motifs establish the visual identity. An animated reveal and “Adopt Now” frame the shopping experience around finding a companion.'],
 ['Product discovery','Character-led layouts feature the starter trio, giant Snorlax and a personalised Pikachu, alongside a browsable product gallery with prices.'],
 ['Promotions and interaction','A Christmas offer, benefit pop-ups and mock reviews support both children and parents. Figma prototypes demonstrate animated reveals, navigation and transitions.']
]);
conciseProcess('grabfood',[
 ['Drama in the Heartlands','Inspired by widely discussed hawker centre drama, “Love Heritage, Hate Hassle?” connects Singaporeans’ love of hawker food with the convenience of GrabFood’s Hawker Centre 2.0 initiative.'],
 ['Football Fever','“Match or Meal Time?” draws on the 2026 FIFA World Cup and late-night football viewing, using humour to position food delivery as a way to enjoy supper without missing the match.']
]);
conciseProcess('melaka-brochure',[
 ['The study trip','Original photographs document Jonker Street Night Market, Gan Hong Hoe Market, traditional pottery-making and handmade Peranakan sandals.'],
 ['Editorial design','Selected images and short descriptions form a cohesive travel brochure. Recurring zebra-crossing stripes guide the layout, while typography and composition give each location its own character.']
]);
conciseProcess('product-photography',[
 ['Formal lifestyle','Formal attire and props such as a jacket, handkerchief and coffee establish a sophisticated setting for JBL headphones.'],
 ['Casual lifestyle','Student attire, relaxed poses and everyday objects present the headphones as versatile for study, work and leisure.'],
 ['Dramatic black and white','Controlled side lighting, reflections, contrast and smoke effects emphasise the product’s details and bold aesthetic. Selected photographs were adapted into advertising mockups.']
]);
conciseProcess('portrait-photography',[
 ['High key portraiture','UNIQLO-inspired portraits use hard and soft lighting, plus broad and short lighting patterns, across denim, optimism, innocence and sophistication themes.'],
 ['Low key portraiture','GAP-inspired nature, vintage and duotone portraits use Rembrandt, butterfly and three point lighting.'],
 ['Product photography','High and low key setups highlight the form and details of a Nescafé coffee machine, JBL speaker and Flyco shaver. Adobe Camera Raw and Photoshop were used for exposure, colour and retouching.']
]);
conciseProcess('architecture-photography',[
 ['Residential and everyday spaces','Repeated windows and balconies create rhythm at Clementi HDB flats; symmetry at Woodlands North MRT Station creates balance. Little India uses repeated horizontal and vertical lines to establish unity.'],
 ['Landmarks and heritage','The Esplanade’s triangular sunshades highlight pattern; the National Gallery’s dome uses the rule of thirds; the Merlion stands out through scale and lighting contrast.'],
 ['Contemporary architecture','Leading lines from the cascading water and ceiling beams guide attention towards the Jewel Changi Airport Rain Vortex. Together, the seven locations connect built environments to Singapore’s shared identity.']
]);
conciseProcess('adidas',[
 ['Research and concept','Audience research, competitor analysis and perceptual mapping identified an opportunity to make Adidas more approachable for young adults. “Find Your Pace. Live Every Moment.” celebrates individual everyday rhythms.'],
 ['Outdoor advertising','Three location-specific posters use monochrome visuals and selectively coloured shoes: diagonal scenes at bus stops, an Adidas-inspired crossing at Orchard and a tightrope metaphor for work, fitness and leisure at malls.'],
 ['Guerrilla activation','My Everyday ID begins with an unbranded printer, then reveals a personality quiz, personalised footwear recommendations, games and social sharing. A 3D and AR visualisation maps the experience.'],
 ['Television commercial','A proposed 45–60 second commercial follows a young worker’s morning commute. Recurring shoe shots and contrasting editing rhythms show Adidas beyond sport.']
]);

export const byId=Object.fromEntries(projects.map(p=>[p.id,p]));
export const getDepartment=id=>departments.find(d=>d.id===id);
export const tierOne=projects.filter(p=>p.tier===1);
export const forDepartment=id=>projects.filter(p=>p.categories.includes(id)).sort((a,b)=>a.tier-b.tier);
// Media entry schema: {type:'image'|'video', src:'/media/<id>/<file>', alt, caption, poster?, category?}