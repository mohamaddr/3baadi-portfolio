import { useRef } from 'react';
import { ArrowDown, ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, CirclePlay, Mail, Music2, Radio, Youtube } from 'lucide-react';
import AudienceInsights from './AudienceInsights';
import './refresh.css';

// Base path ("/" or "/<repo>/") so images resolve on GitHub Pages project URLs.
const base = import.meta.env.BASE_URL;
const channelUrl = 'https://www.youtube.com/@3baadi';
const contactEmail = 'xabaadi35@gmail.com';
const feedbackSubject = encodeURIComponent('Partnership feedback — 3BaaDi');
const feedbackBody = encodeURIComponent('Hello,\n\nI would like to share feedback about a recent collaboration:\n\n');
const partnershipMailto = `mailto:${contactEmail}?subject=${encodeURIComponent('Partnership enquiry — 3BaaDi')}&body=${encodeURIComponent('Hello,\n\nI am contacting you about a brand partnership.\n\nBrand / company:\nCampaign overview:\nProposed timing:\n\nRegards,\n')}`;
const feedbackMailto = `mailto:${contactEmail}?subject=${feedbackSubject}&body=${feedbackBody}`;

const projects = [
  {
    id: 'temu',
    brand: 'Temu',
    descriptor: 'Sponsored video',
    title: 'Sponsored video integration.',
    videoId: 'OLH1YYoqv5M',
    url: 'https://youtu.be/OLH1YYoqv5M?is=abuEnP3EX5H2vNqW',
    alt: 'Thumbnail for the Temu-sponsored 3baadi YouTube video',
    detail: 'Sponsored entertainment within a creator-led video.',
  },
  {
    id: 'arous',
    brand: 'AORUS',
    descriptor: 'PC component testing',
    title: 'PC components tested in a gaming setup.',
    videoId: 'D3InZ80gq4E',
    url: 'https://youtu.be/D3InZ80gq4E?is=3yViW3JVhXIKaZdZ',
    alt: 'Thumbnail for the AORUS PC-component-testing 3baadi YouTube video',
    detail: 'Product-focused testing for a gaming audience.',
  },
  {
    id: 'redmagic',
    brand: 'REDMAGIC',
    descriptor: 'Mobile gaming',
    title: 'Gaming on a REDMAGIC phone.',
    videoId: 'sThgeGlI3XY',
    url: 'https://www.youtube.com/watch?v=sThgeGlI3XY&list=PLaFuRmV-vKyA&index=12',
    alt: 'Thumbnail for the REDMAGIC 3BaaDi YouTube video',
    detail: 'Mobile gameplay featuring a REDMAGIC gaming phone.',
  },
  {
    id: 'minecraft-laptop',
    brand: 'AORUS',
    descriptor: 'Gaming video',
    title: 'Can the strongest laptop handle the heaviest Minecraft mods?',
    videoId: '5fYoiyGGQME',
    url: 'https://www.youtube.com/watch?v=5fYoiyGGQME&list=PLaFuRmV-vKyA',
    alt: 'Thumbnail for the AORUS-associated Minecraft laptop and mods video',
    detail: 'A creator-led Minecraft challenge with realistic mods.',
  },
  {
    id: 'lego-fortnite',
    brand: 'LEGO Fortnite',
    descriptor: 'Gaming collaboration',
    title: 'LEGO Fortnite showcase.',
    videoId: 'SqnaTpEysPs',
    url: 'https://www.youtube.com/watch?v=SqnaTpEysPs&list=PLaFuRmV-vKyA&index=11',
    alt: 'Thumbnail for the LEGO Fortnite 3BaaDi YouTube video',
    detail: 'Watch the LEGO Fortnite video on YouTube.',
  },
  {
    id: 'lego-fortnite-ad',
    brand: 'LEGO Fortnite',
    descriptor: 'Game advertisement',
    title: 'LEGO Fortnite game promotion.',
    videoId: 'W4pDtQoFAjY',
    url: 'https://www.youtube.com/watch?v=W4pDtQoFAjY&list=PLaFuRmV-vKyA&index=10',
    alt: 'Thumbnail for the 3BaaDi YouTube video advertising LEGO Fortnite',
    detail: 'A sponsored video promoting LEGO Fortnite.',
  },
  {
    id: 'blockcash',
    brand: 'blockCash',
    descriptor: 'Minecraft tournament',
    title: 'Minecraft Battle Royale Tournament with YouTubers! #BlocksClash',
    videoId: 'a6bny5TkKrY',
    url: 'https://www.youtube.com/watch?v=a6bny5TkKrY&list=PLaFuRmV-vKyA&index=9&t=16s',
    alt: 'Thumbnail for the Minecraft Battle Royale tournament with YouTubers — BlocksClash',
    detail: 'A Minecraft Battle Royale competition featuring fellow YouTubers.',
  },
  {
    id: 'olymptrade',
    brand: 'Olymptrade',
    descriptor: 'Platform advertisement',
    title: 'Olymptrade platform advertisement.',
    videoId: 'q8h5so9yZnc',
    url: 'https://www.youtube.com/watch?v=q8h5so9yZnc&list=PLaFuRmV-vKyA&index=6&t=399s',
    alt: 'Thumbnail for the 3BaaDi YouTube video featuring an Olymptrade advertisement',
    detail: 'A sponsored platform segment within a YouTube video.',
  },
  {
    id: 'mdagsh-jackaroo',
    brand: 'Mdagsh–Jackaroo',
    descriptor: 'Game advertisement',
    title: 'Mdagsh–Jackaroo game promotion.',
    videoId: 'IYS-FR4iI2o',
    url: 'https://www.youtube.com/watch?v=IYS-FR4iI2o&list=PLaFuRmV-vKyA&index=8',
    alt: 'Thumbnail for the 3BaaDi YouTube video featuring a Mdagsh–Jackaroo advertisement',
    detail: 'A sponsored segment promoting the Mdagsh–Jackaroo game.',
  },
  {
    id: 'microless',
    brand: 'AORUS',
    descriptor: 'Graphics card advertisement',
    title: 'Testing the new RTX 4080 SUPER graphics card from AORUS.',
    videoId: 'gleYOdOZJbY',
    url: 'https://www.youtube.com/watch?v=gleYOdOZJbY&list=PLaFuRmV-vKyA&index=4',
    alt: 'Thumbnail for the 3BaaDi graphics card advertisement for Microless',
    detail: 'A sponsored graphics card feature with ordering through the Microless platform.',
  },
  {
    id: 'tahdi-al-mlok',
    brand: 'Tahdi Al-Mlok',
    descriptor: 'Game advertisement',
    title: 'Tahdi Al-Mlok game promotion.',
    videoId: 'RK4C1Kid1d4',
    url: 'https://www.youtube.com/watch?v=RK4C1Kid1d4&list=PLaFuRmV-vKyA&index=7',
    alt: 'Thumbnail for the 3BaaDi YouTube video advertising Tahdi Al-Mlok',
    detail: 'A sponsored segment promoting the Tahdi Al-Mlok game.',
  },
  {
    id: 'gigabyte-rtx-4090',
    brand: 'GIGABYTE',
    descriptor: 'Graphics card advertisement',
    title: 'GIGABYTE NVIDIA GeForce RTX 4090.',
    videoId: '9EBxLWJIVaM',
    url: 'https://www.youtube.com/watch?v=9EBxLWJIVaM&list=PLaFuRmV-vKyA&index=5',
    alt: 'Thumbnail for the 3BaaDi GIGABYTE NVIDIA GeForce RTX 4090 advertisement',
    detail: 'A sponsored feature promoting the GIGABYTE NVIDIA GeForce RTX 4090 graphics card.',
  },
];

const shortFormProjects = [
  {
    id: 'fortnite-mobile',
    videoId: '7693142475690773767',
    url: 'https://www.tiktok.com/@3baadi35/video/7693142475690773767',
    thumbnailUrl: 'https://p19-common-sign.tiktokcdn-us.com/tos-alisg-p-0037/oUADEFFDpvVQeDLfZ3GwNQ7vShijI0LAQZQIYe~tplv-tiktokx-origin.image?dr=9636&x-expires=1792418400&x-signature=TcJP6iHR3omWAE8SetAEYZCPzqs%3D&t=4d5b0474&ps=13740610&shp=81f88b70&shcp=43f4a2f9&idc=useast5',
    thumbnailAlt: '3BaaDi playing Fortnite on a mobile phone',
    posterTitle: 'FORTNITE MOBILE',
    descriptor: 'Paid partnership · TikTok',
    title: 'Fortnite on mobile was amazing!',
    detail: 'A creator-led Fortnite mobile feature marked #EpicPartner and #ad.',
  },
  {
    id: 'game-promotion',
    videoId: '7455652581705026823',
    url: 'https://www.tiktok.com/@3baadi35/video/7455652581705026823',
    thumbnailUrl: 'https://p19-common-sign.tiktokcdn-us.com/tos-alisg-p-0037/okxj8XEIIBgn6bdfczFU3YBtZKtfkEACDB8RCg~tplv-tiktokx-origin.image?dr=9636&x-expires=1792418400&x-signature=Bsgrp2VvijUfzehfsvbMdIkLztY%3D&t=4d5b0474&ps=13740610&shp=81f88b70&shcp=43f4a2f9&idc=useast5',
    thumbnailAlt: '3BaaDi presenting a promoted mobile game',
    posterTitle: 'GAME SPOTLIGHT',
    descriptor: 'Game promotion · TikTok',
    title: 'A game worth trying.',
    detail: 'A short, creator-led game recommendation made for vertical viewing.',
  },
];

function Header() {
  return (
    <header className="rr-header">
      <a className="rr-brand" href="#top" aria-label="3BaaDi home" data-testid="link-home">
        <img src={`${base}images/channel-avatar.png`} alt="" />
        <span>3BaaDi<span className="rr-brand-dot">.</span></span>
      </a>
      <nav className="rr-nav" aria-label="Main navigation">
        <a href="#audience" data-testid="link-audience">Audience</a>
        <a href="#work" data-testid="link-work">Selected work</a>
        <a href="#shorts" data-testid="link-shorts">Short-form</a>
        <a href="#approach" data-testid="link-approach">Approach</a>
        <a href="#partners" data-testid="link-partners">Collaborations</a>
      </nav>
      <a className="rr-header-cta" href={`mailto:${contactEmail}?subject=${encodeURIComponent('Let’s build something together')}`} data-testid="link-contact">
        Contact <ArrowUpRight size={15} />
      </a>
    </header>
  );
}

// Editable hero metric: update this value to keep the headline and profile card in sync.
const heroSubscribers = '1.7M+';

function Hero() {
  return (
    <section className="rr-hero" id="top">
      <div className="rr-hero-backdrop" aria-hidden="true" />
      <div className="rr-hero-grid" aria-hidden="true" />
      <div className="rr-hero-meta">
        <span><i className="rr-live-dot" /> GAMING · LIVESTREAMS · BRAND WORK</span>
        <span>CREATOR PORTFOLIO / PARTNERSHIPS</span>
      </div>
      <div className="rr-hero-content">
        <div className="rr-hero-copy">
          <p className="rr-eyebrow"><span /> ARABIC GAMING · YOUTUBE + LIVE</p>
          <h1>Good games.<br /><em>Great company.</em></h1>
          <p className="rr-hero-intro">I'm Abadi (3BaaDi). I create gaming videos and live streams, with brand integrations that feel natural to my audience.</p>
          <div className="rr-actions">
            <a className="rr-button rr-button-cyan" href="#work" data-testid="link-explore-work">View selected work <ArrowDownRight size={17} /></a>
            <a className="rr-channel-link" href="https://www.youtube.com/@3BaaDi" target="_blank" rel="noopener noreferrer" data-testid="link-youtube"><Youtube size={18} /> Watch on YouTube <ArrowUpRight size={14} /></a>
          </div>
        </div>
        <div className="rr-hero-profile">
          <div className="rr-profile-orbit rr-orbit-one" />
          <div className="rr-profile-orbit rr-orbit-two" />
          <div className="rr-space-rocks" aria-hidden="true">
            <span /><span /><span /><span /><span />
          </div>
          <div className="rr-planet-path" aria-hidden="true">
            <span className="rr-orbit-planet" />
          </div>
          <div className="rr-profile-card">
            <div className="rr-profile-banner" />
            <img className="rr-profile-avatar" src={`${base}images/channel-avatar.png`} alt="3BaaDi channel avatar" />
            <div className="rr-profile-name">
              <strong>3BaaDi - عبادي</strong>
              <span>@3BaaDi</span>
            </div>
            <div className="rr-profile-stats">
              <div><strong>{heroSubscribers}</strong><span>subscribers</span></div>
              <i />
              <div><strong>1.2K</strong><span>videos</span></div>
            </div>
            <a href={channelUrl} target="_blank" rel="noreferrer" aria-label="Visit 3BaaDi YouTube channel" data-testid="link-channel-profile"><ArrowUpRight size={17} /></a>
          </div>
          <span className="rr-orbit-label rr-label-top">PLAYER / ONE</span>
          <span className="rr-orbit-label rr-label-bottom">25° / GAME ON</span>
          <span className="rr-hero-cross" aria-hidden="true">+</span>
        </div>
      </div>
      <div className="rr-hero-foot">
        <span>GAMING · VIDEO · LIVESTREAM</span>
        <a href="#intro" aria-label="Scroll to introduction"><ArrowDown size={17} /></a>
        <span>BASED ONLINE · OPEN TO THE WORLD</span>
      </div>
    </section>
  );
}

function Intro() {
  return (
    <section className="rr-section rr-intro" id="intro">
      <div className="rr-kicker"><span>01</span><span>ABOUT THE CHANNEL</span><i /></div>
      <div className="rr-intro-grid">
        <h2>Gaming culture,<br /><em>in the moment.</em></h2>
        <div className="rr-intro-copy">
          <p className="rr-lead">The channel brings together gaming videos, livestreams, and community-led entertainment.</p>
          <p>Brand work is integrated into existing formats, from sponsored video to product-focused PC testing.</p>
          <a className="rr-text-link" href={channelUrl} target="_blank" rel="noreferrer" data-testid="link-visit-channel">View the YouTube channel <ArrowUpRight size={16} /></a>
        </div>
      </div>
      <div className="rr-signal-strip">
        <div className="rr-signal-label">CHANNEL FORMATS</div>
        <div><small>01</small><strong>Play</strong><span>Games at the center.</span></div>
        <div><small>02</small><strong>React</strong><span>Moments as they happen.</span></div>
        <div><small>03</small><strong>Connect</strong><span>Made with the audience.</span></div>
      </div>
    </section>
  );
}

function Work() {
  const videoTrack = useRef<HTMLDivElement>(null);

  const scrollVideos = (direction: number) => {
    const track = videoTrack.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>('.rr-video-card');
    const step = (card?.offsetWidth ?? track.clientWidth) + parseFloat(getComputedStyle(track).columnGap || '0');
    track.scrollBy({
      left: direction * step,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  };

  return (
    <section className="rr-section rr-work" id="work">
      <div className="rr-kicker"><span>03</span><span>SELECTED VIDEOS &amp; BRAND WORK</span><i /><small>VIEW ORIGINAL VIDEOS ↗</small></div>
      <div className="rr-work-heading">
        <h2>Videos<br /><em>&amp; partnerships.</em></h2>
        <p>Creator-led gaming videos, sponsored content, and product testing.</p>
      </div>
      <div className="rr-video-controls">
        <span id="video-scroll-hint">Scroll or swipe to explore</span>
        <div>
          <button type="button" aria-label="Scroll to previous videos" aria-controls="youtube-videos" onClick={() => scrollVideos(-1)}><ArrowLeft size={19} /></button>
          <button type="button" aria-label="Scroll to next videos" aria-controls="youtube-videos" onClick={() => scrollVideos(1)}><ArrowRight size={19} /></button>
        </div>
      </div>
      <div
        className="rr-video-grid"
        id="youtube-videos"
        ref={videoTrack}
        role="region"
        aria-label="YouTube video showcase"
        aria-describedby="video-scroll-hint"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
            event.preventDefault();
            scrollVideos(event.key === 'ArrowRight' ? 1 : -1);
          }
        }}
      >
        {projects.map((project, index) => (
          <a className="rr-video-card" key={project.id} href={project.url} target="_blank" rel="noreferrer" data-testid={`card-video-${project.id}`}>
            <div className="rr-video-frame">
              <img
                src={`https://i.ytimg.com/vi/${project.videoId}/maxresdefault.jpg`}
                alt={project.alt}
                loading="eager"
                decoding="async"
                onError={(event) => {
                  if (!event.currentTarget.dataset.fallbackApplied) {
                    event.currentTarget.dataset.fallbackApplied = 'true';
                    event.currentTarget.src = `https://i.ytimg.com/vi/${project.videoId}/hqdefault.jpg`;
                  }
                }}
              />
              <div className="rr-video-gradient" />
              <span className="rr-video-index">{String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
              <span className="rr-play-button"><CirclePlay size={34} strokeWidth={1.4} /></span>
              <span className="rr-watch-label">WATCH VIDEO <ArrowUpRight size={14} /></span>
            </div>
            <div className="rr-video-description">
              <div><small>{project.descriptor}</small><h3>{project.brand}</h3><p>{project.title}</p></div>
              <ArrowUpRight className="rr-video-arrow" size={22} />
            </div>
            <div className="rr-video-detail">{project.detail}</div>
          </a>
        ))}
      </div>
      <a className="rr-more-link" href={channelUrl} target="_blank" rel="noreferrer" data-testid="link-more-youtube">View more on YouTube <ArrowRight size={17} /></a>
    </section>
  );
}

function ShortForm() {
  return (
    <section className="rr-section rr-shorts" id="shorts">
      <div className="rr-kicker"><span>04</span><span>SHORT-FORM ADVERTISING</span><i /><small>TIKTOK · VERTICAL VIDEO</small></div>
      <div className="rr-shorts-heading">
        <h2>Short-form<br /><em>campaigns.</em></h2>
        <p>Creator-led mobile gaming promotions built for short, vertical viewing.</p>
      </div>
      <div className="rr-short-grid">
        {shortFormProjects.map((project) => (
          <article className="rr-short-card" key={project.id}>
            <a className="rr-short-embed" href={project.url} target="_blank" rel="noreferrer" aria-label={`Watch ${project.title} on TikTok`}>
              <span className="rr-short-fallback"><small>3BAADI · TIKTOK</small><strong>{project.posterTitle}</strong></span>
              <img
                src={project.thumbnailUrl}
                alt={project.thumbnailAlt}
                loading="lazy"
                decoding="async"
                onError={(event) => {
                  event.currentTarget.style.display = 'none';
                }}
              />
              <span className="rr-short-shade" />
              <span className="rr-short-play"><CirclePlay size={43} strokeWidth={1.4} /></span>
              <span className="rr-short-watch">WATCH ON TIKTOK <ArrowUpRight size={13} /></span>
            </a>
            <div className="rr-short-copy">
              <div className="rr-short-meta"><Music2 size={14} /><span>{project.descriptor}</span></div>
              <h3>{project.title}</h3>
              <p>{project.detail}</p>
              <a href={project.url} target="_blank" rel="noreferrer" data-testid={`link-tiktok-${project.id}`}>
                Open on TikTok <ArrowUpRight size={14} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Approach() {
  return (
    <section className="rr-section rr-approach" id="approach">
      <div className="rr-kicker"><span>05</span><span>COLLABORATION PRINCIPLES</span><i /><small>CREATOR-LED · FORMAT-FIRST</small></div>
      <div className="rr-approach-grid">
        <h2>Partnerships that<br /><em>fit the format.</em></h2>
        <div className="rr-approach-content">
          <p className="rr-approach-lead">Campaigns are planned around the channel’s established formats and the audience’s viewing experience.</p>
          <div className="rr-principles">
            <article><span>A</span><div><h3>Format fit</h3><p>Planned for video, livestream, or a dedicated feature.</p></div><small>01</small></article>
            <article><span>B</span><div><h3>Product clarity</h3><p>Key messages and product context are agreed before production.</p></div><small>02</small></article>
            <article><span>C</span><div><h3>Creator-led delivery</h3><p>Brand messaging stays clear while fitting the channel’s style.</p></div><small>03</small></article>
          </div>
        </div>
      </div>
      <div className="rr-approach-foot"><span>VIDEO</span><span>LIVESTREAM</span><span>PRODUCT FEATURES</span></div>
    </section>
  );
}

function PartnerTicker() {
  const partners = [
    { id: 'hyperx', name: 'HyperX', src: `${base}images/partners/hyperx.webp` },
    { id: 'redmagic', name: 'REDMAGIC', src: `${base}images/partners/redmagic-transparent.png` },
    { id: 'tomato-plus', name: 'Tomato Plus', src: `${base}images/partners/tomato-plus-transparent.png` },
    { id: 'aorus', name: 'AORUS', src: `${base}images/partners/aorus-transparent.png` },
    { id: 'gigabyte', name: 'GIGABYTE', src: `${base}images/partners/gigabyte-transparent.png` },
    { id: 'nvidia', name: 'NVIDIA', src: `${base}images/partners/nvidia-transparent.png` },
    { id: 'fortnite', name: 'Fortnite', src: `${base}images/partners/fortnite.webp` },
    { id: 'royal-kludge', name: 'Royal Kludge', src: `${base}images/partners/royal-kludge-transparent.png` },
    { id: 'monopoly-go', name: 'Monopoly GO', src: `${base}images/partners/monopoly-go.webp` },
    { id: 'temu', name: 'Temu', src: `${base}images/partners/temu.png` },
  ];
  const repeatedPartners = [...partners, ...partners];
  return (
    <section className="rr-partners" id="partners">
      <div className="rr-section rr-partner-heading">
        <div className="rr-kicker"><span>06</span><span>SELECTED COLLABORATIONS</span><i /></div>
        <div className="rr-partners-copy">
          <h2>Brand<br /><em>collaborations.</em></h2>
          <p>A selection of brand partnerships across sponsored video and gaming hardware.</p>
        </div>
      </div>
      <div className="rr-ticker" role="region" aria-label="Selected brand collaboration logos">
        <div className="rr-ticker-track">
          {repeatedPartners.map((partner, index) => (
            <div className={`rr-partner rr-partner-${partner.id}`} key={`${partner.id}-${index}`} aria-hidden={index >= partners.length}>
              <img src={partner.src} alt={index >= partners.length ? '' : partner.name} loading="eager" decoding="async" />
            </div>
          ))}
        </div>
      </div>
      <p className="rr-ticker-note">SELECTED PARTNERSHIPS · BRAND INTEGRATIONS · PRODUCT TESTING</p>
    </section>
  );
}

function Contact() {
  return (
    <footer className="rr-contact" id="contact">
      <div className="rr-contact-space" aria-hidden="true">
        <div className="rr-space-rocks"><span /><span /><span /><span /><span /></div>
      </div>
      <div className="rr-section rr-contact-inner">
        <div className="rr-contact-top">
          <div className="rr-kicker"><span>07</span><span>PARTNERSHIP ENQUIRIES</span><i /></div>
          <div className="rr-contact-status"><Radio size={14} /> CONTACT VIA EMAIL</div>
        </div>
        <div className="rr-contact-main">
          <div>
            <p className="rr-eyebrow"><span /> SPONSORSHIPS · PRODUCT REVIEWS · CREATOR COLLABORATIONS</p>
            <h2>Partnership<br /><em>enquiries.</em></h2>
          </div>
          <div className="rr-contact-copy">
            <p>For sponsorships, product reviews, and creator collaborations, email {contactEmail} with a brief outline of your campaign, deliverables, and timing.</p>
            <a className="rr-button rr-button-cyan" href={partnershipMailto} data-testid="link-start-conversation">Email for enquiries <ArrowUpRight size={17} /></a>
            <a className="rr-email" href={`mailto:${contactEmail}`} data-testid="link-email">{contactEmail}</a>
          </div>
        </div>
        <div className="rr-feedback">
          <div><strong>Collaboration feedback</strong><p>Feedback about a past collaboration goes directly to 3BaaDi for review. It is never published without approval.</p></div>
          <a href={feedbackMailto} data-testid="link-feedback">Share feedback <Mail size={16} /></a>
        </div>
        <div className="rr-footer">
          <a className="rr-footer-brand" href="#top" data-testid="link-back-top">3BaaDi<span>.</span></a>
          <span>GAMING VIDEOS · LIVESTREAMS · CREATOR PARTNERSHIPS.</span>
          <a href={channelUrl} target="_blank" rel="noreferrer" data-testid="link-footer-youtube">YOUTUBE <ArrowUpRight size={13} /></a>
          <span>© 3BAADI</span>
        </div>
      </div>
    </footer>
  );
}

export default function Refresh() {
  return (
    <main className="baadi-refresh">
      <Header />
      <Hero />
      <Intro />
      <AudienceInsights />
      <Work />
      <ShortForm />
      <Approach />
      <PartnerTicker />
      <Contact />
    </main>
  );
}
