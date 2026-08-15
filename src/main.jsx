import React, { useRef, useState } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Menu, X, Upload, Sparkles, Share2, Image, FolderOpen, Copy, Eye, CheckCircle, Loader2, Star, MapPin, Mail, Phone, Search, Filter, Globe, Heart, Users, Briefcase, Utensils, Car, ShoppingBag, UserPlus, Compass, Camera } from "lucide-react";
import "./styles.css";

const photos = [
  { title: "Fashion Campaign One", type: "Fashion and Editorial", image: "/images/fashion1.jpg", score: 96 },
  { title: "Fashion Campaign Two", type: "Fashion and Editorial", image: "/images/fashion2.jpg", score: 95 },
  { title: "Fashion Campaign Three", type: "Fashion and Editorial", image: "/images/fashion3.jpg", score: 94 },

  { title: "Wedding Story One", type: "Weddings and Events", image: "/images/wedding1.jpg", score: 94 },
  { title: "Wedding Story Two", type: "Weddings and Events", image: "/images/wedding2.jpg", score: 93 },
  { title: "Wedding Story Three", type: "Weddings and Events", image: "/images/wedding3.jpg", score: 92 },

  { title: "Product Campaign One", type: "Product and Brand Shoots", image: "/images/product1.jpg", score: 95 },
  { title: "Product Campaign Two", type: "Product and Brand Shoots", image: "/images/product2.jpg", score: 94 },
  { title: "Product Campaign Three", type: "Product and Brand Shoots", image: "/images/product3.jpg", score: 93 },

  { title: "Taste Driven Shoot One", type: "Taste Driven Photography", image: "/images/food1.jpg", score: 92 },
  { title: "Taste Driven Shoot Two", type: "Taste Driven Photography", image: "/images/food2.jpg", score: 91 },
  { title: "Taste Driven Shoot Three", type: "Taste Driven Photography", image: "/images/food3.jpg", score: 90 },

  { title: "Corporate Profile One", type: "Corporate and Professional", image: "/images/corporate1.jpg", score: 92 },
  { title: "Corporate Profile Two", type: "Corporate and Professional", image: "/images/corporate2.jpg", score: 91 },
  { title: "Corporate Profile Three", type: "Corporate and Professional", image: "/images/corporate3.jpg", score: 90 },

  { title: "Automotive Visual One", type: "Automotive Visuals", image: "/images/automotive1.jpg", score: 91 },
  { title: "Automotive Visual Two", type: "Automotive Visuals", image: "/images/automotive2.jpg", score: 90 },
  { title: "Automotive Visual Three", type: "Automotive Visuals", image: "/images/automotive3.jpg", score: 89 }
];

const creatorCategories = [
  "Fashion and Editorial",
  "Weddings and Events",
  "Product and Brand Shoots",
  "Taste Driven Photography",
  "Corporate and Professional",
  "Automotive Visuals"
];

const creators = [
  {
    name: "Muhammad Suleman",
    role: "Fashion and Editorial Photographer",
    category: "Fashion and Editorial",
    location: "Lahore",
    rating: 4.9,
    projects: 142,
    response: "Fast response",
    image: "/images/suleman.jpg",
    bestFor: "Best for fashion campaigns, model shoots and editorial visuals",
    socials: "instagram.com/muhammadsulemanfilms",
    portfolio: "Fashion portfolio"
  },
  {
    name: "Shammaq Faisal",
    role: "Weddings and Events Photographer",
    category: "Weddings and Events",
    location: "Lahore",
    rating: 4.8,
    projects: 128,
    response: "Usually replies same day",
    image: "/images/shammaq.jpg",
    bestFor: "Best for weddings, events and celebration coverage",
    socials: "instagram.com/shammaqfilms",
    portfolio: "Wedding portfolio"
  },
  {
    name: "Muhammad Hanzala",
    role: "Product and Brand Shoots Photographer",
    category: "Product and Brand Shoots",
    location: "Islamabad",
    rating: 4.7,
    projects: 96,
    response: "Available this week",
    image: "/images/hanzala.jpg",
    bestFor: "Best for products, brand shoots and commercial visuals",
    socials: "instagram.com/hanzalahshafique",
    portfolio: "Product portfolio"
  }
];


const pageMove = {
  start: { opacity: 0, y: 70, filter: "blur(18px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
  leave: { opacity: 0, y: -45, filter: "blur(14px)", transition: { duration: 0.45, ease: [0.4, 0, 0.2, 1] } }
};

const reveal = {
  start: { opacity: 0, y: 90, filter: "blur(12px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }
};

function Page({ children }) {
  return (
    <motion.main
      variants={pageMove}
      initial="start"
      animate="show"
      exit="leave"
      className="page"
    >
      {children}
    </motion.main>
  );
}

function Reveal({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      variants={reveal}
      initial="start"
      whileInView="show"
      viewport={{ once: false, amount: 0.16 }}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Button({ children, to, onClick, light }) {
  const content = <>{children}<ArrowRight size={16} /></>;
  const className = light ? "btn btnLight" : "btn";
  return to ? <Link className={className} to={to}>{content}</Link> : <button className={className} onClick={onClick}>{content}</button>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [["Home", "/"], ["For Creators", "/flow"], ["Marketplace", "/marketplace"], ["Creator Pricing", "/pricing"], ["Contact", "/contact"]];
  return (
    <header className="topbar">
      <Link to="/" className="brand">CREATOR SPACE</Link>
      <nav className="nav">
        {links.map(([name, path]) => <NavLink key={path} to={path}>{name}</NavLink>)}
      </nav>
      <div className="navRight">
        <Link to="/login">Login</Link>
        <Button to="/login">Start</Button>
      </div>
      <button className="menuBtn" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <AnimatePresence>
        {open && (
          <motion.div
            className="mobileMenu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            {links.map(([name, path]) => <Link key={path} to={path} onClick={() => setOpen(false)}>{name}</Link>)}
            <Button to="/login">Start</Button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Footer() {
  return <footer className="footer"><span>CREATOR SPACE</span><span>Photo portfolio studio</span><span>Built for creators</span></footer>;
}


function Home() {
  return (
    <Page>
      <section className="balancedHero">
        <div className="balancedHeroText">
          <p className="smallText">AI PORTFOLIO CATEGORISING</p>
          <h1>Create.
Categorise.
Share.</h1>
          <p>
            Creator Space helps photographers organise their work, build professional portfolios and share clean links with clients. The marketplace is added as a secondary space where clients can discover and compare creators.
          </p>
          <div className="actions">
            <Button to="/login">Start as Creator</Button>
            <Button to="/marketplace" light>Explore Marketplace</Button>
          </div>
        </div>

        <div className="balancedHeroImage">
          <img src="/images/home_general_hero.png" alt="Minimal photography workspace" />
        </div>
      </section>

      <section className="creatorFirstSection">
        <div className="creatorFirstText">
          <p className="smallText">FOR CREATORS</p>
          <h2>Portfolio tools for creators.</h2>
          <p>
            The main purpose of Creator Space is to help creators turn their photography work into organised portfolio pages. Creators upload their photos, review AI auto categorising, create portfolio previews, generate PDF portfolios and share portfolio links.
          </p>
          <div className="simpleFlow">
            {["Upload photos", "Review AI categories", "Create portfolio", "Share link"].map((item, index) => (
              <div key={item}>
                <span>0{index + 1}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
          <Button to="/flow">View Creator Flow</Button>
        </div>

        <div className="creatorFirstImage">
          <img src="/images/home_creator_process.png" alt="Creator organising photography work" />
        </div>
      </section>

      <section className="quietClientSection">
        <div>
          <p className="smallText">FOR CLIENTS</p>
          <h2>Marketplace for clients.</h2>
          <p>
            Clients can browse creators, view portfolios, compare photographers and contact the right person for their project. The client side supports the creator side instead of taking attention away from it.
          </p>
          <Button to="/marketplace" light>Browse Creators</Button>
        </div>

        <img src="/images/home_client_support.png" alt="Client browsing creator work" />
      </section>

      <section className="cleanCategorySection">
        <div className="cleanCategoryText">
          <p className="smallText">CATEGORIES</p>
          <h2>Photography for different needs.</h2>
          <p>
           
          </p>
          <div className="categoryTagGrid compactTags">
            {creatorCategories.map(item => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>

        <img src="/images/home_category_collage.png" alt="Photography category collage" />
      </section>

      <section className="featuredCreatorsCalm">
        <div className="featuredCreatorsHead">
          <p className="smallText">FEATURED CREATORS</p>
          <h2>Creators clients can compare.</h2>
          <p>
            The marketplace gives each creator a profile, rating, work category and portfolio link.
          </p>
        </div>

        <div className="featuredCreatorList">
          {creators.map(item => (
            <div className="featuredCreatorRow" key={item.name}>
              <div className="featuredCreatorInfo">
                <p className="smallText">{item.category}</p>
                <h3>{item.name}</h3>
                <p>{item.bestFor}</p>
                <div className="featuredMeta">
                  <span>{item.rating} rating</span>
                  <span>{item.projects} projects</span>
                  <span>{item.location}</span>
                </div>
                <Button to="/marketplace" light>View Profile</Button>
              </div>

              <div className="featuredCreatorImage">
                <img src={item.image} alt={item.name} />
              </div>
            </div>
          ))}
        </div>
      </section>
    </Page>
  );
}

function ImageGrid() {
  return (
    <Reveal className="photoGrid">
      {photos.slice(0, 6).map((p, i) => (
        <motion.img
          key={p.title}
          src={p.image}
          className={i === 0 ? "largePhoto" : ""}
          whileHover={{ scale: 0.97 }}
          transition={{ duration: 0.35 }}
        />
      ))}
    </Reveal>
  );
}

function Feature({ icon, title, text }) {
  return (
    <Reveal>
      <motion.div className="feature" whileHover={{ y: -12, scale: 0.98 }} transition={{ duration: 0.3 }}>
        {icon}<h3>{title}</h3><p>{text}</p>
      </motion.div>
    </Reveal>
  );
}

function ScrollPanel({ number, word, title, text, image, reverse }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const textX = useTransform(scrollYProgress, [0, 0.5, 1], reverse ? [220, 0, -160] : [-220, 0, 160]);
  const imageX = useTransform(scrollYProgress, [0, 0.5, 1], reverse ? [-180, 0, 130] : [180, 0, -130]);
  const imageRotate = useTransform(scrollYProgress, [0, 0.5, 1], reverse ? [-8, 0, 8] : [8, 0, -8]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.82, 1.05, 0.9]);
  const wordOpacity = useTransform(scrollYProgress, [0, 0.25, 0.8, 1], [0, 1, 1, 0]);
  const lineWidth = useTransform(scrollYProgress, [0, 0.65], ["0%", "100%"]);

  return (
    <section className={reverse ? "cinemaSection reverse" : "cinemaSection"} ref={ref}>
      <motion.div className="cinemaText" style={{ x: textX, opacity: wordOpacity }}>
        <span>{number}</span>
        <h2>{word}</h2>
        <h3>{title}</h3>
        <p>{text}</p>
        <motion.div className="cinemaLine" style={{ width: lineWidth }} />
      </motion.div>

      <motion.div
        className="cinemaImageWrap"
        style={{ x: imageX, rotate: imageRotate, scale: imageScale }}
      >
        <img src={image} alt={title} />
      </motion.div>
    </section>
  );
}

function ScrollShowcase() {
  return (
    <section className="cinemaWrap">
      <div className="cinemaIntro">
        <p className="smallText">CreatoSpace</p>
        <h2>Say Goodbye to manual portfolios.</h2>
        <p>Steps to follow are down below.</p>
      </div>

      <ScrollPanel
        number="01"
        word="UPLOAD"
        title="Add your photo work"
        text="The creator starts by adding previous photography work into the portal."
        image="/images/wedding2.jpg"
      />

      <ScrollPanel
        number="02"
        word="SORT"
        title="AI auto categorising"
        text="Photos are grouped into useful groups such as bridal, mehndi, nikkah and walima."
        image="/images/wedding3.jpg"
        reverse
      />

      <ScrollPanel
        number="03"
        word="CREATE"
        title="Generate the portfolio"
        text="The creator selects a category and creates a clean portfolio for the client."
        image="/images/wedding1.jpg"
      />

      <ScrollPanel
        number="04"
        word="SHARE"
        title="Send the final link"
        text="The client opens a simple portfolio page and views only the selected work."
        image="/images/wedding3.jpg"
        reverse
      />
    </section>
  );
}

function Flow() {
  return (
    <Page>
      <section className="pageTitle">
        <p className="smallText">HOW IT WORKS</p>
        <h1>Platform flow.</h1>
      </section>
      <section className="flowGrid">
        {["Create Account", "Complete Profile", "Upload Photos", "Review Categories", "Create Portfolio", "Share With Client"].map((item, index) => (
          <Reveal key={item}>
            <div className="flowCard">
              <span>0{index + 1}</span>
              <h2>{item}</h2>
              <p>This step is part of the creator workflow.</p>
            </div>
          </Reveal>
        ))}
      </section>
    </Page>
  );
}

function Pricing() {
  const plans = [
    ["Free", "Rs 0", ["Basic creator profile", "Limited uploads", "Basic marketplace listing"]],
    ["Creator", "Rs 1499", ["More uploads", "More portfolio links", "Better marketplace visibility"]],
    ["Studio", "Rs 2999", ["Studio profile", "Multiple portfolio collections", "Priority creator profile"]]
  ];
  return (
    <Page>
      <section className="pageTitle">
        <p className="smallText">CREATOR PRICING</p>
        <h1>Plans for creators.</h1>
        <p className="pricingNote">Client browsing is free for now. These plans are only for creators who want portfolio tools, more uploads, portfolio links and better marketplace presence.</p>
      </section>
      <section className="priceGrid">
        {plans.map((plan, index) => (
          <Reveal key={plan[0]}>
            <motion.div className={index === 1 ? "priceCard active" : "priceCard"} whileHover={{ y: -14 }} transition={{ duration: 0.3 }}>
              <p>{index === 1 ? "POPULAR" : "PLAN"}</p>
              <h2>{plan[0]}</h2>
              <h3>{plan[1]}</h3>
              {plan[2].map(x => <span key={x}>{x}</span>)}
              <Button to="/login" light={index === 1}>Choose</Button>
            </motion.div>
          </Reveal>
        ))}
      </section>
    </Page>
  );
}
function Login() {
  const [mode, setMode] = useState("login");
  const nav = useNavigate();
  return (
    <Page>
      <section className="loginWrap">
        <motion.div className="loginImage" initial={{ opacity: 0, x: -80 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9 }}>
          <img src="/images/login-camera.png" />
          <h2>CREATOR<br />SPACE</h2>
        </motion.div>
        <motion.form onSubmit={(e) => { e.preventDefault(); nav("/dashboard"); }} className="loginForm" initial={{ opacity: 0, x: 80 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9 }}>
          <div className="tabs">
            <button type="button" className={mode === "login" ? "selected" : ""} onClick={() => setMode("login")}>Login</button>
            <button type="button" className={mode === "signup" ? "selected" : ""} onClick={() => setMode("signup")}>Sign Up</button>
          </div>
          <h1>{mode === "login" ? "WELCOME" : "CREATE"}</h1>
          {mode === "signup" && <input placeholder="Brand name" />}
          <input placeholder="Email" />
          <input placeholder="Password" type="password" />
          <Button>Continue</Button>
        </motion.form>
      </section>
    </Page>
  );
}

function DashboardShell({ children }) {
  const links = [["Creator", "/dashboard"], ["Upload", "/upload"], ["AI Review", "/review"], ["Create", "/create"], ["Preview", "/preview"], ["Links", "/links"], ["Plans", "/plans"]];
  return (
    <Page>
      <div className="dash">
        <aside>
          <h2>CREATOR<br />SPACE</h2>
          {links.map(([name, path]) => <NavLink key={path} to={path}>{name}</NavLink>)}
          <Link to="/">Logout</Link>
        </aside>
        <section>{children}</section>
      </div>
    </Page>
  );
}

function Dashboard() {
  return (
    <DashboardShell>
      <section className="dashHead">
        <div><p className="smallText">CREATOR SIDE</p><h1>Shammaq Faisal</h1><p>This creator side is used for AI auto categorising, portfolio creation, PDF portfolio pages and shared links.</p></div>
        <Button to="/create">Create Portfolio</Button>
      </section>
      <section className="statGrid">
        <Stat icon={<Image />} value="156" label="Photos" />
        <Stat icon={<FolderOpen />} value="3" label="Portfolios" />
        <Stat icon={<Sparkles />} value="9" label="Groups" />
      </section>
      <section className="dashPanel">
        {["Profile", "Upload", "Review", "Create", "Share"].map((x, i) => (
          <motion.div
            key={x}
            initial={{ opacity: 0, y: 60, rotate: -2 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.75, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -10, scale: 0.98 }}
          >
            <strong>{i + 1}</strong><span>{x}</span>
          </motion.div>
        ))}
      </section>

      <section className="dashScrollScenes">
        {[
          ["UPLOAD", "Add photography work into the creator account.", "/images/fashion1.jpg"],
          ["REVIEW", "Check selected groups before creating a portfolio.", "/images/wedding3.jpg"],
          ["MARKET", "Creators can also appear inside the client marketplace.", "/images/suleman.jpg"]
        ].map(([word, text, image], index) => (
          <motion.div
            className="dashScene"
            key={word}
            initial={{ opacity: 0, y: 100, scale: 0.92 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.85, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div>
              <span>0{index + 1}</span>
              <h2>{word}</h2>
              <p>{text}</p>
            </div>
            <img src={image} alt={word} />
          </motion.div>
        ))}
      </section>
    </DashboardShell>
  );
}

function Stat({ icon, value, label }) {
  return <motion.div className="stat" whileHover={{ y: -12 }} transition={{ duration: 0.25 }}>{icon}<strong>{value}</strong><span>{label}</span></motion.div>;
}

function UploadPage() {
  const [done, setDone] = useState(false);
  return (
    <DashboardShell>
      <section className="dashTitle"><p className="smallText">UPLOAD</p><h1>Upload Photos</h1></section>
      <motion.div className="uploadBox" whileHover={{ scale: 0.99 }}>
        {done ? <CheckCircle /> : <Upload />}
        <h2>{done ? "Photos Added" : "Drop Photos Here"}</h2>
        <p>JPG PNG WEBP</p>
        <Button onClick={() => setDone(true)}>Upload</Button>
      </motion.div>
      <AnimatePresence>
        {done && (
          <motion.div className="dashPhotos" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}>
            {photos.slice(0, 8).map(p => <motion.img key={p.title} src={p.image} whileHover={{ scale: 0.97 }} />)}
          </motion.div>
        )}
      </AnimatePresence>
      {done && <Button to="/review">Review Categories</Button>}
    </DashboardShell>
  );
}

function ReviewPage() {
  const [approved, setApproved] = useState({});
  return (
    <DashboardShell>
      <section className="dashTitle"><p className="smallText">AI REVIEW</p><h1>Review General Categories</h1></section>
      <section className="reviewGrid">
        {photos.map((p, index) => (
          <motion.div className="reviewCard" key={p.title} initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.06 }}>
            <img src={p.image} />
            <div>
              <h3>{p.type}</h3>
              <p>{p.score} percent match</p>
              <button onClick={() => setApproved({ ...approved, [p.title]: true })}>{approved[p.title] ? "Approved" : "Approve"}</button>
            </div>
          </motion.div>
        ))}
      </section>
      <Button to="/create">Create Portfolio</Button>
    </DashboardShell>
  );
}

function CreatePage() {
  return (
    <DashboardShell>
      <section className="dashTitle"><p className="smallText">CREATE</p><h1>Create Portfolio</h1></section>
      <motion.div className="formPanel" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }}>
        <input defaultValue="Wedding Photography Portfolio" />
        <select><option>Wedding Photography</option><option>Bridal Portraits</option><option>Mehndi Ceremony</option></select>
        <select><option>Share Link</option><option>PDF</option><option>Both</option></select>
        <Button to="/preview">Generate</Button>
      </motion.div>
    </DashboardShell>
  );
}

function PreviewPage() {
  return (
    <DashboardShell>
      <section className="dashTitle"><p className="smallText">PREVIEW</p><h1>Portfolio Preview</h1></section>
      <section className="preview">
        <div>
          <h2>Shammaq Faisal</h2>
          <p>Wedding photographer from Lahore with a clean and emotional visual style.</p>
          <Button to="/portfolio">Open Client Page</Button><Button to="/pdf" light>View PDF</Button>
        </div>
        <ImageGrid />
      </section>
    </DashboardShell>
  );
}

function LinksPage() {
  const [copied, setCopied] = useState(false);
  return (
    <DashboardShell>
      <section className="dashTitle"><p className="smallText">LINKS</p><h1>Shared Links</h1></section>
      <motion.div className="linkCard" whileHover={{ y: -8 }}>
        <div><h2>Wedding Portfolio</h2><p>creatorspace.com/shammaqfaisal/wedding</p></div>
        <button onClick={() => setCopied(true)}><Copy /></button>
        <Link to="/portfolio"><Eye /></Link>
      </motion.div>
      {copied && <p>Copied.</p>}
    </DashboardShell>
  );
}

function Portfolio() {
  const [tab, setTab] = useState("All");
  const shown = tab === "All" ? photos : photos.filter(p => p.type === tab);
  return (
    <Page>
      <section className="clientHero">
        <motion.img src="/images/wedding1.jpg" initial={{ opacity: 0, x: -90 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1 }} />
        <motion.div initial={{ opacity: 0, x: 90 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1 }}>
          <p className="smallText">CLIENT PORTFOLIO</p>
          <h1>SHAMMAQ<br />FSmartSAL</h1>
          <p><MapPin size={18} /> Lahore Pakistan</p>
          <div className="stars">{[1,2,3,4,5].map(x => <Star key={x} fill="currentColor" />)}</div>
          <Button to="/contact">Contact Creator</Button>
        </motion.div>
      </section>
      <section className="tabs">
        {["All", "Fashion and Editorial", "Weddings and Events", "Product and Brand Shoots", "Taste Driven Photography", "Corporate and Professional", "Automotive Visuals"].map(x => <button className={tab === x ? "active" : ""} onClick={() => setTab(x)} key={x}>{x}</button>)}
      </section>
      <section className="clientGrid">
        <AnimatePresence>
          {shown.map((p, i) => (
            <motion.div className={i % 5 === 0 ? "wide" : ""} key={p.title} initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.45 }}>
              <img src={p.image} /><h3>{p.title}</h3>
            </motion.div>
          ))}
        </AnimatePresence>
      </section>
    </Page>
  );
}


function PdfPortfolio() {
  const [downloaded, setDownloaded] = useState(false);

  return (
    <DashboardShell>
      <section className="dashTitle">
        <p className="smallText">PDF PORTFOLIO</p>
        <h1>Portfolio Document</h1>
      </section>

      {downloaded && <p className="notice">PDF file is ready for download.</p>}

      <section className="pdfActions">
        <Button onClick={() => setDownloaded(true)}>Download PDF</Button>
        <Button to="/links" light>Share Link</Button>
      </section>

      <section className="pdfPages">
        <div className="pdfPage coverPage">
          <p className="smallText">WEDDING PORTFOLIO</p>
          <h2>Shammaq Faisal</h2>
          <img src="/images/wedding1.jpg" />
          <p>Lahore Pakistan · Wedding Photography · Client Portfolio</p>
        </div>

        <div className="pdfPage">
          <p className="smallText">CREATOR PROFILE</p>
          <h2>About The Creator</h2>
          <p>
            Shammaq Faisal is a Lahore based photographer focused on wedding,
            bridal and event photography. His work is built around clean framing,
            emotional details and traditional Pakistani wedding style.
          </p>
          <div className="pdfInfo">
            <span>5 years experience</span>
            <span>120 projects</span>
            <span>Wedding and bridal work</span>
            <span>Available in Lahore</span>
          </div>
        </div>

        <div className="pdfPage">
          <p className="smallText">SELECTED WORK</p>
          <h2>Gallery Pages</h2>
          <div className="pdfGrid">
            {photos.slice(0, 6).map(item => <img key={item.title} src={item.image} />)}
          </div>
        </div>
      </section>
    </DashboardShell>
  );
}



function Marketplace() {
  const [selected, setSelected] = useState("All");
  const visibleCreators = selected === "All" ? creators : creators.filter(item => item.category === selected);

  return (
    <Page>
      <section className="marketHero">
        <div>
          <p className="smallText">CREATOR MARKETPLACE</p>
          <h1>Find the right photographer.</h1>
          <p>
            Clients can explore creators, view portfolios, compare photographers and contact the best creator for their project.
          </p>
          <div className="actions">
            <Button to="/login">Join as Creator</Button>
            <Button to="/portfolio" light>View Portfolio</Button>
          </div>
        </div>
        <div className="marketHeroPanel">
          <Search size={38} />
          <h2>Browse by category</h2>
          <p>Fashion, weddings, product shoots, corporate work, food campaigns and automotive visuals.</p>
        </div>
      </section>

      <section className="clientPath">
        <div>
          <p className="smallText">CLIENT SIDE</p>
          <h2>Browse, compare and contact.</h2>
          <p>
            The client side is open for browsing. Clients can explore creator profiles and view portfolios without buying a plan.
          </p>
        </div>

        <div className="clientSteps">
          {["Choose a category", "View portfolios", "Compare creators", "Contact photographer"].map((item, index) => (
            <div key={item}>
              <span>0{index + 1}</span>
              <p>{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="categoryStrip">
        {["All", ...creatorCategories].map(item => (
          <button
            key={item}
            className={selected === item ? "active" : ""}
            onClick={() => setSelected(item)}
          >
            {item}
          </button>
        ))}
      </section>

      <section className="allCreatorsSection">
        <div className="allCreatorsHead">
          <p className="smallText">ALL CREATORS</p>
          <h2>Explore photographer profiles.</h2>
          <p>
            Each creator card shows category, rating, projects, location and profile actions.
          </p>
        </div>

        <div className="marketCreatorGrid">
          {visibleCreators.map(item => (
            <div className="marketCreatorCard" key={item.name}>
              <div className="marketCreatorImage">
                <img src={item.image} alt={item.name} />
              </div>

              <div className="marketCreatorContent">
                <p className="smallText">{item.category}</p>
                <h3>{item.name}</h3>
                <p>{item.bestFor}</p>

                <div className="creatorStats cleanStats">
                  <span>{item.rating} rating</span>
                  <span>{item.projects} projects</span>
                  <span>{item.location}</span>
                </div>

                <div className="marketCreatorActions">
                  <Button to="/portfolio">View Profile</Button>
                  <Button to="/portfolio" light>View Portfolio</Button>
                </div>

                <div className="socialLine">
                  <Globe size={16} />
                  <span>{item.socials}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="compareSection cleanCompareSection">
        <div className="compareIntro">
          <p className="smallText">COMPARE PHOTOGRAPHERS</p>
          <h2>Choose the right creator.</h2>
          <p>
            Clients can compare photographers by category, rating, projects and location before opening a profile.
          </p>
        </div>

        <div className="simpleCompareGrid">
          {creators.map(item => (
            <div className="simpleCompareCard" key={item.name}>
              <h3>{item.name}</h3>
              <p>{item.category}</p>
              <div>
                <span>{item.rating} rating</span>
                <span>{item.projects} projects</span>
                <span>{item.location}</span>
              </div>
              <Button to="/portfolio" light>View Profile</Button>
            </div>
          ))}
        </div>
      </section>
    </Page>
  );
}

function CreatorPlans() {
  const plans = [
    ["Free", "Basic portfolio creation", "Limited uploads", "Basic marketplace listing"],
    ["Creator", "More portfolio links", "More uploads", "Better marketplace visibility"],
    ["Studio", "For growing studios", "Multiple portfolio collections", "Priority creator profile"]
  ];

  return (
    <DashboardShell>
      <section className="dashTitle">
        <p className="smallText">CREATOR PLANS</p>
        <h1>Creator Plans</h1>
      </section>

      <section className="creatorPlanGrid">
        {plans.map((plan, index) => (
          <div className={index === 1 ? "creatorPlan active" : "creatorPlan"} key={plan[0]}>
            <p>{index === 1 ? "POPULAR" : "PLAN"}</p>
            <h2>{plan[0]}</h2>
            <span>{plan[1]}</span>
            <span>{plan[2]}</span>
            <span>{plan[3]}</span>
            <Button light={index === 1}>Select Plan</Button>
          </div>
        ))}
      </section>
    </DashboardShell>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <Page>
      <section className="contact">
        <Reveal>
          <p className="smallText">CONTACT</p>
          <h1>Let us build better portfolios.</h1>
          <p><MapPin /> Lahore Pakistan</p>
          <p><Mail /> hello@creatorspace.com</p>
          <p><Phone /> +92 300 1234567</p>
        </Reveal>
        <Reveal>
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            <input placeholder="Name" />
            <input placeholder="Email" />
            <input placeholder="Subject" />
            <textarea placeholder="Message" />
            <Button>Send</Button>
            {sent && <p>Message sent.</p>}
          </form>
        </Reveal>
      </section>
    </Page>
  );
}

function App() {
  const location = useLocation();
  const dashboardPages = ["/dashboard", "/upload", "/review", "/create", "/preview", "/pdf", "/links", "/plans"];
  const isDash = dashboardPages.includes(location.pathname);

  return (
    <>
      {!isDash && <Header />}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/flow" element={<Flow />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/upload" element={<UploadPage />} />
          <Route path="/review" element={<ReviewPage />} />
          <Route path="/create" element={<CreatePage />} />
          <Route path="/preview" element={<PreviewPage />} />
          <Route path="/links" element={<LinksPage />} />
          <Route path="/plans" element={<CreatorPlans />} />
          <Route path="/pdf" element={<PdfPortfolio />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </AnimatePresence>
      {!isDash && <Footer />}
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<BrowserRouter><App /></BrowserRouter>);
