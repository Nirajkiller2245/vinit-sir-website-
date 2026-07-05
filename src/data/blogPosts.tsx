import React from 'react';

const CheckItem = ({ text }: { text: string }) => (
  <div className="flex items-start gap-3 mb-3">
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-[#0EA5E9] flex-shrink-0 mt-0.5">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
    <span className="text-neutral-700">{text}</span>
  </div>
);

export const blogPostsData = [
  {
    id: 'joint-replacement-surgery',
    title: 'Joint Replacement Surgery: Best Knee & Hip Arthroplasty in Varanasi',
    date: 'June 16, 2026',
    author: 'Dr. Vinit Yadav',
    readTime: '8 min read',
    img: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1600&q=80&fm=webp',
    summary: 'Knee aur hip pain se permanently chhutkara payein. Dr. Vinit Yadav, Varanasi ke top orthopedic surgeon se advanced Joint Replacement Surgery (Arthroplasty) karwayein.',
    content: (
      <>
        <h2 className="text-3xl font-black text-[#111611] mt-12 mb-6 tracking-tight">Introduction: Life-Changing Joint Care</h2>
        <p className="mb-6 leading-relaxed first-letter:text-7xl first-letter:font-black first-letter:text-[#0EA5E9] first-letter:mr-3 first-letter:float-left">
          Joint pain aapki azaadi chheen leta hai. Jab uthna, baithna aur chalna ek saza ban jaye, tab samajh lijiye ki aapke joints ko expert attention ki zaroorat hai. Osteoarthritis, Rheumatoid Arthritis, ya severe joint trauma ki wajah se ghutne (knees) aur kulhe (hips) ka cartilage ghis jata hai. Aise mein, Joint Replacement Surgery ek miracle ki tarah kaam karti hai, jo aapko wapas ek active, pain-free life de sakti hai.
        </p>

        <h2 className="text-3xl font-black text-[#111611] mt-12 mb-6 tracking-tight">Problem Kya Hai? (The Root Cause)</h2>
        <p className="mb-6 leading-relaxed">
          Joint replacement ki zaroorat tab padti hai jab aapka natural joint completely damage ho chuka ho. Iske main causes hain:
        </p>
        <div className="bg-neutral-50 p-8 rounded-2xl border border-neutral-100 mb-8">
          <CheckItem text="Severe Osteoarthritis (Age-related wear and tear)" />
          <CheckItem text="Rheumatoid Arthritis (Autoimmune joint destruction)" />
          <CheckItem text="Avascular Necrosis (Blood supply rukne se bone death)" />
          <CheckItem text="Post-traumatic Arthritis (Puraane accident ya fracture ka asar)" />
        </div>
        <p className="mb-6 leading-relaxed">
          In conditions mein, do bones ke beech ka cushion (cartilage) khatam ho jata hai. Bones aapas mein ragad khati hain (bone-on-bone friction), jisse severe inflammation, swelling, aur asahniya dard (unbearable pain) hota hai. Daily activities jaise seedhi chadhna ya bed se uthna bhi impossible lagne lagta hai.
        </p>

        <blockquote className="border-l-4 border-[#0EA5E9] pl-6 italic text-2xl text-neutral-600 my-10 font-medium">
          "Pain is inevitable, but suffering is optional. Sahi waqt par joint replacement aapko wheel-chair se utha kar wapas daudna sikha sakta hai."
        </blockquote>

        <h2 className="text-3xl font-black text-[#111611] mt-12 mb-6 tracking-tight">Hum Ise Kaise Fix Karte Hain? (The Advanced Solution)</h2>
        <img className="w-full rounded-3xl my-10 shadow-xl object-cover h-[400px]" src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1200&q=80&fm=webp" alt="Joint Replacement Team" />
        <p className="mb-6 leading-relaxed">
          Varanasi mein <strong>Dr. Vinit Yadav</strong> (MBBS, MS Orthopaedics) 17+ years ke experience ke sath advanced <strong>Joint Replacement Surgery (Arthroplasty)</strong> perform karte hain. Hum Popular Hospital aur Om Sai Hospital mein state-of-the-art facilities ke sath minimally invasive procedures karte hain.
        </p>
        <p className="mb-6 leading-relaxed">
          <strong>Minimally Invasive Technique (MIS):</strong> Humare procedures mein bahut chhota incision (cut) lagaya jata hai. Iska matlab hai ki muscles ko cut nahi kiya jata, balki unhe gently side karke joint replace hota hai. Is technique se blood loss practically zero hota hai aur pain minimal.
        </p>
        <p className="mb-6 leading-relaxed">
          <strong>Premium Quality Implants:</strong> Hum sirf US-FDA approved high-flexion implants use karte hain jo exactly aapke natural joint ki anatomy ko mimic karte hain. Ye implants 20-25 saal tak bilkul smooth chalte hain, taaki aap cross-legged (palathi maar kar) baith sakein aur seedhiyan aasaani se chadh sakein.
        </p>

        <h2 className="text-3xl font-black text-[#111611] mt-12 mb-6 tracking-tight">Recovery & Rehabilitation</h2>
        <p className="mb-6 leading-relaxed">
          Sabse bada dar recovery ka hota hai, lekin humare Fast-Track Recovery Protocol ke sath:
        </p>
        <ul className="list-disc pl-6 space-y-4 mb-8 text-neutral-700 marker:text-[#0EA5E9]">
          <li><strong>Day 1:</strong> Surgery ke agle hi din hum patient ko walker ke support se chalate hain.</li>
          <li><strong>Day 3-5:</strong> Hospital se discharge aur stair-climbing practice shuru.</li>
          <li><strong>Week 3:</strong> Patient independent walking shuru kar dete hain bina kisi support ke.</li>
        </ul>
        <p className="mb-6 leading-relaxed">
          Humari expert physiotherapy team ghar par ya clinic mein aapki muscles ko wapas strong banane mein help karti hai. Sahi rehabilition se aap apne natural joint se bhi behtar function achieve kar sakte hain. Agar aap joint pain se pareshan hain, toh aaj hi Dr. Vinit Yadav se consultation book karein aur apni second innings ki shuruaat karein!
        </p>
      </>
    )
  },
  {
    id: 'trauma-and-fracture',
    title: 'Trauma & Fracture Management: Complex Bone Injuries ka Expert Ilaj',
    date: 'June 10, 2026',
    author: 'Dr. Vinit Yadav',
    readTime: '7 min read',
    img: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=1600&q=80&fm=webp',
    summary: 'Road accidents, sports injuries, ya severe falls ke baad complex bone fractures ka immediate aur expert management.',
    content: (
      <>
        <h2 className="text-3xl font-black text-[#111611] mt-12 mb-6 tracking-tight">Introduction: When Every Second Counts</h2>
        <p className="mb-6 leading-relaxed first-letter:text-7xl first-letter:font-black first-letter:text-[#0EA5E9] first-letter:mr-3 first-letter:float-left">
          Trauma aur bone injuries achanak aati hain aur life ko hila kar rakh deti hain. Road traffic accidents (RTA), severe sports injuries, ya uchai se girne par hone wale fractures normal haddi tootne se bahut alag hote hain. Inhe 'Complex Trauma' kaha jata hai, aur inka immediate aur expert management aapke limb ki aage ki zindagi decide karta hai.
        </p>

        <h2 className="text-3xl font-black text-[#111611] mt-12 mb-6 tracking-tight">Problem Kya Hai? (The Challenge of Complex Fractures)</h2>
        <p className="mb-6 leading-relaxed">
          Complex fractures mein haddi sirf do tukdo mein nahi toot-ti, balki kai tukdo mein bikhar jati hai (Comminuted fracture). Iske ilawa open fractures (jahan haddi skin fad kar bahar aa jati hai) mein external infection ka risk highest hota hai.
        </p>
        <p className="mb-6 leading-relaxed">
          Agar in emergencies mein sahi orthopaedic surgeon aur OT facilities na milein, toh complications massive ho sakti hain:
        </p>
        <div className="bg-neutral-50 p-8 rounded-2xl border border-neutral-100 mb-8">
          <CheckItem text="Malunion (Haddi ka tedha judna)" />
          <CheckItem text="Non-union (Haddi ka bilkul na judna)" />
          <CheckItem text="Osteomyelitis (Haddi mein bhayankar infection)" />
          <CheckItem text="Joint Stiffness (Joint ka hamesha ke liye jaam ho jana)" />
        </div>

        <blockquote className="border-l-4 border-[#0EA5E9] pl-6 italic text-2xl text-neutral-600 my-10 font-medium">
          "Trauma surgery is not just about fixing bones with metal; it's about restoring a patient's livelihood and anatomy to absolute perfection."
        </blockquote>

        <h2 className="text-3xl font-black text-[#111611] mt-12 mb-6 tracking-tight">Hum Ise Kaise Fix Karte Hain? (Advanced Trauma Care)</h2>
        <img className="w-full rounded-3xl my-10 shadow-xl object-cover h-[400px]" src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80&fm=webp" alt="Trauma Care Surgery" />
        <p className="mb-6 leading-relaxed">
          As a renowned <strong>Trauma & Fracture Specialist</strong> in Varanasi, Dr. Vinit Yadav international ATLS (Advanced Trauma Life Support) protocols follow karte hain. Popular Hospital ki 24x7 emergency aur ICU backup humein kisi bhi critical trauma case ko successfully handle karne ki power deti hai.
        </p>
        <p className="mb-6 leading-relaxed">
          Hum complex fractures ko fix karne ke liye most advanced surgical techniques use karte hain:
        </p>
        <ul className="list-disc pl-6 space-y-4 mb-8 text-neutral-700 marker:text-[#0EA5E9]">
          <li><strong>Interlocking Intra-medullary Nailing:</strong> Long bones (Femur, Tibia) ke liye bina bada cut lagaye bone marrow ke andar titanium rod dal kar fix karna.</li>
          <li><strong>MIPO (Minimally Invasive Plate Osteosynthesis):</strong> Joint ke aas-paas ke fractures ko chhote cuts ke through plate slide karke fix karna, taaki blood supply intact rahe aur healing fast ho.</li>
          <li><strong>External Fixation:</strong> Open fractures jahan skin damage zyada ho, wahan infection ko rokne ke liye bahar se frame lagana.</li>
        </ul>

        <h2 className="text-3xl font-black text-[#111611] mt-12 mb-6 tracking-tight">Post-Trauma Rehab</h2>
        <p className="mb-6 leading-relaxed">
          Sirf surgery successful hona kaafi nahi hai. Ek injured limb tab theek mana jata hai jab wo apni 100% strength aur motion wapas pa le. Humari dedicated physiotherapy team bed-side se hi mobilization shuru kar deti hai. Humara lakshya (goal) aapko wapas apne kaam aur normal active lifestyle mein safe tarike se return karna hai.
        </p>
      </>
    )
  },
  {
    id: 'spine-surgery-consultation',
    title: 'Spine Surgery & Consultations: Back Pain aur Slipped Disc ka Permanent Solution',
    date: 'May 28, 2026',
    author: 'Dr. Vinit Yadav',
    readTime: '9 min read',
    img: 'https://images.unsplash.com/photo-1559757175-9b813b5ee08b?auto=format&fit=crop&w=1600&q=80&fm=webp',
    summary: 'Severe lower back pain, sciatica, ya slipped disc se pareshan hain? Dr. Vinit Yadav se expert spine consultation aur advanced treatment lein.',
    content: (
      <>
        <h2 className="text-3xl font-black text-[#111611] mt-12 mb-6 tracking-tight">Introduction: Free Yourself from Back Pain</h2>
        <p className="mb-6 leading-relaxed first-letter:text-7xl first-letter:font-black first-letter:text-[#0EA5E9] first-letter:mr-3 first-letter:float-left">
          Spine yaani humari reedh ki haddi humare body ka main pillar hai. Jab is pillar mein problem aati hai, toh poori body bedridden ho sakti hai. Aajkal IT professionals, heavy lifters, aur elderly patients mein Lower Back Pain, Sciatica, aur Slipped Disc ki problems epidemic ban chuki hain.
        </p>

        <h2 className="text-3xl font-black text-[#111611] mt-12 mb-6 tracking-tight">Problem Kya Hai? (The Science of Spine Issues)</h2>
        <p className="mb-6 leading-relaxed">
          Humari spine chhote chhote vertebrae aur unke beech cushions (discs) se bani hai. Poor posture, sudden heavy lifting, ya age-related degeneration ki wajah se ye disc apni jagah se bahar nikal aati hai (Herniated Disc ya Slipped Disc).
        </p>
        <p className="mb-6 leading-relaxed">
          Jab ye nikli hui disc spinal nerves (naso) par pressure dalti hai, toh patient ko bhayankar dard hota hai jo kamar se nikal kar pairo tak jata hai (Sciatica). Iske major symptoms hain:
        </p>
        <div className="bg-neutral-50 p-8 rounded-2xl border border-neutral-100 mb-8">
          <CheckItem text="Kamar se pairo tak tez current jaisa dard jana." />
          <CheckItem text="Pairo mein jhunjhuni (tingling) ya sunn pan (numbness) aana." />
          <CheckItem text="Thodi der khade rehne ya chalne par pairo mein bhari-pan mehsoos hona." />
          <CheckItem text="Extreme cases mein urine ya bowel control loose hona (Red Flag)." />
        </div>

        <blockquote className="border-l-4 border-[#0EA5E9] pl-6 italic text-2xl text-neutral-600 my-10 font-medium">
          "Spine problems don't always mean surgery. Proper clinical diagnosis is the key to 90% conservative healing."
        </blockquote>

        <h2 className="text-3xl font-black text-[#111611] mt-12 mb-6 tracking-tight">Hum Ise Kaise Fix Karte Hain? (The Step-by-Step Approach)</h2>
        <img className="w-full rounded-3xl my-10 shadow-xl object-cover h-[400px]" src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80&fm=webp" alt="Spine Specialist Consult" />
        <p className="mb-6 leading-relaxed">
          Dr. Vinit Yadav spine problems ko step-wise approach se handle karte hain. Humara aim surgery avoid karna hota hai.
        </p>
        <p className="mb-6 leading-relaxed">
          <strong>1. Conservative Management:</strong> 80-90% patients ko hum sirf medicine, lifestyle modification, aur specialized core-strengthening exercises se bilkul theek kar dete hain. Kuch cases mein Epidural Steroid Injections pain ko completely block karne mein help karte hain.
        </p>
        <p className="mb-6 leading-relaxed">
          <strong>2. Micro-endoscopic Spine Surgery:</strong> Agar kai mahino ke conservative treatment ke baad bhi aaram nahi milta, ya patient ko muscle weakness aa rahi hai, tab hum minimally invasive spine surgery recommend karte hain.
        </p>
        <p className="mb-6 leading-relaxed">
          Is procedure mein hum microscopic tubes aur HD cameras ka use karte hain. Sirf ek chhota sa (key-hole) cut lagaya jata hai, muscles ko faada nahi jata, aur compressed nerve ko carefully free kar diya jata hai. Patient ko surgery ke baad almost instantly pairo ke dard (Sciatica) se aaram mil jata hai aur wo agle din ghar ja sakta hai.
        </p>
      </>
    )
  },
  {
    id: 'arthroscopy-sports-injuries',
    title: 'Arthroscopy & Sports Injuries: ACL Tear aur Joint Pain ka Advanced Treatment',
    date: 'May 15, 2026',
    author: 'Dr. Vinit Yadav',
    readTime: '6 min read',
    img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1600&q=80&fm=webp',
    summary: 'Knee aur shoulder injuries (ACL tear, meniscus tear) ka key-hole surgery (Arthroscopy) se fast aur scarless treatment.',
    content: (
      <>
        <h2 className="text-3xl font-black text-[#111611] mt-12 mb-6 tracking-tight">Introduction: Bounce Back to Your Game</h2>
        <p className="mb-6 leading-relaxed first-letter:text-7xl first-letter:font-black first-letter:text-[#0EA5E9] first-letter:mr-3 first-letter:float-left">
          Sports aur active lifestyle fitness ke liye zaroori hain, par isme injuries ka risk hamesha rehta hai. Chahe aap ek professional athlete hon, weekend warrior, ya phir seedhiyon se fisal gaye hon—knee aur shoulder injuries kisi ke sath bhi ho sakti hain. In injuries ka proper treatment bahut zaroori hai warna aapki mobility hamesha ke liye compromise ho sakti hai.
        </p>

        <h2 className="text-3xl font-black text-[#111611] mt-12 mb-6 tracking-tight">Problem Kya Hai? (Understanding Sports Injuries)</h2>
        <p className="mb-6 leading-relaxed">
          Knee mein ACL (Anterior Cruciate Ligament) aur Meniscus (shock absorber) tear sabse common hain. Jab aap running karte waqt achanak direction change karte hain, toh ghutna twist hota hai aur ek "pop" sound ke sath ligament toot jata hai. 
        </p>
        <p className="mb-6 leading-relaxed">
          Shoulder ki baat karein toh Recurrent Dislocation (kandhe ka baar baar utarna) aur Rotator Cuff Tears bahut pain aur weakness cause karte hain. In problems ke symptoms hain:
        </p>
        <div className="bg-neutral-50 p-8 rounded-2xl border border-neutral-100 mb-8">
          <CheckItem text="Joint mein severe swelling aur dard." />
          <CheckItem text="Instability ya 'Give Way' feeling (ghutne par bharosa na rehna)." />
          <CheckItem text="Joint ka lock ho jana ya movement ruk jana." />
          <CheckItem text="Shoulder ko upar uthane mein asahniya dard." />
        </div>

        <blockquote className="border-l-4 border-[#0EA5E9] pl-6 italic text-2xl text-neutral-600 my-10 font-medium">
          "Don't let an injury end your passion. Modern arthroscopy can reconstruct your joint to make it as strong as before."
        </blockquote>

        <h2 className="text-3xl font-black text-[#111611] mt-12 mb-6 tracking-tight">Hum Ise Kaise Fix Karte Hain? (The Key-hole Miracle)</h2>
        <img className="w-full rounded-3xl my-10 shadow-xl object-cover h-[400px]" src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=80&fm=webp" alt="Arthroscopy Equipment" />
        <p className="mb-6 leading-relaxed">
          Pehle ke zamane mein in injuries ke liye ghutne ya kandhe ko pura kholna padta tha (open surgery), jo painful aur scar-leaving hota tha. Lekin Dr. Vinit Yadav in sabhi issues ko <strong>Arthroscopy (Key-hole Surgery)</strong> se easily theek karte hain.
        </p>
        <p className="mb-6 leading-relaxed">
          <strong>Arthroscopy procedure:</strong> Hum joint ke paas sirf 2 ya 3 chhote (pencil size) holes banate hain. Ek hole se HD Arthroscope (camera) dala jata hai jo joint ke andar ka 4K view screen par dikhata hai. Dusre holes se micro-instruments daal kar toote hue ligament (ACL) ko naya banaya jata hai (Reconstruction), ya meniscus ko repair kiya jata hai.
        </p>
        <p className="mb-6 leading-relaxed">
          <strong>Benefits of Arthroscopy:</strong>
        </p>
        <ul className="list-disc pl-6 space-y-4 mb-8 text-neutral-700 marker:text-[#0EA5E9]">
          <li>No big scars or ugly stitches.</li>
          <li>Minimal pain aur same-day discharge.</li>
          <li>Infection ka risk virtually zero.</li>
          <li>Fastest return to sports.</li>
        </ul>
        <p className="mb-6 leading-relaxed">
          Humara aim sirf aapko chalaana nahi hai, balki aapko aapke peak athletic form mein wapas lana hai. Ek customized rehab protocol ke sath, humare patients dobara cricket, football, aur heavy gyming easily join kar lete hain.
        </p>
      </>
    )
  }
];
