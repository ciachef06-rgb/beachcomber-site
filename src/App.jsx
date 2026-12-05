import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";

const AIRBNB_URL = "https://www.airbnb.com/services/7089590";

const sampleMenus = [
  {
    tab: "Autumn Evening",
    title: "An Autumn Evening at the Coastal Table",
    subtitle: "Four-Course Private Dining Experience",
    courses: [
      { label: "Course I", name: "Chesapeake Crab Cake", desc: "Lemon-herb aioli, shaved fennel and apple salad" },
      { label: "Course II", name: "Prosciutto-Wrapped Fresh Mozzarella", desc: "Baby spinach, balsamic strawberry reduction" },
      { label: "Course III", name: "Salmon en Papillote", desc: "Butternut squash, fennel, leeks, thyme and citrus-herb butter" },
      { label: "Course IV", name: "Classic Crème Brûlée", desc: "Vanilla custard, caramelized sugar crust" },
    ],
  },
  {
    tab: "Coastal Dining",
    title: "A Coastal Dining Experience",
    subtitle: "Four-Course Private Dining Experience",
    courses: [
      { label: "Course I", name: "Ahi Tuna Tartare", desc: "Cucumber, crispy wonton" },
      { label: "Course II", name: "Seared Sea Scallops", desc: "Sweet corn purée, chive oil" },
      { label: "Course III", name: "Seared Seasonal Catch", desc: "Parmesan risotto, asparagus, roasted cherry tomatoes" },
      { label: "Course IV", name: "Classic Crème Brûlée", desc: "Vanilla custard, caramelized sugar crust" },
    ],
  },
  {
    tab: "Evening with Friends",
    title: "An Evening with Friends",
    subtitle: "Four-Course Private Dining Experience",
    courses: [
      { label: "Course I", name: "Pan-Seared Sea Scallop", desc: "Parsnip purée, pistachios" },
      { label: "Course II", name: "Handmade Butternut Squash Gnocchi", desc: "Brown butter, crispy sage, toasted pumpkin seeds" },
      { label: "Course III", name: "Beef Tenderloin & Butter-Poached Lobster", desc: "Chimichurri, fingerling potatoes, sweet corn" },
      { label: "Course IV", name: "Hazelnut Marshmallow S'more", desc: "Chocolate ganache, graham cracker" },
    ],
  },
  {
    tab: "Winter Evening",
    title: "A Winter Evening at the Coastal Table",
    subtitle: "Five-Course Private Dining Experience",
    courses: [
      { label: "Course I", name: "Jumbo Lump Chesapeake Crab Cake", desc: "Lemon-herb aioli, shaved fennel, crisp apple, fresh herbs" },
      { label: "Course II", name: "Pan-Seared Diver Scallop", desc: "Cauliflower purée, brown butter, preserved lemon, chive oil" },
      { label: "Course III", name: "Pan-Roasted Duck Breast", desc: "Parsnip purée, cherry gastrique, roasted seasonal vegetables" },
      { label: "Course IV", name: "Center-Cut Beef Tenderloin", desc: "Fondant potato, wild mushroom jus, glazed winter vegetables" },
      { label: "Course V", name: "Vanilla Bean Panna Cotta", desc: "Spiced pear compote, toasted almond crumble, winter aromatics" },
    ],
  },
  {
    tab: "Celebration Dinner",
    title: "The Celebration Dinner",
    subtitle: "Five-Course Private Dining Experience",
    courses: [
      { label: "Course I", name: "Chef's Amuse-Bouche", desc: "Seasonally inspired welcome bite" },
      { label: "Course II", name: "Ahi Tuna Tartare", desc: "Cucumber, shallots, sesame, citrus-soy dressing, crispy wonton" },
      { label: "Course III", name: "Herb-Crusted New Zealand Lamb", desc: "Creamy plantain mash, balsamic reduction, micro herbs" },
      { label: "Course IV", name: "Seasonal Intermezzo", desc: "Mango or watermelon granita, fresh lime" },
      { label: "Course V", name: "Grand Marnier Soufflé", desc: "Crème anglaise, seasonal berries" },
    ],
  },
  {
    tab: "Chef's Playground",
    title: "CHEF'S PLAYGROUND — The Art & Science of Flavor",
    subtitle: "",
    intro: "A six-course tasting experience combining classical fine dining, molecular gastronomy and interactive tableside presentations.",
    courses: [
      { label: "Course I", name: "The Unexpected Bite", desc: "Parmesan tuile, whipped goat cheese mousse, roasted beetroot, raspberry caviar, pink peppercorn" },
      { label: "Course II", name: "Umami", desc: "Roasted maitake mushrooms, crispy sushi rice, miso brown butter snow, liquid egg yolk sphere, scallion oil" },
      { label: "Course III", name: "Fire & Silk", desc: "Roasted butternut squash velouté, lemongrass and ginger coconut espuma, toasted pumpkin seed crumble, fermented chili oil" },
      { label: "Course IV", name: "The Art of Balance", desc: "Crispy-skinned duck breast, ginger-carrot silk, black sesame pommes Anna, charred broccolini, five-spice cherry caviar, smoked duck jus" },
      { label: "Course V", name: "A Moment of Clarity", desc: "Liquid yuzu sphere, cucumber-mint granita, fresh mint air" },
      { label: "Course VI", name: "Beautiful Contradictions", desc: "Dark chocolate crémeux, salted miso caramel pearls, black sesame glass, vanilla bean ice cream, extra virgin olive oil snow" },
    ],
  },
  {
    tab: "Create Your Own Adventure",
    title: "Create Your Own Adventure — The 24-Ingredient Experience",
    subtitle: "",
    intro: "Your interactive Supper Club concept.",
    stats: "8 Guests | 24 Ingredients | 6 Courses | 2 Twists",
    body: "An interactive dining experience where guests participate in selecting the ingredients that will shape their evening's menu. There is no predetermined menu. Instead, the chef develops a six-course tasting experience around the selected ingredients, combining classical culinary techniques, creativity and modern gastronomy. Every dinner is different, and the guests become part of the creative process.",
    courses: [],
  },
];

const reviews = [
  { name: "Anthony", meta: "Airbnb guest · Washington, DC · October 2026", source: "Airbnb", quote: "Bobby was amazing. The meal he prepared had us wanting more. He prepared a restaurant quality meal with great service. He was professional and provided great detail for every course. I highly recommend his services." },
  { name: "Dacia", meta: "Airbnb guest · Hampton, VA · September 2026", source: "Airbnb", quote: "I got this experience for my husband, who is also a chef, and we were completely blown away! Chef Bobby not only executed everything on time, but it was hot, it was full of flavor, and everything had me wanting more. I will definitely use him again and again... book him you will not be disappointed." },
  { name: "Chris", meta: "Airbnb guest · Montreal · August 2026", source: "Airbnb" },
  { name: "Sam", meta: "Airbnb guest · July 2026", source: "Airbnb", quote: "Amazing home chef! The food was fresh, delicious, and perfectly prepared. Professional, reliable, and left the kitchen spotless. Highly recommend for anyone looking for restaurant-quality meals at home!" },
  { name: "Jacqueline", meta: "Airbnb guest · June 2026", source: "Airbnb", quote: "Chef Robert was amazing! Every single food he made for us was flavorful. My daughter has a dairy and egg allergy and he was able to make delicious food for her. The whole dinner table was quiet because we were just enjoying the food." },
  { name: "Kenyn", meta: "Airbnb guest · Peoria, AZ · June 2026", source: "Airbnb" },
  { name: "Jemel", meta: "Airbnb guest · New York · May 2026", source: "Airbnb" },
  { name: "Eric Allen", meta: "Private Chef Manager · October 2026", source: "Private Chef Manager", detail: "Anniversary dinner — pan-seared cod and red wine-braised short ribs." },
];

const galleryPhotos = [
  { src: "/tablescape.jpg", alt: "A Beachcomber private dining table set with printed menus and slate plates", caption: "The table, set and ready" },
  { src: "/chef-plating-mains.jpg", alt: "Chef Bobby plating lamb chops and steak on slate plates", caption: "Plating the main course" },
  { src: "/appetizer-plates.jpg", alt: "Appetizer plates with soup spoons, beet squares, and crostini on black slate", caption: "First bites" },
  { src: "/chef-dessert.jpg", alt: "Chef Bobby finishing dessert plates with whipped cream and fresh berries", caption: "Finishing dessert" },
];

const navItems = ["Home", "Menus", "About", "Catering", "Reviews", "Contact"];
const socialLinks = [
  { label: "Instagram", href: "https://instagram.com/vbbeachcomber" },
  { label: "Airbnb", href: AIRBNB_URL },
];

function runBasicDataTests() {
  console.assert(Array.isArray(sampleMenus), "sampleMenus should be an array");
  console.assert(sampleMenus.length === 7, "sampleMenus should contain seven sample menus");
  console.assert(sampleMenus.some((menu) => menu.title === "An Evening with Friends"), "An Evening with Friends menu should exist");
  console.assert(reviews.length === 8, "reviews should contain eight reviews");
}
runBasicDataTests();

function Icon({ name, className = "h-6 w-6" }) {
  const common = { className, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" };
  const icons = {
    anchor: <svg {...common}><path d="M12 2v13" /><path d="M8 6h8" /><circle cx="12" cy="6" r="2" /><path d="M5 12H2a10 10 0 0 0 20 0h-3" /></svg>,
    chef: <svg {...common}><path d="M6 15h12v6H6z" /><path d="M6 15c-2-1-3-3-2-5 1-2 3-2 4-1 1-3 7-3 8 0 1-1 3-1 4 1 1 2 0 4-2 5" /></svg>,
    fish: <svg {...common}><path d="M6.5 12c2.2-4.2 6.7-6 11.5-3.5 1.2.6 2.2 1.5 3 2.5-.8 1-1.8 1.9-3 2.5-4.8 2.5-9.3.7-11.5-3.5Z" /><path d="M6.5 12 3 8v8l3.5-4Z" /><circle cx="16" cy="11" r=".8" fill="currentColor" stroke="none" /></svg>,
    mail: <svg {...common}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>,
    mapPin: <svg {...common}><path d="M12 21s7-4.4 7-11a7 7 0 1 0-14 0c0 6.6 7 11 7 11Z" /><circle cx="12" cy="10" r="2.5" /></svg>,
    menu: <svg {...common}><path d="M4 6h16M4 12h16M4 18h16" /></svg>,
    palm: <svg {...common}><path d="M12 22V9" /><path d="M12 9C9 4 5 3 2 5c4 0 7 2 10 4Z" /><path d="M12 9c3-5 7-6 10-4-4 0-7 2-10 4Z" /><path d="M12 9C8 8 5 9 3 12c4-2 7-2 9-3Z" /><path d="M12 9c4-1 7 0 9 3-4-2-7-2-9-3Z" /></svg>,
    phone: <svg {...common}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7A2 2 0 0 1 22 16.9Z" /></svg>,
    shell: <svg {...common}><path d="M12 3C7.5 6.5 5 10.7 5 16a7 7 0 0 0 14 0c0-5.3-2.5-9.5-7-13Z" /><path d="M12 3v18M8 8.5l4 12.5M16 8.5 12 21M6 14h12" /></svg>,
    waves: <svg {...common}><path d="M3 7c2 2 4 2 6 0s4-2 6 0 4 2 6 0M3 12c2 2 4 2 6 0s4-2 6 0 4 2 6 0M3 17c2 2 4 2 6 0s4-2 6 0 4 2 6 0" /></svg>,
    x: <svg {...common}><path d="M18 6 6 18M6 6l12 12" /></svg>,
  };
  return icons[name] || icons.shell;
}
function SocialLinks() {
  return (
    <div className="flex items-center gap-3">
      {socialLinks.map((social) => (
        <a
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-orange-200 bg-white/70 px-4 py-2 text-sm font-black text-[#07313B] transition hover:bg-orange-100 hover:text-[#E56419]"
        >
          {social.label}
        </a>
      ))}
    </div>
  );
}
function Logo() {
  return (
    <a href="#top" className="block leading-none text-[#07313B]">
      <div className="font-serif text-4xl font-black italic tracking-tight md:text-5xl">The</div>
      <div className="-mt-3 font-serif text-4xl font-black italic tracking-tight md:text-6xl">Be@chcomber</div>
      <div className="mt-1 text-center text-sm font-black uppercase tracking-[0.32em] text-[#E56419]">Virginia Beach</div>
    </a>
  );
}

function Button({ href, children, variant = "primary", className = "" }) {
  const base = "inline-flex items-center justify-center rounded-full px-8 py-4 text-base font-black transition focus:outline-none focus:ring-2 focus:ring-[#E56419] focus:ring-offset-2";
  const styles = variant === "ghost" ? "bg-transparent text-[#07313B] hover:text-[#E56419]" : "bg-gradient-to-r from-[#E87814] to-[#D85A1A] text-white shadow-lg shadow-orange-500/20 hover:scale-[1.02]";
  return <a href={href} className={`${base} ${styles} ${className}`}>{children}</a>;
}

function SectionHeader({ eyebrow, title, children }) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      <div className="mx-auto mb-4 flex items-center justify-center gap-4 text-[#E56419]"><span className="h-px w-10 bg-[#E56419]" /><Icon name="shell" className="h-6 w-6" /><span className="h-px w-10 bg-[#E56419]" /></div>
      {eyebrow && <p className="mb-2 text-sm font-black uppercase tracking-[0.25em] text-[#E56419]">{eyebrow}</p>}
      <h2 className="font-serif text-4xl font-black tracking-tight text-[#07313B] md:text-5xl">{title}</h2>
      {children && <p className="mt-4 text-base leading-7 text-[#1C2F35] md:text-lg">{children}</p>}
    </div>
  );
}

function HeroArt() {
  return (
    <div className="overflow-hidden rounded-[2rem] shadow-2xl ring-1 ring-orange-200 bg-white">
      <img
        src="/chef-searing-scallops.jpg"
        alt="Chef Bobby Scheve searing scallops at a private dinner in Virginia Beach"
        className="h-[360px] w-full object-cover object-center md:h-[460px]"
      />
    </div>
  );
}

function FeatureCard({ icon, title, children }) {
  return (
    <div className="px-8 text-center md:border-r md:border-orange-200 last:border-r-0">
      <Icon name={icon} className="mx-auto mb-4 h-11 w-11 text-[#E56419]" />
      <h3 className="text-xl font-black text-[#07313B]">{title}</h3>
      <p className="mt-2 leading-7 text-[#1C2F35]">{children}</p>
    </div>
  );
}

function Card({ children, className = "" }) {
  return <div className={`rounded-3xl border border-orange-100 bg-white/85 shadow-sm ${className}`}>{children}</div>;
}

function Stars() {
  return <p className="text-lg tracking-[0.2em] text-[#E56419]" aria-label="5 out of 5 stars">★★★★★</p>;
}

export default function BeachcomberWebsite() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedMenu, setSelectedMenu] = useState(sampleMenus[0].title);
  const currentMenu = useMemo(() => sampleMenus.find((menu) => menu.title === selectedMenu) || sampleMenus[0], [selectedMenu]);

  return (
    <div id="top" className="min-h-screen bg-[#FFF4E2] text-[#07313B]">
<header className="sticky top-0 z-50 border-b border-orange-100 bg-[#FFF4E2]/95 backdrop-blur-xl">
  <div className="mx-auto flex max-w-7xl items-center px-5 py-5 md:px-8">
    <div className="mr-4 md:mr-20">
      <Logo />
    </div>

    <nav className="hidden flex-1 items-center justify-center gap-10 md:flex">
      {navItems.map((item, index) => (
        <a
          key={item}
          href={item === "Home" ? "#top" : `#${item.toLowerCase()}`}
          className={`text-lg font-black transition hover:text-[#E56419] ${
            index === 0
              ? "text-[#E56419] underline decoration-2 underline-offset-[14px]"
              : "text-[#07313B]"
          }`}
        >
          {item}
        </a>
      ))}
    </nav>

    <a
      href="#contact"
      className="ml-20 hidden rounded-full bg-[#07313B] px-8 py-4 text-lg font-black text-white shadow-lg transition hover:bg-[#0F6170] md:inline-flex"
    >
      Book Catering
    </a>

    <a
      href={AIRBNB_URL}
      target="_blank"
      rel="noreferrer"
      className="ml-4 hidden rounded-full border border-[#07313B] bg-transparent px-8 py-4 text-lg font-black text-[#07313B] transition hover:bg-[#07313B] hover:text-white md:inline-flex"
    >
      Chef Experiences
    </a>

    <button
      className="ml-auto rounded-xl p-2 md:hidden"
      onClick={() => setMobileOpen(!mobileOpen)}
      aria-label="Open menu"
      type="button"
    >
      <Icon name={mobileOpen ? "x" : "menu"} />
    </button>
  </div>

  {mobileOpen && (
    <div className="border-t border-orange-100 bg-[#FFF4E2] px-5 pb-5 md:hidden">
      {navItems.map((item) => (
        <a
          key={item}
          href={item === "Home" ? "#top" : `#${item.toLowerCase()}`}
          onClick={() => setMobileOpen(false)}
          className="block rounded-xl px-3 py-3 font-black text-[#07313B] hover:bg-orange-100"
        >
          {item}
        </a>
      ))}

      <a
        href="#contact"
        onClick={() => setMobileOpen(false)}
        className="mt-3 block rounded-xl bg-[#07313B] px-3 py-3 text-center font-black text-white"
      >
        Book Catering
      </a>

      <a
        href={AIRBNB_URL}
        target="_blank"
        rel="noreferrer"
        className="mt-3 block rounded-xl border border-[#07313B] px-3 py-3 text-center font-black text-[#07313B]"
      >
        Chef Experiences
      </a>
    </div>
  )}
</header>

      <main>
        <section className="relative overflow-hidden border-b border-orange-100 bg-[linear-gradient(110deg,#FFF4E2_0%,#FFF4E2_38%,rgba(255,211,128,0.42)_48%,rgba(230,100,25,0.24)_100%)] px-5 py-14 md:px-8 md:py-20">
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(to_bottom,transparent,rgba(255,244,226,0.92))]" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-[0.82fr_1.18fr]">
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <h1 className="font-serif text-6xl font-black leading-[0.98] tracking-tight text-[#07313B] md:text-8xl">
                Private chef dining,<br />built around<br /><span className="text-[#D85A1A]">the moment.</span>
              </h1>
              <div className="mt-8 h-1 w-20 bg-[#E56419]" />
              <p className="mt-7 max-w-xl text-xl leading-9 text-[#142E36]">
                Beachcomber is a Virginia Beach private chef and catering company creating custom private dining, Supper Club experiences, celebrations, catered events, and culinary classes throughout Hampton Roads. Every menu is built around your guests — no two are ever the same.
              </p>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Button href="#menus">View Sample Menus</Button>
                <Button href="#contact" variant="ghost" className="px-4">Plan Your Event <span className="ml-2 text-[#E56419]">→</span></Button>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.1 }}>
              <HeroArt />
            </motion.div>
          </div>
        </section>

        <section className="bg-[#FFF8ED] px-5 py-14 md:px-8">
          <SectionHeader title="Coastal Flavor. Beachcomber Spirit." />
          <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-4 md:gap-0">
            <FeatureCard icon="chef" title="Chef-Driven">Led by a Culinary Institute of America graduate with more than 20 years of culinary experience.</FeatureCard>
            <FeatureCard icon="menu" title="Custom Menus">No fixed menu and no signature dish — every experience is built around your guests, occasion, and setting.</FeatureCard>
            <FeatureCard icon="fish" title="Fresh & Scratch-Made">Great food starts with great ingredients and doing things the right way, from house-made sauces to thoughtfully prepared seafood.</FeatureCard>
            <FeatureCard icon="palm" title="Hospitality First">Our goal is bigger than serving a meal. We want the food to become part of the memory.</FeatureCard>
          </div>
        </section>

        <section id="menus" className="bg-white px-5 py-20 md:px-8">
          <SectionHeader eyebrow="Sample Menus" title="Menus built around your table.">These sample menus show the range of a Beachcomber private dining experience. Your menu is custom-built around your guests, so no two are ever the same — and because every menu is different, pricing is quoted per event rather than listed here.</SectionHeader>
          <div className="mx-auto max-w-5xl">
            <div className="mb-8 flex flex-wrap justify-center gap-3">{sampleMenus.map((menu) => <button key={menu.title} type="button" onClick={() => setSelectedMenu(menu.title)} className={`rounded-full px-5 py-3 text-sm font-black transition ${selectedMenu === menu.title ? "bg-[#07313B] text-white shadow-lg shadow-orange-700/20" : "bg-[#FFF4E2] text-[#07313B] ring-1 ring-orange-200 hover:bg-orange-100"}`}>{menu.tab}</button>)}</div>
            <Card>
              <div className="p-6 md:p-10">
                <h3 className="text-center font-serif text-3xl font-black tracking-tight text-[#07313B] md:text-4xl">{currentMenu.title}</h3>
                {currentMenu.subtitle && <p className="mt-2 text-center text-sm font-black uppercase tracking-[0.25em] text-[#E56419]">{currentMenu.subtitle}</p>}
                {currentMenu.intro && <p className="mx-auto mt-5 max-w-2xl text-center leading-7 text-[#1C2F35]">{currentMenu.intro}</p>}
                {currentMenu.stats && <p className="mt-5 text-center text-lg font-black text-[#0F6170]">{currentMenu.stats}</p>}
                {currentMenu.body && <p className="mx-auto mt-5 max-w-2xl text-center leading-7 text-[#1C2F35]">{currentMenu.body}</p>}
                {currentMenu.courses.length > 0 && (
                  <div className="mt-8 grid gap-5">
                    {currentMenu.courses.map((course) => (
                      <div key={course.label} className="border-b border-orange-100 pb-5 text-center last:border-b-0 last:pb-0">
                        <p className="text-xs font-black uppercase tracking-[0.25em] text-[#E56419]">{course.label}</p>
                        <h4 className="mt-1 text-xl font-black text-[#07313B]">{course.name}</h4>
                        <p className="mt-1 leading-7 text-[#1C2F35]">{course.desc}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </Card>
          </div>
        </section>

        <section id="about" className="bg-[#FFF4E2] px-5 py-20 md:px-8">
          <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
            <div>
              <p className="mb-3 text-sm font-black uppercase tracking-[0.25em] text-[#E56419]">About</p>
              <h2 className="font-serif text-4xl font-black tracking-tight text-[#07313B] md:text-6xl">Meet Chef Bobby Scheve of Beachcomber.</h2>
              <p className="mt-6 text-lg leading-8 text-[#1C2F35]">Be@chcomber was created to bring memorable dining experiences to Virginia Beach and Hampton Roads: fresh, approachable, creative, and rooted in the relaxed treasure-finding spirit of a true beachcomber.</p>
              <p className="mt-4 text-lg leading-8 text-[#1C2F35]">Led by Executive Chef Bobby Scheve, a Culinary Institute of America graduate with more than 20 years in the food industry, Be@chcomber brings culinary skill, hospitality, and menus designed around the people at your table — from intimate private dinners and Supper Club evenings to catered celebrations.</p>
              <p className="mt-4 text-lg leading-8 text-[#1C2F35]">Be@chcomber is also a family business, built to create something meaningful that can grow alongside our family and become part of the Virginia Beach community for years to come.</p>
            </div>
            <div className="overflow-hidden rounded-[2rem] shadow-2xl ring-1 ring-orange-200 bg-white">
              <img
                src="/chef-bobby.jpg"
                alt="Chef Bobby Scheve in his kitchen in Virginia Beach"
                className="h-[360px] w-full object-cover object-center md:h-[460px]"
              />
            </div>
          </div>
        </section>

        <section id="catering" className="bg-[#07313B] px-5 py-20 text-white md:px-8">
          <div className="mx-auto grid max-w-7xl gap-10 rounded-[2rem] bg-white/8 p-6 ring-1 ring-white/10 md:grid-cols-[0.9fr_1.1fr] md:p-10">
            <div className="min-w-0 rounded-[1.5rem] bg-gradient-to-br from-[#0F6170] to-[#D85A1A] p-8"><Icon name="anchor" className="h-12 w-12" /><h2 className="mt-8 break-words font-serif text-4xl font-black tracking-tight md:text-5xl">Bring Beachcomber to your event.</h2><p className="mt-5 leading-8 text-orange-50">Perfect for private parties, corporate events, command functions, weddings and rehearsal dinners, Supper Club evenings, and vacation rental dining across Virginia Beach and Hampton Roads.</p></div>
            <div className="grid min-w-0 gap-4 md:grid-cols-2">{["Private parties", "Corporate events", "Command functions", "Weddings & rehearsal dinners", "Supper Club evenings", "Vacation rental dining"].map((item) => <div key={item} className="rounded-3xl bg-white/10 p-5 ring-1 ring-white/10"><p className="font-black">{item}</p><p className="mt-2 text-sm leading-6 text-orange-100">Custom service options available based on guest count, location, and menu needs.</p></div>)}</div>
          </div>
        </section>

        <section id="reviews" className="bg-white px-5 py-20 md:px-8">
          <SectionHeader eyebrow="Reviews" title="Five stars, every time.">Beachcomber holds a 5.0-star rating from guest reviews on Airbnb and Private Chef Manager. The photos below are from real Beachcomber private dinners.</SectionHeader>
          <div className="mx-auto max-w-6xl">
            <div className="mb-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {galleryPhotos.map((photo) => (
                <figure key={photo.src} className="overflow-hidden rounded-3xl shadow-sm ring-1 ring-orange-100">
                  <img src={photo.src} alt={photo.alt} className="h-64 w-full object-cover" />
                  <figcaption className="bg-[#FFF8ED] px-4 py-3 text-center text-sm font-black text-[#07313B]">{photo.caption}</figcaption>
                </figure>
              ))}
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {reviews.map((review) => (
                <Card key={review.name}>
                  <div className="p-6">
                    <Stars />
                    <h3 className="mt-3 text-xl font-black text-[#07313B]">{review.name}</h3>
                    <p className="mt-1 text-sm font-semibold text-[#0F6170]">{review.meta}</p>
                    {review.quote && <p className="mt-3 leading-7 text-[#1C2F35]">&ldquo;{review.quote}&rdquo;</p>}
                    {review.detail && <p className="mt-3 leading-7 text-[#1C2F35]">{review.detail}</p>}
                  </div>
                </Card>
              ))}
            </div>
            <p className="mt-8 text-center leading-7 text-[#1C2F35]">Read the full reviews on <a href={AIRBNB_URL} target="_blank" rel="noreferrer" className="font-black text-[#E56419] underline underline-offset-4">Airbnb</a> and <a href="https://www.takeachef.com/en-us/chef/bobby-scheve" target="_blank" rel="noreferrer" className="font-black text-[#E56419] underline underline-offset-4">Private Chef Manager</a>.</p>
          </div>
        </section>

 <section id="contact" className="bg-[#FFF8ED] px-5 py-20 md:px-8">
          {/* Contact heading removed */}
          <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[0.85fr_1.15fr]">
            <Card><div className="space-y-6 p-6">{[{ icon: "mapPin", label: "Service Area", value: "Virginia Beach / Hampton Roads", href: null }, { icon: "mail", label: "Email", value: "vbbeachcomber@gmail.com", href: "mailto:vbbeachcomber@gmail.com" }, { icon: "phone", label: "Phone", value: "(757) 386-1426", href: "tel:+17573861426" }].map((row) => <div key={row.label} className="flex gap-4"><Icon name={row.icon} className="h-6 w-6 text-[#E56419]" /><div><p className="font-black">{row.label}</p>{row.href ? <a href={row.href} className="text-[#1C2F35] underline decoration-[#E56419] decoration-2 underline-offset-4 hover:text-[#E56419]">{row.value}</a> : <p className="text-[#1C2F35]">{row.value}</p>}</div></div>)}</div></Card>
            <Card>
              <div className="p-6">
                <form
                  action="https://formspree.io/f/xdabrkrz"
                  method="POST"
                  className="grid gap-4"
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input
                      name="name"
                      className="rounded-2xl border border-orange-200 px-4 py-3 outline-none focus:border-[#E56419]"
                      placeholder="Name"
                    />
                    <input
                      name="email"
                      type="email"
                      className="rounded-2xl border border-orange-200 px-4 py-3 outline-none focus:border-[#E56419]"
                      placeholder="Email"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <input
                      name="phone"
                      className="rounded-2xl border border-orange-200 px-4 py-3 outline-none focus:border-[#E56419]"
                      placeholder="Phone"
                    />
                    <input
  name="eventDate"
  type="date"
  className="rounded-2xl border border-orange-200 px-4 py-3 outline-none focus:border-[#E56419]"
/>
                  </div>

                  <input
                    name="eventLocation"
                    className="rounded-2xl border border-orange-200 px-4 py-3 outline-none focus:border-[#E56419]"
                    placeholder="Event location"
                  />

                  <textarea
                    name="message"
                    className="min-h-32 rounded-2xl border border-orange-200 px-4 py-3 outline-none focus:border-[#E56419]"
                    placeholder="Tell us about your event, guest count, and menu needs"
                  />

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-full bg-[#07313B] px-8 py-4 text-base font-black text-white transition hover:bg-[#0F6170] focus:outline-none focus:ring-2 focus:ring-[#E56419] focus:ring-offset-2"
                  >
                    Send Inquiry
                  </button>
                </form>
              </div>
            </Card>
          </div>
        </section>
      </main>

<footer className="border-t border-orange-200 bg-[#FFF4E2] px-5 py-10 md:px-8">
  <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row md:items-center">
    <Logo />

    <SocialLinks />

    <p className="text-sm font-semibold text-[#9D3C10]">
      © 2026 Be@chcomber LLC. All rights reserved.
    </p>
  </div>
</footer>
    </div>
  );
}
