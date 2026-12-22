/**
 * Daruthanzeel Academy - Bilingual Localization Engine (English & Malayalam)
 * Provides comprehensive translation, persistent language selection, and typography management.
 */

(function () {
  'use strict';

  const STORAGE_KEY = 'dt_selected_lang';
  const DEFAULT_LANG = 'en';

  const TRANSLATIONS = {
    en: {
      // Navigation
      "nav.skip": "Skip to main content",
      "nav.home": "Home",
      "nav.about": "About",
      "nav.academics": "Academics",
      "nav.activities": "Activities",
      "nav.sports": "Sport (Video)",
      "nav.arts": "Arts & Sargavasantham (Video)",
      "nav.extracurricular": "Tour & Al-Falah Program",
      "nav.gallery": "Gallery",
      "nav.contact": "Contact",
      "nav.inquire": "Inquire Now",
      "nav.inquire_full": "Apply / Inquire Now",
      "nav.lang_label": "Language:",

      // Header Brand
      "brand.name": "Daruthanzeel Academy",
      "brand.tagline": "Center for Academic Excellence & Character Building",

      // Common Actions
      "btn.read_more": "Read More",
      "btn.view_all": "View All",
      "btn.learn_more": "Learn More",
      "btn.contact_us": "Contact Us",
      "btn.submit": "Submit Application",
      "btn.send_message": "Send Message",
      "btn.explore": "Explore",
      "btn.apply_now": "Apply Now",

      // Index Page - Hero
      "index.hero.badge": "Wisdom Education Board • Kulangarapeedika",
      "index.hero.title": "Rooted in Values, <span class=\"text-gold\">Shaping Minds</span> for Tomorrow",
      "index.hero.lead": "<strong>Daruthanzeel Academy</strong>, Kulangarapeedika (Kozhikode South), is a systematic madrasa and educational institution imparting authentic religious knowledge and moral character through modern, student-friendly methodologies.",
      "index.hero.discover": "About the Academy",
      "index.hero.inquire": "Admissions Inquiry",
      "index.hero.badge_text": "Daruthanzeel Academy",
      "index.hero.badge_sub": "Kulangarapeedika, Kozhikode",

      // Index Stats / Highlights
      "index.stats.distinction": "Wisdom Education Board Affiliated",
      "index.stats.ratio": "Al-Falah Program & Madrasa Wing",
      "index.stats.activities": "WiSE, Book Talk & Sargavasantham",
      "index.stats.legacy": "Kulangarapeedika, Kozhikode",

      // Index About Section
      "index.about.tag": "About The Institution",
      "index.about.title": "A Heritage of Purposeful Education",
      "index.about.lead": "Daruthanzeel Academy is dedicated to delivering systematic education blending modern scientific methodologies with timeless Islamic moral values.",
      "index.purpose.title": "Our Purpose",
      "index.purpose.quote": "\"Daruthanzeel Academy is a structured institution designed to impart religious and moral teachings simply and efficiently to the new generation using contemporary, scientific methodologies.\"",
      "index.purpose.desc": "Imparting religious teachings simply and efficiently to the new generation using modern and scientific methods.",
      "index.vision.title": "Our Vision",
      "index.vision.quote": "\"Transforming student perspectives and personality in harmony with Islamic values is our core foundation. Alongside this, we foster intellectual development, identify creative talents, and direct them toward moral goodness.\"",
      "index.vision.desc": "Transforming student perspectives with Islamic values, fostering intellectual growth, and directing creative talents toward goodness.",

      // Index Academics Section
      "index.academics.tag": "Academic Programs",
      "index.academics.title": "Comprehensive Learning Pathways",
      "index.academics.subtitle": "Structured curricula tailored to inspire critical enquiry, scientific temper, and strong character at every development milestone.",
      "index.primary.title": "Primary Wing (Grades 1 - 5)",
      "index.primary.desc": "Foundation in analytical numeracy, linguistic literacy, environmental inquiry, artistic expression, and moral stories.",
      "index.middle.title": "Middle Wing (Grades 6 - 8)",
      "index.middle.desc": "Rigorous disciplinary learning in sciences, mathematics, languages, social studies, and introductory computing.",
      "index.secondary.title": "Secondary Wing (Grades 9 - 12)",
      "index.secondary.desc": "Advanced board curriculum preparation, laboratory investigations, career mentoring, and leadership opportunities.",
      "index.academics.btn": "View Complete Curriculum & Schedule",

      // Index Activities Section
      "index.activities.tag": "Campus Life",
      "index.activities.title": "Empowering Every Dimension of Student Potential",
      "index.activities.subtitle": "Education flourishes beyond classrooms through rich athletic tournaments, cultural showcases, and student clubs.",
      "index.sports.title": "Sports & Physical Training",
      "index.sports.desc": "Football, cricket, badminton, track and field under certified athletic mentorship, building grit and teamwork.",
      "index.arts.title": "Arts, Speech & Literature",
      "index.arts.desc": "Elocution, creative writing, Arabic calligraphy, and cultural festivals cultivating confident public voices.",
      "index.clubs.title": "Student Clubs & Social Service",
      "index.clubs.desc": "Science exhibitions, environmental stewardship drives, coding clubs, and active community outreach initiatives.",
      "index.activities.btn": "Explore Student Activities",

      // Index Why Choose Us
      "index.why.tag": "Why Daruthanzeel",
      "index.why.title": "Hallmarks of Our Educational Excellence",
      "index.why.p1_title": "Moral & Spiritual Grounding",
      "index.why.p1_desc": "Integrating ethical wisdom and empathy with everyday academic conduct and community life.",
      "index.why.p2_title": "Qualified & Dedicated Faculty",
      "index.why.p2_desc": "Accomplished mentors devoted to personal student guidance, conceptual clarity, and individual care.",
      "index.why.p3_title": "Modern Campus Infrastructure",
      "index.why.p3_desc": "Well-equipped science labs, expansive library, multimedia classrooms, and dedicated sports grounds.",
      "index.why.p4_title": "Holistic Student Development",
      "index.why.p4_desc": "Balanced focus on intellectual rigor, physical vitality, artistic expression, and civic responsibility.",

      // Index CTA Section
      "index.cta.title": "Begin Your Child's Journey of Excellence",
      "index.cta.desc": "Admissions are open for the upcoming academic session. Schedule a campus visit or submit an inquiry to learn more about our community.",
      "index.cta.apply": "Apply for Admission",
      "index.cta.contact": "Speak with Our Admissions Team",

      // About Page
      "about.hero.title": "About Daruthanzeel Academy",
      "about.hero.desc": "A distinguished legacy of intellectual rigor, moral stewardship, and dedicated civic service.",
      "about.history.tag": "History & Foundation",
      "about.history.title": "Established with a Steadfast Vision for Tomorrow",
      "about.history.p1": "Founded with a clear vision, Daruthanzeel Academy emerged from a shared commitment to bridge uncompromising academic excellence with timeless moral grounding. What began as an aspirational institution has steadily matured into one of the region's foremost centers for comprehensive education.",
      "about.history.p2": "Over the years, the institution has nurtured young learners who have excelled in academics, WiSE Scholarship, Book Talk, and moral leadership. We continuously upgrade our teaching methods while holding firm to our foundational ethos of integrity and selfless service.",
      "about.history.faculty": "Committed Faculty",
      "about.history.alumni": "Community Reach",
      "about.ethos.tag": "Core Philosophy & Vision",
      "about.ethos.title": "Our Guiding Ethos & Institutional Vision",
      "about.ethos.subtitle": "Every academic program and extracurricular activity at Daruthanzeel Academy is anchored in our core commitment to modern scientific education and timeless Islamic values.",
      "about.mission.title": "Our Mission",
      "about.mission.text": "\"Daruthanzeel Academy is a structured institution designed to impart religious education simply, efficiently, and dynamically to the modern generation using contemporary and scientific methodologies.\"",
      "about.vision.title": "Vision & Values",
      "about.vision.text": "\"Transforming the outlook and character of students in harmony with Islamic values is our core foundation. Alongside this, we foster intellectual development, identify creative talents, and direct them toward moral goodness.\"",
      "about.civic.title": "Civic Awareness & Social Resilience",
      "about.civic.text": "\"We envision building a generation of students possessing deep civic consciousness who actively contribute to family and society while standing as a resolute barrier against social vices.\"",
      "about.obj.tag": "Strategic Objectives",
      "about.obj.title": "What We Strive to Cultivate",
      "about.obj.subtitle": "Structured goals guiding our educators, curriculum committees, and student leadership bodies.",
      "about.obj1.title": "Academic Mastery",
      "about.obj1.desc": "Ensuring strong conceptual understanding, critical enquiry, and scientific temper across all subjects.",
      "about.obj2.title": "Character & Ethics",
      "about.obj2.desc": "Instilling timeless virtues of honesty, empathy, civic responsibility, and mutual respect.",
      "about.obj3.title": "Holistic Wellbeing",
      "about.obj3.desc": "Promoting robust physical health, emotional resilience, and artistic flair through structured sports and arts.",
      "about.obj4.title": "Global Readiness",
      "about.obj4.desc": "Equipping students with modern technological literacy, communicative competence, and adaptive problem-solving skills.",

      // Academics Page
      "academics.hero.title": "Academic Programs & Schedule",
      "academics.hero.desc": "A rigorous, stimulating curriculum that balances deep conceptual mastery with moral grounding.",
      "academics.curriculum.tag": "Curriculum Framework",
      "academics.curriculum.title": "Courses & Class Divisions",
      "academics.curriculum.subtitle": "Structured educational pathways tailored to different age groups and development milestones.",
      "academics.primary.title": "Primary Wing (Grades 1 - 5)",
      "academics.primary.desc": "Emphasis on fundamental literacy, analytical numeracy, environmental science, art, moral values, and interactive physical play.",
      "academics.primary.item1": "Activity-based learning & exploration",
      "academics.primary.item2": "Phonics and language laboratories",
      "academics.primary.item3": "Creative expression & motor skill development",
      "academics.middle.title": "Middle Wing (Grades 6 - 8)",
      "academics.middle.desc": "Transition toward disciplinary study in Mathematics, Integrated Science, Social Studies, Second Languages, and Computer Science.",
      "academics.middle.item1": "Hands-on laboratory experiments",
      "academics.middle.item2": "Project-based collaborative learning",
      "academics.middle.item3": "Introduction to computer science & coding",
      "academics.secondary.title": "Secondary Wing (Grades 9 - 12)",
      "academics.secondary.desc": "Intensive preparation for competitive national board certifications with specialized tracks in Pure Sciences, Commerce, and Humanities.",
      "academics.secondary.item1": "Rigorous board examination coaching",
      "academics.secondary.item2": "Individualized academic mentoring",
      "academics.secondary.item3": "Career counselling & entrance exam preparation",
      "academics.schedule.tag": "Daily Routine",
      "academics.schedule.title": "Structured Academic Timetable",
      "academics.schedule.subtitle": "A well-balanced day designed to maximize focused learning, spiritual reflection, and active recreation.",
      "academics.admissions.tag": "Enrollment",
      "academics.admissions.title": "Admission Procedure",
      "academics.admissions.subtitle": "We welcome students from all backgrounds who demonstrate a genuine desire for learning and positive character.",

      // Activities Page
      "activities.hero.title": "Sport, Arts, Study Tour & Al-Falah",
      "activities.hero.desc": "Watch full Sport and Arts (Sargavasantham) videos, explore our Study Tour gallery, and view the Al-Falah Program video.",
      "activities.sports.tag": "Athletic Excellence",
      "activities.sports.title": "Sports & Physical Education",
      "activities.sports.desc": "Physical fitness, discipline, resilience, and team spirit are integral to every student's daily campus life.",
      "activities.sports.football": "Football & Soccer",
      "activities.sports.cricket": "Cricket Academy",
      "activities.sports.badminton": "Badminton & Indoor Games",
      "activities.sports.athletics": "Track & Field Athletics",
      "activities.arts.tag": "Creative Expression",
      "activities.arts.title": "Arts, Literature & Cultural Pursuits",
      "activities.arts.desc": "Unlocking imaginative potential, public speaking prowess, and cultural appreciation through organized events.",
      "activities.arts.elocution": "Elocution & Debate Society",
      "activities.arts.calligraphy": "Calligraphy & Islamic Art",
      "activities.arts.nasheed": "Nasheed & Vocal Music",
      "activities.arts.writing": "Creative Writing & Journalism",
      "activities.clubs.tag": "Enrichment",
      "activities.clubs.title": "Student Clubs & Societal Initiatives",
      "activities.clubs.desc": "Empowering students to take leadership roles, pursue passions, and make meaningful social contributions.",
      "activities.clubs.science": "Science & Innovation Club",
      "activities.clubs.eco": "Eco & Nature Conservation Club",
      "activities.clubs.social": "Social Service & Relief Guild",
      "activities.clubs.literary": "Literary & Heritage Circle",

      // Gallery Page
      "gallery.hero.title": "Photo Gallery & Campus Life",
      "gallery.hero.desc": "Genuine photographs from WiSE Scholarship, Book Talk 2026, Al-Falah Program, Hadiya Balasanganam, Parents' Conference, and campus celebrations at Daruthanzeel Academy.",
      "gallery.filter.all": "All Photos",
      "gallery.filter.campus": "Campus & Assembly",
      "gallery.filter.sports": "Student Life & Art",
      "gallery.filter.arts": "Awards, WiSE & Book Talk",
      "gallery.filter.academics": "Programs & Events",

      // Contact Page
      "contact.hero.title": "Connect With Our Team",
      "contact.hero.desc": "Have questions about admissions, academic programs, or campus facilities? We are here to assist you.",
      "contact.form.tag": "Inquiry Form",
      "contact.form.title": "Send Us a Message",
      "contact.form.subtitle": "Fill out the form below and our admissions office will reach back within one business day.",
      "contact.form.name": "Full Name",
      "contact.form.name_placeholder": "Enter your full name",
      "contact.form.email": "Email Address",
      "contact.form.email_placeholder": "name@example.com",
      "contact.form.phone": "Phone / Mobile Number",
      "contact.form.phone_placeholder": "+91 98765 43210",
      "contact.form.grade": "Grade / Program Applying For",
      "contact.form.grade_select": "Select Grade Level",
      "contact.form.grade_primary": "Primary Wing (Grades 1 - 5)",
      "contact.form.grade_middle": "Middle Wing (Grades 6 - 8)",
      "contact.form.grade_secondary": "Secondary Wing (Grades 9 - 12)",
      "contact.form.grade_general": "General Inquiry",
      "contact.form.message": "Message / Inquiry Details",
      "contact.form.message_placeholder": "Please tell us about your query, student's background, or required information...",
      "contact.form.submit": "Submit Inquiry",
      "contact.info.tag": "Contact Information",
      "contact.info.title": "Reach Us Directly",
      "contact.info.address_title": "Campus Address",
      "contact.info.phone_title": "Telephone & WhatsApp",
      "contact.info.email_title": "Email Support",
      "contact.info.hours_title": "Administrative Hours",
      "contact.info.hours_desc": "Daily Madrasa — Mon–Fri: Morning 6:30–8:00 AM & Evening 4:30–6:00 PM | Sunday: 6:30 AM – 11:30 AM",

      // Footer
      "footer.about_title": "Daruthanzeel Academy",
      "footer.about_desc": "A distinguished educational institution combining modern academic excellence with timeless Islamic moral values and ethical leadership.",
      "footer.quick_links": "Quick Links",
      "footer.academic_wings": "Academic Wings",
      "footer.primary_wing": "Primary Wing (Grades 1 - 5)",
      "footer.middle_wing": "Middle Wing (Grades 6 - 8)",
      "footer.secondary_wing": "Secondary Wing (Grades 9 - 12)",
      "footer.contact_title": "Campus Office",
      "footer.rights": "Daruthanzeel Academy. All rights reserved.",
      "footer.privacy": "Privacy Policy",
      "footer.terms": "Terms & Conditions",
      "footer.sitemap": "Sitemap"
    },

    ml: {
      // Navigation
      "nav.skip": "പ്രധാന ഉള്ളടക്കത്തിലേക്ക് പോവുക",
      "nav.home": "ഹോം",
      "nav.about": "ഞങ്ങളെക്കുറിച്ച്",
      "nav.academics": "അക്കാദമിക്സ്",
      "nav.activities": "പ്രവർത്തനങ്ങൾ",
      "nav.sports": "സ്പോർട്സ് (വീഡിയോ)",
      "nav.arts": "ആർട്സ് & സർഗ്ഗവസന്തം (വീഡിയോ)",
      "nav.extracurricular": "ടൂർ & അൽ ഫലാഹ് പ്രോഗ്രാം",
      "nav.gallery": "ഗ്യാലറി",
      "nav.contact": "ബന്ധപ്പെടുക",
      "nav.inquire": "അഡ്മിഷൻ അന്വേഷണം",
      "nav.inquire_full": "ഇപ്പോൾ അപേക്ഷിക്കുക / ബന്ധപ്പെടുക",
      "nav.lang_label": "ഭാഷ മാറ്റുക:",

      // Header Brand
      "brand.name": "ദാറുത്തൻസീൽ അക്കാദമി",
      "brand.tagline": "വിദ്യാഭ്യാസ മികവും ഉത്തമ സ്വഭാവ രൂപീകരണവും",

      // Common Actions
      "btn.read_more": "കൂടുതൽ വായിക്കുക",
      "btn.view_all": "എല്ലാം കാണുക",
      "btn.learn_more": "കൂടുതലറിയുക",
      "btn.contact_us": "ബന്ധപ്പെടുക",
      "btn.submit": "അപേക്ഷ സമർപ്പിക്കുക",
      "btn.send_message": "സന്ദേശം അയക്കുക",
      "btn.explore": "കണ്ടറിയുക",
      "btn.apply_now": "ഇപ്പോൾ അപേക്ഷിക്കുക",

      // Index Page - Hero
      "index.hero.badge": "അംഗീകൃത ഉന്നത വിദ്യാഭ്യാസ കേന്ദ്രം",
      "index.hero.title": "ബൗദ്ധിക മികവ് വളർത്തുന്നു, <span class=\"text-gold\">ഉത്തമ സ്വഭാവ രൂപീകരണം</span> നാളേക്ക് വേണ്ടി",
      "index.hero.lead": "കോഴിക്കോട് സൗത്ത് കുളങ്ങരപ്പീടികയിലെ <strong>ദാറുത്തൻസീൽ അക്കാദമി</strong>, ആധുനികവും ശാസ്ത്രീയവുമായ രീതികളിലൂടെ പുതുതലമുറയ്ക്ക് ഇസ്ലാമിക മൂല്യങ്ങളും ധാർമ്മിക വിദ്യാഭ്യാസവും പകർന്നുനൽകുന്ന ഉന്നത പഠനകേന്ദ്രമാണ്.",
      "index.hero.discover": "സ്ഥാപനത്തെക്കുറിച്ചറിയുക",
      "index.hero.inquire": "അഡ്മിഷൻ അന്വേഷണം",
      "index.hero.badge_text": "ദാറുത്തൻസീൽ അക്കാദമി",
      "index.hero.badge_sub": "കുളങ്ങരപ്പീടിക, കോഴിക്കോട്",

      // Index Stats
      "index.stats.distinction": "വിസ്ഡം എഡ്യൂക്കേഷൻ ബോർഡ് അഫിലിയേഷൻ",
      "index.stats.ratio": "അൽ ഫലാഹ് പ്രോഗ്രാം & മദ്റസ",
      "index.stats.activities": "WiSE, ബുക്ക് ടോക്ക് & സർഗ്ഗവസന്തം",
      "index.stats.legacy": "കുളങ്ങരപ്പീടിക, കോഴിക്കോട് സൗത്ത്",

      // Index About Section
      "index.about.tag": "സ്ഥാപനത്തെക്കുറിച്ച്",
      "index.about.title": "ഉദാത്തമായ ലക്ഷ്യബോധത്തോടെയുള്ള വിദ്യാഭ്യാസം",
      "index.about.lead": "ആധുനിക ശാസ്ത്രീയ രീതികളും കാലാതീതമായ ഇസ്ലാമിക ധാർമ്മിക മൂല്യങ്ങളും സമന്വയിപ്പിച്ചുകൊണ്ടുള്ള ചിട്ടയായ വിദ്യാഭ്യാസം നൽകാൻ ദാറുത്തൻസീൽ അക്കാദമി പ്രതിജ്ഞാബദ്ധമാണ്.",
      "index.purpose.title": "സ്ഥാപന ലക്ഷ്യം",
      "index.purpose.quote": "\"പുതുതലമുറക്ക് കാലികവും ശാസ്ത്രീയവുമായ സംവിധാനങ്ങൾ ഉപയോഗപ്പെടുത്തി മതാധ്യാപനങ്ങൾ ലളിതവും കാര്യക്ഷമവുമായി പകർന്നു നൽകുന്ന വ്യവസ്ഥാപിത സംവിധാനമാണ് ദാറുത്തൻസീൽ അക്കാദമി.\"",
      "index.purpose.desc": "കാലികവും ശാസ്ത്രീയവുമായ സംവിധാനങ്ങളിലൂടെ ഉന്നത മത-ഭൗതിക വിദ്യാഭ്യാസം പകർന്നുനൽകുന്നു.",
      "index.vision.title": "സ്ഥാപന ദർശനം",
      "index.vision.quote": "\"വിദ്യാർഥികളുടെ കാഴ്ചപ്പാട്, വ്യക്തിത്വം എന്നിവ ഇസ്ലാമിക മൂല്യങ്ങൾ ഉൾക്കൊള്ളുന്ന രീതിയിൽ പരിവർത്തിപ്പിക്കൽ സ്ഥാപനത്തിന്റെ അടിസ്ഥാന ലക്ഷ്യമാണ്. ബൗദ്ധിക വളർച്ചയും സർഗാത്മക കഴിവുകൾ കണ്ടെത്തി അവ നന്മയുടെ പക്ഷത്തേക്ക് വഴി നടത്തലും സ്ഥാപനത്തിൻറ്റെ മറ്റൊരു ലക്ഷ്യമാണ്.\"",
      "index.vision.desc": "ഇസ്ലാമിക മൂല്യങ്ങളിലൂടെ വ്യക്തിത്വ രൂപീകരണവും സർഗ്ഗാത്മക കഴിവുകളുടെ വികാസവും ഉറപ്പുവരുത്തുന്നു.",

      // Index Academics Section
      "index.academics.tag": "അക്കാദമിക് വിഭാഗങ്ങൾ",
      "index.academics.title": "സമഗ്രമായ പഠന വഴികൾ",
      "index.academics.subtitle": "ഓരോ പ്രായപരിധിക്കും അനുയോജ്യമായ രീതിയിൽ ശാസ്ത്രീയ ചിന്തയും ധാർമ്മിക അടിത്തറയും വളർത്തുന്ന പാഠ്യപദ്ധതി.",
      "index.primary.title": "പ്രൈമറി വിംഗ് (ക്ലാസ് 1 - 5)",
      "index.primary.desc": "അടിസ്ഥാന ഭാഷാശേഷി, ഗണിത ചിന്ത, പരിസ്ഥിതി പഠനം, സർഗ്ഗാത്മക കഴിവുകൾ, ധാർമ്മിക കഥകൾ എന്നിവയിലൂന്നിയ പഠനം.",
      "index.middle.title": "മിഡിൽ വിംഗ് (ക്ലാസ് 6 - 8)",
      "index.middle.desc": "ശാസ്ത്രം, ഗണിതം, ഭാഷകൾ, സാമൂഹ്യശാസ്ത്രം, കമ്പ്യൂട്ടർ അടിസ്ഥാനങ്ങൾ എന്നിവയിൽ ആഴത്തിലുള്ള പഠനം.",
      "index.secondary.title": "സെക്കൻഡറി വിംഗ് (ക്ലാസ് 9 - 12)",
      "index.secondary.desc": "ബോർഡ് പരീക്ഷകൾക്കായുള്ള പ്രത്യേക പരിശീലനം, ലബോറട്ടറി പരീക്ഷണങ്ങൾ, കരിയർ ഗൈഡൻസ്, വ്യക്തിത്വ വികസനം.",
      "index.academics.btn": "സമ്പൂർണ്ണ സിലബസും സമയക്രമവും കാണുക",

      // Index Activities Section
      "index.activities.tag": "ക്യാമ്പസ് ജീവിതം",
      "index.activities.title": "വിദ്യാർത്ഥികളുടെ സർവ്വതോന്മുഖമായ വളർച്ച",
      "index.activities.subtitle": "ക്ലാസ് മുറികൾക്കപ്പുറം കായിക ടൂർണമെന്റുകൾ, സാഹിത്യ മത്സരങ്ങൾ, സാംസ്കാരിക വേദികൾ എന്നിവയിലൂടെ കരുത്തുറ്റ വ്യക്തിത്വ രൂപീകരണം.",
      "index.sports.title": "കായിക പരിശീലനം & സ്പോർട്സ്",
      "index.sports.desc": "ഫുട്ബോൾ, ക്രിക്കറ്റ്, ബാഡ്മിന്റൺ, അത്‌ലറ്റിക്സ് എന്നിവയിൽ പരിശീലനം. കായികക്ഷമതയും കൂട്ടായ്മയും വളർത്തുന്നു.",
      "index.arts.title": "കല, സാഹിത്യം & പ്രസംഗം",
      "index.arts.desc": "പ്രസംഗം, എഴുത്ത്, അറബിക് കാലിഗ്രാഫി, നാശീദ് എന്നിവയിൽ കഴിവുതെളിയിക്കാൻ വേദിയൊരുക്കുന്നു.",
      "index.clubs.title": "സ്റ്റുഡന്റ് ക്ലബ്ബുകൾ & സേവനം",
      "index.clubs.desc": "സയൻസ് ക്ലബ്ബ്, പരിസ്ഥിതി സംരക്ഷണ കൂട്ടായ്മ, കോഡിംഗ് ക്ലബ്ബ്, സന്നദ്ധ സേവന പ്രവർത്തനങ്ങൾ എന്നിവ സജീവം.",
      "index.activities.btn": "വിദ്യാർത്ഥി പ്രവർത്തനങ്ങൾ അറിയുക",

      // Index Why Choose Us
      "index.why.tag": "എന്തുകൊണ്ട് ദാറുത്തൻസീൽ?",
      "index.why.title": "ഞങ്ങളുടെ സവിശേഷതകൾ",
      "index.why.p1_title": "ധാർമ്മിക & ആത്മീയ അടിത്തറ",
      "index.why.p1_desc": "വിദ്യാഭ്യാസത്തോടൊപ്പം ഉന്നത സ്വഭാവ സംസ്കാരവും സത്യസന്ധതയും പരസ്പര സ്നേഹവും പകർന്നുനൽകുന്നു.",
      "index.why.p2_title": "പരിചയസമ്പന്നരായ അധ്യാപകർ",
      "index.why.p2_desc": "വിദ്യാർത്ഥികളിൽ ഓരോരുത്തർക്കും വ്യക്തിഗത ശ്രദ്ധ നൽകുന്ന സമർപ്പിതരായ അധ്യാപക നിര.",
      "index.why.p3_title": "ആധുനിക ക്യാമ്പസ് സൗകര്യങ്ങൾ",
      "index.why.p3_desc": "നൂതന സയൻസ് ലാബുകൾ, വിപുലമായ ലൈബ്രറി, സ്മാർട്ട് ക്ലാസ് മുറികൾ, കളിസ്ഥലങ്ങൾ എന്നിവ ലഭ്യമാണ്.",
      "index.why.p4_title": "സമഗ്ര വ്യക്തിത്വ വികസനം",
      "index.why.p4_desc": "പഠനത്തോടൊപ്പം ആരോഗ്യം, നേതൃത്വപാടവം, സർഗ്ഗാത്മകത, സാമൂഹിക പ്രതിബദ്ധത എന്നിവയും വളർത്തുന്നു.",

      // Index CTA Section
      "index.cta.title": "നിങ്ങളുടെ മക്കളുടെ ഉജ്ജ്വല ഭാവിക്കായി",
      "index.cta.desc": "പുതിയ അധ്യയന വർഷത്തേക്കുള്ള പ്രവേശനം ആരംഭിച്ചിരിക്കുന്നു. അഡ്മിഷൻ വിവരങ്ങൾക്കും ക്യാമ്പസ് സന്ദർശനത്തിനും ബന്ധപ്പെടുക.",
      "index.cta.apply": "അഡ്മിഷന് അപേക്ഷിക്കുക",
      "index.cta.contact": "ഓഫീസുമായി സംസാരിക്കുക",

      // About Page
      "about.hero.title": "ദാറുത്തൻസീൽ അക്കാദമിയെക്കുറിച്ച്",
      "about.hero.desc": "അച്ചടക്കമുള്ള വിജ്ഞാനവും ധാർമ്മിക ബോധവും സാമൂഹിക പ്രതിബദ്ധതയുമുള്ള സമ്പന്നമായ പാരമ്പര്യം.",
      "about.history.tag": "ചരിത്രവും പശ്ചാത്തലവും",
      "about.history.title": "സുസ്ഥിരമായ ലക്ഷ്യബോധത്തോടെ സ്ഥാപിതമായ പ്രസ്ഥാനം",
      "about.history.p1": "ഉന്നതമായ അക്കാദമിക് നിലവാരത്തോടൊപ്പം ധാർമ്മിക മൂല്യങ്ങളും നൽകുക എന്ന ലക്ഷ്യത്തോടെയാണ് ദാറുത്തൻസീൽ അക്കാദമി സ്ഥാപിതമായത്. ഇന്ന് ഈ മേഖലയിലെ മുൻനിര വിദ്യാഭ്യാസ സ്ഥാപനങ്ങളിലൊന്നായി വളർന്നു കഴിഞ്ഞു.",
      "about.history.p2": "കഴിഞ്ഞ വർഷങ്ങളിലായി ഉന്നത പഠന രംഗത്തും ശാസ്ത്ര-സാങ്കേതിക-സിവിൽ സർവീസ് മേഖലകളിലും തിളങ്ങുന്ന നിരവധി പ്രതിഭകളെ വാർത്തെടുക്കാൻ സ്ഥാപനത്തിന് സാധിച്ചു.",
      "about.history.faculty": "സമർപ്പിത അധ്യാപകർ",
      "about.history.alumni": "വിജയികളായ പൂർവ്വവിദ്യാർത്ഥികൾ",
      "about.ethos.tag": "സ്ഥാപന ലക്ഷ്യങ്ങളും ദർശനങ്ങളും",
      "about.ethos.title": "ഞങ്ങളുടെ അടിസ്ഥാന തത്വങ്ങളും വീക്ഷണങ്ങളും",
      "about.ethos.subtitle": "ആധുനിക ശാസ്ത്രീയ വിദ്യാഭ്യാസവും കാലാതീതമായ ഇസ്ലാമിക മൂല്യങ്ങളും ഒത്തുചേർന്ന പാഠ്യപദ്ധതിയാണ് ദാറുത്തൻസീൽ അക്കാദമിയുടെ മുഖമുദ്ര.",
      "about.mission.title": "സ്ഥാപന ലക്ഷ്യം",
      "about.mission.text": "\"പുതുതലമുറക്ക് കാലികവും ശാസ്ത്രീയവുമായ സംവിധാനങ്ങൾ ഉപയോഗപ്പെടുത്തി മതാധ്യാപനങ്ങൾ ലളിതവും കാര്യക്ഷമവുമായി പകർന്നു നൽകുന്ന വ്യവസ്ഥാപിത സംവിധാനമാണ് ദാറുത്തൻസീൽ അക്കാദമി.\"",
      "about.vision.title": "ദർശനം & മൂല്യങ്ങൾ",
      "about.vision.text": "\"വിദ്യാർഥികളുടെ കാഴ്ചപ്പാട്, വ്യക്തിത്വം എന്നിവ ഇസ്ലാമിക മൂല്യങ്ങൾ ഉൾക്കൊള്ളുന്ന രീതിയിൽ പരിവർത്തിപ്പിക്കൽ സ്ഥാപനത്തിന്റെ അടിസ്ഥാന ലക്ഷ്യമാണ്. അതോടൊപ്പം ബൗദ്ധിക വളർച്ചയും സർഗാത്മക കഴിവുകൾ കണ്ടെത്തി അവ നന്മയുടെ പക്ഷത്തേക്ക് വഴി നടത്തലും സ്ഥാപനത്തിൻറ്റെ മറ്റൊരു ലക്ഷ്യമാണ്.\"",
      "about.civic.title": "സാമൂഹിക തിന്മകൾക്കെതിരെ പ്രതിരോധം",
      "about.civic.text": "\"രാഷ്ട്ര ബോധമുള്ള കുടുംബത്തിനും സമൂഹത്തിനും ഉപകരിക്കുന്ന സാമൂഹിക തിന്മൾക്കെതിരെ ശക്തമായ പ്രതിരോധം തീർക്കുന്ന ഒരുപറ്റം വിദ്യാർത്ഥികൾ ഭാവിയിൽ സ്ഥാപനത്തിൽ നിന്നും പുറത്തുവരുമെന്ന് ഞങ്ങൾ പ്രത്യാക്ഷിക്കുന്നു.\"",
      "about.obj.tag": "പ്രധാന ലക്ഷ്യങ്ങൾ",
      "about.obj.title": "ഞങ്ങൾ ലക്ഷ്യമിടുന്നത്",
      "about.obj.subtitle": "വിദ്യാർത്ഥികളുടെ മുന്നേറ്റത്തിനായി ചിട്ടപ്പെടുത്തിയ കർമ്മപദ്ധതികൾ.",
      "about.obj1.title": "അക്കാദമിക് മികവ്",
      "about.obj1.desc": "എല്ലാ വിഷയങ്ങളിലും അടിസ്ഥാന തത്വങ്ങൾ വ്യക്തമായി മനസ്സിലാക്കലും ശാസ്ത്രീയ അന്വേഷണത്വരയും ഉറപ്പാക്കുന്നു.",
      "about.obj2.title": "സ്വഭാവ രൂപീകരണവും ധാർമ്മികതയും",
      "about.obj2.desc": "സത്യസന്ധത, സഹാനുഭൂതി, പരസ്പര ബഹുമാനം, സാമൂഹിക ഉത്തരവാദിത്തം എന്നീ മൂല്യങ്ങൾ വളർത്തുന്നു.",
      "about.obj3.title": "ആരോഗ്യവും മാനസിക കരുത്തും",
      "about.obj3.desc": "കായിക പരിശീലനങ്ങളിലൂടെയും കലകളിലൂടെയും ശാരീരികക്ഷമതയും മാനസിക സന്തോഷവും പ്രദാനം ചെയ്യുന്നു.",
      "about.obj4.title": "ആധുനിക ലോകത്തിനായി തയ്യാറെടുപ്പ്",
      "about.obj4.desc": "സാങ്കേതിക ജ്ഞാനം, ആശയവിനിമയ ശേഷി, സമയോചിതമായ പ്രശ്നപരിഹാര ശേഷി എന്നിവ പരിശീലിപ്പിക്കുന്നു.",

      // Academics Page
      "academics.hero.title": "അക്കാദമിക് പ്രോഗ്രാമുകളും സമയക്രമവും",
      "academics.hero.desc": "ധാർമ്മിക അടിത്തറയോടൊപ്പം മികച്ച പഠന നിലവാരം ഉറപ്പുനൽകുന്ന ശാസ്ത്രീയ പാഠ്യപദ്ധതി.",
      "academics.curriculum.tag": "പാഠ്യപദ്ധതി ഘടന",
      "academics.curriculum.title": "കോഴ്സുകളും ക്ലാസ് വിഭാഗങ്ങളും",
      "academics.curriculum.subtitle": "വ്യത്യസ്ത പ്രായപരിധിയിലുള്ള കുട്ടികൾക്കായി ചിട്ടപ്പെടുത്തിയ പ്രത്യേക വിഭാഗങ്ങൾ.",
      "academics.primary.title": "പ്രൈമറി വിംഗ് (ക്ലാസ് 1 - 5)",
      "academics.primary.desc": "അടിസ്ഥാന ഭാഷാ പഠനം, ഗണിതം, പരിസ്ഥിതി ശാസ്ത്രം, വരയും കരകൗശലവും, ധാർമ്മിക പാഠങ്ങൾ എന്നിവ നൽകുന്നു.",
      "academics.primary.item1": "പ്രവർത്തനാധിഷ്ഠിത കളി-ചിരി പഠനം",
      "academics.primary.item2": "ഭാഷാ ലാബുകളും ഉച്ചാരണ ശുദ്ധിയും",
      "academics.primary.item3": "സർഗ്ഗാത്മക കഴിവുകളുടെ വികാസം",
      "academics.middle.title": "മിഡിൽ വിംഗ് (ക്ലാസ് 6 - 8)",
      "academics.middle.desc": "ഗണിതം, ശാസ്ത്രം, സാമൂഹ്യപാഠം, വിവിധ ഭാഷകൾ, കമ്പ്യൂട്ടർ സയൻസ് എന്നിവയിൽ വിശദമായ പഠനം.",
      "academics.middle.item1": "പ്രാക്ടിക്കൽ സയൻസ് പരീക്ഷണങ്ങൾ",
      "academics.middle.item2": "പ്രോജക്ട് അധിഷ്ഠിത ഗ്രൂപ്പ് പഠനം",
      "academics.middle.item3": "കോഡിംഗ് & ഐ.ടി അടിസ്ഥാനങ്ങൾ",
      "academics.secondary.title": "സെക്കൻഡറി വിംഗ് (ക്ലാസ് 9 - 12)",
      "academics.secondary.desc": "ബോർഡ് പരീക്ഷകളിലെ ഉന്നത വിജയത്തിനായുള്ള പ്രത്യേക പരിശീലനവും പ്രവേശന പരീക്ഷാ തയ്യാറെടുപ്പുകളും.",
      "academics.secondary.item1": "ചിട്ടയായ പരീക്ഷാ പരിശീലനം",
      "academics.secondary.item2": "വ്യക്തിഗത കൗൺസിലിംഗും മെന്ററിംഗും",
      "academics.secondary.item3": "കരിയർ ഗൈഡൻസും അഭിരുചി പരീക്ഷകളും",
      "academics.schedule.tag": "ടൈംടേബിൾ",
      "academics.schedule.title": "ദൈനംദിന അക്കാദമിക് സമയക്രമം",
      "academics.schedule.subtitle": "പഠനവും പ്രാർത്ഥനയും വിശ്രമവും സന്തുലിതമാക്കിയ ദിനചര്യ.",
      "academics.admissions.tag": "അഡ്മിഷൻ വിവരങ്ങൾ",
      "academics.admissions.title": "പ്രവേശന നടപടികൾ",
      "academics.admissions.subtitle": "പഠനതൽപരതയും സൽസ്വഭാവവുമുള്ള എല്ലാ വിദ്യാർത്ഥികൾക്കും പ്രവേശനാവസരം.",

      // Activities Page
      "activities.hero.title": "സ്പോർട്സ്, ആർട്സ്, ടൂർ & അൽ ഫലാഹ്",
      "activities.hero.desc": "സ്പോർട്സ് വീഡിയോ, സർഗ്ഗവസന്തം ആർട്സ് വീഡിയോ, സ്റ്റഡി ടൂർ ഫോട്ടോ, അൽ ഫലാഹ് പ്രോഗ്രാം വീഡിയോ എന്നിവ കാണുക.",
      "activities.sports.tag": "കായിക രംഗം",
      "activities.sports.title": "കായിക വിദ്യാഭ്യാസം & ഗെയിംസ്",
      "activities.sports.desc": "ശാരീരികക്ഷമതയും ആരോഗ്യവും സഹകരണ മനോഭാവവും ഓരോ വിദ്യാർത്ഥിയുടെയും ക്യാമ്പസ് ജീവിതത്തിന്റെ ഭാഗമാണ്.",
      "activities.sports.football": "ഫുട്ബോൾ പരിശീലനം",
      "activities.sports.cricket": "ക്രിക്കറ്റ് അക്കാദമി",
      "activities.sports.badminton": "ബാഡ്മിന്റൺ & ഇൻഡോർ ഗെയിംസ്",
      "activities.sports.athletics": "ട്രാക്ക് & ഫീൽഡ് അത്‌ലറ്റിക്സ്",
      "activities.arts.tag": "സർഗ്ഗാത്മകത",
      "activities.arts.title": "കല, സാഹിത്യം & സാംസ്കാരിക പ്രവർത്തനങ്ങൾ",
      "activities.arts.desc": "ഭാവനാശേഷിയും പ്രസംഗപാടവവും വികസിപ്പിക്കുന്നതിനുള്ള സാംസ്കാരിക മത്സരങ്ങളും വേദികളും.",
      "activities.arts.elocution": "പ്രസംഗ & സംവാദ സമിതി",
      "activities.arts.calligraphy": "കാലിഗ്രാഫി & ഇസ്ലാമിക് ആർട്ട്",
      "activities.arts.nasheed": "നാശീദ് & ഗാനാലാപനം",
      "activities.arts.writing": "സർഗ്ഗാത്മക രചന & മാഗസിൻ",
      "activities.clubs.tag": "കൂട്ടായ്മകൾ",
      "activities.clubs.title": "സ്റ്റുഡന്റ് ക്ലബ്ബുകളും സാമൂഹ്യ സേവനവും",
      "activities.clubs.desc": "വിദ്യാർത്ഥികളിൽ നേതൃത്വ ഗുണവും സാമൂഹിക പ്രതിബദ്ധതയും വളർത്തുന്ന വിവിധ ക്ലബ്ബുകൾ.",
      "activities.clubs.science": "സയൻസ് & ഇന്നൊവേഷൻ ക്ലബ്ബ്",
      "activities.clubs.eco": "പ്രകൃതി സംരക്ഷണ ക്ലബ്ബ്",
      "activities.clubs.social": "സാമൂഹ്യ സേവന സമിതി",
      "activities.clubs.literary": "സാഹിത്യ വേദി",

      // Gallery Page
      "gallery.hero.title": "ഫോട്ടോ ഗ്യാലറി & ക്യാമ്പസ് കാഴ്ചകൾ",
      "gallery.hero.desc": "ദാറുത്തൻസീൽ അക്കാദമിയിലെ WiSE സ്കോളർഷിപ്പ്, ബുക്ക് ടോക്ക് 2026, അൽ ഫലാഹ് പ്രോഗ്രാം, ഹദീയ ബാലസംഗമം, പേരന്റ്സ് കോൺഫറൻസ് എന്നിവയുടെ യഥാർത്ഥ ചിത്രങ്ങൾ.",
      "gallery.filter.all": "എല്ലാ ചിത്രങ്ങളും",
      "gallery.filter.campus": "ക്യാമ്പസ് & അസംബ്ലി",
      "gallery.filter.sports": "വിദ്യാർത്ഥി ജീവിതം & കല",
      "gallery.filter.arts": "അവാർഡുകൾ, WiSE & ബുക്ക് ടോക്ക്",
      "gallery.filter.academics": "പ്രോഗ്രാമുകൾ & പരിപാടികൾ",

      // Contact Page
      "contact.hero.title": "ഞങ്ങളുമായി ബന്ധപ്പെടുക",
      "contact.hero.desc": "അഡ്മിഷൻ, കോഴ്സുകൾ, ഹോസ്റ്റൽ സൗകര്യങ്ങൾ എന്നിവയെക്കുറിച്ചുള്ള അന്വേഷണങ്ങൾക്ക് സ്വാഗതം.",
      "contact.form.tag": "ഓൺലൈൻ ഫോം",
      "contact.form.title": "സന്ദേശം അയക്കുക",
      "contact.form.subtitle": "താഴെ പറയുന്ന വിവരങ്ങൾ പൂരിപ്പിക്കുക. അഡ്മിഷൻ ഓഫീസ് ഉടൻ നിങ്ങളെ തിരിച്ചുവിളിക്കുന്നതാണ്.",
      "contact.form.name": "പൂർണ്ണ നാമം",
      "contact.form.name_placeholder": "നിങ്ങളുടെ പേര് നൽകുക",
      "contact.form.email": "ഇമെയിൽ വിലാസം",
      "contact.form.email_placeholder": "name@example.com",
      "contact.form.phone": "ഫോൺ നമ്പർ",
      "contact.form.phone_placeholder": "+91 98765 43210",
      "contact.form.grade": "അഡ്മിഷൻ ആഗ്രഹിക്കുന്ന ക്ലാസ്",
      "contact.form.grade_select": "ക്ലാസ് തിരഞ്ഞെടുക്കുക",
      "contact.form.grade_primary": "പ്രൈമറി വിംഗ് (ക്ലാസ് 1 - 5)",
      "contact.form.grade_middle": "മിഡിൽ വിംഗ് (ക്ലാസ് 6 - 8)",
      "contact.form.grade_secondary": "സെക്കൻഡറി വിംഗ് (ക്ലാസ് 9 - 12)",
      "contact.form.grade_general": "പൊതുവായ അന്വേഷണം",
      "contact.form.message": "സന്ദേശം / അന്വേഷണ വിവരങ്ങൾ",
      "contact.form.message_placeholder": "നിങ്ങളുടെ അന്വേഷണ വിവരങ്ങൾ ഇവിടെ വ്യക്തമായി രേഖപ്പെടുത്തുക...",
      "contact.form.submit": "അന്വേഷണം അയക്കുക",
      "contact.info.tag": "ഓഫീസ് വിവരങ്ങൾ",
      "contact.info.title": "നേരിട്ട് ബന്ധപ്പെടാം",
      "contact.info.address_title": "ക്യാമ്പസ് വിലാസം",
      "contact.info.phone_title": "ഫോൺ & വാട്സാപ്പ്",
      "contact.info.email_title": "ഇമെയിൽ വിലാസം",
      "contact.info.hours_title": "ഓഫീസ് സമയം",
      "contact.info.hours_desc": "ദൈനംദിന മദ്റസ — തിങ്കൾ–വെള്ളി: രാവിലെ 6:30–8:00 & വൈകുന്നേരം 4:30–6:00 | ഞായർ: രാവിലെ 6:30–11:30",

      // Footer
      "footer.about_title": "ദാറുത്തൻസീൽ അക്കാദമി",
      "footer.about_desc": "ശാസ്ത്രീയ അക്കാദമിക് മികവും ഉന്നത ഇസ്ലാമിക ധാർമ്മിക സംസ്കാരവും സമന്വയിപ്പിച്ച ഉന്നത വിദ്യാഭ്യാസ സ്ഥാപനം.",
      "footer.quick_links": "പ്രധാന ലിങ്കുകൾ",
      "footer.academic_wings": "അക്കാദമിക് വിഭാഗങ്ങൾ",
      "footer.primary_wing": "പ്രൈമറി വിംഗ് (ക്ലാസ് 1 - 5)",
      "footer.middle_wing": "മിഡിൽ വിംഗ് (ക്ലാസ് 6 - 8)",
      "footer.secondary_wing": "സെക്കൻഡറി വിംഗ് (ക്ലാസ് 9 - 12)",
      "footer.contact_title": "ക്യാമ്പസ് ഓഫീസ്",
      "footer.rights": "ദാറുത്തൻസീൽ അക്കാദമി. സർവ്വ അവകാശങ്ങളും നിക്ഷിപ്തം.",
      "footer.privacy": "സ്വകാര്യതാ നയം",
      "footer.terms": "നിബന്ധനകൾ",
      "footer.sitemap": "സൈറ്റ് മാപ്പ്"
    }
  };

  /**
   * Get current language
   */
  function getCurrentLang() {
    return localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG;
  }

  /**
   * Set and apply language
   */
  function applyLanguage(lang) {
    if (lang !== 'en' && lang !== 'ml') {
      lang = DEFAULT_LANG;
    }

    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.setAttribute('lang', lang);

    if (lang === 'ml') {
      document.documentElement.classList.add('ml-active');
      document.body.classList.add('ml-active');
    } else {
      document.documentElement.classList.remove('ml-active');
      document.body.classList.remove('ml-active');
    }

    const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;

    // 1. Text / HTML elements
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && dict[key] !== undefined) {
        // If string contains HTML tags, use innerHTML; otherwise textContent
        if (dict[key].includes('<')) {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    // 2. Placeholder attributes
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key && dict[key] !== undefined) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    // 3. Title / aria-label attributes
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (key && dict[key] !== undefined) {
        el.setAttribute('aria-label', dict[key]);
      }
    });

    // 4. Update language switcher button states
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const btnLang = btn.getAttribute('data-lang');
      if (btnLang === lang) {
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
      } else {
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
      }
    });

    // Dispatch event for other scripts if needed
    window.dispatchEvent(new CustomEvent('dtLanguageChange', { detail: { lang: lang } }));
  }

  /**
   * Initialize language switcher event bindings
   */
  function initLanguageSwitcher() {
    // Event delegation on document so dynamic or existing buttons work
    document.addEventListener('click', (e) => {
      const langBtn = e.target.closest('.lang-btn');
      if (langBtn) {
        e.preventDefault();
        const targetLang = langBtn.getAttribute('data-lang');
        if (targetLang) {
          applyLanguage(targetLang);
        }
      }
    });

    // Apply currently saved or default language
    const currentLang = getCurrentLang();
    applyLanguage(currentLang);
  }

  // Expose global helpers
  window.DT_I18N = {
    setLanguage: applyLanguage,
    getLanguage: getCurrentLang,
    translations: TRANSLATIONS
  };

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLanguageSwitcher);
  } else {
    initLanguageSwitcher();
  }
})();

