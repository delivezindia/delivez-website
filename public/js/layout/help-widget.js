(function(){
  if (window.__dzHelp) return; window.__dzHelp = true;
  var A = "https://claude.ai/artifact/";
  var L = {
    support:["/support/","Help Centre and tickets"],
    track:["/#track","Track a shipment"],
    trackGo:["/go/track/trip/","Track a Delivez Go trip live"],
    goHelp:["/go/track/help/","Help with a delayed or damaged trip"],
    biz:["/biz/account/","Open a Delivez Biz account"],
    goBiz:["/go/business-account/","Create a Delivez Go business account"],
    send:["/one-ship-anything/","Send a parcel anywhere in India"],
    bike:["/go/bike-delivery/instant/","Book instant bike delivery"],
    go:["/go/","Delivez Go: bikes and trucks"],
    partLoad:["/go/intercity/part-load/","Part load: share a truck"],
    now:["/now/","Order with Delivez Now"],
    move:["/move/","Packers and movers"],
    ecom:["/ecommerce-delivery/","E-commerce shipping"],
    ecomSign:["/biz/ecommerce/account/","Create an e-commerce seller account"],
    wh:["/fulfilment-centres/","Warehousing and fulfilment"],
    whNet:["/warehouse-network/","Warehouse network across India"],
    whPartner:["/warehouse-portal/","Register your warehouse space"],
    ftl:["/full-truck-load/","Full truck loads"],
    hyper:["/hyperlocal-delivery-business/","Hyperlocal for shops"],
    hyperSign:["/now/business/signup/","Hyperlocal business sign-up"],
    hyperRates:[A+"3HxYA1BZ5QHcccg1hpimwM","Hyperlocal rate card"],
    oneRate:["/onerate/","OneRate fulfilment pricing"],
    speedRates:["/speedrate/","Same-day, next-day and 2-day rates"],
    tools:["/business-tools/","Free rate, transit and PIN code tools"],
    panIndia:["/pan-india-shipping/","Pan-India shipping"],
    returns:["/returns/","Reverse logistics and returns"],
    points:["/smart-pudo/","Pickup and drop-off points"],
    apps:["/apps/","Delivez apps"],
    api:["/go/business/api-booking/","Bike and truck booking API"],
    careers:["/careers/","Careers at Delivez"],
    rider:["/go/partner/","Delivery partner jobs with Delivez Go"],
    franchise:["/service-centre/","Courier franchise"],
    pharmacy:["/pharmacy-partner/","List your pharmacy"],
    about:["/about-us/","About Delivez"],
    home:["/","Delivez home"]
  };
  var BANDS=[[0.5,55,"500 g"],[1,65,"1 kg"],[2,85,"2 kg"],[3,105,"3 kg"]];

  /* Knowledge base: k = keywords (weight 1), p = phrases (weight 3). Answers are Delivez's own published facts. */
  var KB=[
    {id:"hi",s:["hi","hello","hey","namaste","hii","helo"],k:["hi","hello","hey","namaste","morning","evening"],a:"<p>Hello! I'm the Delivez help assistant. Ask me anything about tracking, prices, pickups, delivery times or your account.</p>",f:["Track a shipment","Parcel prices","Same-day cut-off","Talk to support"]},
    {id:"thanks",s:["thanks","thank","thx","bye","ty"],k:["thanks","thank","thx","great","ok","okay","cool","bye"],a:"<p>Happy to help. Anything else I can answer?</p>",f:["Track a shipment","Talk to support"]},
    {id:"which",p:["which service","what service","what do you do","what does delivez","services do you"],k:["service","services","offer","delivez"],a:"<p>Delivez has five services under one account:</p><ul><li><b>Delivez Biz</b>: logistics for businesses</li><li><b>Delivez One</b>: personal parcels</li><li><b>Delivez Now</b>: deliveries in minutes</li><li><b>Delivez Go</b>: bikes and trucks on demand</li><li><b>Delivez Move</b>: home and office moves</li></ul>",l:["biz","send","now","go","move"]},
    {id:"track",s:["awb","track","tracking","arrive","arrival","eta"],p:["where is my","track my","tracking","status of my","awb"],k:["track","tracking","where","status","awb","shipment","order","consignment","parcel","delivered"],a:"<p>Enter your AWB or order ID in the <b>Track a shipment</b> box on the Delivez home page to see live status and proof of delivery.</p><p>Booked a bike or truck with Delivez Go? Use live trip tracking instead.</p>",l:["track","trackGo"],f:["My delivery is delayed","Talk to support"]},
    {id:"delay",s:["delay","delayed","late","stuck","damaged","damage","broken","lost","missing"],p:["not delivered","not received","is late","delayed","taking long","stuck"],k:["delay","delayed","late","stuck","missing","lost","damaged","damage","broken"],a:"<p>Sorry about that. Please raise a ticket in the Help Centre with your AWB or order ID so the right team can act on it.</p><p>Response times by priority: <b>critical 15 min</b>, high 2 h, normal 8 h, low 24 h. For a Delivez Go trip, use the trip help page.</p>",l:["support","goHelp"],f:["How do I escalate?"]},
    {id:"price",p:["how much","price of","cost of","rate for","shipping charges","delivery charges","shipping cost"],k:["price","prices","pricing","cost","charge","charges","rate","rates","fee","fees","tariff","cheap"],a:"<p>Delivez Biz <b>shipping-only</b> plan, flat across India, including COD, RTO and exchange:</p><ul><li>Up to 500 g: <b>₹55</b></li><li>Up to 1 kg: <b>₹65</b></li><li>Up to 2 kg: <b>₹85</b></li><li>Up to 3 kg: <b>₹105</b></li></ul><p>Personal parcels are priced by weight (or volumetric weight), distance zone and speed, and you see the price before you book.</p>",l:["oneRate","speedRates","send"],f:["Same-day cut-off","Open a business account"]},
    {id:"onerate",s:["onerate"],p:["onerate","one rate","all inclusive","all-inclusive","fulfilment price","fulfillment price"],k:["onerate","inclusive","fulfilment","fulfillment"],a:"<p><b>OneRate</b> is Delivez's all-inclusive fulfilment plan: storage, fulfilment, packaging, quality check, returns and shipping in one price per order, up to 3 kg.</p>",l:["oneRate","wh"]},
    {id:"calc",p:["how is the price","price calculated","volumetric"],k:["calculate","calculated","volumetric","weight","dimensions"],a:"<p>Prices depend on weight (or volumetric weight, whichever is higher), the distance zone and the delivery speed. You always see the price before you book.</p>",l:["tools"]},
    {id:"cutoff",p:["same day","same-day","next day","next-day","cut off","cut-off","cutoff","order by","deliver today","deliver tomorrow"],k:["sameday","nextday","cutoff","today","tomorrow","sunday","sundays","time","fast","quick","speed","rapid","express","urgent","when"],a:"__CUTOFF__",l:["speedRates"]},
    {id:"coverage",p:["across india","pan india","pan-india","do you deliver to","which cities","pin code","pincode","serviceable"],k:["india","cities","city","pincode","pin","coverage","serviceable","deliver","tier"],a:"<p>Yes, Delivez delivers across India: metros plus tier 2 and tier 3 cities, with same-day and next-day options in major cities. Check your PIN code with the free shipping tools.</p>",l:["tools","panIndia"]},
    {id:"intl",s:["international","abroad","overseas","export","import","customs","dubai","usa","uk","singapore","canada","australia","america","london"],p:["international","outside india","abroad","overseas","export","import","customs"],k:["international","abroad","overseas","export","import","customs","usa","dubai","uk"],a:"<p>Delivez delivers <b>within India only</b>. We don't handle international shipping, exports or imports.</p>"},
    {id:"cod",s:["cod"],p:["cash on delivery","pay on delivery","cod remittance"],k:["cod","cash","remittance","collection","collect"],a:"<p>Cash on delivery is available for <b>business accounts</b> on eligible PIN codes. On the Delivez Biz shipping-only plan, COD is included in the price. Collected amounts are paid to your registered bank account on your remittance cycle.</p><p>Delivez Go also offers bike delivery with cash collection.</p>",l:["biz","bike"]},
    {id:"send",p:["send a parcel","send parcel","courier a","book a courier","personal courier","send documents"],k:["send","courier","parcel","document","documents","gift"],a:"<p>To send something yourself, use <b>Delivez One</b>: doorstep pickup and delivery anywhere in India, with the price shown before you book. For same-city drops, book a Delivez Go bike.</p>",l:["send","bike"],f:["Parcel prices","What can I send?"]},
    {id:"what",p:["what can i send","prohibited","not allowed","banned items","restricted"],k:["prohibited","allowed","restricted","banned","items","dangerous"],a:"<p>You can send documents, parcels and large packages, except prohibited items. These include anything illegal, weapons and explosives, hazardous or flammable goods, cash and bullion, and live animals.</p>",l:["support"]},
    {id:"pickup",p:["book a pickup","schedule a pickup","pickup from","drop off","drop-off point"],k:["pickup","pick","collect","schedule","dropoff","drop","point","points"],a:"<p>Every Delivez booking includes pickup from your door. You can also drop parcels at a Delivez pickup and drop-off point near you, or schedule a bike pickup for later.</p>",l:["send","points","bike"]},
    {id:"bike",p:["bike delivery","two wheeler","same city","within city","across town"],k:["bike","scooter","twowheeler","instant","local","town"],a:"<p><b>Delivez Go</b> bikes pick up and drop anything within your city: instant, scheduled, multi-stop, or with cash collection.</p>",l:["bike","go"]},
    {id:"truck",p:["book a truck","truck booking","mini truck","full truck","part load","shift goods","tempo"],k:["truck","trucks","tempo","lorry","ftl","load","tonnes","intercity","vehicle","eloader"],a:"<p>Book trucks with <b>Delivez Go</b>, in-city or intercity, or share a truck with a part load. Businesses moving full truck loads between cities can use Delivez Biz FTL.</p>",l:["go","partLoad","ftl"]},
    {id:"move",s:["packers","movers","relocation"],p:["packers and movers","house shifting","shift house","office move","relocation"],k:["move","moving","shift","shifting","packers","movers","relocate","furniture","house"],a:"<p><b>Delivez Move</b> handles home and office moves: packing, loading, transport and unpacking, including bike transport.</p>",l:["move"]},
    {id:"now",p:["food delivery","grocery delivery","medicine delivery","order food","order grocery","delivez now"],k:["food","grocery","groceries","medicine","medicines","pharmacy","restaurant","order","minutes","now","stationery"],a:"<p><b>Delivez Now</b> delivers food, groceries, medicines and local shop orders in minutes, with zero delivery, packaging, listing or commission fees. Merchant discounts are passed straight to you.</p>",l:["now"]},
    {id:"hyper",s:["hyperlocal","kirana"],p:["hyperlocal","local shop","my shop","my store","deliver for my shop"],k:["hyperlocal","shop","store","merchant","kirana","retailer","vendor"],a:"<p><b>Delivez Hyperlocal</b> picks up from any local shop and delivers to your customers in <b>30 minutes to 2 hours</b>, using Delivez's own verified riders.</p>",l:["hyperSign","hyperRates","hyper"]},
    {id:"bizacct",p:["business account","open an account","create account","sign up","register my business","corporate account"],k:["account","signup","register","business","company","corporate","seller","brand","gst"],a:"<p>Open a <b>Delivez Biz</b> account to book, ship and track every order in one place. One Delivez account works across all five services, with one wallet and one set of invoices.</p>",l:["biz","goBiz","hyperSign"]},
    {id:"ecom",s:["seller","sellers","d2c","ecommerce"],p:["online store","ecommerce","e-commerce","d2c","seller account","online seller"],k:["ecommerce","d2c","online","seller","rto"],a:"<p>Delivez Biz handles e-commerce end to end: pan-India delivery with COD, returns, warehousing and fulfilment. Shipping-only starts at <b>₹55</b> up to 500 g, with COD, RTO and exchange included.</p>",l:["ecomSign","ecom","oneRate"]},
    {id:"wh",s:["warehouse","warehousing","3pl","4pl"],p:["warehouse space","warehousing","fulfilment centre","fulfillment center","store my inventory"],k:["warehouse","warehousing","storage","inventory","stock","3pl","4pl"],a:"<p>Delivez stores, picks, packs and ships your inventory from its warehouse network across India. Delivez teams run all operations.</p>",l:["wh","whNet","oneRate"]},
    {id:"whpartner",p:["rent my warehouse","my warehouse space","warehouse owner","list my warehouse","lease warehouse"],k:["owner","lease","rent","landlord","sqft"],a:"<p>Warehouse owners can partner with the Delivez Warehouse Network. You provide the space, Delivez employees run all operations, and Delivez pays per square foot used.</p>",l:["whPartner"]},
    {id:"returns",s:["return","returns","rto","refund","reverse"],p:["return to origin","reverse pickup","return my order","return a parcel"],k:["return","returns","reverse","exchange","rto","refund"],a:"<p>Delivez runs reverse pickups, returns and exchanges for businesses. On the shipping-only plan, RTO and exchange are included in the price. For a refund on an order, contact the seller or raise a ticket with your order ID.</p>",l:["returns","support"]},
    {id:"support",p:["talk to","speak to","customer care","contact support","raise a ticket","human","agent","call you","phone number","contact number","complaint"],k:["support","help","contact","call","phone","ticket","complaint","human","agent","email","care"],a:"<p>Our support team works <b>24×7</b> for critical, transport, fulfilment, technical and API issues. Raise a ticket in the Help Centre and it's routed to the right team straight away.</p><p>Response times: critical <b>15 min</b>, high 2 h, normal 8 h, low 24 h.</p>",l:["support"],f:["Support hours","How do I escalate?"]},
    {id:"hours",s:["hours","timings"],p:["support hours","working hours","open now","timings","when are you open"],k:["hours","timing","timings","open","closed","weekend"],a:"<p>Critical, transport, fulfilment, technical and API support run <b>24×7</b>. The warehouse desk is open 8 am–10 pm, and billing Monday to Saturday, 9 am–7 pm. Account managers work business hours with 24×7 cover for urgent issues.</p>",l:["support"]},
    {id:"escalate",p:["escalate","not resolved","no response"],k:["escalate","escalation","unresolved","manager"],a:"<p>Reply on your ticket asking to escalate, or contact your account manager. Unresolved issues move up the escalation matrix automatically. Every critical and high-priority incident gets a root-cause report within 48 hours.</p>",l:["support"]},
    {id:"am",p:["account manager","my manager","relationship manager"],k:["accountmanager"],a:"<p>Find your account manager in the Help Centre using your account ID, which is on your invoice. You can book a call from there.</p>",l:["support"]},
    {id:"integ",s:["integration","integrations","integrate","connect","shopify","woocommerce","magento","wix","bigcommerce","opencart","amazon","flipkart","meesho","myntra","ajio","nykaa","jiomart","channel","channels","sync"],p:["connect my store","connect shopify","sales channel","order sync","channel integration"],k:["store","plugin","marketplace","orders","website"],a:"<p>Yes. Delivez connects with all major sales channels, so orders flow in automatically and tracking goes back to the channel:</p><ul><li><b>Store platforms:</b> Shopify, WooCommerce, Magento, Wix, BigCommerce, OpenCart</li><li><b>Marketplaces:</b> Amazon, Flipkart, Meesho, Myntra, AJIO, Nykaa, JioMart</li><li><b>Social and custom:</b> Instagram / WhatsApp orders, your own website through the Delivez API, and bulk upload</li></ul><p>You connect your channels while creating your seller account.</p>",l:["ecomSign","ecom"],f:["Parcel prices","Cash on delivery"]},
    {id:"demo",s:["demo","trial","sample","test"],p:["demo account","try the dashboard","see the dashboard","test account","dashboard demo"],k:["dashboard","try","login","credentials"],a:"<p>Yes, you can explore the dashboards with demo accounts (sample data only):</p><ul><li><b>Delivez Biz (B2B):</b> demo.biz@delivez.com · DemoBiz@2026</li><li><b>E-commerce seller:</b> demo.seller@delivez.com · DemoSeller@2026</li></ul><p>Open the sign-in page and tap <b>Use demo account</b>.</p>",l:["biz","ecomSign"]},
    {id:"api",s:["api","webhook","sandbox"],p:["api","integration","integrate","webhook","developer"],k:["api","integration","integrate","webhook","developer","sandbox","plugin"],a:"<p>Delivez offers APIs to book, rate and track shipments, plus a bike and truck booking API. Test requests and look up error codes in the API section of the Help Centre.</p>",l:["api","support"]},
    {id:"apps",s:["app","apps","android","ios","playstore"],p:["download the app","mobile app","android app","ios app"],k:["app","apps","android","ios","download","playstore"],a:"<p>Delivez has apps for sending parcels, deliveries, moving and business. See them all on the apps page.</p>",l:["apps"]},
    {id:"jobs",s:["job","jobs","careers","career","vacancy","hiring"],p:["job","jobs","vacancy","careers","hiring","work at delivez","work with delivez"],k:["job","jobs","career","careers","hiring","vacancy","work","salary","resume"],a:"<p>See open roles on the Delivez careers page. Riders and drivers are part of Delivez's own managed, verified and trained team, not an open gig marketplace.</p>",l:["careers","rider"]},
    {id:"rider",p:["become a rider","delivery partner","join as driver","attach my vehicle","work as rider"],k:["rider","driver","drivers","partner","attach","fleet"],a:"<p>Want to deliver with Delivez? Apply on the delivery partner page. Every rider and driver is verified and trained by Delivez.</p>",l:["rider","careers"]},
    {id:"franchise",s:["franchise"],p:["franchise","become a partner","business opportunity"],k:["franchise","opportunity","invest","dealership"],a:"<p>Delivez offers franchise partnerships across its services. Start with the courier franchise page.</p>",l:["franchise"]},
    {id:"list",p:["list my restaurant","list my pharmacy","sell on delivez","add my store"],k:["list","listing","restaurant","sell","onboard"],a:"<p>Restaurants, pharmacies and local stores can list on Delivez Now with zero commission and zero listing fees.</p>",l:["pharmacy","now"]},
    {id:"safe",s:["verified","safe","safety","background","trustworthy"],p:["is it safe","verified riders","background check","who delivers"],k:["safe","safety","verified","trust","secure","background"],a:"<p>Delivez riders, drivers and operations staff are a <b>Delivez-managed workforce</b>: verified, trained and accountable to the company. Verified people, controlled operations, clear accountability.</p>"},
    {id:"about",s:["office","address","headquarters","registered"],p:["about delivez","who are you","company address","head office","registered office"],k:["about","address","office","headquarters","company","located","bangalore","bengaluru"],a:"<p><b>Delivez India Private Limited</b> is a logistics and delivery company operating across India.</p><p>Registered office: 615, 8th Main, HBR Layout, Bangalore 560043.</p>",l:["about"]}
  ];

  var STOP={"a":1,"an":1,"the":1,"is":1,"are":1,"i":1,"my":1,"me":1,"to":1,"for":1,"of":1,"do":1,"you":1,"can":1,"how":1,"what":1,"it":1,"in":1,"on":1,"and":1,"or":1,"please":1,"with":1,"be":1,"will":1,"does":1,"want":1,"need":1,"get":1,"your":1,"we":1,"our":1,"from":1,"at":1,"this":1,"that":1,"have":1,"has":1};
  function norm(s){return s.toLowerCase().replace(/same[\s-]?day/g,"sameday").replace(/next[\s-]?day/g,"nextday").replace(/cut[\s-]?off/g,"cutoff").replace(/two[\s-]?wheeler/g,"twowheeler").replace(/e[\s-]?commerce/g,"ecommerce").replace(/account manager/g,"accountmanager").replace(/[^a-z0-9₹.\s]/g," ").replace(/\s+/g," ").trim()}
  function stem(w){return w.length>4?w.replace(/(ings|ing|ies|es|ed|s)$/,""):w}
  function score(q){
    var n=norm(q), toks=n.split(" ").filter(function(t){return t&&!STOP[t]}).map(stem);
    return KB.map(function(it){
      var s=0;
      (it.p||[]).forEach(function(p){if((" "+n+" ").indexOf(" "+norm(p)+" ")>-1)s+=3});
      var ks=(it.k||[]).map(stem), ss=(it.s||[]).map(stem);
      toks.forEach(function(t){if(ss.indexOf(t)>-1)s+=3;else if(ks.indexOf(t)>-1)s+=1});
      return {it:it,s:s};
    }).sort(function(a,b){return b.s-a.s});
  }

  function istNow(){var p=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Kolkata",hour:"2-digit",minute:"2-digit",hour12:false,weekday:"long"}).formatToParts(new Date());var g=function(t){var x=p.filter(function(v){return v.type===t})[0];return x?x.value:""};return {h:Number(g("hour"))%24,m:Number(g("minute")),d:g("weekday")}}
  function cutoffAnswer(){
    var t=istNow(), left=16*60-(t.h*60+t.m), msg;
    if(left>0){var hh=Math.floor(left/60),mm=left%60;msg="<p>It's "+t.d+" and there's still time: book in the next <b>"+(hh?hh+" h ":"")+mm+" min</b> for <b>same-day delivery</b> (cut-off 4 PM IST).</p>";}
    else msg="<p>Today's same-day cut-off (4 PM IST) has passed. Book before <b>midnight</b> for <b>next-day delivery</b>.</p>";
    return msg+"<p>Sundays count as delivery days. Same-day and next-day are available in major cities.</p>";
  }
  function weightAnswer(q){
    var m=q.toLowerCase().match(/(\d+(?:\.\d+)?)\s*(kg|kgs|kilo|kilos|kilogram|kilograms|g|gm|gms|gram|grams)\b/);
    if(!m)return null;
    var kg=parseFloat(m[1]); if(/^g|^gm|^gram/.test(m[2]))kg=kg/1000;
    if(!(kg>0))return null;
    var band=null;for(var i=0;i<BANDS.length;i++){if(kg<=BANDS[i][0]){band=BANDS[i];break}}
    if(!band)return {a:"<p>For parcels over 3 kg, the price depends on weight, zone and speed. Business shippers get a quote with a Delivez Biz account, and personal parcels show the price before booking.</p>",l:["biz","send"]};
    return {a:"<p>A <b>"+m[1]+" "+m[2]+"</b> parcel on the Delivez Biz shipping-only plan costs <b>₹"+band[1]+"</b> (up to "+band[2]+"), anywhere in India, with COD, RTO and exchange included.</p><p>Personal parcels with Delivez One are priced by weight, zone and speed, shown before you book.</p>",l:["biz","send"]};
  }
  function looksLikeAwb(q){return /\b[a-z]{0,5}[- ]?\d{8,16}\b/i.test(q)}

  var root,log,input,fab,panel,started=false,ICON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}
  function scroll(){log.scrollTop=log.scrollHeight}
  function user(text){var m=el("div","dzh-m u");m.textContent=text;log.appendChild(m);scroll()}
  function chips(list){if(!list||!list.length)return;var c=el("div","dzh-chips");list.forEach(function(t){var b=el("button");b.type="button";b.textContent=t;b.addEventListener("click",function(){ask(t)});c.appendChild(b)});log.appendChild(c);scroll()}
  function bot(html,links,follow,feedback){
    var m=el("div","dzh-m b",html);
    if(links&&links.length){var w=el("div","dzh-links");links.forEach(function(k){var x=L[k];if(!x||x[0].indexOf("https://")!==0)return;var a=el("a",null,"<span></span>"+ICON);a.firstChild.textContent=x[1];a.href=x[0];w.appendChild(a)});m.appendChild(w)}
    if(feedback){var f=el("div","dzh-fb","<span>Did this help?</span>");var y=el("button",null,"Yes"),n=el("button",null,"No");y.type=n.type="button";
      y.addEventListener("click",function(){f.textContent="Thanks for letting us know."});
      n.addEventListener("click",function(){f.textContent="Sorry about that.";bot("<p>Let's get a person on it. Raise a ticket in the Help Centre and the right team will pick it up.</p>",["support"])});
      f.appendChild(y);f.appendChild(n);m.appendChild(f)}
    log.appendChild(m);chips(follow);scroll();
  }
  function typing(cb){var t=el("div","dzh-typing","<i></i><i></i><i></i>");log.appendChild(t);scroll();setTimeout(function(){t.remove();cb()},450)}

  var ALIAS={"Track a shipment":"track my shipment","Parcel prices":"how much does a parcel cost","Same-day cut-off":"same day cut off","Talk to support":"talk to support","My delivery is delayed":"my delivery is delayed","How do I escalate?":"escalate","Support hours":"support hours","Open a business account":"open a business account","What can I send?":"what can i send","Send a parcel":"send a parcel","Book a truck":"book a truck"};
  function answer(q){
    var w=weightAnswer(q);
    if(w&&/(price|cost|rate|charge|how much|₹|rs|send|ship|courier)/i.test(q)||w&&q.trim().split(/\s+/).length<=3){bot(w.a,w.l,["Same-day cut-off","Open a business account"],true);return}
    var r=score(q),best=r[0];
    if(looksLikeAwb(q)&&(!best||best.s<3)){bot("<p>That looks like a tracking number. Open <b>Track a shipment</b> on the Delivez home page and paste it in to see the live status.</p>",["track","trackGo"],["My delivery is delayed"],true);return}
    var second=r[1]||{s:0};
    if(best&&(best.s>=2||(best.s>=1&&second.s===0))){var a=best.it.a==="__CUTOFF__"?cutoffAnswer():best.it.a;bot(a,best.it.l,best.it.f,best.it.id!=="hi"&&best.it.id!=="thanks");return}
    var near=r.filter(function(x){return x.s>=1}).slice(0,3);
    if(near.length){bot("<p>I'm not completely sure what you mean. Is it one of these?</p>");chips(near.map(function(x){return LABEL[x.it.id]||x.it.id}));return}
    bot("<p>I couldn't find an answer to that yet. Our support team can help: raise a ticket in the Help Centre and it goes straight to the right team, 24×7 for urgent issues.</p>",["support"],["Track a shipment","Parcel prices","Talk to support"]);
  }
  var LABEL={hi:"Hello",which:"What services do you offer?",track:"Track a shipment",delay:"My delivery is delayed",price:"Parcel prices",onerate:"OneRate fulfilment pricing",calc:"How is the price calculated?",cutoff:"Same-day cut-off",coverage:"Do you deliver across India?",intl:"International shipping",cod:"Cash on delivery",send:"Send a parcel",what:"What can I send?",pickup:"Book a pickup",bike:"Bike delivery",truck:"Book a truck",move:"Packers and movers",now:"Food, grocery and medicines",hyper:"Hyperlocal for shops",bizacct:"Open a business account",ecom:"E-commerce shipping",wh:"Warehousing",whpartner:"Rent out my warehouse",returns:"Returns and RTO",support:"Talk to support",hours:"Support hours",escalate:"How do I escalate?",am:"My account manager",api:"Delivez API",integ:"Channel integrations",demo:"Demo account",apps:"Delivez apps",jobs:"Jobs at Delivez",rider:"Become a delivery partner",franchise:"Franchise",list:"List my business",safe:"Are riders verified?",about:"About Delivez",thanks:"Thanks"};
  KB.forEach(function(it){var lb=LABEL[it.id];if(lb&&!ALIAS[lb])ALIAS[lb]=(it.p&&it.p[0])||it.k[0]});

  function ask(text){
    text=String(text||"").trim().slice(0,300);if(!text)return;
    user(text);input.value="";
    var q=ALIAS[text]||text;
    typing(function(){answer(q)});
    try{var h=JSON.parse(sessionStorage.getItem("dzHelpLog")||"[]");h.push(text);sessionStorage.setItem("dzHelpLog",JSON.stringify(h.slice(-20)))}catch(e){}
  }
  function start(){
    if(started)return;started=true;
    var t=istNow(),g=t.h<12?"Good morning":t.h<17?"Good afternoon":"Good evening";
    bot("<p><b>"+g+"!</b> I'm the Delivez help assistant. I answer instantly, any time.</p><p>Ask a question or pick a topic:</p>");
    chips(["Track a shipment","Parcel prices","Same-day cut-off","Send a parcel","Book a truck","Open a business account","Talk to support"]);
  }
  function open(o){root.classList.toggle("open",o);fab.setAttribute("aria-expanded",o?"true":"false");if(o){start();setTimeout(function(){input.focus()},60)}else fab.focus();try{sessionStorage.setItem("dzHelpOpen",o?"1":"0")}catch(e){}}

  function init(){
    root=document.getElementById("dzh");if(!root)return;
    log=document.getElementById("dzhLog");input=document.getElementById("dzhQ");fab=document.getElementById("dzhFab");panel=document.getElementById("dzhPanel");
    fab.addEventListener("click",function(){open(true)});
    document.getElementById("dzhClose").addEventListener("click",function(){open(false)});
    document.getElementById("dzhForm").addEventListener("submit",function(e){e.preventDefault();ask(input.value)});
    root.addEventListener("keydown",function(e){if(e.key==="Escape"&&root.classList.contains("open"))open(false)});
    Array.prototype.forEach.call(document.querySelectorAll('a[href="#dz-help"],[data-dz-help]'),function(a){a.addEventListener("click",function(e){e.preventDefault();open(true)})});
    if(location.hash==="#dz-help")open(true);
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
