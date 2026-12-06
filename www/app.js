const P={home:'<path d="M4 11l8-7 8 7v8a1 1 0 01-1 1h-4v-6H9v6H5a1 1 0 01-1-1z"/>',
folder:'<path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>',
grid:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 20c1-4 4-6 8-6s7 2 8 6"/>',
scan:'<path d="M4 8V6a2 2 0 012-2h2M16 4h2a2 2 0 012 2v2M20 16v2a2 2 0 01-2 2h-2M8 20H6a2 2 0 01-2-2v-2"/><path d="M8 12h8"/>',
x:'<path d="M6 6l12 12M18 6L6 18"/>',back:'<path d="M15 5l-7 7 7 7"/>',up:'<path d="M6 15l6-6 6 6"/>',down:'<path d="M6 9l6 6 6-6"/>',
dots:'<circle cx="12" cy="5" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="12" cy="19" r="1.2"/>',
doc:'<path d="M7 3h7l5 5v11a2 2 0 01-2 2H7a2 2 0 01-2-2V5a2 2 0 012-2z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
image:'<rect x="4" y="5" width="16" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M5 17l5-4 3 2 3-3 3 3"/>',
camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
rotate:'<path d="M5 12a7 7 0 107-7H8"/><path d="M11 2L8 5l3 3"/>',
check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',edit:'<path d="M4 20l1-4L16 5l3 3L8 19z"/>',
compare:'<rect x="4" y="5" width="7" height="14" rx="1.5"/><rect x="13" y="5" width="7" height="14" rx="1.5"/>',
id:'<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="9" cy="12" r="2"/><path d="M14 10h4M14 14h3M6 16c.5-1.5 5.5-1.5 6 0"/>',
text:'<path d="M5 6V5h14v1M12 5v14M9 19h6"/>',cloud:'<path d="M7 18a4 4 0 010-8 5 5 0 019.6 1A3.5 3.5 0 0116.5 18z"/>',
moon:'<path d="M20 14A8 8 0 019.5 4 8 8 0 1020 14z"/>',
flash:'<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',stack:'<rect x="7" y="7" width="12" height="13" rx="2"/><path d="M5 16V6a2 2 0 012-2h9M13 10v6M10 13h6"/>',
crop:'<path d="M7 3v14h14M3 7h14v14"/>',sign:'<path d="M4 18c3 0 4-9 6-9s0 8 2 8 2-5 4-5 1 3 4 3"/><path d="M3 21h18"/>',
erase:'<path d="M9 19l-5-5 9-9 7 7-7 7zM9 19h11M8 9l7 7"/>',pages:'<rect x="5" y="3" width="10" height="14" rx="1.5"/><path d="M9 21h8a2 2 0 002-2V7"/>',
trash:'<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>',
word:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 9l1.5 6L12 10l2.5 5L16 9"/>',
excel:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M9 9l6 6M15 9l-6 6"/>',
translate:'<path d="M4 6h9M8.5 4v2M6 6c1 4 3 6 6 7M12 6c-1 4-3 6-7 8M14 20l4-9 4 9M15.5 17h5"/>',
restore:'<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M9 13l2 2 4-4"/>',
book:'<path d="M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13C17 4 14 4.500 12 6zM12 6v13"/>',
board:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20l2-4M16 20l-2-4M7 10l3-2 3 3 3-2"/>',
qr:'<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><path d="M14 14h3v3M20 14v6h-4"/>',
count:'<circle cx="7" cy="8" r="2.5"/><circle cx="16" cy="7" r="2.5"/><circle cx="11" cy="16" r="2.5"/><circle cx="18" cy="16" r="2"/>',
stamp:'<circle cx="12" cy="13" r="7"/><path d="M12 9v4l3 2M9 3h6"/>',
slides:'<rect x="3" y="5" width="18" height="11" rx="1.5"/><path d="M12 16v4M8 20h8M8 11l3-2 2 2 3-2"/>',
formula:'<path d="M17 5H8l5 7-5 7h9"/>',qset:'<path d="M5 6h14M5 12h9M5 18h6"/><path d="M17 15l2 2 3-4"/>',
idphoto:'<circle cx="12" cy="9" r="3.5"/><path d="M5 20c1-4 4-6 7-6s6 2 7 6"/><rect x="3" y="3" width="18" height="18" rx="2"/>'};
Object.assign(P,{gear:'<circle cx="12" cy="12" r="3"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.400 1.400M5.600 18.400L7 17M17 7l1.400-1.400"/>',
help:'<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 114 2c-1 .8-1.500 1.200-1.500 2.500M12 17h.01"/>',
filters:'<rect x="4" y="4" width="13" height="13" rx="2.500"/><path d="M20 8v12H8M10.500 8.500v5M8 11h5"/>',
spark:'<path d="M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800zM19 16l.8 2.200L22 19l-2.200.8L19 22l-.8-2.200L16 19l2.200-.8z"/>',
file:'<path d="M7 3h7l5 5v11a2 2 0 01-2 2H7a2 2 0 01-2-2V5a2 2 0 012-2z"/><path d="M9 14l3-3 3 3M12 11v6"/>',
clock:'<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3 2"/>',
f_orig:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
f_light:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600L7 7M17 17l1.400 1.400M5.600 18.400L7 17M17 7l1.400-1.400"/>',
f_enh:'<path d="M3 19l6-10 4 6 2.500-3.500L21 19z"/><path d="M18 4v4M16 6h4"/>',
f_ai:'<path d="M3 18l4-10 4 10M4.500 14h5"/><path d="M14 8v10"/><path d="M19 3v4M17 5h4"/>',
f_nowm:'<path d="M4 9c2-2 4 2 6 0s4 2 6 0M4 14c2-2 4 2 6 0s4 2 6 0"/><path d="M5 20L19 5"/>',
f_nosh:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 13l9-9M4 20L20 4M11 20l9-9"/>',
f_nohand:'<path d="M5 16c2-7 4-9 5-5s3 2 4-1"/><path d="M5 20L19 5"/>',
f_bw:'<circle cx="12" cy="12" r="8"/><path fill="currentColor" d="M12 4a8 8 0 010 16z"/>',
f_eco:'<path d="M5 19c0-8 5-13 14-14 0 9-5 14-14 14zM5 19l8-8"/>',
f_gray:'<circle cx="9" cy="12" r="5.500"/><circle cx="15" cy="12" r="5.500"/>',
f_inv:'<circle cx="12" cy="12" r="8"/><path fill="currentColor" d="M12 4a8 8 0 000 16z"/>'});
P.globe='<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>';
const ico=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${P[n]||''}</svg>`;
const paint=(root=document)=>root.querySelectorAll('[data-i]').forEach(e=>e.innerHTML=ico(e.dataset.i));
paint();
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const bn=n=>(typeof S!=='undefined'&&S.lang==='en')?String(n):String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
const LOC=()=>S.lang==='en'?'en-GB':'bn-BD';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));

/* ---------- language (bn / en) ---------- */
const EN={
'শুনুন':'Listen','Word':'Word',
'ফাইল বা ফাইলের ভেতরের লেখা খুঁজুন':'Search files or text inside them',
'ক্যাপচার আপনি করবেন, পাতা সোজা ও পরিষ্কার করবে অ্যাপ।':'You take the shot; the app straightens and cleans the page.',
'স্ক্যান শুরু করুন':'Start scanning',
'মূল ফিচার':'Main features',
'সব টুল ›':'All tools ›',
'বিজয় ↔ ইউনিকোড':'Bijoy ↔ Unicode',
'নাম বা ভেতরের লেখা দিয়ে খুঁজুন':'Search by name or text inside',
'ফাইল খুঁজুন':'Search files',
'টুল খুঁজুন':'Search tools',
'দুই পাতা ফ্রেমে রাখুন, তারপর ক্যাপচার চাপুন':'Place both pages in the frame, then tap capture',
'এক সাথে দুই পাতা স্ক্যান করুন। দুই পাতা ফ্রেমে রেখে ক্যাপচার চাপুন।':'Scan two pages at once. Put both pages in the frame and tap capture.',
'এনআইডি':'NID',
'জন্মনিবন্ধন':'Birth certificate',
'আরও':'More',
'অটো কিনারা শনাক্ত ও সোজা':'Auto edge detect & straighten',
'পাতার কিনারা ধরে পাতা সোজা করা হয়। ছবি আপনি নিজে ক্যাপচার করেন।':'Page edges are detected and the page is straightened. You take the shot yourself.',
'ভাষা':'Language',
'বিজয়':'Bijoy',
'ফোল্ডার':'Folder',
'কাগজ তুলে অটো কাটা ও পরিষ্কার':'Capture, auto-crop and clean','টেবিল থেকে এক্সেল ফাইল':'Table to Excel file','কাগজ থেকে ওয়ার্ড ফাইল':'Paper to Word file','কাগজে সই বসান':'Add your signature','অপ্রয়োজনীয় জিনিস মুছুন':'Remove unwanted things','ছবির লেখা অন্য ভাষায়':'Image text in another language',
'ফাইল ডক স্ক্যানার':'File Doc Scanner','হোম':'Home','ফাইল':'Files','টুলস':'Tools','আমি':'Me','সব ফাইল':'All files','সাম্প্রতিক':'Recent',
'কাগজ স্ক্যান করুন':'Scan a document','ছবি তুললেই অটো কাটা ও পরিষ্কার':'Auto-crop and clean up in one shot','স্ক্যান':'Scan',
'আইডি কার্ড':'ID Card','দুই পাশ এক পাতায়':'Both sides on one page','টেক্সট এক্সট্র্যাক্ট':'Text Extract','ছবি থেকে লেখা কপি':'Copy text from an image','ক্যামেরা মোডে খোলে':'Opens in camera mode',
'আপনার বাকি ফিচারগুলো এখানে যোগ হবে।':'More tools will be added here.','ভাষা':'Language','থিম বদলান':'Switch theme','বাংলা':'Bengali','বাংলা ▾':'Bengali ▾',
'এখনো কোনো ফাইল নেই। প্রথম পাতাটি স্ক্যান করুন।':'No files yet. Scan your first page.','উদাহরণ':'Example',
'নমুনা ডকুমেন্ট':'Sample document','নমুনা':'Sample','চালান':'Invoice','চালান নং ২০২৬/০৪৮':'Invoice No. 2026/048','চালান ২০২৬/০৪৮':'Invoice 2026/048',
'তারিখ: ০২ ডিসেম্বর ২০২৬':'Date: 02 December 2026','স্ক্যান করার পর কাগজের রং সাদা হয়ে যায়':'After scanning, the paper turns white','এবং লেখা পরিষ্কার ও গাঢ় দেখায়।':'and the text looks clean and dark.',
'ছায়া ও অসমান আলো নিজে থেকেই ঠিক হয়।':'Shadows and uneven light are fixed automatically.','প্রতিটি পাতায় আলাদা ফিল্টার বেছে নেওয়া যায়।':'Each page can have its own filter.',
'হাতে লেখা নোট: যাচাই করা হয়েছে':'Handwritten note: verified','পরিমাণ':'Amount','অবস্থা':'Status','পরিশোধিত':'Paid','৳ ১২,৫০০':'৳ 12,500',
'বন্ধ':'Off','ফ্ল্যাশ':'Flash','ফ্ল্যাশ চালু':'Flash on','ফ্ল্যাশ বন্ধ':'Flash off','ডিফল্ট ফিল্টার':'Default filter','রেজোলিউশন':'Resolution','রেজোলিউশন:':'Resolution:','সাহায্য':'Help','সেটিংস':'Settings','পিছনে':'Back',
'ছবি তুলুন':'Take photo','সব ফিচার':'All features','ছবি আমদানি':'Import image','ফাইল আমদানি':'Import file','ইতিহাস':'History','ইতিহাসে এখনো কিছু নেই':'Nothing in history yet',
'কাগজ বা ছবি ফ্রেমে রাখুন':'Place the paper or photo in the frame','নমুনা ফিড চালু করুন':'Start sample feed','একক':'Single','ব্যাচ':'Batch','সম্পন্ন (':'Done (','ঠিক করুন':'Restore','রঙিন করুন':'Colorize',
'অটো শনাক্ত ▾':'Auto detect ▾','ভাষা নিজে থেকেই শনাক্ত হয়':'The language is detected automatically',
'টু ওয়ার্ড':'To Word','সাইন':'Sign','স্মার্ট ইরেজ':'Smart Erase','প্রশ্ন সেট':'Question Set','অনুবাদ':'Translate','ছবি ঠিক':'Photo Restore','বই':'Book','হোয়াইটবোর্ড':'Whiteboard','কোড স্ক্যান':'Code Scan','কাউন্ট':'Count','স্লাইড':'Slides','টু এক্সেল':'To Excel','আইডি ফটো':'ID Photo','টাইমস্ট্যাম্প':'Timestamp','ফর্মুলা':'Formula',
'ওয়ার্ডে রূপান্তর':'Convert to Word','ছাপা কাগজ তুলে সরাসরি ওয়ার্ড ফাইলে বদলান। সেরা ফলের জন্য শুধু ছবি বা জটিল ছায়া এড়িয়ে চলুন।':'Photograph a printed page and turn it into a Word file. For best results avoid pictures-only pages and heavy shadows.',
'সাইন করুন':'Sign a document','কাগজ স্ক্যান করুন, ডিজিটাল করুন, আর চলতি পথেই সই বসান।':'Scan a paper, make it digital and add your signature on the go.',
'ছবি থেকে অপ্রয়োজনীয় বস্তু, হাতের লেখা ও লেখা নিখুঁতভাবে মুছে ফেলুন।':'Cleanly remove unwanted objects, handwriting and text from a photo.',
'ব্যাংক, প্রশাসন ও আরও নানা কাজের জন্য আইডি কার্ডের কপি বানান ও শেয়ার করুন।':'Make and share ID card copies for banks, offices and more.',
'প্রশ্নপত্র তুলে প্রশ্নগুলো আলাদা করে সাজান।':'Photograph a question paper and sort the questions apart.','ছবির লেখা পড়ে অন্য ভাষায় দেখান।':'Read text in a photo and show it in another language.',
'ছবি ঠিক করুন':'Restore a photo','পুরোনো বা ঝাপসা ছবি পরিষ্কার করুন।':'Clean up old or blurry photos.','বই স্ক্যান':'Book scan','এক সাথে দুই পাতা স্ক্যান করুন। দুই পাতা ফ্রেমে রেখে ক্যাপচার চাপুন।':'Scan two pages at once. Just turn the page, the rest happens by itself.',
'হোয়াইটবোর্ড ক্যাপচার':'Whiteboard capture','ঝলক ও প্রতিফলন কেটে কাজের নোট, স্কেচ ও আঁকা দ্রুত সেভ করুন।':'Remove glare and reflections to save notes, sketches and drawings quickly.',
'QR ও বারকোড পড়ুন।':'Read QR codes and barcodes.','গুনুন':'Count objects','ছবির জিনিস দ্রুত গুনুন।':'Quickly count things in a photo.','স্লাইড স্ক্যান':'Slide scan','স্লাইড ও পর্দার ছবি পরিষ্কার, ঢেউ-ছাড়া করে তুলুন।':'Capture slides and screens clean, without wavy lines.',
'এক্সেলে ক্যাপচার':'Capture to Excel','ছাপা কাগজ বা ছবির টেবিল এক্সেলে বদলান। জটিল ছায়া এড়িয়ে চলুন।':'Turn a printed or pictured table into Excel. Avoid heavy shadows.',
'পেশাদার আইডি ফটো বানান':'Make a professional ID photo','ব্যাকগ্রাউন্ড বদলান, মাপ ঠিক করুন, পোশাক বদলান ও চেহারা সুন্দর করুন।':'Change the background, fix the size, change clothes and touch up the face.',
'ছবিতে টাইমস্ট্যাম্প বসান':'Add a timestamp to the photo','হাজিরার সুবিধার জন্য ছবিতে আসল সময় ও তারিখ বসে যায়।':'The real date and time are stamped on the photo, handy for attendance.',
'ছবি থেকে লেখা কপি করুন।':'Copy the text out of an image.','সূত্র চিনে আলাদা করে সাজান, পড়াশোনা ও গবেষণা সহজ করতে।':'Recognise formulas and lay them out neatly for study and research.',
'এই মোডের রূপান্তর এই প্রোটোটাইপে নেই; ছবি তোলা ও এডিটিং চলবে।':'This mode’s conversion is not in the prototype; capture and editing still work.','বুঝেছি':'Got it',
'এক্সপোর্ট ব্যাকএন্ড যুক্ত হলে চালু হবে':'will work once the export backend is added','(অ্যাপ বানানোর সময় কাজ করবে)':'(will work in the real app)',
'ক্যাপচার':'Capture','এখনই বানান':'Make now','নমুনা দিয়ে চেষ্টা করুন':'Try with a sample','নমুনা দেখুন':'See a sample','আর জিজ্ঞেস করবেন না':'Don’t ask again','আগে':'Before','পরে':'After',
'সাধারণ':'General','ড্রাইভিং লাইসেন্স':'Driving licence','পাসপোর্ট':'Passport','ব্যাংক কার্ড':'Bank card',
'সামনের পাশ নেওয়া হয়েছে। এবার পেছনের পাশ তুলুন':'Front side taken. Now take the back side',
'পাতা উল্টান, নিজে থেকে ছবি উঠবে':'Turn the page, the photo is taken automatically','QR কোড/বারকোড স্ক্যান করুন':'Scan a QR code / barcode','ওয়েবসাইটে সাইন-ইন করতে কোড স্ক্যান করুন':'Scan the code to sign in to a website',
'আলো জ্বালতে ট্যাপ করুন':'Tap to turn on the light','টর্চ ফোনের ক্যামেরা যুক্ত হলে কাজ করবে':'The torch works once the phone camera is connected','সম্পর্কে':'About',
'অটো ক্যাপচার':'Auto capture','ওরিয়েন্টেশন':'Orientation','অটো':'Auto','পোর্ট্রেট':'Portrait','ল্যান্ডস্কেপ':'Landscape','গ্রিড':'Grid','শব্দ':'Sound','স্পিরিট লেভেল':'Spirit level','অটো ক্রপ':'Auto crop','অটো ক্রপ:':'Auto crop:','চালু':'On','আরও সেটিংস':'More settings','লুকান ⌃':'Hide ⌃','সব মোড দেখুন ⌄':'See all modes ⌄',
'অটো কিনারা ঠিক':'Auto-fix edges','ব্যাচ স্ক্যানে কিনারা নিজে থেকে ঠিক হয়':'Edges are fixed automatically in batch scan','প্রতি স্ক্যানের পরে ঠিক করুন':'Adjust after every scan','ব্যাচ স্ক্যানে প্রতি পাতার কিনারা মিলিয়ে নেওয়া যায়':'Edges of each page can be checked in batch scan',
'ক্যামেরা দিয়ে শুরু':'Start with camera','সিস্টেম ক্যামেরা ব্যবহার':'Use system camera','গ্যালারি থেকে আমদানি':'Import from gallery','স্ক্যানের পরে গ্যালারিতে সেভ':'Save to gallery after scan','ডাবল-ফোকাস':'Double focus','একক মোড':'Single mode',
'একক মোডে স্ক্যান করলে এই সেটিংস প্রযোজ্য হবে (অ্যাপ বানানোর সময় কাজ করবে)':'This setting applies when scanning in single mode (will work in the real app)',
'চালু থাকলে শুধু একক মোডে স্ক্যান করা যাবে (অ্যাপ বানানোর সময় কাজ করবে)':'When on, only single mode scanning is available (will work in the real app)',
'প্রতিবার ছবির আগে আবার ফোকাস করে, তাই ছবি তুলতে একটু বেশি সময় লাগতে পারে (অ্যাপ বানানোর সময় কাজ করবে)':'Refocuses before every shot, so taking a photo may take a little longer (will work in the real app)',
'PDF আমদানি অ্যাপ বানানোর সময় যুক্ত হবে':'PDF import will be added in the real app','স্ক্যানের ফিল্টার:':'Scan filter:','ব্যাচ: পরপর অনেক পাতা তুলুন':'Batch: take many pages in a row',
'কিনারা খুঁজছি…':'Finding edges…','পাতা সোজা করছি…':'Straightening the page…','অটো এনহ্যান্স হচ্ছে…':'Auto-enhancing…','অটো এনহ্যান্স হয়েছে':'Auto enhanced','ক্রপ হয়েছে':'Cropped','সই বসানো হয়েছে':'Signature placed',
'অরিজিনাল':'Original','উজ্জ্বল':'Bright','এনহ্যান্স':'Enhance','ম্যাজিক প্রো':'Magic Pro','নো ওয়াটারমার্ক':'No watermark','নো শ্যাডো':'No shadow','নো হ্যান্ডরাইটিং':'No handwriting','সাদাকালো':'Black & white','ইকো':'Eco','গ্রেস্কেল':'Grayscale','ইনভার্ট':'Invert',
'আবার তুলুন':'Retake','ঘোরান':'Rotate','ক্রপ':'Crop','মুছুন':'Erase','পাতা':'Pages','সেভ':'Save','যোগ করুন':'Add','ফাইলের নাম':'File name','চেপে ধরে তুলনা':'Hold to compare','আগের':'Previous','পরের':'Next','উপরে':'Move up','নিচে':'Move down','পাতা মুছুন':'Delete page',
'বাতিল':'Cancel','ঠিক আছে':'OK','পূর্বাবস্থা':'Undo','শেষ':'Done','আর পূর্বাবস্থা নেই':'Nothing left to undo','মুছতে চাওয়া জায়গায় আঙুল টানুন':'Drag over the area you want to erase',
'নিচের সাদা জায়গায় আঙুল বা মাউস দিয়ে সই আঁকুন।':'Draw your signature below with a finger or mouse.','আগে সই আঁকুন':'Draw a signature first','পাতায় বসান':'Place on page','পাতার যেখানে চান সেখানে ট্যাপ করুন':'Tap anywhere on the page',
'পাতা সাজান':'Arrange pages','নতুন পাতা':'New page','নতুন পাতা যোগ করুন':'Add a new page','পাতা মুছে ফেলা হয়েছে':'Page deleted','যোগ হয়েছে':'added',
'শনাক্ত হচ্ছে…':'Recognising…','টিপস':'Tips','পরের টিপ »':'Next tip »','শনাক্ত করা লেখা':'Recognised text','কপি করুন':'Copy','কপি হয়েছে':'Copied','শেয়ার':'Share','শেয়ার ফোনের অ্যাপে কাজ করবে':'Sharing works in the phone app',
'নমুনা লেখা দেখানো হচ্ছে। আসল অ্যাপে ছবির লেখা এখানে আসবে।':'Showing sample text. In the real app the text from your image appears here.',
'প্রসেস করা ছবি আগের চেয়ে ঝাপসা মনে হলে ফোনের মেমরি পরিষ্কার করুন বা ফোন রিস্টার্ট দিন।':'If a processed image looks blurrier than before, free up phone memory or restart the phone.',
'কাগজ সমতল আর আলো সমান হলে স্ক্যান সবচেয়ে ভালো হয়।':'Scans look best when the paper is flat and the light is even.','ফিল্টার চেষ্টা করুন।':'Try the filters.',
'ফাইল সেভ হয়েছে':'File saved','স্ক্যান':'Scan',
};
const BNDIG='০১২৩৪৫৬৭৮৯';
let EN_KEYS=Object.keys(EN).sort((a,b)=>b.length-a.length);
const REGK=()=>{EN_KEYS=Object.keys(EN).sort((a,b)=>b.length-a.length)};
const L=s=>{const i=s.indexOf('|');if(i<0)return s;const b=s.slice(0,i);EN[b]=s.slice(i+1);return b};
function tr(str){
  if(typeof str!=='string'||S.lang!=='en')return str;
  const m=str.match(/^(\s*)([\s\S]*?)(\s*)$/);if(!m[2])return str;
  let t=m[2];
  if(EN[t]!==undefined)return m[1]+EN[t]+m[3];
  t=t.replace(/[০-৯]/g,d=>BNDIG.indexOf(d));
  if(EN[t]!==undefined)return m[1]+EN[t]+m[3];
  t=t.replace(/(\d+)\s*টি ফাইল/g,'$1 files').replace(/(\d+)\s*পাতা/g,(_,n)=>n+(n==='1'?' page':' pages'))
     .replace(/পাতা\s*(\d+)\s*যোগ হয়েছে/g,'Page $1 added').replace(/পাতা\s*(\d+)/g,'Page $1');
  if(/[অ-ৎ]/.test(t)){for(const k of EN_KEYS){if(t.includes(k))t=t.split(k).join(EN[k])}}
  return m[1]+t.replace(/\s{2,}/g,' ')+m[3];
}
const AEN={'বন্ধ':'Close','শেষ':'Done'};const TM=new WeakMap(),ATTRS=['aria-label','title','placeholder'];
function doText(n){
  let m=TM.get(n);
  if(m&&n.nodeValue===m.t)var o=m.o;else var o=n.nodeValue;
  const t=S.lang==='en'?tr(o):o;
  TM.set(n,{o,t});if(n.nodeValue!==t)n.nodeValue=t;
}
function doAttrs(e){
  for(const a of ATTRS){if(!e.hasAttribute||!e.hasAttribute(a))continue;
    e._a=e._a||{};const cur=e.getAttribute(a),m=e._a[a];const o=(m&&cur===m.t)?m.o:cur;const t=S.lang==='en'?(AEN[o]??tr(o)):o;
    e._a[a]={o,t};if(cur!==t)e.setAttribute(a,t)}
}
function walk(root){
  if(root.nodeType===3){doText(root);return}
  if(root.nodeType!==1)return;
  if(/^(SCRIPT|STYLE)$/.test(root.tagName))return;
  doAttrs(root);root.querySelectorAll('*').forEach(doAttrs);
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>/^(SCRIPT|STYLE)$/.test(n.parentNode.tagName)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
  const L=[];while(w.nextNode())L.push(w.currentNode);L.forEach(doText);
}
let I18O=null;
function startI18N(){
  if(I18O)return;
  I18O=new MutationObserver(ms=>{for(const m of ms){
    if(m.type==='characterData')doText(m.target);
    else if(m.type==='attributes')doAttrs(m.target);
    else m.addedNodes.forEach(walk)}});
  I18O.observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTRS});
}
function setLang(l){
  S.lang=l;saveS();document.documentElement.lang=l==='en'?'en':'bn';
  walk(document.documentElement);
  const chip=$('#langChip');if(chip)chip.textContent=l==='en'?'বাং':'EN';
  const ln=$('#langNow');if(ln)ln.textContent=l==='en'?'English':'বাংলা';
  if(typeof drawLists==='function'){drawLists();seedDocs()}
  if(typeof cur!=='undefined'&&cur&&$('#s-res').classList.contains('on'))$('#docName').value=tr(cur.name);
}
function langSheet(){sheet(`<h3>${'ভাষা'}<span class="sp"></span><button class="ib" id="sx"><span data-i="x"></span></button></h3><div class="fg" style="grid-template-columns:1fr 1fr"><button data-l="bn">বাংলা</button><button data-l="en">English</button></div>`,
  s=>{s.querySelector('#sx').onclick=closeSheet;s.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{closeSheet();setLang(b.dataset.l)})})}

/* ---------- settings (saved in this browser when possible) ---------- */
const APP_VER='__BUILD__',VER_TXT='1.1'+(APP_VER.indexOf('__')===0?'':' · '+APP_VER);
const UPD={pending:false,checking:false,last:0,latest:APP_VER,force:false};
const DEF={autoUpd:true,autoCapture:false,orient:'auto',grid:false,sound:true,level:false,autoCrop:true,adjBorders:true,adjAfter:true,startCam:false,lang:'bn',sysCam:false,fromGal:false,saveGal:false,dFocus:false,flash:false,batch:false,mp:8,res:'3264x2448',defFilter:'auto'};
let S={...DEF};try{S={...DEF,...JSON.parse(localStorage.getItem('fds')||'{}')}}catch(e){}
const saveS=()=>{try{localStorage.setItem('fds',JSON.stringify(S))}catch(e){}};

/* ---------- navigation ---------- */
function show(id){$$('.scr').forEach(s=>s.classList.toggle('on',s.id===id));if(typeof camSync==='function')camSync()}
function tab(n){$$('.pane').forEach(p=>p.classList.toggle('on',p.id==='p-'+n));$$('[data-tab]').forEach(b=>b.classList.toggle('on',b.dataset.tab===n))}
$$('[data-tab]').forEach(b=>b.onclick=()=>tab(b.dataset.tab));
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2200)}
function sheet(html,wire){$('#sheet').innerHTML=html;paint($('#sheet'));$('#sbg').classList.toggle('lt',$('#s-main').classList.contains('on')||$('#s-tool').classList.contains('on'));$('#sbg').classList.add('on');wire&&wire($('#sheet'))}
const closeSheet=()=>$('#sbg').classList.remove('on');
$('#sbg').addEventListener('pointerdown',e=>{if(e.target.id==='sbg')closeSheet()});
const fonts=()=>Promise.race([Promise.all([document.fonts.load("600 20px 'Hind Siliguri'"),document.fonts.load("700 26px 'Hind Siliguri'")]).catch(()=>{}),new Promise(r=>setTimeout(r,250))]);

/* ---------- scan modes ---------- */
const M=[ // id,label,icon,title,desc,live(works in prototype)
['toword','টু ওয়ার্ড','word','ওয়ার্ডে রূপান্তর','ছাপা কাগজ তুলে সরাসরি ওয়ার্ড ফাইলে বদলান। সেরা ফলের জন্য শুধু ছবি বা জটিল ছায়া এড়িয়ে চলুন।',0],
['sign','সাইন','sign','সাইন করুন','কাগজ স্ক্যান করুন, ডিজিটাল করুন, আর চলতি পথেই সই বসান।',1],
['scan','স্ক্যান','scan','',"",1],
['erase','স্মার্ট ইরেজ','erase','স্মার্ট ইরেজ','ছবি থেকে অপ্রয়োজনীয় বস্তু, হাতের লেখা ও লেখা নিখুঁতভাবে মুছে ফেলুন।',1],
['id','আইডি কার্ড','id','আইডি কার্ড','ব্যাংক, প্রশাসন ও আরও নানা কাজের জন্য আইডি কার্ডের কপি বানান ও শেয়ার করুন।',1],
['qset','প্রশ্ন সেট','qset','প্রশ্ন সেট','প্রশ্নপত্র তুলে প্রশ্নগুলো আলাদা করে সাজান।',0],
['translate','অনুবাদ','translate','অনুবাদ','ছবির লেখা পড়ে অন্য ভাষায় দেখান।',0],
['restore','ছবি ঠিক','restore','ছবি ঠিক করুন','পুরোনো বা ঝাপসা ছবি পরিষ্কার করুন।',0],
['book','বই','book','বই স্ক্যান','এক সাথে দুই পাতা স্ক্যান করুন। দুই পাতা ফ্রেমে রেখে ক্যাপচার চাপুন।',1],
['whiteboard','হোয়াইটবোর্ড','board','হোয়াইটবোর্ড ক্যাপচার','ঝলক ও প্রতিফলন কেটে কাজের নোট, স্কেচ ও আঁকা দ্রুত সেভ করুন।',1],
['qr','কোড স্ক্যান','qr','কোড স্ক্যান','QR ও বারকোড পড়ুন।',0],
['count','কাউন্ট','count','গুনুন','ছবির জিনিস দ্রুত গুনুন।',0],
['slides','স্লাইড','slides','স্লাইড স্ক্যান','স্লাইড ও পর্দার ছবি পরিষ্কার, ঢেউ-ছাড়া করে তুলুন।',1],
['excel','টু এক্সেল','excel','এক্সেলে ক্যাপচার','ছাপা কাগজ বা ছবির টেবিল এক্সেলে বদলান। জটিল ছায়া এড়িয়ে চলুন।',0],
['idphoto','আইডি ফটো','idphoto','পেশাদার আইডি ফটো বানান','ব্যাকগ্রাউন্ড বদলান, মাপ ঠিক করুন, পোশাক বদলান ও চেহারা সুন্দর করুন।',0],
['timestamp','টাইমস্ট্যাম্প','stamp','ছবিতে টাইমস্ট্যাম্প বসান','হাজিরার সুবিধার জন্য ছবিতে আসল সময় ও তারিখ বসে যায়।',1],
['ocr','টেক্সট এক্সট্র্যাক্ট','text','টেক্সট এক্সট্র্যাক্ট','ছবি থেকে লেখা কপি করুন।',0],
['formula','ফর্মুলা','formula','ফর্মুলা','সূত্র চিনে আলাদা করে সাজান, পড়াশোনা ও গবেষণা সহজ করতে।',0],
['receipt',L('রসিদ|Receipt'),'receipt',L('রসিদ স্ক্যান|Receipt scan'),L('বিল ও রসিদ তুলে টাকা ও তারিখ জমা রাখুন।|Scan bills and receipts and keep the amount and date.'),1],
['exam',L('পরীক্ষার খাতা|Exam paper'),'qset',L('পরীক্ষার খাতা মোড|Exam paper mode'),L('হাতের লেখা মুছে শুধু প্রশ্নপত্র রাখুন।|Remove the handwriting and keep only the question paper.'),1],
['cert',L('সার্টিফিকেট|Certificate'),'cap',L('সার্টিফিকেট ও মার্কশিট|Certificate & marksheet'),L('বড় ও রঙিন কাগজ পরিষ্কারভাবে স্ক্যান করুন।|Scan large and coloured papers cleanly.'),1],
['land',L('জমির কাগজ|Land papers'),'doc',L('জমির কাগজ মোড|Land papers mode'),L('দলিল, খতিয়ান, পর্চা ও পুরোনো হলদে কাগজ পরিষ্কার করুন।|Clean up deeds, khatian, porcha and old yellowed paper.'),1],
['bgremove',L('ব্যাকগ্রাউন্ড রিমুভ|Remove BG'),'image',L('ব্যাকগ্রাউন্ড রিমুভ|Remove background'),L('ছবির পেছনের অংশ সরিয়ে সাদা করুন।|Remove the background of a photo and make it white.'),0],
['measure','Measure','ruler','Measure',L('ক্যামেরা দিয়ে দূরত্ব মাপুন।|Measure distances with the camera.'),0]];
const MI=Object.fromEntries(M.map(m=>[m[0],m]));
const ORDER=['scan','ocr','excel','toword','translate','sign','erase','id','book','receipt','exam','whiteboard','slides','cert','land','restore','bgremove','qr','count','measure','idphoto','timestamp','qset','formula'];
const MV=ORDER.map(i=>M.find(m=>m[0]===i));
const PRE=new Set(['toword','erase','excel']),FEEDI=new Set(['timestamp','ocr','qr','count','qset','formula','bgremove','measure']);
const LIVEFIRST=new Set(['scan','translate']),seen=new Set();
let mode='scan',live=null,idFront=null,cap=true,feed=false,jit=0,cur=null;
$('#modes').innerHTML=MV.map(m=>`<button data-m="${m[0]}">${m[1]}</button>`).join('');
$$('#modes button').forEach(b=>b.onclick=()=>setMode(b.dataset.m));
function stopLive(){live=null;cancelAnimationFrame(jit);$('#live').classList.remove('on','cam')}
function setMode(id){
  mode=id;stopLive();idFront=null;feed=false;cap=LIVEFIRST.has(id)||seen.has(id);
  $$('#modes button').forEach(b=>{const on=b.dataset.m===id;b.classList.toggle('on',on);
    if(on)$('#modes').scrollTo({left:b.offsetLeft-$('#modes').clientWidth/2+b.offsetWidth/2,behavior:'smooth'})});
  closePanels();uiMode();
}
function uiMode(){
  const vf=$('#vf'),sc=mode==='scan',m=MI[mode],hist=(mode==='qr'||mode==='count');
  vf.classList.toggle('cap',cap);vf.classList.toggle('scanm',sc);vf.classList.toggle('tr',mode==='translate'&&cap);
  vf.classList.toggle('book',mode==='book');vf.classList.toggle('qrm',mode==='qr');vf.classList.toggle('ocr',mode==='ocr'&&cap);
  vf.classList.toggle('empty',cap&&!live&&(sc||mode==='translate'));
  vf.classList.toggle('lbl',cap&&!sc&&!live&&mode!=='translate'&&mode!=='qr');
  $('#intro').classList.toggle('on',!cap);
  $('#clabel').innerHTML=ico(m[2])+'<span>'+m[1]+'</span>';
  $('#seg2').style.display=(mode==='restore'&&cap)?'flex':'none';
  $('#shutter').style.visibility=(cap&&!hist)?'':'hidden';$('.rg').style.visibility=cap?'':'hidden';
  $('#pickFile').hidden=hist;$('#hist').hidden=!hist;
  $('#bFil').hidden=!(sc);$('#bHelp').hidden=['scan','translate','restore','ocr','qr'].includes(mode);
  $('#bRes').hidden=(mode==='ocr'||mode==='qr');
  $('#hintTxt').textContent=m[1];
  if(!cap)renderIntro();syncCam();
}
function renderIntro(){
  const m=MI[mode],i=M.indexOf(m);
  $('#intro').classList.toggle('feedi',FEEDI.has(mode));
  $('#introTop').innerHTML=FEEDI.has(mode)?`<div class="big">${ico(m[2])}</div>`:
    mode==='restore'?`<div class="ill"><div class="ba"><b>আগে</b><b>পরে</b></div></div>`:`<div class="ill" style="background:radial-gradient(circle at 50% 42%,hsl(${(i*47)%360} 42% 27%),#07080F 78%)"><div class="paper"><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="badge2">${ico(m[2])}</div></div>`;
  $('#introT').textContent=m[3];$('#introD').textContent=m[4];
  const x=$('#introX');x.style.display=(mode==='id'||mode==='restore')?'flex':'none';
  x.innerHTML=mode==='restore'?'<label class="chk"><input type="checkbox" id="noask"> আর জিজ্ঞেস করবেন না</label>':mode==='id'?['এনআইডি','জন্মনিবন্ধন','ড্রাইভিং লাইসেন্স','পাসপোর্ট','ব্যাংক কার্ড'].map((t,k)=>`<button class="${k===1?'on':''}">${t}</button>`).join(''):'';
  x.querySelectorAll('button').forEach(b=>b.onclick=()=>x.querySelectorAll('button').forEach(o=>o.classList.toggle('on',o===b)));
  const g=$('#introGo');g.className='cta';
  g.innerHTML=(mode==='id'?'এখনই বানান':mode==='restore'?'ঠিক করুন':'ক্যাপচার');
  $('#introSample').style.display=m[5]?'':'none';$('#introSample').textContent=mode==='restore'?'নমুনা দেখুন':'নমুনা দিয়ে চেষ্টা করুন';
}
$('#introGo').onclick=()=>{const na=$('#noask');if(mode!=='restore'||(na&&na.checked))seen.add(mode);cap=true;uiMode()};
$('#introSample').onclick=()=>{seen.add(mode);cap=true;uiMode();startSample()};
$('#allF').onclick=()=>sheet(`<h3>সব ফিচার<span class="sp"></span><button class="ib" id="sx"><span data-i="x"></span></button></h3><div class="fg">${MV.map(m=>`<button data-m="${m[0]}"><span data-i="${m[2]}"></span>${m[1]}</button>`).join('')}</div>`,
  s=>{s.querySelector('#sx').onclick=closeSheet;s.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{closeSheet();setMode(b.dataset.m)})});
$$('[data-mode]').forEach(b=>b.onclick=()=>{openCam(true);setMode(b.dataset.mode)});
function helpSheet(){const m=MI[mode];sheet(`<h3>${m[3]||m[1]}<span class="sp"></span><button class="ib" id="sx"><span data-i="x"></span></button></h3><p class="n">${m[4]}</p>${m[5]?'':'<p class="n">এই মোডের রূপান্তর এই প্রোটোটাইপে নেই; ছবি তোলা ও এডিটিং চলবে।</p>'}<button class="cta" id="ok">বুঝেছি</button>`,s=>{s.querySelector('#sx').onclick=s.querySelector('#ok').onclick=closeSheet})}
$('#bHelp').onclick=helpSheet;

/* ---------- camera screen ---------- */
function openCam(fresh){camFail=false;if(fresh||!cur)cur=null;setMode('scan');show('s-cam')}
['#heroScan','#navScan'].forEach(s=>$(s).onclick=()=>openCam(true));
$('#camClose').onclick=()=>{stopLive();if(cur&&cur.pages.length&&cur.adding){cur.adding=false;openEditor()}else{cur=null;show('s-main')}};
function syncCam(){
  $('#bFlash').classList.toggle('on',S.flash);
  $$('#seg button').forEach(b=>b.classList.toggle('on',(b.dataset.b==='1')===S.batch));
  $('#grid3').classList.toggle('on',S.grid);$('#lvl').classList.toggle('on',S.level);
  $('#vf').classList.toggle('land',S.orient==='land');$('#live').classList.toggle('noq',!S.autoCrop);
  const n=cur?cur.pages.length:0;$('#done').classList.toggle('on',n>0&&S.batch&&mode==='scan');$('#doneN').textContent=bn(n);
  $('#resBadge').textContent=S.mp>=5?'HD':'SD';
  $('#bFil').classList.toggle('on',S.defFilter&&S.defFilter!=='auto');
}
$('#bFlash').onclick=()=>{S.flash=!S.flash;saveS();syncCam();toast(S.flash?'ফ্ল্যাশ চালু':'ফ্ল্যাশ বন্ধ')};
$$('#seg button').forEach(b=>b.onclick=()=>{S.batch=b.dataset.b==='1';saveS();syncCam();toast(S.batch?'ব্যাচ: পরপর অনেক পাতা তুলুন':'একক মোড')});
$('#done').onclick=()=>{stopLive();cur.adding=false;openEditor()};
$('#pickImg').onclick=()=>$('#fPick').click();
$('#pickFile').onclick=()=>$('#fFile').click();
$('#shutter').onclick=()=>{if(live&&live.real)grabFrame();else if(live)capture(live);else $('#fCam').click()};
$('#trySample').onclick=()=>startSample();
$('#fCam').onchange=$('#fPick').onchange=e=>{const fl=[...e.target.files];e.target.value='';if(fl.length)fromFiles(fl)};
$('#fFile').onchange=e=>{const fl=[...e.target.files];e.target.value='';if(!fl.length)return;
  const im=fl.filter(f=>f.type!=='application/pdf'&&!/\.pdf$/i.test(f.name));
  if(im.length<fl.length)toast('PDF আমদানি অ্যাপ বানানোর সময় যুক্ত হবে');
  if(im.length)fromFiles(im)};
window.addEventListener('deviceorientation',e=>{if(S.level&&e.gamma!=null)$('#lvl').style.transform=`rotate(${Math.max(-30,Math.min(30,e.gamma))}deg)`});
$('#live').addEventListener('click',closePanels);$('#hint').addEventListener('click',e=>{if(e.target.id!=='trySample')closePanels()});

async function startSample(){
  await fonts();feed=true;closePanels();
  const vf=$('#vf'),asp=(vf.clientWidth/vf.clientHeight)||.62,n=(cur?cur.pages.length:0)+(idFront?1:0);
  const [ph,flat,q,name]=makeSample(n%2,asp);
  const me=live={photo:ph,flat,quad:q,name};
  $('#liveImg').src=ph.toDataURL('image/jpeg',.82);$('#live').classList.remove('cam');$('#live').classList.add('on');
  uiMode();liveLoop();
}
function liveLoop(){cancelAnimationFrame(jit);if(!live)return;const t=Date.now()/1000;
  $('#liveQ').setAttribute('points',live.quad.map(([x,y],i)=>`${(x+Math.sin(t*2.1+i)*.3).toFixed(2)},${(y+Math.cos(t*1.7+i*2)*.3).toFixed(2)}`).join(' '));
  jit=requestAnimationFrame(liveLoop)}
function click(){if(!S.sound)return;try{const a=new (window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator(),g=a.createGain();
  o.type='square';o.frequency.value=1500;g.gain.setValueAtTime(.08,a.currentTime);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+.07);o.connect(g);g.connect(a.destination);o.start();o.stop(a.currentTime+.08)}catch(e){}}
let WORK=0;
function workMax(){ /* biggest side we process, picked so the heaviest filter stays well inside the 2-3 s window on this device */
  if(WORK)return WORK;const c=document.createElement('canvas');c.width=640;c.height=480;const x=c.getContext('2d');x.fillStyle='#ddd';x.fillRect(0,0,640,480);x.fillStyle='#222';for(let i=0;i<60;i++)x.fillRect(i*10,i*7,8,3);
  const t0=performance.now();apply('magicpro',c,blurred(c));const ms=Math.max(1,performance.now()-t0);
  const px=307200/ms*420;WORK=Math.round(Math.max(760,Math.min(1600,Math.sqrt(px*1.33))));return WORK}
const LANGS=['বাংলা','English','हिन्दी','العربية','中文'];let li=0;
$('#langTo').onclick=()=>{li=(li+1)%LANGS.length;$('#langTo').textContent=LANGS[li]+' ▾'};
$('#langFrom').onclick=()=>toast('ভাষা নিজে থেকেই শনাক্ত হয়');

/* ---------- panels over the feed: settings, resolution, default filter ---------- */
const PN=['pSet','pRes','pFil'];
function closePanels(){PN.forEach(id=>$('#'+id).classList.remove('on'))}
function openPanel(id){const was=$('#'+id).classList.contains('on');closePanels();if(!was){$('#'+id).classList.add('on');({pSet:renderSet,pRes:renderRes,pFil:renderFil})[id]()}}
$('#bMore').onclick=()=>openPanel('pSet');$('#bRes').onclick=()=>openPanel('pRes');$('#bFil').onclick=()=>openPanel('pFil');
const ST=v=>v?'চালু':'বন্ধ';
const srow=(k,t)=>`<div class="sr"><div><b>${t}</b><small>${ST(S[k])}</small></div><button class="sw ${S[k]?'on':''}" data-k="${k}" role="switch" aria-checked="${!!S[k]}" aria-label="${t}"></button></div>`;
function wireSw(root,after){root.querySelectorAll('.sw').forEach(b=>b.onclick=()=>{const k=b.dataset.k;S[k]=!S[k];saveS();syncCam();
  b.classList.toggle('on',S[k]);b.setAttribute('aria-checked',S[k]);const sm=b.parentElement.querySelector('small');if(sm&&sm.dataset.st!=='x')sm.textContent=ST(S[k]);
  if(k==='autoCrop')toast('অটো ক্রপ: '+ST(S[k]));after&&after()})}
function renderSet(){
  const p=$('#pSet'),O={auto:'অটো',port:'পোর্ট্রেট',land:'ল্যান্ডস্কেপ'};
  p.innerHTML=`<h4><span data-i="gear"></span>সেটিংস<span class="sp"></span><button class="ib" id="pClose" aria-label="বন্ধ"><span data-i="x"></span></button></h4>
   <div class="sr"><div><b>ওরিয়েন্টেশন</b><small id="oLbl" data-st="x">${O[S.orient]}</small></div><div class="chips">
     <button data-o="auto" class="${S.orient==='auto'?'on':''}" aria-label="অটো"><span data-i="rotate"></span></button>
     <button data-o="port" class="${S.orient==='port'?'on':''}" aria-label="পোর্ট্রেট"><span data-i="doc"></span></button>
     <button data-o="land" class="${S.orient==='land'?'on':''}" aria-label="ল্যান্ডস্কেপ"><span data-i="image"></span></button></div></div>
   ${srow('grid','গ্রিড')}${srow('sound','শব্দ')}${srow('level','স্পিরিট লেভেল')}${srow('autoCrop','অটো ক্রপ')}
   <button class="morel" id="more">আরও সেটিংস</button>`;
  paint(p);wireSw(p);p.querySelector('#pClose').onclick=closePanels;
  p.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{S.orient=b.dataset.o;saveS();syncCam();p.querySelector('#oLbl').textContent=O[S.orient];p.querySelectorAll('[data-o]').forEach(x=>x.classList.toggle('on',x===b))});
  p.querySelector('#more').onclick=()=>{closePanels();renderSetScreen();show('s-set')};
}
const SETS=[['adjBorders','অটো কিনারা শনাক্ত ও সোজা','পাতার কিনারা ধরে পাতা সোজা করা হয়। ছবি আপনি নিজে ক্যাপচার করেন।'],['adjAfter','প্রতি স্ক্যানের পরে ঠিক করুন','ব্যাচ স্ক্যানে প্রতি পাতার কিনারা মিলিয়ে নেওয়া যায়'],
 ['startCam','ক্যামেরা দিয়ে শুরু',''],['sysCam','সিস্টেম ক্যামেরা ব্যবহার','চালু থাকলে শুধু একক মোডে স্ক্যান করা যাবে (অ্যাপ বানানোর সময় কাজ করবে)'],
 ['fromGal','গ্যালারি থেকে আমদানি','একক মোডে স্ক্যান করলে এই সেটিংস প্রযোজ্য হবে (অ্যাপ বানানোর সময় কাজ করবে)'],['saveGal','স্ক্যানের পরে গ্যালারিতে সেভ','(অ্যাপ বানানোর সময় কাজ করবে)'],
 ['dFocus','ডাবল-ফোকাস','প্রতিবার ছবির আগে আবার ফোকাস করে, তাই ছবি তুলতে একটু বেশি সময় লাগতে পারে (অ্যাপ বানানোর সময় কাজ করবে)']];
function renderSetScreen(){const l=$('#setlist');
  l.innerHTML=SETS.map(([k,t,s])=>`<div class="opt"><div><b>${t}</b>${s?`<small>${s}</small>`:''}</div><button class="sw ${S[k]?'on':''}" data-k="${k}" role="switch" aria-checked="${!!S[k]}" aria-label="${t}"></button></div>`).join('');wireSw(l)}
$('#setBack').onclick=()=>show('s-cam');
const RES=[['13M','4160x3120',13],['13M','4096x3072',13],['12M','4032x3024',12],['10M','4160x2340',10],['9M','4096x2304',9],['8M','3840x2160',8],['8M','3264x2448',8],['8M','3200x2400',8],['6M','3264x1840',6],['6M','3200x1800',6],['5M','2560x1920',5],['4M','2560x1440',4],['3M','1920x1440',3],['2M','1920x1080',2],['2M','1600x1200',2],['1M','1280x960',1],['1M','1280x720',1]];
function renderRes(){
  const p=$('#pRes'),fast=[RES[6],RES[8],RES[10],RES[2]],pick=r=>{S.res=r[1];S.mp=r[2];saveS();syncCam();closePanels();toast('রেজোলিউশন: '+r[0]+' ('+r[1].replace('x','×')+')')};
  p.innerHTML=`<div class="rchips">${fast.map(r=>`<button data-r="${r[1]}" class="${S.res===r[1]?'on':''}"><b>${r[0]}</b>${r[1].replace('x','×')}</button>`).join('')}</div>
   <button class="rtog" id="rtog">সব মোড দেখুন ⌄</button>
   <div class="rl" id="rl" hidden>${RES.map(r=>`<button data-r="${r[1]}" class="${S.res===r[1]?'on':''}">${r[0]} (${r[1].replace('x','×')})</button>`).join('')}</div>`;
  p.querySelector('#rtog').onclick=()=>{const l=p.querySelector('#rl');l.hidden=!l.hidden;p.querySelector('#rtog').textContent=l.hidden?'সব মোড দেখুন ⌄':'লুকান ⌃'};
  p.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>pick(RES.find(r=>r[1]===b.dataset.r)));
}
function renderFil(){
  const p=$('#pFil'),FI={original:'f_orig',light:'f_light',auto:'f_enh',magicpro:'f_ai',nowm:'f_nowm',noshadow:'f_nosh',nohand:'f_nohand',bw:'f_bw',eco:'f_eco',gray:'f_gray',invert:'f_inv',bw2:'f_bw',sharp:'f_enh',vivid:'f_ai',sketch:'f_nohand',sepia:'f_eco'};
  p.innerHTML=`<div class="ftg">${FILTERS.map(f=>`<button data-f="${f[0]}" class="${S.defFilter===f[0]?'on':''}"><span class="t">${ico(FI[f[0]])}</span>${f[1]}</button>`).join('')}</div>`;
  p.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{S.defFilter=b.dataset.f;saveS();syncCam();p.querySelectorAll('[data-f]').forEach(x=>x.classList.toggle('on',x===b));toast('স্ক্যানের ফিল্টার: '+FILTERS.find(f=>f[0]===S.defFilter)[1])});
}


$('#hist').onclick=()=>toast('ইতিহাসে এখনো কিছু নেই');
$('#torch').onclick=async()=>{S.flash=!S.flash;saveS();syncCam();if(!(await applyTorch()))toast(L('এই ক্যামেরায় টর্চ নেই|This camera has no torch'))};
$('#bFlash').addEventListener('click',()=>setTimeout(applyTorch,0));
document.addEventListener('visibilitychange',()=>{if(document.hidden)camStop();else camSync()});
$('#tip').onclick=()=>helpSheet();
$$('#seg2 button').forEach(b=>b.onclick=()=>$$('#seg2 button').forEach(o=>o.classList.toggle('on',o===b)));
/* ---------- sample photo of a page on a desk ---------- */
const SBODY=['স্ক্যান করার পর কাগজের রং সাদা হয়ে যায়','এবং লেখা পরিষ্কার ও গাঢ় দেখায়।','ছায়া ও অসমান আলো নিজে থেকেই ঠিক হয়।','প্রতিটি পাতায় আলাদা ফিল্টার বেছে নেওয়া যায়।'];
function makeSample(v,asp){asp=asp||.75;
  const W=720,H=980,paper=document.createElement('canvas');paper.width=W;paper.height=H;
  const c=paper.getContext('2d');c.fillStyle='#E9E4D4';c.fillRect(0,0,W,H);
  const t=(v?['চালান নং ২০২৬/০৪৮','তারিখ: ০২ ডিসেম্বর ২০২৬']:['নমুনা ডকুমেন্ট','তারিখ: ০২ ডিসেম্বর ২০২৬']).map(tr);
  c.fillStyle='#2b2b33';c.font="700 44px 'Hind Siliguri',sans-serif";c.fillText(t[0],56,96);
  c.font="500 24px 'Hind Siliguri',sans-serif";c.fillText(t[1],56,140);c.fillRect(56,160,W-112,3);
  const body=SBODY.map(tr);
  c.font="400 26px 'Hind Siliguri',sans-serif";body.forEach((s,i)=>c.fillText(s,56,224+i*44));
  c.fillStyle='#2b44c7';c.font="500 28px 'Hind Siliguri',sans-serif";c.fillText(tr('হাতে লেখা নোট: যাচাই করা হয়েছে'),56,430); // "handwriting" for the filter
  for(let i=0;i<8;i++){c.fillStyle='#6b6b73';c.fillRect(56,470+i*32,(W-112)*(i%4===3?.6:1-(i%3)*.04),8)}
  c.strokeStyle='#44444c';c.lineWidth=2;c.strokeRect(56,760,W-112,150);
  for(let i=1;i<3;i++){c.beginPath();c.moveTo(56,760+i*50);c.lineTo(W-56,760+i*50);c.stroke()}
  c.beginPath();c.moveTo(W/2,760);c.lineTo(W/2,910);c.stroke();
  c.fillStyle='#2b2b33';c.font="500 22px 'Hind Siliguri',sans-serif";c.fillText(tr('পরিমাণ'),72,795);c.fillText('৳ 12,500'.replace(/12,500/,S.lang==='en'?'12,500':'১২,৫০০'),W/2+16,795);c.fillText(tr('অবস্থা'),72,845);c.fillText(tr('পরিশোধিত'),W/2+16,845);
  let g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'rgba(0,0,0,.02)');g.addColorStop(1,'rgba(40,30,10,.45)');c.fillStyle=g;c.fillRect(0,0,W,H);
  g=c.createRadialGradient(W*.15,H*.1,10,W*.15,H*.1,W*.9);g.addColorStop(0,'rgba(255,255,255,.18)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,W,H);
  c.fillStyle='rgba(20,15,0,.28)';c.beginPath();c.moveTo(W,0);c.lineTo(W,H*.55);c.lineTo(W*.45,0);c.fill();
  const PW=900,PH=Math.round(Math.min(1700,Math.max(1000,PW/asp))),ph=document.createElement('canvas');ph.width=PW;ph.height=PH;const p=ph.getContext('2d');
  const d=p.createLinearGradient(0,0,PW,PH);d.addColorStop(0,'#3a2a1d');d.addColorStop(1,'#1d140d');p.fillStyle=d;p.fillRect(0,0,PW,PH);
  for(let i=0;i<40;i++){p.fillStyle=`rgba(255,255,255,${.012+Math.random()*.02})`;p.fillRect(0,Math.random()*PH,PW,1.5)}
  const s=Math.min(PW*.84/W,PH*.82/H),ang=(v?4:-5)*Math.PI/180,cx=PW/2,cy=PH/2;
  p.save();p.translate(cx,cy);p.rotate(ang);p.shadowColor='rgba(0,0,0,.6)';p.shadowBlur=40;p.shadowOffsetY=14;p.drawImage(paper,-W*s/2,-H*s/2,W*s,H*s);p.restore();
  const cr=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>{const x=a*W*s/2,y=b*H*s/2;return[(cx+x*Math.cos(ang)-y*Math.sin(ang))/PW*100,(cy+x*Math.sin(ang)+y*Math.cos(ang))/PH*100]});
  return[ph,paper,cr,v?'চালান':'নমুনা'];
}

/* ---------- capture -> pages ---------- */
function mkPage(src,photo){const p={src,photo,filter:S.defFilter||'auto',over:[],cache:{},undo:null};prep(p);return p}
function stampTime(c){const k=document.createElement('canvas');k.width=c.width;k.height=c.height;const x=k.getContext('2d');x.drawImage(c,0,0);
  const t=new Date().toLocaleString(LOC(),{dateStyle:'medium',timeStyle:'short'}),fs=Math.round(c.width/22);
  x.font=`600 ${fs}px 'Hind Siliguri',sans-serif`;x.fillStyle='rgba(0,0,0,.55)';const w=x.measureText(t).width;x.fillRect(fs*.5,c.height-fs*2,w+fs,fs*1.5);
  x.fillStyle='#FFD25E';x.fillText(t,fs,c.height-fs*.9);return k}
function splitBook(c){return[0,1].map(i=>{const k=document.createElement('canvas');k.width=Math.floor(c.width/2);k.height=c.height;k.getContext('2d').drawImage(c,i*k.width,0,k.width,c.height,0,0,k.width,c.height);return k})}
function composeId(a,b){const W=1000,H=1414,k=document.createElement('canvas');k.width=W;k.height=H;const x=k.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,W,H);
  [a,b].forEach((im,i)=>{const w=720,h=Math.min(560,w*im.height/im.width),ww=h*im.width/im.height;x.drawImage(im,(W-ww)/2,110+i*640,ww,h);x.strokeStyle='#ccc';x.strokeRect((W-ww)/2,110+i*640,ww,h)});return k}

function capture(src,opt){
  opt=opt||{};const T0=performance.now();
  if(!opt.silent){click();if(S.flash){const f=$('#flashEl');f.classList.remove('go');void f.offsetWidth;f.classList.add('go')}}
  stopLive();
  if(src.real&&S.autoCrop&&!src.flat){try{const q=detectQuad(src.photo);if(q){src.quad=q.map(p=>[p[0]/src.photo.width*100,p[1]/src.photo.height*100]);src.flat=warp(src.photo,q)}}catch(e){}}
  let flat=S.autoCrop?(src.flat||src.photo):src.photo;
  if(mode==='id'){ if(!idFront){idFront=flat;toast('সামনের পাশ নেওয়া হয়েছে। এবার পেছনের পাশ তুলুন');
      stopLive();uiMode();if(feed)startSample();return}
    flat=composeId(idFront,flat);idFront=null}
  if(mode==='timestamp')flat=stampTime(flat);
  const adding=cur&&cur.pages.length;
  if(!cur)cur={name:(NAMEP[mode]||'Scan')+'_'+ymd(),pages:[],idx:0,adding:false,mode};
  const pgs=mode==='book'?splitBook(flat).map(c=>mkPage(c,c)):[mkPage(flat,src.photo)];
  if(mode==='whiteboard')pgs.forEach(p=>p.filter='noshadow');if(mode==='slides')pgs.forEach(p=>p.filter='magic');if(mode==='exam')pgs.forEach(p=>p.filter='nohand');if(mode==='receipt'||mode==='land'||mode==='cert')pgs.forEach(p=>p.filter='auto');
  if(opt.silent){cur.pages.push(...pgs);cur.idx=cur.pages.length-1;syncCam();return}
  if(mode==='scan'&&S.batch&&!opt.edit){cur.pages.push(...pgs);cur.idx=cur.pages.length-1;syncCam();toast('পাতা '+bn(cur.pages.length)+' যোগ হয়েছে');
    uiMode();if(feed)startSample();return}
  cur.pages.push(...pgs);cur.idx=cur.pages.length-pgs.length;cur.adding=false;syncCam();
  if(S.adjBorders){
    $('#procImg').src=src.photo.toDataURL('image/jpeg',.7);$('#quad').setAttribute('points',src.quad.map(a=>a.join(',')).join(' '));
    const st=$('#status');st.innerHTML='কিনারা খুঁজছি…<i></i>';show('s-proc');
    setTimeout(()=>st.innerHTML='পাতা সোজা করছি…<i></i>',700);setTimeout(()=>st.innerHTML='অটো এনহ্যান্স হচ্ছে…<i></i>',1450);
    setTimeout(()=>{try{pgs.forEach(p=>pageCanvas(p))}catch(e){}},80);           /* heavy work happens while the animation plays */
    setTimeout(()=>openEditor(true),Math.max(2000-(performance.now()-T0),0));
  }else openEditor(true);
}

/* ---------- filters (pure canvas, on-device) ---------- */
function maxf(a,w,h,r){const t=new Uint8Array(a.length),o=new Uint8Array(a.length);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){let m=0;for(let k=Math.max(0,x-r);k<=Math.min(w-1,x+r);k++){const v=a[y*w+k];if(v>m)m=v}t[y*w+x]=m}
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){let m=0;for(let k=Math.max(0,y-r);k<=Math.min(h-1,y+r);k++){const v=t[k*w+x];if(v>m)m=v}o[y*w+x]=m}return o}
function boxf(a,w,h,r){const t=new Uint8Array(a.length),o=new Uint8Array(a.length);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){let s=0,c=0;for(let k=Math.max(0,x-r);k<=Math.min(w-1,x+r);k++){s+=a[y*w+k];c++}t[y*w+x]=s/c}
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){let s=0,c=0;for(let k=Math.max(0,y-r);k<=Math.min(h-1,y+r);k++){s+=t[k*w+x];c++}o[y*w+x]=s/c}return o}
function blurred(s){ /* estimate of the clean paper colour at every pixel (brightest nearby area, smoothed) */
  const w=s.width,h=s.height,L=Math.max(w,h),G=Math.max(24,Math.min(90,Math.round(L/16))),gw=Math.max(4,Math.round(w*G/L)),gh=Math.max(4,Math.round(h*G/L));
  const t=document.createElement('canvas');t.width=gw;t.height=gh;const x=t.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(s,0,0,gw,gh);
  const id=x.getImageData(0,0,gw,gh),d=id.data,r=Math.max(1,Math.round(G/30));
  for(let ch=0;ch<3;ch++){let a=new Uint8Array(gw*gh);for(let i=0;i<a.length;i++)a[i]=d[i*4+ch];a=boxf(boxf(maxf(a,gw,gh,r),gw,gh,1),gw,gh,1);for(let i=0;i<a.length;i++)d[i*4+ch]=a[i]}
  x.putImageData(id,0,0);
  const b=document.createElement('canvas');b.width=w;b.height=h;const y=b.getContext('2d');y.imageSmoothingQuality='high';y.drawImage(t,0,0,w,h);
  return y.getImageData(0,0,w,h).data}
function prep(p){p.bg=blurred(p.src);p.cache={}}
const cl=v=>v<0?0:v>255?255:v;
const FILTERS=[['original','অরিজিনাল'],['light','উজ্জ্বল'],['auto','এনহ্যান্স'],['magicpro','ম্যাজিক প্রো',1],['nowm','নো ওয়াটারমার্ক',1],['noshadow','নো শ্যাডো'],['nohand','নো হ্যান্ডরাইটিং',1],['bw','সাদাকালো'],['eco','ইকো'],['gray','গ্রেস্কেল'],['invert','ইনভার্ট'],['bw2',L('সাদাকালো ২|B&W 2')],['sharp',L('শার্প|Sharp')],['vivid',L('ভিভিড|Vivid')],['sketch',L('স্কেচ|Sketch')],['sepia',L('সেপিয়া|Sepia')]];
const NORM=new Set(['auto','magic','magicpro','nowm','noshadow','nohand','bw','bw2','gray','eco','sharp','sketch','sepia']);
function boxGray(g,w,h,r){const t=new Float32Array(g.length),o=new Float32Array(g.length);
  for(let y=0;y<h;y++){let s=0,c=0;const row=y*w;for(let x=0;x<=Math.min(r,w-1);x++){s+=g[row+x];c++}
    for(let x=0;x<w;x++){t[row+x]=s/c;const a=x+r+1,b=x-r;if(a<w){s+=g[row+a];c++}if(b>=0){s-=g[row+b];c--}}}
  for(let x=0;x<w;x++){let s=0,c=0;for(let y=0;y<=Math.min(r,h-1);y++){s+=t[y*w+x];c++}
    for(let y=0;y<h;y++){o[y*w+x]=s/c;const a=y+r+1,b=y-r;if(a<h){s+=t[a*w+x];c++}if(b>=0){s-=t[b*w+x];c--}}}return o}
function apply(name,src,bg){
  if(name==='magic')name='magicpro';
  const w=src.width,h=src.height,out=document.createElement('canvas');out.width=w;out.height=h;
  const x=out.getContext('2d'),im=x.createImageData(w,h),s=src.getContext('2d').getImageData(0,0,w,h).data,d=im.data,nm=NORM.has(name),N=w*h;
  const mask=name==='nohand'?new Uint8Array(N):null,gr=name==='sketch'?new Float32Array(N):null;
  for(let i=0;i<s.length;i+=4){
    let r=s[i],g=s[i+1],b=s[i+2];
    if(nm){r=cl(r/Math.max(bg[i],30)*250);g=cl(g/Math.max(bg[i+1],30)*250);b=cl(b/Math.max(bg[i+2],30)*250)}
    const L=.299*r+.587*g+.114*b;
    switch(name){
      case'auto':{const f=1.1;r=cl((r-128)*f+128+4);g=cl((g-128)*f+128+4);b=cl((b-128)*f+128+4);break}
      case'light':r=cl(r*1.2+26);g=cl(g*1.2+26);b=cl(b*1.2+26);break;
      case'magicpro':{const f=1.28,sat=1.45;r=cl((L+(r-L)*sat-128)*f+128+8);g=cl((L+(g-L)*sat-128)*f+128+8);b=cl((L+(b-L)*sat-128)*f+128+8);break}
      case'nowm':{ /* faint grey/light marks become paper; real ink stays */
        if(L>172){const t=Math.min(1,(L-172)/22);r+=(255-r)*t;g+=(255-g)*t;b+=(255-b)*t}
        r=cl((r-30)*1.14);g=cl((g-30)*1.14);b=cl((b-30)*1.14);break}
      case'noshadow':{ /* paper pure white, ink pushed darker */
        r=cl((r-45)*1.42);g=cl((g-45)*1.42);b=cl((b-45)*1.42);break}
      case'nohand':{ /* strongly coloured pen strokes are marked, removed in the second pass */
        const mx=Math.max(r,g,b),mn=Math.min(r,g,b);if(mx-mn>42&&L<228)mask[i>>2]=1;r=cl((r-45)*1.42);g=cl((g-45)*1.42);b=cl((b-45)*1.42);break}
      case'bw':{const t=Math.min(1,Math.max(0,(L-135)/60));r=g=b=t*t*(3-2*t)*255;break}
      case'bw2':{const t=Math.min(1,Math.max(0,(L-70)/140));r=g=b=Math.pow(t,1.6)*255;break}
      case'gray':r=g=b=cl((L-128)*1.12+128+6);break;
      case'eco':r=g=b=cl(115+L*.52);break;
      case'invert':r=255-r;g=255-g;b=255-b;break;
      case'vivid':{const l=.299*r+.587*g+.114*b,sat=1.55,f=1.16;r=cl((l+(r-l)*sat-128)*f+128+6);g=cl((l+(g-l)*sat-128)*f+128+6);b=cl((l+(b-l)*sat-128)*f+128+6);break}
      case'sepia':{const l=cl((L-128)*1.12+128+2);r=cl(l*1.0+4);g=cl(l*.86);b=cl(l*.64);break}
      case'sketch':gr[i>>2]=L;break}
    d[i]=r;d[i+1]=g;d[i+2]=b;d[i+3]=255;
  }
  if(name==='nohand'){ /* grow the mask by one pixel so anti-aliased pen edges vanish too, then paint paper over it */
    const m2=new Uint8Array(N);for(let y=0;y<h;y++)for(let xx=0;xx<w;xx++){const p=y*w+xx;if(mask[p]||(xx>0&&mask[p-1])||(xx<w-1&&mask[p+1])||(y>0&&mask[p-w])||(y<h-1&&mask[p+w]))m2[p]=1}
    for(let p=0;p<N;p++)if(m2[p]){const o=p*4;d[o]=d[o+1]=d[o+2]=255}}
  if(name==='sketch'){const bl=boxGray(gr,w,h,3);for(let p=0;p<N;p++){const v=cl(255*Math.pow(Math.min(1,gr[p]/Math.max(bl[p],1)),2.0)),o=p*4;d[o]=d[o+1]=d[o+2]=v}}
  if(name==='magicpro'||name==='sharp'){ /* sharpen */
    const a=name==='sharp'?.22:.15,k=1+4*a,c=new Uint8ClampedArray(d);for(let y=1;y<h-1;y++)for(let xx=1;xx<w-1;xx++){const o=(y*w+xx)*4;
      for(let q=0;q<3;q++)d[o+q]=cl(c[o+q]*k-(c[o-4+q]+c[o+4+q]+c[o-w*4+q]+c[o+w*4+q])*a)}}
  x.putImageData(im,0,0);return out;
}
function pageCanvas(p,orig){
  const f=orig?'original':p.filter;let r=p.cache[f];if(!r){r=apply(f,p.src,p.bg);p.cache[f]=r}
  const o=document.createElement('canvas');o.width=r.width;o.height=r.height;const x=o.getContext('2d');x.drawImage(r,0,0);
  p.over.forEach(s=>{const w=s.w*o.width,h=w*s.c.height/s.c.width;x.drawImage(s.c,s.cx*o.width-w/2,s.cy*o.height-h/2,w,h)});return o}

/* ---------- editor ---------- */
const pg=()=>cur.pages[cur.idx];
const TOOLS=[['retake','camera','আবার তুলুন'],['rot','rotate','ঘোরান'],['crop','crop','ক্রপ'],['ocr','text','টেক্সট এক্সট্র্যাক্ট'],['sign','sign','সাইন'],['erase','erase','মুছুন'],['pages','pages','পাতা']];
$('#tl').innerHTML=TOOLS.map(t=>`<button data-t="${t[0]}"><span data-i="${t[1]}"></span>${t[2]}</button>`).join('');paint($('#tl'));
async function openEditor(first){
  show('s-res');$('#docName').value=tr(cur.name);await fonts();
  await draw(true);
  if(first){const m=MI[cur.mode||mode];const p=$('#pill');
    const tx=['ocr','toword','translate'].includes(cur.mode||mode);p.textContent=(m&&!m[5]&&!tx)?`${m[1]}: এক্সপোর্ট ব্যাকএন্ড যুক্ত হলে চালু হবে`:'অটো এনহ্যান্স হয়েছে';
    p.classList.remove('off');setTimeout(()=>p.classList.add('off'),2600);
    if(tx)setTimeout(ocrSheet,500);if(mode==='sign')setTimeout(signSheet,500);if(mode==='erase')setTimeout(startErase,400)}
}
async function draw(rebuild){
  const busy=$('#busy'),o=$('#out'),hit=!!pg().cache[pg().filter];if(!hit){busy.classList.add('on');o.classList.add('dim');await sleep(40)}
  const c=pageCanvas(pg());o.width=c.width;o.height=c.height;o.getContext('2d').drawImage(c,0,0);
  busy.classList.remove('on');o.classList.remove('dim');chrome();if(rebuild!==false)buildStrip();
}
function chrome(){const n=cur.pages.length;$('#pNum').textContent=bn(cur.idx+1)+'/'+bn(n);
  $('#pPrev').disabled=cur.idx===0;$('#pNext').disabled=cur.idx===n-1;$('#trash').style.display='grid'}
function buildStrip(){
  const p=pg(),s=$('#strip');s.innerHTML='';const sc=Math.min(1,150/p.src.height),t=document.createElement('canvas');
  t.width=Math.round(p.src.width*sc);t.height=Math.round(p.src.height*sc);t.getContext('2d').drawImage(p.src,0,0,t.width,t.height);const tb=blurred(t);
  FILTERS.forEach(([id,label,pro])=>{
    const b=document.createElement('button');b.className='f'+(id===p.filter?' on':'')+'';
    const c=apply(id,t,tb);b.append(c);b.insertAdjacentHTML('beforeend',`<span>${label}</span>`);
    b.onclick=()=>{p.filter=id;$$('.f').forEach(e=>e.classList.toggle('on',e===b));draw(false)};s.append(b)});
  const on=s.querySelector('.on');if(on)s.scrollTo({left:on.offsetLeft-s.clientWidth/2+30})
}
$('#pPrev').onclick=()=>{cur.idx--;draw()};$('#pNext').onclick=()=>{cur.idx++;draw()};
$('#trash').onclick=()=>{if(cur.pages.length===1){cur=null;openCam(true);toast('পাতা মুছে ফেলা হয়েছে');return}cur.pages.splice(cur.idx,1);cur.idx=Math.min(cur.idx,cur.pages.length-1);draw();toast('পাতা মুছে ফেলা হয়েছে')};
const cmp=$('#cmp');
cmp.addEventListener('pointerdown',e=>{e.preventDefault();const c=pageCanvas(pg(),true),o=$('#out');o.width=c.width;o.height=c.height;o.getContext('2d').drawImage(c,0,0)});
['pointerup','pointerleave','pointercancel'].forEach(e=>cmp.addEventListener(e,()=>{const c=pageCanvas(pg()),o=$('#out');o.width=c.width;o.height=c.height;o.getContext('2d').drawImage(c,0,0)}));
$('#resBack').onclick=()=>{if(cur.docId){cur=null;drawLists();show('s-main');return}cur.adding=true;openCam(false)};
$('#docName').oninput=e=>cur.name=e.target.value;
$('#addBtn').onclick=()=>{cur.adding=true;openCam(false);syncCam()};

$('#tl').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;({retake:retake,rot:rotate,crop:startCrop,ocr:ocrSheet,sign:signSheet,erase:startErase,pages:pagesSheet})[b.dataset.t]()});
function retake(){cur.pages.splice(cur.idx,1);cur.idx=Math.max(0,cur.idx-1);cur.adding=cur.pages.length>0;if(!cur.pages.length)cur=null;openCam(false)}
async function rotate(){const p=pg(),s=p.src,c=document.createElement('canvas');c.width=s.height;c.height=s.width;
  const x=c.getContext('2d');x.translate(0,c.height);x.rotate(-Math.PI/2);x.drawImage(s,0,0);p.src=c;p.over=[];prep(p);await draw()}
const TIPS=['প্রসেস করা ছবি আগের চেয়ে ঝাপসা মনে হলে ফোনের মেমরি পরিষ্কার করুন বা ফোন রিস্টার্ট দিন।','কাগজ সমতল আর আলো সমান হলে স্ক্যান সবচেয়ে ভালো হয়।','ছায়া থাকলে "নো শ্যাডো" ফিল্টার চেষ্টা করুন।'];let tipI=0,ocrT=null;
function showTip(){$('#tipTxt').textContent=TIPS[tipI%TIPS.length]}
function ocrClose(){ocrJob++;clearTimeout(ocrT);['#ocrov','#tips','#odlg'].forEach(s=>$(s).classList.remove('on'));$('#oclose').style.display='none'}
/* ---------- real text extraction (Tesseract.js, fetched from a CDN on first use) ---------- */
const TESS_URLS=['https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js','https://unpkg.com/tesseract.js@5.1.1/dist/tesseract.min.js'];
let tessLoad=null,ocrWorkers={},ocrLog=()=>{},ocrJob=0,oMode='ben+eng';
function loadScript(u){return new Promise((res,rej)=>{const e=document.createElement('script');e.src=u;e.onload=res;e.onerror=()=>{e.remove();rej(new Error('load'))};document.head.append(e)})}
function loadTess(){
  if(window.Tesseract)return Promise.resolve();
  if(!tessLoad)tessLoad=(async()=>{let err;for(const u of TESS_URLS){try{await loadScript(u);if(window.Tesseract)return}catch(e){err=e}}tessLoad=null;throw err||new Error('tess')})();
  return tessLoad}
async function tessWorker(langs){
  if(ocrWorkers[langs])return ocrWorkers[langs];
  await loadTess();
  const w=await Tesseract.createWorker(langs.split('+'),1,{logger:m=>ocrLog(m)});
  Object.keys(ocrWorkers).forEach(k=>{try{ocrWorkers[k].terminate()}catch(e){}delete ocrWorkers[k]});
  ocrWorkers[langs]=w;return w}
function ocrCanvas(p){ /* shadow-free grey page, enlarged a little: what the engine reads best */
  const g=apply('gray',p.src,p.bg),m=Math.max(g.width,g.height),k=m<2000?Math.min(2,2000/m):1;if(k<1.05)return g;
  const c=document.createElement('canvas');c.width=Math.round(g.width*k);c.height=Math.round(g.height*k);const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(g,0,0,c.width,c.height);return c}
async function extractText(p,langs){
  p.ocr=p.ocr||{};if(p.ocr[langs]!=null)return p.ocr[langs];
  const w=await tessWorker(langs),r=await w.recognize(ocrCanvas(p));
  const t=(r.data.text||'').replace(/[ \t]+\n/g,'\n').replace(/\n{3,}/g,'\n\n').trim();p.ocr[langs]=t;return t}
async function ocrSheet(){
  ocrClose();const my=++ocrJob;
  $('#ocrov').classList.add('on');$('#tips').classList.add('on');tipI=0;showTip();$('#ocrTxt').textContent=L('শনাক্ত হচ্ছে…|Detecting…');
  ocrLog=m=>{if(my!==ocrJob)return;const pc=bn(Math.round((m.progress||0)*100))+'%',st=m.status||'';
    $('#ocrTxt').textContent=/language|traineddata/i.test(st)?L('ভাষার ডেটা নামছে (প্রথমবার)|Downloading language data (first time)')+' '+pc:/recogniz/i.test(st)?L('লেখা পড়া হচ্ছে|Reading the text')+' '+pc:L('প্রস্তুত হচ্ছে…|Getting ready…')};
  try{
    const t=await extractText(pg(),oMode);if(my!==ocrJob)return;
    $('#ocrov').classList.remove('on');$('#tips').classList.remove('on');
    $('#oTxt').value=t;const ix=['ben','eng','ben+eng'].indexOf(oMode);$$('#oLg button').forEach((b,i)=>b.classList.toggle('on',i===ix));
    const np=$('#odlg .bt p');if(np)np.textContent=L('ছবি থেকে পড়া লেখা। ভুল থাকলে এখানেই ঠিক করে নিন।|Text read from the image. Fix any mistakes right here.');
    $('#odlg').classList.add('on');$('#oclose').style.display='grid';
    if(!t.trim())toast(L('কোনো লেখা পাওয়া যায়নি। কাগজ সোজা ও পরিষ্কার করে আবার তুলুন|No text found. Scan a straighter, clearer page'));
  }catch(e){if(my!==ocrJob)return;ocrClose();
    toast(navigator.onLine===false?L('ইন্টারনেট নেই। টেক্সট শনাক্তের জন্য (প্রথমবার) ইন্টারনেট লাগবে|You are offline. Text extraction needs internet the first time'):L('টেক্সট শনাক্ত করা যায়নি। ইন্টারনেট দেখে আবার চেষ্টা করুন|Could not extract text. Check the internet and try again'))}}
$('#ocrCancel').onclick=$('#oclose').onclick=ocrClose;
$('#tipNext').onclick=()=>{tipI++;showTip()};
$('#oCopy').onclick=async()=>{const t=$('#oTxt');try{await navigator.clipboard.writeText(t.value)}catch(e){t.select();try{document.execCommand('copy')}catch(_){}}toast('কপি হয়েছে')};
$('#oShare').onclick=async()=>{try{if(navigator.share){await navigator.share({text:$('#oTxt').value})}else toast('শেয়ার ফোনের অ্যাপে কাজ করবে')}catch(e){}};

/* crop */
let crop=null;
function startCrop(){
  const o=$('#out'),box=$('#cbox'),r=o.getBoundingClientRect(),b=box.getBoundingClientRect();
  crop={x0:.04,y0:.04,x1:.96,y1:.96,L:r.left-b.left,T:r.top-b.top,W:r.width,H:r.height};
  const el=document.createElement('div');el.className='cropbox';el.id='cropEl';
  ['nw','ne','sw','se'].forEach(k=>{const h=document.createElement('b');h.dataset.k=k;el.append(h)});box.append(el);place();$('#cropbar').classList.add('on');
  let drag=null;
  el.onpointerdown=e=>{e.preventDefault();el.setPointerCapture(e.pointerId);drag={k:e.target.dataset.k||'mv',x:e.clientX,y:e.clientY,c:{...crop}}};
  el.onpointermove=e=>{if(!drag)return;const dx=(e.clientX-drag.x)/crop.W,dy=(e.clientY-drag.y)/crop.H,c=drag.c,k=drag.k;
    if(k==='mv'){const w=c.x1-c.x0,h=c.y1-c.y0;crop.x0=Math.min(1-w,Math.max(0,c.x0+dx));crop.y0=Math.min(1-h,Math.max(0,c.y0+dy));crop.x1=crop.x0+w;crop.y1=crop.y0+h}
    else{if(k.includes('w'))crop.x0=Math.min(c.x1-.1,Math.max(0,c.x0+dx));if(k.includes('e'))crop.x1=Math.max(c.x0+.1,Math.min(1,c.x1+dx));
      if(k[0]==='n')crop.y0=Math.min(c.y1-.1,Math.max(0,c.y0+dy));if(k[0]==='s')crop.y1=Math.max(c.y0+.1,Math.min(1,c.y1+dy))}place()};
  el.onpointerup=el.onpointercancel=()=>drag=null;
}
function place(){const e=$('#cropEl');if(!e)return;Object.assign(e.style,{left:crop.L+crop.x0*crop.W+'px',top:crop.T+crop.y0*crop.H+'px',width:(crop.x1-crop.x0)*crop.W+'px',height:(crop.y1-crop.y0)*crop.H+'px'});
  const pos={nw:[0,0],ne:[1,0],sw:[0,1],se:[1,1]};e.querySelectorAll('b').forEach(h=>{const[a,c]=pos[h.dataset.k];h.style.left=`calc(${a*100}% - 13px)`;h.style.top=`calc(${c*100}% - 13px)`})}
function endCrop(){const e=$('#cropEl');e&&e.remove();$('#cropbar').classList.remove('on');crop=null}
$('#cropNo').onclick=endCrop;
$('#cropOk').onclick=async()=>{const p=pg(),s=p.src,c=crop,w=Math.round((c.x1-c.x0)*s.width),h=Math.round((c.y1-c.y0)*s.height),k=document.createElement('canvas');
  k.width=w;k.height=h;k.getContext('2d').drawImage(s,Math.round(c.x0*s.width),Math.round(c.y0*s.height),w,h,0,0,w,h);endCrop();p.src=k;p.over=[];prep(p);await draw();toast('ক্রপ হয়েছে')};

/* sign */
let placing=null;
function signSheet(){
  sheet(`<h3>সাইন করুন<span class="sp"></span><button class="ib" id="sx"><span data-i="x"></span></button></h3><p class="n">নিচের সাদা জায়গায় আঙুল বা মাউস দিয়ে সই আঁকুন।</p>
  <canvas class="signpad" id="sp"></canvas><div class="srow"><button id="sc">মুছুন</button><button class="p" id="sg">পাতায় বসান</button></div>`,s=>{
    const cv=s.querySelector('#sp'),r=cv.getBoundingClientRect(),dpr=2;cv.width=r.width*dpr;cv.height=r.height*dpr;const x=cv.getContext('2d');
    x.lineWidth=4.5;x.lineCap=x.lineJoin='round';x.strokeStyle='#1b2a8f';let d=false,any=false;
    const pt=e=>{const b=cv.getBoundingClientRect();return[(e.clientX-b.left)*dpr,(e.clientY-b.top)*dpr]};
    cv.onpointerdown=e=>{d=true;any=true;cv.setPointerCapture(e.pointerId);const[a,b]=pt(e);x.beginPath();x.moveTo(a,b);x.lineTo(a+.1,b+.1);x.stroke()};
    cv.onpointermove=e=>{if(!d)return;const[a,b]=pt(e);x.lineTo(a,b);x.stroke()};cv.onpointerup=cv.onpointercancel=()=>d=false;
    s.querySelector('#sx').onclick=closeSheet;s.querySelector('#sc').onclick=()=>{x.clearRect(0,0,cv.width,cv.height);any=false};
    s.querySelector('#sg').onclick=()=>{if(!any){toast('আগে সই আঁকুন');return}
      const id=x.getImageData(0,0,cv.width,cv.height),a=id.data;let x0=1e9,y0=1e9,x1=-1,y1=-1;
      for(let y=0;y<id.height;y++)for(let xx=0;xx<id.width;xx++)if(a[(y*id.width+xx)*4+3]>10){x0=Math.min(x0,xx);x1=Math.max(x1,xx);y0=Math.min(y0,y);y1=Math.max(y1,y)}
      const k=document.createElement('canvas');k.width=x1-x0+8;k.height=y1-y0+8;k.getContext('2d').drawImage(cv,x0-4,y0-4,k.width,k.height,0,0,k.width,k.height);
      placing=k;closeSheet();toast('পাতার যেখানে চান সেখানে ট্যাপ করুন')}});
}
$('#out').addEventListener('click',async e=>{
  if(!placing)return;const o=$('#out'),r=o.getBoundingClientRect();
  pg().over.push({c:placing,cx:(e.clientX-r.left)/r.width,cy:(e.clientY-r.top)/r.height,w:.28});placing=null;await draw(false);toast('সই বসানো হয়েছে')});

/* erase (paints the local paper colour over marks) */
let er=null;
function startErase(){er={on:true};$('#out').classList.add('pen');$('#erbar').classList.add('on');toast('মুছতে চাওয়া জায়গায় আঙুল টানুন')}
function endErase(){er=null;$('#out').classList.remove('pen');$('#erbar').classList.remove('on')}
$('#erDone').onclick=endErase;
$('#erUndo').onclick=async()=>{const p=pg();if(!p.undo)return toast('আর পূর্বাবস্থা নেই');p.src=p.undo;p.undo=null;prep(p);await draw(false)};
(function(){const o=$('#out');let d=false;
  const at=e=>{const r=o.getBoundingClientRect();return[(e.clientX-r.left)/r.width*o.width,(e.clientY-r.top)/r.height*o.height]};
  const dab=(a,b)=>{const p=pg(),s=p.src,sx=a/o.width*s.width,sy=b/o.height*s.height,i=(Math.min(s.height-1,Math.max(0,Math.round(sy)))*s.width+Math.min(s.width-1,Math.max(0,Math.round(sx))))*4,
    R=Math.round(s.width/28),col=`rgb(${p.bg[i]},${p.bg[i+1]},${p.bg[i+2]})`,x=s.getContext('2d');
    x.fillStyle=col;x.beginPath();x.arc(sx,sy,R,0,7);x.fill();
    const f=p.filter,c=o.getContext('2d');c.fillStyle=(f==='original'||f==='invert'||f==='light')?col:'#fff';c.beginPath();c.arc(a,b,R*o.width/s.width,0,7);c.fill()};
  o.addEventListener('pointerdown',e=>{if(!er)return;e.preventDefault();o.setPointerCapture(e.pointerId);d=true;const p=pg();
    const u=document.createElement('canvas');u.width=p.src.width;u.height=p.src.height;u.getContext('2d').drawImage(p.src,0,0);p.undo=u;dab(...at(e))});
  o.addEventListener('pointermove',e=>{if(er&&d)dab(...at(e))});
  const up=async()=>{if(!d)return;d=false;const p=pg();prep(p);await draw(false)};o.addEventListener('pointerup',up);o.addEventListener('pointercancel',up)})();

/* manage pages */
function pagesSheet(){
  const render=s=>{s.innerHTML=`<h3>পাতা সাজান<span class="sp"></span><button class="ib" id="sx"><span data-i="x"></span></button></h3>`+
    cur.pages.map((p,i)=>`<div class="pgl"><canvas data-c="${i}"></canvas><b>পাতা ${bn(i+1)}</b><button data-u="${i}" ${i===0?'disabled':''} aria-label="উপরে"><span data-i="up"></span></button><button data-d="${i}" ${i===cur.pages.length-1?'disabled':''} aria-label="নিচে"><span data-i="down"></span></button><button data-x="${i}" ${cur.pages.length<2?'disabled':''} aria-label="মুছুন"><span data-i="trash"></span></button></div>`).join('')+
    `<div class="srow"><button class="p" id="np">নতুন পাতা যোগ করুন</button></div>`;paint(s);
    s.querySelectorAll('canvas[data-c]').forEach(c=>{const p=cur.pages[c.dataset.c],k=pageCanvas(p);c.width=76;c.height=100;c.getContext('2d').drawImage(k,0,0,76,100)});
    s.querySelector('#sx').onclick=()=>{closeSheet();draw()};
    s.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{const i=+b.dataset.u;[cur.pages[i-1],cur.pages[i]]=[cur.pages[i],cur.pages[i-1]];cur.idx=i-1;render(s)});
    s.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const i=+b.dataset.d;[cur.pages[i+1],cur.pages[i]]=[cur.pages[i],cur.pages[i+1]];cur.idx=i+1;render(s)});
    s.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{cur.pages.splice(+b.dataset.x,1);cur.idx=Math.min(cur.idx,cur.pages.length-1);render(s)});
    s.querySelector('#np').onclick=()=>{closeSheet();cur.adding=true;openCam(false)}};
  sheet('',s=>render(s));
}

$('#addpg').onclick=()=>{cur.adding=true;openCam(false)};
(function(){const b=$('#cbox');let x0=null;
  b.addEventListener('pointerdown',e=>{if(er||crop||placing||e.target.closest('.cropbox,.cropbar,.trash,.addpg'))return;x0=e.clientX});
  b.addEventListener('pointerup',e=>{if(x0==null)return;const dx=e.clientX-x0;x0=null;if(Math.abs(dx)<60)return;
    if(dx<0){if(cur.idx<cur.pages.length-1){cur.idx++;draw()}else{cur.adding=true;openCam(false)}}else if(cur.idx>0){cur.idx--;draw()}});
  b.addEventListener('pointercancel',()=>x0=null)})();

/* ================= REAL FUNCTIONALITY (camera, import, storage, PDF, share) ================= */
const cvBlob=(c,type,q)=>new Promise((res,rej)=>c.toBlob(b=>b?res(b):rej(new Error('toBlob')),type||'image/jpeg',q||.92));
async function blobToCanvas(b){
  let im;
  if(window.createImageBitmap){try{im=await createImageBitmap(b)}catch(e){}}
  if(!im){im=await new Promise((res,rej)=>{const u=URL.createObjectURL(b),i=new Image();i.onload=()=>{URL.revokeObjectURL(u);res(i)};i.onerror=()=>{URL.revokeObjectURL(u);rej(new Error('img'))};i.src=u})}
  const c=document.createElement('canvas');c.width=im.width;c.height=im.height;c.getContext('2d').drawImage(im,0,0);if(im.close)im.close();return c}

/* ---------- permanent storage (IndexedDB) ---------- */
const DB={db:null,ok:false,
  open(){return new Promise(r=>{try{const q=indexedDB.open('filedocscanner',1);q.onupgradeneeded=()=>{q.result.createObjectStore('docs',{keyPath:'id'})};
    q.onsuccess=()=>{DB.db=q.result;DB.ok=true;r(true)};q.onerror=q.onblocked=()=>r(false)}catch(e){r(false)}})},
  run(mode,fn){return new Promise((res,rej)=>{if(!DB.db)return rej(new Error('nodb'));const t=DB.db.transaction('docs',mode),rq=fn(t.objectStore('docs'));
    t.oncomplete=()=>res(rq&&rq.result);t.onerror=t.onabort=()=>rej(t.error||new Error('tx'))})},
  put(r){return DB.run('readwrite',s=>s.put(r))},del(id){return DB.run('readwrite',s=>s.delete(id))},all(){return DB.run('readonly',s=>s.getAll())}};
const newId=()=>'d'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const sortDocs=()=>docs.sort((a,b)=>(a.example?1:0)-(b.example?1:0)||b.at-a.at);
async function persist(d){
  if(!d||d.example||!DB.ok)return;
  try{if(d.packing)await d.packing;if(!d.pages)return;
    await DB.put({id:d.id,title:d.title,n:d.n,tag:d.tag,state:d.state,at:d.at.toISOString(),voice:!!d.voice,text:d.text||'',dup:!!d.dup,img:d.img,pages:d.pages})}
  catch(e){if(!persist.w){persist.w=1;toast(L('সেভ করা যায়নি, স্টোরেজ ভরে গেছে কি না দেখুন|Could not save. Check that storage is not full'))}}}
function forget(d){if(d&&!d.example&&DB.ok)DB.del(d.id).catch(()=>{})}
async function loadDocs(){
  await DB.open();
  if(DB.ok){try{(await DB.all()).forEach(r=>{if(!docs.some(x=>x.id===r.id))docs.push({...r,at:new Date(r.at),example:false})});sortDocs();drawLists()}catch(e){}
    try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}}
}
async function packPages(pages){
  return Promise.all(pages.map(async p=>({src:await cvBlob(p.src,'image/jpeg',.92),filter:p.filter,
    over:await Promise.all((p.over||[]).map(async s=>({c:await cvBlob(s.c,'image/png'),cx:s.cx,cy:s.cy,w:s.w})))})))}
async function docPages(d){
  if(d.packing)await d.packing;const out=[];
  for(const q of d.pages||[]){
    let src;if(q.canvas){src=document.createElement('canvas');src.width=q.canvas.width;src.height=q.canvas.height;src.getContext('2d').drawImage(q.canvas,0,0)}else src=await blobToCanvas(q.src);
    const over=[];for(const s of q.over||[])over.push({c:s.c instanceof Blob?await blobToCanvas(s.c):s.c,cx:s.cx,cy:s.cy,w:s.w});
    const p={src,photo:src,filter:q.filter||'auto',over,cache:{},undo:null};prep(p);out.push(p)}
  return out}
async function openDoc(d){
  try{const pages=await docPages(d);if(!pages.length){toast(L('এই ফাইলে খোলার মতো পাতা নেই|This file has no pages to open'));return}
    cur={name:d.title,pages,idx:0,adding:false,mode:'scan',docId:d.id};await openEditor()}
  catch(e){toast(L('ফাইল খোলা যায়নি|Could not open the file'))}}

/* ---------- PDF writer (no libraries) ---------- */
async function pdfFromCanvases(cvs,title){
  const enc=new TextEncoder(),chunks=[],offs=[];let pos=0;
  const put=x=>{const u=typeof x==='string'?enc.encode(x):x;chunks.push(u);pos+=u.length};
  const n=cvs.length,jp=[];
  for(const c of cvs){const w=document.createElement('canvas');w.width=c.width;w.height=c.height;const x=w.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,w.width,w.height);x.drawImage(c,0,0);
    const b=await cvBlob(w,'image/jpeg',.9);jp.push({w:w.width,h:w.height,d:new Uint8Array(await b.arrayBuffer())})}
  const hex=s=>{let h='FEFF';for(let i=0;i<s.length;i++)h+=s.charCodeAt(i).toString(16).padStart(4,'0');return h};
  const begin=id=>{offs[id]=pos;put(id+' 0 obj\n')};
  put('%PDF-1.4\n%âãÏÓ\n');
  begin(1);put('<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  begin(2);put(`<< /Type /Pages /Count ${n} /Kids [${jp.map((_,i)=>(4+3*i)+' 0 R').join(' ')}] >>\nendobj\n`);
  begin(3);put(`<< /Title <${hex(title||'Scan')}> /Creator <${hex('File Doc Scanner')}> /Producer <${hex('File Doc Scanner')}> /CreationDate (D:${new Date().toISOString().slice(0,19).replace(/[-T:]/g,'')}Z) >>\nendobj\n`);
  jp.forEach((j,i)=>{
    const land=j.w>j.h*1.15,PW=land?841.89:595.28,PH=land?595.28:841.89,s=Math.min(PW/j.w,PH/j.h),w=j.w*s,h=j.h*s,x=(PW-w)/2,y=(PH-h)/2;
    const cs=`q ${w.toFixed(2)} 0 0 ${h.toFixed(2)} ${x.toFixed(2)} ${y.toFixed(2)} cm /Im0 Do Q`;
    begin(4+3*i);put(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PW} ${PH}] /Resources << /XObject << /Im0 ${6+3*i} 0 R >> /ProcSet [/PDF /ImageC] >> /Contents ${5+3*i} 0 R >>\nendobj\n`);
    begin(5+3*i);put(`<< /Length ${cs.length} >>\nstream\n${cs}\nendstream\nendobj\n`);
    begin(6+3*i);put(`<< /Type /XObject /Subtype /Image /Width ${j.w} /Height ${j.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${j.d.length} >>\nstream\n`);put(j.d);put('\nendstream\nendobj\n')});
  const xr=pos,total=4+3*n;
  put(`xref\n0 ${total}\n0000000000 65535 f \n`);for(let id=1;id<total;id++)put(String(offs[id]).padStart(10,'0')+' 00000 n \n');
  put(`trailer\n<< /Size ${total} /Root 1 0 R /Info 3 0 R >>\nstartxref\n${xr}\n%%EOF\n`);
  return new Blob(chunks,{type:'application/pdf'})}
async function docsPdf(list,title){const cvs=[];for(const d of list)for(const p of await docPages(d))cvs.push(pageCanvas(p));return pdfFromCanvases(cvs,title)}
const pdfName=t=>((t||'scan').replace(/[\\/:*?"<>|]+/g,'_').trim()||'scan')+'.pdf';
async function saveBlob(blob,name){
  try{const dl=window.claude&&claude.use?await claude.use('downloads'):null;if(dl){await dl.save({filename:name,data:blob});return true}}catch(e){if(e&&e.code==='declined')return false}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.style.display='none';document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},5000);return true}
async function downloadPdf(d){
  toast(L('PDF তৈরি হচ্ছে…|Making the PDF…'));
  try{const blob=await docsPdf([d],d.title),ok=await saveBlob(blob,pdfName(d.title));if(ok)toast(L('PDF সেভ হয়েছে|PDF saved'))}
  catch(e){toast(L('PDF বানানো যায়নি|Could not make the PDF'))}}
async function shareDoc(d){
  toast(L('PDF তৈরি হচ্ছে…|Making the PDF…'));
  try{const blob=await docsPdf([d],d.title),name=pdfName(d.title),file=new File([blob],name,{type:'application/pdf'});
    if(navigator.canShare&&navigator.canShare({files:[file]})){
      try{await navigator.share({files:[file],title:d.title});return}catch(e){if(e&&e.name==='AbortError')return}}
    const ok=await saveBlob(blob,name);if(ok)toast(L('এখানে শেয়ার নেই, তাই PDF সেভ করা হলো|Sharing isn’t available here, so the PDF was saved'))}
  catch(e){toast(L('PDF বানানো যায়নি|Could not make the PDF'))}}

/* ---------- edge detection + perspective straightening ---------- */
function otsu(h,N){let sum=0;for(let i=0;i<256;i++)sum+=i*h[i];let sb=0,wb=0,mx=-1,t=128;
  for(let i=0;i<256;i++){wb+=h[i];if(!wb)continue;const wf=N-wb;if(!wf)break;sb+=i*h[i];const mb=sb/wb,mf=(sum-sb)/wf,v=wb*wf*(mb-mf)*(mb-mf);if(v>mx){mx=v;t=i}}return t}
function quadFromMask(m,w,h){
  const N=w*h,e=new Uint8Array(N);
  for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x;if(m[i]&&m[i-1]&&m[i+1]&&m[i-w]&&m[i+w]&&m[i-w-1]&&m[i-w+1]&&m[i+w-1]&&m[i+w+1])e[i]=1}
  const lab=new Int32Array(N),st=new Int32Array(N);let L=0,best=0,bl=0;
  for(let s=0;s<N;s++){if(!e[s]||lab[s])continue;L++;let sp=0,a=0;st[sp++]=s;lab[s]=L;
    while(sp){const i=st[--sp];a++;const x=i%w,y=(i/w)|0;
      if(x>0&&e[i-1]&&!lab[i-1]){lab[i-1]=L;st[sp++]=i-1}if(x<w-1&&e[i+1]&&!lab[i+1]){lab[i+1]=L;st[sp++]=i+1}
      if(y>0&&e[i-w]&&!lab[i-w]){lab[i-w]=L;st[sp++]=i-w}if(y<h-1&&e[i+w]&&!lab[i+w]){lab[i+w]=L;st[sp++]=i+w}}
    if(a>best){best=a;bl=L}}
  if(!bl||best<N*.12)return null;
  let tl=[0,1e9],br=[0,-1e9],tr=[0,-1e9],bo=[0,1e9];
  for(let i=0;i<N;i++){if(lab[i]!==bl)continue;const x=i%w,y=(i/w)|0,s=x+y,d=x-y;
    if(s<tl[1])tl=[i,s];if(s>br[1])br=[i,s];if(d>tr[1])tr=[i,d];if(d<bo[1])bo=[i,d]}
  const P=[tl,tr,br,bo].map(a=>[a[0]%w,(a[0]/w)|0]);
  const area=P.reduce((s,p,i)=>{const q=P[(i+1)%4];return s+(p[0]*q[1]-q[0]*p[1])},0)/2;
  const ar=Math.abs(area);if(ar<N*.18||ar>N*.97)return null;
  if(best/ar<.7)return null;
  let sg=0;for(let i=0;i<4;i++){const a=P[i],b=P[(i+1)%4],c=P[(i+2)%4],z=(b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]);if(z>0)sg|=1;else if(z<0)sg|=2}
  if(sg===3)return null;
  const mn=Math.min(...P.map((p,i)=>Math.hypot(p[0]-P[(i+1)%4][0],p[1]-P[(i+1)%4][1])));if(mn<Math.min(w,h)*.18)return null;
  return{P,fill:best/ar}}
function edgeSupport(P,mag,w,h){ /* how strongly the four sides of a candidate follow real edges */
  let tot=0,mn=1;
  for(let e=0;e<4;e++){const a=P[e],b=P[(e+1)%4];let sum=0;
    for(let j=0;j<40;j++){const f=.06+.88*j/39,x=a[0]+(b[0]-a[0])*f,y=a[1]+(b[1]-a[1])*f;
      if(x<4||y<4||x>w-5||y>h-5){sum+=1;continue}
      let m=0;const xi=Math.round(x),yi=Math.round(y);
      for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++){const v=mag[(yi+dy)*w+xi+dx];if(v>m)m=v}
      sum+=Math.min(1,Math.max(0,(m-22)/45))}
    const av=sum/40;tot+=av;if(av<mn)mn=av}
  return (tot/4)*(.5+.5*mn)}
function detectQuad(cv){
  const k=Math.min(1,400/Math.max(cv.width,cv.height)),w=Math.max(24,Math.round(cv.width*k)),h=Math.max(24,Math.round(cv.height*k)),N=w*h;
  const t=document.createElement('canvas');t.width=w;t.height=h;const x=t.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(cv,0,0,w,h);
  const d=x.getImageData(0,0,w,h).data,ch=[0,1,2].map(c=>{const a=new Uint8Array(N);for(let i=0;i<N;i++)a[i]=d[i*4+c];return boxf(boxf(a,w,h,1),w,h,1)});
  const b=new Uint8Array(N);for(let i=0;i<N;i++)b[i]=(ch[0][i]*77+ch[1][i]*150+ch[2][i]*29)>>8;
  const mag=new Float32Array(N);
  for(let c=0;c<3;c++){const a=ch[c];for(let y=1;y<h-1;y++)for(let xx=1;xx<w-1;xx++){const i=y*w+xx,
    gx=(a[i-w+1]+2*a[i+1]+a[i+w+1])-(a[i-w-1]+2*a[i-1]+a[i+w-1]),gy=(a[i+w-1]+2*a[i+w]+a[i+w+1])-(a[i-w-1]+2*a[i-w]+a[i-w+1]),m=Math.abs(gx)+Math.abs(gy);if(m>mag[i])mag[i]=m}}
  const sorted=Float32Array.from(mag).sort(),pct=p=>sorted[Math.min(N-1,Math.floor(N*p))],cands=[];
  /* 1) edge barriers: flood the background in from the frame; whatever is walled off by edges is the page */
  for(const p of [.78,.86,.92,.96]){
    const th=Math.max(35,pct(p)),E=new Uint8Array(N);for(let i=0;i<N;i++)E[i]=mag[i]>th?1:0;
    const D=maxf(E,w,h,2),bg=new Uint8Array(N),st=new Int32Array(N);let sp=0;
    const seed=i=>{if(!D[i]&&!bg[i]){bg[i]=1;st[sp++]=i}};
    for(let xx=0;xx<w;xx++){seed(xx);seed((h-1)*w+xx)}for(let y=0;y<h;y++){seed(y*w);seed(y*w+w-1)}
    while(sp){const i=st[--sp],xx=i%w,y=(i/w)|0;
      if(xx>0)seed(i-1);if(xx<w-1)seed(i+1);if(y>0)seed(i-w);if(y<h-1)seed(i+w)}
    const reg=new Uint8Array(N);for(let i=0;i<N;i++)reg[i]=bg[i]?0:1;
    const r=quadFromMask(reg,w,h);if(r)cands.push(r)}
  /* 2) brightness split (paper lighter or darker than its surroundings) */
  const hist=new Int32Array(256);for(let i=0;i<N;i++)hist[b[i]]++;const th=otsu(hist,N);
  for(const pol of [1,0]){const m=new Uint8Array(N);for(let i=0;i<N;i++)m[i]=(pol?b[i]>th:b[i]<=th)?1:0;const r=quadFromMask(m,w,h);if(r)cands.push(r)}
  let best=null;
  for(const c of cands){const ar=Math.abs(c.P.reduce((s,p,i)=>{const q=c.P[(i+1)%4];return s+(p[0]*q[1]-q[0]*p[1])},0)/2);
    c.score=edgeSupport(c.P,mag,w,h)*(.6+.4*Math.min(1,ar/(N*.6)))*Math.min(1,c.fill/.85);
    if(!best||c.score>best.score)best=c}
  if(!best||best.score<.3)return null;
  const cx=best.P.reduce((s,p)=>s+p[0],0)/4,cy=best.P.reduce((s,p)=>s+p[1],0)/4;
  return best.P.map(p=>{const dx=p[0]-cx,dy=p[1]-cy,l=Math.hypot(dx,dy)||1,o=1.2;
    return[Math.min(cv.width-1,Math.max(0,(p[0]+dx/l*o)/k)),Math.min(cv.height-1,Math.max(0,(p[1]+dy/l*o)/k))]})}
function warp(cv,q){
  const[p0,p1,p2,p3]=q,dd=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
  let W=(dd(p0,p1)+dd(p3,p2))/2,H=(dd(p0,p3)+dd(p1,p2))/2;const s=Math.min(1,workMax()/Math.max(W,H));W=Math.max(8,Math.round(W*s));H=Math.max(8,Math.round(H*s));
  const[x0,y0]=p0,[x1,y1]=p1,[x2,y2]=p2,[x3,y3]=p3,dx1=x1-x2,dx2=x3-x2,dy1=y1-y2,dy2=y3-y2,sx=x0-x1+x2-x3,sy=y0-y1+y2-y3,den=dx1*dy2-dx2*dy1;
  if(Math.abs(den)<1e-9)return cv;
  const g=(sx*dy2-dx2*sy)/den,hh=(dx1*sy-sx*dy1)/den,a=x1-x0+g*x1,b=x3-x0+hh*x3,d=y1-y0+g*y1,e=y3-y0+hh*y3;
  const sw=cv.width,sh=cv.height,sd=cv.getContext('2d',{willReadFrequently:true}).getImageData(0,0,sw,sh).data;
  const o=document.createElement('canvas');o.width=W;o.height=H;const ox=o.getContext('2d'),od=ox.createImageData(W,H),dst=od.data;
  for(let j=0;j<H;j++){const v=(j+.5)/H;for(let i=0;i<W;i++){const u=(i+.5)/W,z=g*u+hh*v+1,X=(a*u+b*v+x0)/z-.5,Y=(d*u+e*v+y0)/z-.5;
    const xi=Math.max(0,Math.min(sw-2,Math.floor(X))),yi=Math.max(0,Math.min(sh-2,Math.floor(Y))),fx=Math.max(0,Math.min(1,X-xi)),fy=Math.max(0,Math.min(1,Y-yi)),
      p=(yi*sw+xi)*4,q2=p+sw*4,o4=(j*W+i)*4,w00=(1-fx)*(1-fy),w10=fx*(1-fy),w01=(1-fx)*fy,w11=fx*fy;
    dst[o4]=sd[p]*w00+sd[p+4]*w10+sd[q2]*w01+sd[q2+4]*w11;dst[o4+1]=sd[p+1]*w00+sd[p+5]*w10+sd[q2+1]*w01+sd[q2+5]*w11;
    dst[o4+2]=sd[p+2]*w00+sd[p+6]*w10+sd[q2+2]*w01+sd[q2+6]*w11;dst[o4+3]=255}}
  ox.putImageData(od,0,0);return o}

/* ---------- real camera ---------- */
let camStream=null,camBusy=false,camFail=false,camWarned=false;
async function applyTorch(){const tr=camStream&&camStream.getVideoTracks()[0];if(!tr||!tr.getCapabilities)return false;const c=tr.getCapabilities();if(!c||!c.torch)return false;
  try{await tr.applyConstraints({advanced:[{torch:!!S.flash}]});return true}catch(e){return false}}
async function camStart(){
  const vid=$('#liveVid');
  if(live&&live.real)return;
  if(camStream&&camStream.active){live={real:true};vid.srcObject=camStream;$('#live').classList.remove('on');$('#live').classList.add('on','cam');uiMode();return}
  if(camBusy||camFail||!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia))return;
  camBusy=true;
  try{
    const big=S.mp>=8;
    camStream=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:'environment'},width:{ideal:big?3840:1920},height:{ideal:big?2160:1080}}});
    if(!$('#s-cam').classList.contains('on')){camStop();return}
    vid.srcObject=camStream;vid.muted=true;try{await vid.play()}catch(e){}
    if(feed)return;
    live={real:true};$('#live').classList.add('on','cam');applyTorch();uiMode();
  }catch(e){camFail=true;camStream=null;
    if(!camWarned){camWarned=true;toast(L('ক্যামেরা চালু হয়নি। ছবি তুলতে শাটার চাপুন বা ছবি আমদানি করুন|Camera did not start. Tap the shutter to use the system camera, or import an image'))}}
  finally{camBusy=false}}
function camStop(){if(camStream){camStream.getTracks().forEach(t=>t.stop());camStream=null}const v=$('#liveVid');if(v)v.srcObject=null;if(live&&live.real)live=null;$('#live').classList.remove('cam')}
function camSync(){const on=$('#s-cam').classList.contains('on');if(!on)camStop();else if(cap&&!feed)camStart()}
function grabFrame(){
  const v=$('#liveVid');if(!v.videoWidth){toast(L('ক্যামেরা তৈরি হচ্ছে, একটু অপেক্ষা করুন|Camera is getting ready'));return}
  const r=$('#live').getBoundingClientRect(),vw=v.videoWidth,vh=v.videoHeight,sc=Math.max(r.width/vw,r.height/vh),sw=Math.min(vw,r.width/sc),sh=Math.min(vh,r.height/sc),sx=(vw-sw)/2,sy=(vh-sh)/2;
  const m=Math.min(workMax(),Math.round(Math.sqrt(S.mp)*400)),k=Math.min(1,m/Math.max(sw,sh)),c=document.createElement('canvas');c.width=Math.round(sw*k);c.height=Math.round(sh*k);
  c.getContext('2d').drawImage(v,sx,sy,sw,sh,0,0,c.width,c.height);
  capture({photo:c,flat:null,quad:[[2,2],[98,2],[98,98],[2,98]],name:'স্ক্যান',real:true})}

/* ---------- import: one or many images ---------- */
function loadSrc(file){return new Promise(res=>{const u=URL.createObjectURL(file),im=new Image();
  im.onload=()=>{const m=Math.min(workMax(),Math.round(Math.sqrt(S.mp)*400)),k=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement('canvas');
    c.width=Math.max(1,Math.round(im.width*k));c.height=Math.max(1,Math.round(im.height*k));c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);
    res({photo:c,flat:null,quad:[[2,2],[98,2],[98,98],[2,98]],name:'স্ক্যান',real:true})};
  im.onerror=()=>{URL.revokeObjectURL(u);res(null)};im.src=u})}
async function fromFiles(files){
  let list=[...files].filter(f=>/^image\//.test(f.type)||/\.(jpe?g|png|webp|bmp|gif|heic|heif)$/i.test(f.name));
  if(!list.length){toast(L('ছবি বাছুন (JPG, PNG)|Choose an image (JPG, PNG)'));return}
  if(mode==='id')list=list.slice(0,2);list=list.slice(0,60);
  if(list.length>3)toast(L('ছবি নেওয়া হচ্ছে…|Loading images…'));
  const srcs=[];for(const f of list){const s=await loadSrc(f);if(s)srcs.push(s);else toast(L('একটি ছবি পড়া যায়নি|One image could not be read'))}
  if(!srcs.length)return;
  srcs.forEach((s,i)=>{capture(s,i<srcs.length-1?{silent:true}:{edit:srcs.length>1})})}
function fromFile(file){return fromFiles([file])}

/* ---------- save + lists ---------- */
const docs=[];
var FQ='',FT='all',TQ='';
const TAGS=[['all',L('সব|All'),'folder'],['nid','NID','id'],['cert',L('সার্টিফিকেট|Certificates'),'cap'],['land',L('জমির কাগজ|Land papers'),'folder'],['receipt',L('রসিদ|Receipts'),'receipt'],['h',L('গোপন|Hidden'),'lock'],['b',L('রিসাইকেল বিন|Recycle bin'),'trash']];

function thumb(c){const t=document.createElement('canvas');t.width=96;t.height=Math.round(96*c.height/c.width);t.getContext('2d').drawImage(c,0,0,t.width,t.height);return t.toDataURL('image/jpeg',.8)}
function addDoc(title,img,n,example,tag,extra){const d={id:newId(),title,img,n,example,at:new Date(),state:'n',tag:tag||'doc',...extra};if(!example&&docs.some(x=>x.img===img&&x.state!=='b'))d.dup=true;docs.unshift(d);sortDocs();return d}
$('#saveBtn').onclick=()=>{endCrop();endErase();const c=cur,title=(c.name||'Scan').trim(),th=thumb(pageCanvas(c.pages[0]));let d=c.docId&&docs.find(x=>x.id===c.docId);
  if(d){d.title=title;d.img=th;d.n=c.pages.length;d.at=new Date();d.state=d.state==='b'?'n':d.state}else d=addDoc(title,th,c.pages.length,false,TAGOF[c.mode]||'doc');
  d.packing=packPages(c.pages).then(p=>{d.pages=p;d.packing=null;return persist(d)});
  cur=null;drawLists();tab('home');show('s-main');toast(d.dup?L('একই ফাইল আগে থেকেই আছে (ডুপ্লিকেট)|This file already exists (duplicate)'):'ফাইল সেভ হয়েছে')};

function seedDocs(){fonts().then(()=>{for(let i=docs.length-1;i>=0;i--)if(docs[i].example)docs.splice(i,1);const a=makeSample(1)[1],b=makeSample(0)[1];
  const tx=SBODY.join(' ')+' '+SBODY.map(x=>EN[x]||'').join(' ');addDoc('চালান ২০২৬/০৪৮',thumb(apply('auto',a,blurred(a))),1,true,'receipt',{text:tx+' invoice চালান',pages:[{canvas:a,filter:'auto'}]});addDoc('নমুনা ডকুমেন্ট',thumb(apply('magicpro',b,blurred(b))),1,true,'doc',{text:tx,pages:[{canvas:b,filter:'magicpro'}]});drawLists()})}
seedDocs();
loadDocs();
drawLists();setMode('scan');if(S.startCam)openCam(true);
/* mouse: wheel + drag scrolling for horizontal rows, plus arrow buttons on the filter strip */
function hscroll(el){
  el.addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)&&el.scrollWidth>el.clientWidth){el.scrollLeft+=e.deltaY;e.preventDefault()}},{passive:false});
  let d=null,moved=false;
  el.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0)return;d={x:e.clientX,l:el.scrollLeft};moved=false});
  addEventListener('pointermove',e=>{if(!d)return;const dx=e.clientX-d.x;if(Math.abs(dx)>5){moved=true;el.style.scrollSnapType='none';el.style.cursor='grabbing'}if(moved)el.scrollLeft=d.l-dx});
  addEventListener('pointerup',()=>{if(!d)return;d=null;el.style.cursor='';setTimeout(()=>{el.style.scrollSnapType=''},50)});
  el.addEventListener('click',e=>{if(moved){e.stopPropagation();e.preventDefault();moved=false}},true);
}
['#strip','#modes','#tl'].forEach(q=>hscroll($(q)));
(function(){const st=$('#strip'),host=$('#s-res'),L=document.createElement('button'),R=document.createElement('button');
  L.className='sa l';R.className='sa r';L.textContent='‹';R.textContent='›';L.setAttribute('aria-label','আগের');R.setAttribute('aria-label','পরের');host.append(L,R);
  const up=()=>{const t=st.offsetTop+10+'px';L.style.top=R.style.top=t;
    L.style.display=st.scrollLeft>8?'grid':'none';R.style.display=st.scrollLeft<st.scrollWidth-st.clientWidth-8?'grid':'none'};
  st.addEventListener('scroll',up);setInterval(up,500);
  L.onclick=()=>st.scrollBy({left:-st.clientWidth*.7,behavior:'smooth'});R.onclick=()=>st.scrollBy({left:st.clientWidth*.7,behavior:'smooth'})})();
/* ====================== FEATURES: tools catalog, tool pages, files, me ====================== */
Object.assign(P,{
 ruler:'<path d="M3 16l13-13 5 5L8 21z"/><path d="M7 12l2 2M10 9l2 2M13 6l2 2"/>',
 receipt:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
 cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',
 mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>',
 lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',
 print:'<path d="M7 9V3h10v6M7 17H4v-7h16v7h-3"/><rect x="7" y="14" width="10" height="7"/>',
 merge:'<path d="M5 4v4a4 4 0 004 4h6M5 20v-4"/><path d="M15 8l4 4-4 4"/>',
 split:'<rect x="3" y="4" width="8" height="16" rx="1.5"/><rect x="13" y="4" width="8" height="16" rx="1.5"/>',
 compress:'<path d="M4 9h5V4M20 9h-5V4M4 15h5v5M20 15h-5v5"/>',
 key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3"/>',
 drop:'<path d="M12 3c4 5 6 8 6 11a6 6 0 01-12 0c0-3 2-6 6-11z"/>',
 hash:'<path d="M5 9h14M5 15h14M10 4L8 20M16 4l-2 16"/>',
 pen:'<path d="M4 20l4-1 11-11-3-3L5 16z"/>',
 form:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
 wifi:'<path d="M2 9a15 15 0 0120 0M5 13a10 10 0 0114 0M8.5 16.5a5 5 0 017 0"/><circle cx="12" cy="20" r="1"/>',
 share:'<circle cx="6" cy="12" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><path d="M8.7 10.7l6.6-3.4M8.7 13.3l6.6 3.4"/>',
 bell:'<path d="M6 17v-6a6 6 0 0112 0v6l2 2H4z"/><path d="M10 21h4"/>',
 speaker:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 010 6"/>',
 keyboard:'<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
 cards:'<rect x="3" y="7" width="14" height="12" rx="2"/><path d="M7 4h14v12"/>',
 omr:'<circle cx="6" cy="7" r="2"/><circle cx="6" cy="12" r="2"/><circle cx="6" cy="17" r="2"/><path d="M11 7h9M11 12h9M11 17h9"/>',
 link:'<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/>',
 family:'<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2"/><path d="M3 20c0-4 3-6 6-6s6 2 6 6M15 15c3 0 6 1 6 5"/>',
 swap:'<path d="M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>',
 dl:'<path d="M12 4v12M7 11l5 5 5-5M5 20h14"/>',
 chat:'<path d="M4 20l1.5-4A8 8 0 1112 20a8 8 0 01-3.5-.8z"/>',
 dup:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 00-1-1H5a1 1 0 00-1 1v10a1 1 0 001 1h3"/>',
 list:'<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
 eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>',
 widget:'<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><path d="M17 13v8M13 17h8"/>',
 undo:'<path d="M9 7L4 12l5 5M4 12h11a5 5 0 010 10"/>'
});
const ymd=()=>new Date().toISOString().slice(0,10);
const NAMEP={id:'NID',book:'Book',receipt:'Receipt',exam:'Exam',cert:'Certificate',land:'Land',whiteboard:'Whiteboard',slides:'Slides',scan:'Scan',timestamp:'Photo',restore:'Photo'};
const TAGOF={id:'nid',cert:'cert',land:'land',receipt:'receipt'};

/* ---------- tool catalog ---------- */
const SECT=[
 [L('স্ক্যান ও ক্যামেরা|Scan & camera'),[
  ['book','book',L('বই স্ক্যান|Book scan'),'cam:book'],['id','id',L('এনআইডি ও আইডি কার্ড|NID & ID cards'),'cam:id'],
  ['receipt','receipt',L('রসিদ|Receipt'),'cam:receipt'],['exam','qset',L('পরীক্ষার খাতা|Exam paper'),'cam:exam'],
  ['whiteboard','board',L('হোয়াইটবোর্ড|Whiteboard'),'cam:whiteboard'],['slides','slides',L('স্লাইড|Slides'),'cam:slides'],
  ['cert','cap',L('সার্টিফিকেট ও মার্কশিট|Certificate & marksheet'),'cam:cert'],['land','folder',L('জমির কাগজ|Land documents'),'cam:land'],
  ['restore','restore',L('ছবি পরিষ্কার|Photo cleanup'),'cam:restore'],['bgremove','image',L('ব্যাকগ্রাউন্ড রিমুভ|Remove background'),'cam:bgremove'],
  ['gallery','image',L('গ্যালারি থেকে স্ক্যান|Scan from gallery'),'gal'],['qr','qr',L('QR স্ক্যান|QR scan'),'cam:qr'],
  ['count','count','CountCam','cam:count'],['measure','ruler','Measure','cam:measure'],['scrollshot','list','Scrollshot','pg']]],
 [L('OCR ও লেখালেখি|OCR & text'),[
  ['ocr','text',L('বাংলা ও ইংরেজি OCR|Bangla & English OCR'),'cam:ocr'],['batchocr','text',L('একসাথে অনেক ফাইলের OCR|Batch OCR'),'pg'],
  ['spdf','search',L('সার্চযোগ্য PDF|Searchable PDF'),'pg'],['searchall','search',L('সব ফাইলে সার্চ|Search all files'),'search'],
  ['bij2uni','swap',L('বিজয় → ইউনিকোড|Bijoy → Unicode'),'conv'],['uni2bij','keyboard',L('ইউনিকোড → বিজয়|Unicode → Bijoy'),'conv'],
  ['translate','translate',L('অনুবাদ (বাংলা ↔ ইংরেজি)|Translate (Bangla ↔ English)'),'cam:translate'],['tts','speaker',L('জোরে পড়ে শোনান|Read aloud'),'tts']]],
 [L('PDF টুলস|PDF tools'),[
  ['merge','merge','Merge','pg'],['split','split','Split','pg'],['compress','compress','Compress','pg'],['compsize','compress',L('নির্দিষ্ট সাইজে Compress|Compress to size'),'pg'],
  ['pwd','key',L('PDF পাসওয়ার্ড|PDF password'),'pg'],['wm','drop',L('ওয়াটারমার্ক|Watermark'),'pg'],['pgnum','hash',L('পেজ নম্বর|Page numbers'),'pg'],
  ['organize','pages',L('পাতা সাজানো|Organise pages'),'pg'],['annot','pen','Annotation','pg'],['fillform','form',L('ফর্ম পূরণ|Fill form'),'pg'],
  ['sign','sign',L('সাইন|Sign'),'cam:sign'],['myseal','stamp',L('নিজের সিল|My seal'),'pg'],['print','print',L('প্রিন্ট|Print'),'pg'],['editdoc','edit',L('PDF, Word ও Excel এডিট|Edit PDF, Word & Excel'),'pg']]],
 [L('NID, ছবি ও প্রিন্ট|NID, photos & print'),[
  ['nidtpl','id',L('NID টেমপ্লেট|NID template'),'cam:id'],['jobphoto','idphoto',L('চাকরির আবেদনের ছবি ও সই|Job photo & signature'),'pg'],
  ['passphoto','idphoto',L('পাসপোর্ট ও ভিসার ছবি|Passport & visa photo'),'pg'],['printlayout','grid',L('প্রিন্ট লেআউট|Print layout'),'pg'],
  ['appltpl','form',L('বাংলা আবেদনপত্র|Bangla applications'),'pg'],['famfolder','family',L('পরিবারের ফোল্ডার|Family folders'),'pg'],
  ['expiry','bell',L('মেয়াদের রিমাইন্ডার|Expiry reminders'),'pg'],['genqr','qr',L('QR ও বারকোড বানান|Make QR & barcode'),'pg']]],
 [L('শিক্ষক ও কোচিং|Teachers & coaching'),[
  ['qpaper','qset',L('প্রশ্নপত্র বানান|Question paper maker'),'pg'],['omr','omr',L('OMR / MCQ খাতা|OMR / MCQ checker'),'pg'],
  ['flash','cards',L('নোট থেকে ফ্ল্যাশকার্ড|Flashcards from notes'),'pg'],['epub','book',L('বই থেকে ই-বুক (EPUB)|Book to e-book (EPUB)'),'pg']]],
 [L('কনভার্সন, ব্যাকআপ ও শেয়ার|Convert, backup & share'),[
  ['img2word','word',L('ছবি → Word|Image → Word'),'cam:toword'],['img2xl','excel',L('ছবি → Excel|Image → Excel'),'cam:excel'],
  ['pdf2x','file',L('PDF → Word, Excel, PPT, JPG|PDF → Word, Excel, PPT, JPG'),'pg'],['x2pdf','file',L('Word, Excel, ছবি → PDF|Word, Excel, image → PDF'),'pg'],
  ['web2pdf','link',L('ওয়েবপেজ → PDF|Web page → PDF'),'pg'],['gdrive','cloud','Google Drive','pg'],
  ['wifipc','wifi',L('Wi-Fi দিয়ে কম্পিউটারে|Send to PC over Wi-Fi'),'pg'],['wifiprn','print',L('Wi-Fi প্রিন্টার|Wi-Fi printer'),'pg'],
  ['share1','share',L('এক ট্যাপে শেয়ার|One-tap share'),'pg'],['expense','receipt',L('খরচের হিসাব|Expense tracker'),'pg'],['voice','mic',L('ডকুমেন্ট ভয়েস নোট|Document voice note'),'pg']]]
];
const ALLT=SECT.flatMap(s=>s[1]);
/* page definitions: d = description, f = files needed (one/many/0), o = options, go = button, ok = result */
const PG={
 scrollshot:{d:L('পুরো পেজের লম্বা স্ক্রিনশট নিন।|Capture a long screenshot of a whole page.'),f:0,o:[{c:L('উৎস|Source'),v:[L('ওয়েবপেজ|Web page'),L('অ্যাপ স্ক্রিন|App screen')]}],go:L('স্ক্রলশট শুরু|Start scrollshot')},
 batchocr:{d:L('অনেক ফাইল একসাথে বেছে বাংলা ও ইংরেজি OCR চালান।|Pick many files and run Bangla & English OCR together.'),f:'many',o:[{c:L('ভাষা|Language'),v:[L('বাংলা|Bangla'),'English',L('দুটোই|Both')]}],go:L('OCR শুরু|Start OCR')},
 spdf:{d:L('স্ক্যান করা PDF-এর লেখা সিলেক্ট ও সার্চ করা যাবে।|Make the text of a scanned PDF selectable and searchable.'),f:'one',o:[{c:L('ভাষা|Language'),v:[L('বাংলা|Bangla'),'English',L('দুটোই|Both')]}],go:L('সার্চযোগ্য PDF বানান|Make searchable PDF')},
 merge:{d:L('একাধিক PDF জোড়া দিয়ে একটি ফাইল বানান।|Join several PDFs into one file.'),f:'many',o:[],go:L('জোড়া দিন|Merge')},
 split:{d:L('একটা PDF ভাগ করে আলাদা ফাইল বানান।|Split one PDF into separate files.'),f:'one',o:[{c:L('কীভাবে|How'),v:[L('প্রতি পাতা আলাদা|Every page'),L('রেঞ্জ|Range'),L('জোড়-বিজোড়|Odd / even')]}],go:L('ভাগ করুন|Split')},
 compress:{d:L('PDF ছোট করুন, মান ঠিক রেখে।|Make a PDF smaller while keeping it readable.'),f:'one',o:[{c:L('মান|Quality'),v:[L('হালকা|Light'),L('মাঝারি|Medium'),L('সর্বোচ্চ|Maximum')]}],go:L('ছোট করুন|Compress')},
 compsize:{d:L('অনলাইন ফর্ম আপলোডের জন্য ফাইল নির্দিষ্ট সাইজের নিচে আনুন।|Bring a file under a set size for online form uploads.'),f:'one',o:[{c:L('লক্ষ্য সাইজ|Target size'),v:['100 KB','200 KB','500 KB','1 MB']},{i:L('অন্য সাইজ (KB)|Custom size (KB)'),t:'number'}],go:L('সাইজ ছোট করুন|Compress to size')},
 pwd:{d:L('PDF পাসওয়ার্ড দিয়ে লক করুন।|Lock a PDF with a password.'),f:'one',o:[{i:L('পাসওয়ার্ড|Password'),t:'password'}],go:L('লক করুন|Lock PDF')},
 wm:{d:L('নিজের লেখা বা লোগো ওয়াটারমার্ক বসান।|Add your own text or logo as a watermark.'),f:'one',o:[{c:L('ধরন|Type'),v:[L('লেখা|Text'),L('লোগো|Logo')]},{i:L('ওয়াটারমার্কের লেখা|Watermark text')}],go:L('ওয়াটারমার্ক বসান|Add watermark')},
 pgnum:{d:L('প্রতি পাতায় নম্বর বসান।|Number every page.'),f:'one',o:[{c:L('অবস্থান|Position'),v:[L('নিচে মাঝে|Bottom centre'),L('নিচে ডানে|Bottom right'),L('ওপরে ডানে|Top right')]}],go:L('নম্বর বসান|Add numbers')},
 organize:{d:L('পাতা আগে-পরে করুন, ঘোরান বা মুছুন।|Reorder, rotate or delete pages.'),f:'one',o:[{c:L('কাজ|Action'),v:[L('আগে-পরে|Reorder'),L('ঘোরান|Rotate'),L('মুছুন|Delete')]}],go:L('এডিটর খুলুন|Open organiser')},
 annot:{d:L('হাইলাইট, দাগ টানা ও নোট লিখুন।|Highlight, underline and write notes.'),f:'one',o:[{c:L('টুল|Tool'),v:[L('হাইলাইট|Highlight'),L('দাগ|Underline'),L('নোট|Note')]}],go:L('Annotation খুলুন|Open annotation')},
 fillform:{d:L('PDF ফর্মের ঘরে সরাসরি লিখুন।|Type straight into the fields of a PDF form.'),f:'one',o:[{i:L('ঘরের লেখা|Field text')}],go:L('ফর্ম খুলুন|Open form')},
 myseal:{d:L('নিজের সিল স্ক্যান করে PDF-এ বসান।|Scan your own seal and place it on a PDF.'),f:'one',o:[{c:L('সিল|Seal'),v:[L('নতুন স্ক্যান|New scan'),L('সেভ করা সিল|Saved seal')]}],go:L('সিল বসান|Place seal')},
 print:{d:L('ফোন থেকে সরাসরি প্রিন্ট করুন।|Print straight from your phone.'),f:'one',o:[{c:L('কাগজ|Paper'),v:['A4','A5','Legal']},{c:L('কপি|Copies'),v:['1','2','5']}],go:L('প্রিন্ট|Print')},
 editdoc:{d:L('PDF, Word ও Excel এডিট করুন, বাংলা ফন্টসহ।|Edit PDF, Word and Excel files, with Bangla fonts.'),f:'one',o:[{c:L('ফন্ট|Font'),v:['SolaimanLipi','Nikosh','Kalpurush']}],go:L('এডিটর খুলুন|Open editor')},
 jobphoto:{d:L('সরকারি চাকরির আবেদনের জন্য ছবি ও সই মাপমতো বানান।|Make photo and signature to the size a job application asks for.'),f:'one',o:[{c:L('কী বানাবেন|Make'),v:[L('ছবি|Photo'),L('সই|Signature')]},{c:L('মাপ|Size'),v:['300×300 px','300×80 px',L('নিজে দেব|Custom')]}],go:L('মাপমতো বানান|Make to size')},
 passphoto:{d:L('বাংলাদেশের মাপ দিয়ে শুরু, পরে অন্য দেশের মাপ।|Starts with Bangladesh sizes, other countries later.'),f:'one',o:[{c:L('ধরন|Type'),v:[L('পাসপোর্ট (বাংলাদেশ)|Passport (Bangladesh)'),L('ভিসা (বাংলাদেশ)|Visa (Bangladesh)'),L('অন্য দেশ|Other country')]}],go:L('ছবি বানান|Make photo')},
 printlayout:{d:L('এক A4 পাতায় একাধিক ছবি বা কার্ড সাজান।|Lay out several photos or cards on one A4 page.'),f:'one',o:[{c:L('লেআউট|Layout'),v:[L('৮টি NID|8 NID cards'),L('৮টি পাসপোর্ট ছবি|8 passport photos'),L('২টি ছবি|2 photos')]}],go:L('লেআউট বানান|Make layout')},
 appltpl:{d:L('নাম বসিয়ে বাংলা আবেদনপত্রের PDF বানান।|Fill in a name and get a Bangla application as PDF.'),f:0,o:[{c:L('আবেদন|Template'),v:[L('ছুটির দরখাস্ত|Leave application'),L('চাকরির আবেদন|Job application'),L('প্রত্যয়নপত্র|Certificate letter')]},{i:L('আপনার নাম|Your name')}],go:L('PDF বানান|Make PDF')},
 famfolder:{d:L('প্রত্যেক সদস্যের NID, জন্মনিবন্ধন ও সার্টিফিকেট আলাদা রাখুন।|Keep each member’s NID, birth certificate and certificates apart.'),f:0,o:[{i:L('সদস্যের নাম|Member name')}],go:L('ফোল্ডার বানান|Create folder')},
 expiry:{d:L('মেয়াদ শেষ হওয়ার আগে জানিয়ে দেবে।|Get a reminder before a document expires.'),f:0,o:[{c:L('ডকুমেন্ট|Document'),v:[L('পাসপোর্ট|Passport'),L('ট্রেড লাইসেন্স|Trade licence'),L('ড্রাইভিং লাইসেন্স|Driving licence')]},{i:L('মেয়াদ শেষের তারিখ|Expiry date'),t:'date'},{c:L('কখন জানাবে|Remind me'),v:[L('৩০ দিন আগে|30 days before'),L('৭ দিন আগে|7 days before')]}],go:L('রিমাইন্ডার রাখুন|Set reminder')},
 genqr:{d:L('নিজের WhatsApp নম্বর বা পেজের জন্য QR ও বারকোড বানান।|Make a QR code or barcode for your WhatsApp number or page.'),f:0,o:[{c:L('ধরন|Type'),v:['QR',L('বারকোড|Barcode')]},{i:L('নম্বর বা লিংক|Number or link')}],go:L('বানান|Generate')},
 qpaper:{d:L('বই বা গাইড স্ক্যান করে প্রশ্ন একটি একটি করে কেটে নতুন প্রশ্নপত্র বানান।|Scan a book or guide, cut questions one by one and build a new question paper.'),f:'many',o:[{c:L('মাপ|Paper'),v:['A4','Legal']}],go:L('প্রশ্নপত্র বানান|Build question paper')},
 omr:{d:L('ক্যামেরা ধরে নম্বর হিসাব, পুরো ক্লাসের রেজাল্ট Excel-এ।|Point the camera to score sheets; class results go to Excel.'),f:0,o:[{c:L('প্রশ্ন|Questions'),v:['25','50','100']}],go:L('খাতা দেখা শুরু|Start checking')},
 flash:{d:L('স্ক্যান করা নোট থেকে পড়ার কার্ড বানান।|Turn scanned notes into study cards.'),f:'many',o:[],go:L('ফ্ল্যাশকার্ড বানান|Make flashcards')},
 epub:{d:L('স্ক্যান করা বই ফোনে পড়ার উপযোগী EPUB করুন।|Turn a scanned book into an EPUB for phone reading.'),f:'one',o:[],go:L('EPUB বানান|Make EPUB')},
 pdf2x:{d:L('PDF থেকে অন্য ফরম্যাটে নিন।|Convert a PDF to another format.'),f:'one',o:[{c:L('ফরম্যাট|Format'),v:['Word','Excel','PPT','JPG']}],go:L('রূপান্তর করুন|Convert')},
 x2pdf:{d:L('Word, Excel, PPT বা ছবি থেকে PDF বানান।|Make a PDF from Word, Excel, PPT or images.'),f:'many',o:[{c:L('উৎস|From'),v:['Word','Excel','PPT',L('ছবি|Image')]}],go:L('PDF বানান|Make PDF')},
 web2pdf:{d:L('লিংক দিলে পুরো পেজ PDF হবে।|Paste a link and the whole page becomes a PDF.'),f:0,o:[{i:L('ওয়েবপেজের লিংক|Page link'),t:'url'}],go:L('PDF বানান|Make PDF')},
 gdrive:{d:L('আপনার নিজের Gmail-এর Drive-এ "File Doc Scanner" ফোল্ডারে অটো ব্যাকআপ। কম্পিউটার থেকেও দেখা যাবে, নতুন ফোনে একই Gmail দিয়ে Restore।|Automatic backup to a "File Doc Scanner" folder in your own Gmail Drive. Visible from a computer; restore on a new phone with the same Gmail.'),f:0,o:[{c:L('অটো ব্যাকআপ|Auto backup'),v:[L('বন্ধ|Off'),L('প্রতিদিন|Daily'),L('শুধু Wi-Fi-তে|Wi-Fi only')]}],go:L('এখনই ব্যাকআপ নিন|Back up now')},
 wifipc:{d:L('ইন্টারনেট বা কেবল ছাড়াই, QR স্ক্যান করে কম্পিউটারে ফাইল পাঠান।|Send files to a computer with a QR scan, no internet or cable.'),f:'many',o:[],go:L('QR দেখান|Show QR'),qr:1},
 wifiprn:{d:L('একই নেটওয়ার্কের প্রিন্টারে সরাসরি প্রিন্ট করুন।|Print directly to a printer on the same network.'),f:'one',o:[],go:L('প্রিন্টার খুঁজুন|Find printers')},
 share1:{d:L('এক ট্যাপে WhatsApp, Messenger বা ইমেইলে পাঠান।|Share to WhatsApp, Messenger or email in one tap.'),f:'one',o:[{c:L('কোথায়|To'),v:['WhatsApp','Messenger',L('ইমেইল|Email')]}],go:L('শেয়ার করুন|Share')},
 expense:{d:L('বিদ্যুৎ বিল বা মেমো স্ক্যান করলে টাকা ও তারিখ জমা হবে, মাস শেষে Excel রিপোর্ট।|Scan bills and memos to log amount and date, with a monthly Excel report.'),f:'many',o:[{c:L('মাস|Month'),v:[L('এই মাস|This month'),L('গত মাস|Last month')]}],go:L('Excel রিপোর্ট বানান|Make Excel report')},
 voice:{d:L('ফাইলের সঙ্গে নিজের কথা রেকর্ড করে রাখুন।|Record your own voice and keep it with the file.'),f:'one',o:[],go:L('রেকর্ড শুরু|Start recording'),rec:1}
};
const OKM=L('কাজ শেষ (নমুনা)|Done (sample)'),OKS=L('প্রোটোটাইপে আসল ফাইল তৈরি হয় না। আসল অ্যাপে ফলাফল "ফাইল" ট্যাবে সেভ হবে।|The prototype does not create a real file. In the real app the result is saved in the Files tab.');
L('আগে ফাইল বেছে নিন|Choose a file first');L('ফাইল বেছে নিন|Choose a file');L('ফাইল বাছুন|Pick files');L('বেছে নিন|Select');
REGK();

/* ---------- tools tab ---------- */
function renderTools(){
  const q=TQ.trim().toLowerCase();let n=0,html='';
  SECT.forEach(([title,list],si)=>{
    const L2=list.filter(t=>!q||t[2].toLowerCase().includes(q)||tr(t[2]).toLowerCase().includes(q));if(!L2.length)return;
    html+=`<div class="tsec">${title}</div><div class="tg">`+L2.map((t,i)=>`<button class="tc${(si+i)%3===0?' r':''}" data-t="${t[0]}"><span class="ti" data-i="${t[1]}"></span>${t[2]}</button>`).join('')+'</div>';n+=L2.length});
  $('#toolsBody').innerHTML=html||`<div class="empty">${L('কিছু পাওয়া যায়নি|Nothing found')}</div>`;paint($('#toolsBody'));
  $$('#toolsBody .tc').forEach(b=>b.onclick=()=>runTool(b.dataset.t));
}
$('#tsearch').oninput=e=>{TQ=e.target.value;renderTools()};
function runTool(id){
  const t=ALLT.find(x=>x[0]===id)||{3:'pg'},k=t[3]||'pg';
  if(id==='bij2uni'||id==='uni2bij'||id==='tts'){openTool(id);return}
  if(k.startsWith('cam:')){openCam(true);setMode(k.slice(4))}
  else if(k==='gal'){openCam(true);setMode('scan');$('#fPick').click()}
  else if(k==='search'){tab('files');setTimeout(()=>$('#fsearch').focus(),50)}
  else openTool(id);
}
$$('[data-tool]').forEach(b=>b.onclick=()=>runTool(b.dataset.tool));
$('#homeSearch').onclick=()=>{tab('files');setTimeout(()=>$('#fsearch').focus(),60)};
$('#allTools').onclick=()=>tab('tools');

/* ---------- tool page ---------- */
const TS={sel:[],opts:{}};
function openTool(id){
  const t=ALLT.find(x=>x[0]===id)||[id,'doc',id],cfg=PG[id]||{};TS.sel=[];TS.opts={};
  $('#toolTitle').textContent=t[2];
  const B=$('#toolBody');
  const head=`<div class="tbig"><span class="ti" data-i="${t[1]}"></span><p>${cfg.d||''}</p></div>`;
  let h=head;
  if(id==='bij2uni'||id==='uni2bij'){h=convPage(id,t)}
  else if(id==='tts'){h=ttsPage(t)}
  else{
    if(cfg.f)h+=`<div class="tg2">${L('ফাইল|File')}</div><button class="fbtn" id="pickF"><span data-i="folder"></span><span id="pickT">${cfg.f==='many'?L('ফাইল বাছুন|Pick files'):L('ফাইল বেছে নিন|Choose a file')}</span></button><div id="pickChips"></div>`;
    (cfg.o||[]).forEach((o,k)=>{
      if(o.c)h+=`<div class="tg2">${o.c}</div><div class="cs" data-k="${k}">${o.v.map((v,j)=>`<button class="${j===0?'on':''}">${v}</button>`).join('')}</div>`;
      else h+=`<input class="inp" data-k="${k}" type="${o.t||'text'}" placeholder="${o.i}" aria-label="${o.i}">`});
    if(cfg.qr)h+=`<div id="qrbox"></div>`;
    h+=`<button class="go" id="goBtn">${cfg.go||L('শুরু করুন|Start')}</button><div class="prog" hidden><i></i></div><div id="res"></div>`;
  }
  B.innerHTML=h;paint(B);show('s-tool');B.scrollTop=0;
  if(id==='bij2uni'||id==='uni2bij'){wireConv(id);return}
  if(id==='tts'){wireTts();return}
  const pf=$('#pickF');if(pf)pf.onclick=()=>pickFiles(cfg.f==='many');
  $$('#toolBody .cs').forEach(g=>g.querySelectorAll('button').forEach(b=>b.onclick=()=>{g.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))}));
  $('#goBtn').onclick=()=>goTool(id,cfg);
}
$('#toolBack').onclick=()=>{stopRec();show('s-main')};
function pickFiles(many){
  const ds=docs.filter(d=>d.state==='n');
  sheet(`<div class="grab"></div><h3>${L('ফাইল বাছুন|Pick files')}<span class="sp"></span><button class="ib" id="sx" aria-label="বন্ধ"><span data-i="x"></span></button></h3>`+
    (ds.map((d,i)=>`<button class="sbtn ${TS.sel.includes(d)?'on':''}" data-d="${i}"><span class="ti" style="width:34px;height:44px;flex:none"><img src="${d.img}" alt="" style="width:34px;height:44px;border-radius:5px;object-fit:cover"></span><span style="flex:1">${d.title}</span><span data-i="${TS.sel.includes(d)?'check':'doc'}"></span></button>`).join('')||`<p class="n">${L('এখনো কোনো ফাইল নেই। আগে একটা স্ক্যান করুন।|No files yet. Scan one first.')}</p>`)+
    `<button class="go" id="pickOk">${L('ঠিক আছে|OK')}</button>`,s=>{
    s.querySelector('#sx').onclick=closeSheet;
    s.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const d=ds[b.dataset.d],i=TS.sel.indexOf(d);
      if(many){i<0?TS.sel.push(d):TS.sel.splice(i,1)}else TS.sel=[d];
      s.querySelectorAll('[data-d]').forEach(x=>{const on=TS.sel.includes(ds[x.dataset.d]);x.classList.toggle('on',on);x.querySelector('[data-i]').innerHTML=ico(on?'check':'doc')});
      if(!many){closeSheet();showSel()}});
    s.querySelector('#pickOk').onclick=()=>{closeSheet();showSel()}});
}
function showSel(){const c=$('#pickChips');if(!c)return;c.innerHTML=TS.sel.map(d=>`<span class="fchip">${ico('doc')}${d.title}</span>`).join('');}
let recT=0,recS=0;function stopRec(){clearInterval(recT);recT=0}
function goTool(id,cfg){
  if(cfg.f&&!TS.sel.length){toast(L('আগে ফাইল বেছে নিন|Choose a file first'));return}
  if(id==='merge'||id==='x2pdf'){return realPdfTool(id)}
  const b=$('#goBtn'),pr=$('.prog'),res=$('#res');
  if(cfg.rec){
    if(recT){stopRec();b.textContent=L('রেকর্ড শুরু|Start recording');const d=TS.sel[0];if(d)d.voice=true;res.innerHTML=okBox(L('ভয়েস নোট সেভ হয়েছে|Voice note saved'),L('ফাইলের সঙ্গে জোড়া হয়েছে।|Attached to the file.'));paint(res);return}
    recS=0;b.textContent='● 00:00';recT=setInterval(()=>{recS++;b.textContent='● 0'+Math.floor(recS/60)+':'+String(recS%60).padStart(2,'0')},1000);return}
  b.disabled=true;pr.hidden=false;res.innerHTML='';requestAnimationFrame(()=>requestAnimationFrame(()=>pr.firstElementChild.style.width='100%'));
  setTimeout(()=>{b.disabled=false;pr.hidden=true;pr.firstElementChild.style.width='0';
    if(cfg.qr)$('#qrbox').innerHTML='<div class="qrph"></div><p class="note2" style="text-align:center">'+L('কম্পিউটারের ব্রাউজারে QR স্ক্যান করুন।|Scan this QR in the computer’s browser.')+'</p>';
    res.innerHTML=okBox(OKM,OKS);paint(res)},1400);
}
async function realPdfTool(id){
  const b=$('#goBtn'),res=$('#res'),list=TS.sel.slice();b.disabled=true;res.innerHTML='';
  try{const name=list.length===1?list[0].title:L('একত্র করা ফাইল|Merged')+'_'+ymd(),blob=await docsPdf(list,name),ok=await saveBlob(blob,pdfName(name));
    res.innerHTML=ok?okBox(L('PDF তৈরি হয়েছে|PDF ready'),pdfName(name)):'';paint(res)}
  catch(e){toast(L('PDF বানানো যায়নি|Could not make the PDF'))}
  b.disabled=false}
const okBox=(a,b)=>`<div class="ok"><span data-i="check"></span><div><b>${a}</b><small>${b}</small></div></div>`;

/* ---------- Bijoy <-> Unicode (small demo dictionary) ---------- */
const BIJ=[['Avwg','আমি'],['evsjvq','বাংলায়'],['Mvb','গান'],['MvB','গাই'],['Avgvi','আমার'],['mvbvi','সোনার'],['evsjv','বাংলা']];
function convPage(id,t){
  const b2u=id==='bij2uni';
  return `<div class="tbig"><span class="ti" data-i="${t[1]}"></span><p>${b2u?L('SutonnyMJ (বিজয়) লেখা Unicode-এ রূপান্তর করুন।|Convert SutonnyMJ (Bijoy) text to Unicode.'):L('Unicode লেখা বিজয় ফন্টের জন্য রূপান্তর করুন, পুরোনো প্রেস ও কম্পোজের কাজে।|Convert Unicode text for Bijoy fonts, for old press and composing work.')}</p></div>
  <div class="tg2">${b2u?L('বিজয় লেখা|Bijoy text'):L('Unicode লেখা|Unicode text')}</div><textarea class="inp" id="cIn" placeholder="${L('এখানে লেখা পেস্ট করুন|Paste text here')}" aria-label="${L('ইনপুট|Input')}"></textarea>
  <div style="display:flex;gap:8px;margin-top:10px"><button class="cs-b" id="cSample" style="flex:1;padding:12px;border-radius:14px;border:1.5px solid var(--line);font-weight:600;background:var(--surface)">${L('নমুনা দিন|Use sample')}</button><button class="go" id="cGo" style="margin-top:0;flex:1.4">${L('রূপান্তর করুন|Convert')}</button></div>
  <div class="tg2">${b2u?L('Unicode ফল|Unicode result'):L('বিজয় ফল|Bijoy result')}</div><textarea class="inp" id="cOut" readonly aria-label="${L('ফল|Result')}"></textarea>
  <button class="fbtn" id="cCopy" style="margin-top:10px;justify-content:center"><span data-i="dl"></span>${L('কপি করুন|Copy')}</button>
  <p class="note2">${L('এটা নমুনা রূপান্তর: প্রোটোটাইপে শুধু কয়েকটা শব্দ চেনে। আসল অ্যাপে সব SutonnyMJ লেখা কাজ করবে।|This is a sample conversion: the prototype knows only a few words. The real app will handle all SutonnyMJ text.')}</p>`;
}
function wireConv(id){
  const b2u=id==='bij2uni',I=$('#cIn'),O=$('#cOut');
  $('#cSample').onclick=()=>{I.value=b2u?'Avwg evsjvq Mvb MvB\nAvgvi mvbvi evsjv':'আমি বাংলায় গান গাই\nআমার সোনার বাংলা'};
  $('#cGo').onclick=()=>{const m=new Map(BIJ.map(p=>b2u?p:[p[1],p[0]]));O.value=I.value.split('\n').map(l=>l.split(' ').map(w=>m.get(w)||w).join(' ')).join('\n')};
  $('#cCopy').onclick=async()=>{try{await navigator.clipboard.writeText(O.value)}catch(e){O.select();try{document.execCommand('copy')}catch(_){}}toast(L('কপি হয়েছে|Copied'))};
}
/* ---------- read aloud ---------- */
function ttsPage(t){return `<div class="tbig"><span class="ti" data-i="${t[1]}"></span><p>${L('স্ক্যান করা লেখা বাংলা ও ইংরেজিতে শুনুন।|Listen to scanned text in Bangla or English.')}</p></div>
  <div class="tg2">${L('ভাষা|Language')}</div><div class="cs" id="tLang"><button class="on" data-l="bn-BD">${L('বাংলা|Bangla')}</button><button data-l="en-US">English</button></div>
  <textarea class="inp" id="tTxt" placeholder="${L('এখানে লেখা দিন|Type or paste text')}" aria-label="${L('লেখা|Text')}"></textarea>
  <div style="display:flex;gap:8px;margin-top:10px"><button class="cs-b" id="tSample" style="flex:1;padding:12px;border-radius:14px;border:1.5px solid var(--line);font-weight:600;background:var(--surface)">${L('নমুনা লেখা|Sample text')}</button><button class="go" id="tGo" style="margin-top:0;flex:1.4"><span data-i="speaker"></span>${L('শুনুন|Play')}</button></div>`}
function wireTts(){
  let lang='bn-BD';$$('#tLang button').forEach(b=>b.onclick=()=>{lang=b.dataset.l;$$('#tLang button').forEach(x=>x.classList.toggle('on',x===b))});
  $('#tSample').onclick=()=>{$('#tTxt').value=lang==='bn-BD'?'ফাইল ডক স্ক্যানারে স্বাগতম।':'Welcome to File Doc Scanner.'};
  $('#tGo').onclick=()=>speak($('#tTxt').value,lang);
}
function speak(text,lang){
  if(!('speechSynthesis' in window)){toast(L('এই ডিভাইসে পড়ে শোনানো নেই|Read-aloud is not available here'));return}
  speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text||'');u.lang=lang;speechSynthesis.speak(u);
}

/* ---------- files tab ---------- */
function visible(){
  const q=FQ.trim().toLowerCase();
  return docs.filter(d=>{
    if(FT==='h'){if(d.state!=='h')return false}else if(FT==='b'){if(d.state!=='b')return false}
    else{if(d.state!=='n')return false;if(FT!=='all'&&d.tag!==FT)return false}
    return !q||d.title.toLowerCase().includes(q)||tr(d.title).toLowerCase().includes(q)||(d.text||'').toLowerCase().includes(q)})}
const dstr=d=>d.at.toLocaleString(LOC(),{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'});
function card(d){
  const k=docs.indexOf(d);
  const act=d.state==='b'?`<button data-a="restore">${L('ফেরত আনুন|Restore')}</button><button class="r" data-a="purge">${L('স্থায়ীভাবে মুছুন|Delete forever')}</button>`
    :`<button data-a="share">${L('শেয়ার|Share')}</button><button class="r" data-a="word">${L('টু ওয়ার্ড|To Word')}</button><button data-a="view">${L('দেখুন|View')}</button>`;
  return `<div class="doc" data-k="${k}"><img src="${d.img}" alt=""><div><b>${d.title}</b><small>${dstr(d)} · ${bn(d.n)} পাতা${d.example?`<span class="tag">${L('উদাহরণ|Example')}</span>`:''}${d.dup?`<span class="tag" style="background:var(--accent-soft);color:var(--accent)">${L('ডুপ্লিকেট|Duplicate')}</span>`:''}${d.voice?`<span class="tag">🎙</span>`:''}</small><div class="dm">${act}</div></div>${d.state==='b'?'':`<button class="mn" data-a="menu" aria-label="আরও"><span data-i="dots"></span></button>`}</div>`}
function drawLists(){
  const e=`<div class="empty">${L('এখনো কোনো ফাইল নেই। প্রথম পাতাটি স্ক্যান করুন।|No files yet. Scan your first page.')}</div>`;
  const norm=docs.filter(d=>d.state==='n'),vis=visible();
  $('#recents').innerHTML=norm.slice(0,3).map(card).join('')||e;
  $('#allfiles').innerHTML=vis.map(card).join('')||(FT==='b'?`<div class="empty">${L('রিসাইকেল বিন খালি।|Recycle bin is empty.')}</div>`:FT==='h'?`<div class="empty">${L('গোপন ফোল্ডার খালি। ফাইলের ⋮ মেনু থেকে "গোপনে রাখুন" চাপুন।|Hidden folder is empty. Use “Hide” in a file’s ⋮ menu.')}</div>`:e);
  $('#cnt').textContent=norm.length?bn(norm.length)+'টি ফাইল':'';
  $('#fchips').innerHTML=TAGS.map(t=>`<button data-f="${t[0]}" class="${FT===t[0]?'on':''}"><span data-i="${t[2]}"></span>${t[1]}</button>`).join('');
  paint($('#p-home'));paint($('#p-files'));
  $$('#fchips button').forEach(b=>b.onclick=()=>{FT=b.dataset.f;drawLists()});
  $$('.doc [data-a]').forEach(b=>b.onclick=ev=>{ev.stopPropagation();docAct(docs[+b.closest('.doc').dataset.k],b.dataset.a)});
  if(typeof renderMe==='function')renderMe();
}
$('#fsearch').oninput=e=>{FQ=e.target.value;drawLists()};
function docAct(d,a){
  if(a==='share')return shareDoc(d);
  if(a==='word')return toast(L('ওয়ার্ডে রূপান্তর আসল অ্যাপে কাজ করবে|To Word works in the real app'));
  if(a==='view')return openDoc(d);
  if(a==='restore'){d.state='n';persist(d);drawLists();return toast(L('ফেরত আনা হয়েছে|Restored'))}
  if(a==='purge'){docs.splice(docs.indexOf(d),1);forget(d);drawLists();return toast(L('স্থায়ীভাবে মোছা হয়েছে|Deleted forever'))}
  if(a==='menu')return sheet(`<div class="grab"></div><h3>${d.title}<span class="sp"></span><button class="ib" id="sx" aria-label="বন্ধ"><span data-i="x"></span></button></h3>
    <button class="sbtn" data-m="share"><span data-i="share"></span>${L('শেয়ার (WhatsApp, Messenger, ইমেইল)|Share (WhatsApp, Messenger, email)')}</button>
    <button class="sbtn" data-m="pdf"><span data-i="dl"></span>${L('PDF ডাউনলোড|Download PDF')}</button>
    <button class="sbtn" data-m="word"><span data-i="word"></span>${L('টু ওয়ার্ড|To Word')}</button>
    <button class="sbtn" data-m="ocr"><span data-i="text"></span>${L('টেক্সট এক্সট্র্যাক্ট|Text Extract')}</button>
    <button class="sbtn" data-m="print"><span data-i="print"></span>${L('প্রিন্ট|Print')}</button>
    <button class="sbtn ${d.voice?'on':''}" data-m="voice"><span data-i="mic"></span>${d.voice?L('ভয়েস নোট আছে (মুছুন)|Voice note attached (remove)'):L('ভয়েস নোট যোগ করুন|Add voice note')}</button>
    <button class="sbtn" data-m="hide"><span data-i="lock"></span>${L('গোপনে রাখুন|Hide in secret folder')}</button>
    <button class="sbtn r" data-m="del"><span data-i="trash"></span>${L('মুছুন (রিসাইকেল বিনে যাবে)|Delete (goes to recycle bin)')}</button>`,s=>{
    s.querySelector('#sx').onclick=closeSheet;
    s.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const m=b.dataset.m;closeSheet();
      if(m==='share')shareDoc(d);else if(m==='pdf')downloadPdf(d);else if(m==='word')toast(L('ওয়ার্ডে রূপান্তর আসল অ্যাপে কাজ করবে|To Word works in the real app'));
      else if(m==='ocr'){toast(L('ক্যামেরা থেকে টেক্সট এক্সট্র্যাক্ট চালান|Run Text Extract from the camera'))}
      else if(m==='print')toast(L('প্রিন্ট ফোনের প্রিন্ট সার্ভিসে কাজ করবে|Printing uses the phone print service'));
      else if(m==='voice'){d.voice=!d.voice;persist(d);drawLists();toast(d.voice?L('ভয়েস নোট যোগ হয়েছে (নমুনা)|Voice note added (sample)'):L('ভয়েস নোট মুছেছে|Voice note removed'))}
      else if(m==='hide'){d.state='h';persist(d);drawLists();toast(L('গোপন ফোল্ডারে রাখা হয়েছে|Moved to the hidden folder'))}
      else if(m==='del'){d.state='b';persist(d);drawLists();toast(L('রিসাইকেল বিনে গেছে|Moved to the recycle bin'))}})});
}

/* ---------- me tab ---------- */
function info(title,body,btns,extra){
  sheet(`<div class="grab"></div><h3>${title}<span class="sp"></span><button class="ib" id="sx" aria-label="বন্ধ"><span data-i="x"></span></button></h3><p class="n">${body}</p>${extra||''}`+
    (btns||[]).map((b,i)=>`<button class="${b.p===0?'fbtn':'go'}" data-b="${i}" style="${b.p===0?'justify-content:center;margin-top:10px':'margin-top:14px'}">${b.t}</button>`).join(''),
    s=>{s.querySelector('#sx').onclick=closeSheet;s.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{closeSheet();const f=btns[b.dataset.b].fn;f&&f()})})}
function renderMe(){
  const B=$('#meBody');if(!B)return;
  const n=k=>docs.filter(d=>d.state===k).length,dup=docs.filter(d=>d.dup&&d.state!=='b').length;
  const row=(id,ic,t,v)=>`<button class="row" data-r="${id}"><span data-i="${ic}"></span>${t}<small>${v||''}</small></button>`;
  B.innerHTML=`<div class="mehead"><img src="${document.querySelector('.brand img').src}" alt="FileBox"><div><b>${L('ফাইল ডক স্ক্যানার|File Doc Scanner')}</b><small>${L('সংস্করণ|Version')} ${VER_TXT}</small><div class="badges"><span>${L('বিজ্ঞাপনমুক্ত|Ad-free')}</span><span>${L('ওয়াটারমার্ক নেই|No watermark')}</span></div></div></div>
  <div class="msec">${L('অ্যাপ|App')}</div><div class="me">
    ${row('lang','globe',L('ভাষা|Language'),S.lang==='en'?'English':'বাংলা')}
    ${row('theme','moon',L('থিম বদলান|Switch theme'),'')}
    ${row('upd','dl',L('অ্যাপ আপডেট|App update'),UPD.pending?L('নতুন সংস্করণ তৈরি|New version ready'):(S.autoUpd?L('অটো চালু|Auto on'):L('অটো বন্ধ|Auto off')))}
    <button class="row" data-r="lock"><span data-i="lock"></span>${L('অ্যাপ লক (ফিঙ্গারপ্রিন্ট বা PIN)|App lock (fingerprint or PIN)')}<span class="sw2 ${S.appLock?'on':''}" style="margin-left:auto"></span></button></div>
  <div class="msec">${L('ফাইল ও নিরাপত্তা|Files & security')}</div><div class="me">
    ${row('hidden','lock',L('গোপন ফোল্ডার|Hidden folder'),n('h')||'')}
    ${row('bin','trash',L('রিসাইকেল বিন|Recycle bin'),n('b')||'')}
    ${row('dups','dup',L('ডুপ্লিকেট ফাইল|Duplicate files'),dup||'')}
    ${row('naming','list',L('অটো নাম, ফোল্ডার ও ট্যাগ|Auto names, folders & tags'),'')}</div>
  <div class="msec">${L('ব্যাকআপ ও শেয়ার|Backup & share')}</div><div class="me">
    ${row('drive','cloud',L('Google Drive ব্যাকআপ|Google Drive backup'),'')}
    ${row('wifi','wifi',L('Wi-Fi দিয়ে কম্পিউটারে পাঠান|Send to PC over Wi-Fi'),'')}</div>
  <div class="msec">${L('সাহায্য|Help')}</div><div class="me">
    ${row('widget','widget',L('হোম স্ক্রিন উইজেট|Home-screen widget'),'')}
    ${row('update','dl',L('অ্যাপ আপডেট|App update'),'')}
    ${row('support','chat',L('WhatsApp সাপোর্ট|WhatsApp support'),'')}</div>`;
  paint(B);
  const H={
   upd:updSheet,lang:langSheet,theme:()=>{const r=document.documentElement;r.dataset.theme=r.dataset.theme==='dark'?'light':'dark'},
   lock:()=>{ if(S.appLock){S.appLock=false;saveS();renderMe();return toast(L('অ্যাপ লক বন্ধ|App lock off'))}
     info(L('অ্যাপ লক|App lock'),L('ফাইল খুলতে ফিঙ্গারপ্রিন্ট বা ৪ ডিজিটের PIN লাগবে।|Opening files will need a fingerprint or a 4-digit PIN.'),
      [{t:L('চালু করুন|Turn on'),fn:()=>{S.appLock=true;saveS();renderMe();toast(L('অ্যাপ লক চালু (নমুনা)|App lock on (sample)'))}}],
      `<div class="cs" style="margin-bottom:4px"><button class="on">${L('ফিঙ্গারপ্রিন্ট|Fingerprint')}</button><button>PIN</button></div>`);
     $$('#sheet .cs button').forEach(b=>b.onclick=()=>$$('#sheet .cs button').forEach(x=>x.classList.toggle('on',x===b)))},
   hidden:()=>{FT='h';tab('files');drawLists()},bin:()=>{FT='b';tab('files');drawLists()},
   dups:()=>{const ds=docs.filter(d=>d.dup&&d.state!=='b');
     sheet(`<div class="grab"></div><h3>${L('ডুপ্লিকেট ফাইল|Duplicate files')}<span class="sp"></span><button class="ib" id="sx" aria-label="বন্ধ"><span data-i="x"></span></button></h3>`+
      (ds.map((d,i)=>`<div class="sbtn"><img src="${d.img}" alt="" style="width:34px;height:44px;border-radius:5px;object-fit:cover"><span style="flex:1">${d.title}</span><button class="r" data-x="${i}" style="color:var(--accent);font-weight:700">${L('মুছুন|Delete')}</button></div>`).join('')||`<p class="n">${L('কোনো ডুপ্লিকেট নেই। একই ছবি দুবার সেভ করলে এখানে জানানো হবে।|No duplicates. If the same scan is saved twice you will be told here.')}</p>`),
      s=>{s.querySelector('#sx').onclick=closeSheet;s.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{ds[b.dataset.x].state='b';closeSheet();drawLists();toast(L('রিসাইকেল বিনে গেছে|Moved to the recycle bin'))})})},
   naming:()=>info(L('অটো নাম, ফোল্ডার ও ট্যাগ|Auto names, folders & tags'),L('স্ক্যান করলে ফাইল নিজে নাম পায়, যেমন NID_2026-11-30, আর NID, সার্টিফিকেট, জমির কাগজ, রসিদ ফোল্ডারে সাজানো থাকে। ফাইল ট্যাবের ওপরের বাটনে ফোল্ডার বদলান।|Scans are named automatically, for example NID_2026-11-30, and sorted into NID, certificate, land and receipt folders. Switch folders with the chips on the Files tab.'),[{t:L('ফাইল ট্যাবে যান|Go to Files'),fn:()=>{FT='all';tab('files');drawLists()}}]),
   drive:()=>openTool('gdrive'),wifi:()=>openTool('wifipc'),
   widget:()=>info(L('হোম স্ক্রিন উইজেট|Home-screen widget'),L('ফোনের হোম স্ক্রিনে উইজেট বসালে এক ট্যাপে স্ক্যান শুরু হবে। আসল অ্যাপে ফোনের উইজেট মেনু থেকে "ফাইল ডক স্ক্যানার" বেছে নিন।|A widget on the phone home screen starts a scan in one tap. In the real app add it from the phone’s widget menu.'),[{t:L('বুঝেছি|Got it')}]),
   update:()=>info(L('অ্যাপ আপডেট|App update'),L('আপনি সর্বশেষ সংস্করণ 1.0 ব্যবহার করছেন। নতুন সংস্করণ এলে Play Store ছাড়াই অ্যাপের ভেতর থেকে আপডেট করা যাবে।|You are on the latest version 1.0. New versions can be installed from inside the app, without the Play Store.'),[{t:L('আপডেট খুঁজুন|Check for updates'),fn:()=>toast(L('নতুন সংস্করণ নেই|No new version'))}]),
   support:()=>info(L('WhatsApp সাপোর্ট|WhatsApp support'),L('সমস্যা বা প্রশ্ন লিখুন, WhatsApp-এ সরাসরি সাপোর্ট টিমের কাছে যাবে।|Write your problem or question and it goes straight to the support team on WhatsApp.'),[{t:L('WhatsApp-এ পাঠান|Send on WhatsApp'),fn:()=>toast(L('আসল অ্যাপে WhatsApp খুলবে|WhatsApp opens in the real app'))}],`<textarea class="inp" placeholder="${L('আপনার বার্তা|Your message')}" aria-label="${L('বার্তা|Message')}"></textarea>`)
  };
  B.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>H[b.dataset.r]())
}

/* ---------- Text Extract dialog extras ---------- */
const BN=/[ঀ-৿]/;
$$('#oLg button').forEach((b,i)=>b.onclick=()=>{const m=['ben','eng','ben+eng'][i];if(m===oMode&&$('#odlg').classList.contains('on'))return;oMode=m;ocrSheet()});
const docTitle=()=>((cur&&cur.name)||'Scan').replace(/[\\/:*?"<>|]+/g,'_').trim()||'Scan';
$('#oTxtB').onclick=async()=>{const t=$('#oTxt').value;if(!t.trim())return toast(L('আগে লেখা শনাক্ত করুন|Extract some text first'));
  if(await saveBlob(new Blob(['﻿'+t],{type:'text/plain;charset=utf-8'}),docTitle()+'.txt'))toast(L('Text ফাইল সেভ হয়েছে|Text file saved'))};
$('#oWord').onclick=async()=>{const t=$('#oTxt').value;if(!t.trim())return toast(L('আগে লেখা শনাক্ত করুন|Extract some text first'));
  if(await saveBlob(docxBlob(t),docTitle()+'.docx'))toast(L('Word ফাইল সেভ হয়েছে|Word file saved'))};
$('#oSpeak').onclick=()=>speak($('#oTxt').value,BN.test($('#oTxt').value)?'bn-BD':'en-US');
$('#oTrans').onclick=async()=>{const t=$('#oTxt').value.trim();if(!t)return toast(L('আগে লেখা শনাক্ত করুন|Extract some text first'));
  if(!('Translator' in self))return toast(L('এই ব্রাউজারে অনুবাদ এখনো নেই|Translation is not available in this browser yet'));
  try{const src=BN.test(t)?'bn':'en',tl=await Translator.create({sourceLanguage:src,targetLanguage:src==='bn'?'en':'bn'});$('#oTxt').value=await tl.translate(t);toast(src==='bn'?L('ইংরেজিতে অনুবাদ|Translated to English'):L('বাংলায় অনুবাদ|Translated to Bangla'))}
  catch(e){toast(L('অনুবাদ করা যায়নি|Could not translate'))}};

/* ---------- Word (.docx) writer: plain zip, no libraries ---------- */
const CRCT=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
function crc32(u){let c=0xFFFFFFFF;for(let i=0;i<u.length;i++)c=CRCT[(c^u[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0}
function zipStore(files){
  const enc=new TextEncoder(),parts=[],cen=[];let off=0;const dt=new Date(),time=(dt.getHours()<<11)|(dt.getMinutes()<<5)|(dt.getSeconds()>>1),date=((dt.getFullYear()-1980)<<9)|((dt.getMonth()+1)<<5)|dt.getDate();
  for(const[name,data]of files){const nb=enc.encode(name),crc=crc32(data),lh=new DataView(new ArrayBuffer(30));
    lh.setUint32(0,0x04034b50,true);lh.setUint16(4,20,true);lh.setUint16(6,0x0800,true);lh.setUint16(8,0,true);lh.setUint16(10,time,true);lh.setUint16(12,date,true);lh.setUint32(14,crc,true);lh.setUint32(18,data.length,true);lh.setUint32(22,data.length,true);lh.setUint16(26,nb.length,true);lh.setUint16(28,0,true);
    parts.push(new Uint8Array(lh.buffer),nb,data);
    const ch=new DataView(new ArrayBuffer(46));ch.setUint32(0,0x02014b50,true);ch.setUint16(4,20,true);ch.setUint16(6,20,true);ch.setUint16(8,0x0800,true);ch.setUint16(10,0,true);ch.setUint16(12,time,true);ch.setUint16(14,date,true);ch.setUint32(16,crc,true);ch.setUint32(20,data.length,true);ch.setUint32(24,data.length,true);ch.setUint16(28,nb.length,true);ch.setUint32(42,off,true);
    cen.push(new Uint8Array(ch.buffer),nb);off+=30+nb.length+data.length}
  const csz=cen.reduce((a,b)=>a+b.length,0),end=new DataView(new ArrayBuffer(22));end.setUint32(0,0x06054b50,true);end.setUint16(8,files.length,true);end.setUint16(10,files.length,true);end.setUint32(12,csz,true);end.setUint32(16,off,true);
  return new Blob([...parts,...cen,new Uint8Array(end.buffer)],{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'})}
function docxBlob(text){
  const enc=new TextEncoder(),esc=x=>x.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const paras=text.replace(/\r/g,'').split('\n').map(l=>l.trim()?`<w:p><w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Nirmala UI"/><w:sz w:val="24"/><w:szCs w:val="24"/></w:rPr><w:t xml:space="preserve">${esc(l)}</w:t></w:r></w:p>`:'<w:p/>').join('');
  const doc=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${paras}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr></w:body></w:document>`;
  const ct='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>';
  const rels='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>';
  return zipStore([['[Content_Types].xml',enc.encode(ct)],['_rels/.rels',enc.encode(rels)],['word/document.xml',enc.encode(doc)]])}


/* ---------- automatic updates ----------
   Online: the app looks for a newer build (version.json), pulls the new files into its offline cache in the background,
   and switches to them (a) when the app is in the background, (b) after midnight (00:00-05:00) when it is idle,
   or (c) the next time it is opened. It never reloads while you are editing or have a sheet open. */
const hourNow=()=>window.__fakeHour!=null?window.__fakeHour:new Date().getHours();
let lastTouch=Date.now();['pointerdown','keydown','touchstart','scroll'].forEach(ev=>addEventListener(ev,()=>{lastTouch=Date.now()},{passive:true,capture:true}));
async function updWarm(){
  try{const reg=navigator.serviceWorker&&await navigator.serviceWorker.getRegistration();if(reg){reg.update().catch(()=>{});if(reg.active)reg.active.postMessage('precache')}}catch(e){}
  await Promise.all(['index.html','style.css','app.js'].map(f=>fetch(f,{cache:'reload'}).catch(()=>{})))}
async function updCheck(){
  if(UPD.checking)return'busy';if(navigator.onLine===false)return'offline';
  UPD.checking=true;
  try{const r=await fetch('version.json',{cache:'no-store'});if(!r.ok)throw 0;const j=await r.json();UPD.last=Date.now();UPD.latest=j.build||APP_VER;
    if(j.build&&j.build!==APP_VER){await updWarm();UPD.pending=true;UPD.force=!!j.force;try{renderMe()}catch(e){}if(UPD.force)updUrgent();return'new'}
    UPD.pending=false;return'same'}
  catch(e){return'error'}finally{UPD.checking=false}}
const updBusy=()=>!!cur||$('#sbg').classList.contains('on')||$('#ocrov').classList.contains('on')||$('#odlg').classList.contains('on')||!$('#s-main').classList.contains('on');
function updApply(force){
  if(!UPD.pending||(!S.autoUpd&&!force)||updBusy())return false;
  try{const t=+sessionStorage.getItem('fds-upd')||0;if(!force&&Date.now()-t<600000)return false;sessionStorage.setItem('fds-upd',String(Date.now()))}catch(e){}
  UPD.pending=false;location.reload();return true}
/* urgent update: the commit message contained [urgent] -> version.json says force:true -> switch as soon as nothing is being edited, any time of day, even if auto-update is off */
function updUrgent(){
  if(!UPD.pending||!UPD.force)return;
  try{if(sessionStorage.getItem('fds-forced')===UPD.latest)return}catch(e){}
  if(!updBusy()){try{sessionStorage.setItem('fds-forced',UPD.latest)}catch(e){}toast(L('জরুরি আপডেট চালু হচ্ছে…|Applying an urgent update…'));setTimeout(()=>updApply(true),900);return}
  if(cur&&!$('#sbg').classList.contains('on'))info(L('জরুরি আপডেট|Urgent update'),L('একটি জরুরি ফিক্স এসেছে। কাজ সেভ করে আপডেট নিন।|An urgent fix is available. Save your work, then update.'),
    [{t:L('সেভ করে আপডেট|Save and update'),fn:()=>{try{sessionStorage.setItem('fds-forced',UPD.latest)}catch(e){}$('#saveBtn').click();setTimeout(()=>updApply(true),1800)}},{t:L('পরে|Later'),p:0}])}
function updTick(){
  if(UPD.pending&&UPD.force)updUrgent();
  if(!UPD.pending||!S.autoUpd)return;
  if(document.hidden){updApply();return}
  if(hourNow()<5&&Date.now()-lastTouch>60000)updApply()}
function updSheet(){
  const st=UPD.pending?L('নতুন সংস্করণ নামানো হয়েছে, রাতে বা পরের বার খুললে চালু হবে।|A new version is downloaded. It starts after midnight or the next time you open the app.'):L('আপনি সর্বশেষ সংস্করণে আছেন।|You are on the latest version.');
  info(L('অ্যাপ আপডেট|App update'),`${L('সংস্করণ|Version')} ${VER_TXT}<br>${st}<br><br>${L('ইন্টারনেট থাকলে অ্যাপ নিজে নতুন সংস্করণ নামিয়ে রাখে এবং রাত ১২টার পর (বা অ্যাপ ব্যাকগ্রাউন্ডে থাকলে) নিজে চালু করে। আপনার ফাইল সংরক্ষিত থাকে।|With internet, the app downloads new versions by itself and starts them after midnight (or while it is in the background). Your files stay saved.')}`,
    [{t:L('এখনই আপডেট দেখুন|Check for updates now'),fn:async()=>{toast(L('দেখা হচ্ছে…|Checking…'));const r=await updCheck();
        if(r==='new'){if(updBusy())toast(L('আপডেট তৈরি। কাজ সেভ করে আবার চাপুন|Update ready. Save your work and tap again'));else{toast(L('আপডেট চালু হচ্ছে…|Updating…'));setTimeout(()=>updApply(true),700)}}
        else if(r==='same')toast(L('আপনি সর্বশেষ সংস্করণে আছেন|You are on the latest version'));else if(r==='offline')toast(L('ইন্টারনেট নেই|You are offline'));else toast(L('আপডেট দেখা যায়নি|Could not check for updates'))}},
     {t:S.autoUpd?L('অটো আপডেট বন্ধ করুন|Turn auto update off'):L('অটো আপডেট চালু করুন|Turn auto update on'),p:0,fn:()=>{S.autoUpd=!S.autoUpd;saveS();renderMe()}}])}
if(sessionStorage.getItem('fds-upd')&&Date.now()-(+sessionStorage.getItem('fds-upd'))<20000)setTimeout(()=>toast(L('অ্যাপ নতুন সংস্করণে আপডেট হয়েছে|App updated to the newest version')),900);
setTimeout(updCheck,4000);setInterval(updCheck,30*60*1000);setInterval(updTick,60000);
addEventListener('online',()=>updCheck());
document.addEventListener('visibilitychange',()=>{if(document.hidden)updTick();else if(Date.now()-UPD.last>10*60*1000)updCheck()});

/* ---------- boot ---------- */
renderTools();drawLists();renderMe();paint(document.body);

$('#langChip').onclick=()=>setLang(S.lang==='en'?'bn':'en');
startI18N();setLang(S.lang);
