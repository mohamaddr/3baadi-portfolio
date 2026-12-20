import { ArrowUpRight, Globe, Instagram } from 'lucide-react';
import './audience.css';

const audienceMarkets = [
  { country: 'Saudi Arabia', share: 30.7 },
  { country: 'Iraq', share: 16.0 },
  { country: 'Algeria', share: 8.3 },
  { country: 'Egypt', share: 7.8 },
  { country: 'Morocco', share: 6.8 },
];
const topFiveMarketShare = audienceMarkets.reduce((total, market) => total + market.share, 0);

export default function AudienceInsights() {
  return (
    <section className="rr-section rr-audience" id="audience" aria-labelledby="audience-title" data-testid="section-audience">
      <div className="rr-kicker"><span>02</span><span>AUDIENCE SNAPSHOT</span><i /><small>YOUTUBE · INSTAGRAM</small></div>
      <div className="rr-audience-heading">
        <h2 id="audience-title">Viewers,<br /><em>by the numbers.</em></h2>
        <p>The top five countries account for {topFiveMarketShare.toFixed(1)}% of YouTube lifetime views, alongside an Instagram community of 23.4K followers.</p>
      </div>
      <div className="rr-audience-stats" aria-label="Channel audience metrics">
        <article className="rr-audience-stat">
          <small>YOUTUBE · TOP FIVE COUNTRIES</small>
          <strong>{topFiveMarketShare.toFixed(1)}%</strong>
          <span>share of lifetime views</span>
        </article>
        <article className="rr-audience-stat">
          <small>YOUTUBE · LARGEST MARKET</small>
          <strong>{audienceMarkets[0].share.toFixed(1)}%</strong>
          <span>{audienceMarkets[0].country}</span>
        </article>
        <a
          className="rr-audience-stat rr-instagram-stat"
          href="https://www.instagram.com/3baadi35/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit @3baadi35 on Instagram, 23.4K followers"
          data-testid="link-instagram-profile"
        >
          <small><Instagram size={14} aria-hidden="true" /> INSTAGRAM FOLLOWERS <ArrowUpRight size={14} aria-hidden="true" /></small>
          <strong>23.4K</strong>
          <span>@3baadi35 · View profile</span>
        </a>
      </div>
      <div className="rr-audience-chart">
        <div className="rr-audience-chart-head">
          <span className="rr-audience-globe"><Globe size={17} aria-hidden="true" /></span>
          <div><small>TOP GEOGRAPHIES</small><h3>Where viewers watch.</h3><p>Share of lifetime views · 0–100%</p></div>
        </div>
        <div className="rr-market-list">
          {audienceMarkets.map((market) => (
            <div className="rr-market-row" key={market.country}>
              <div className="rr-market-label"><span>{market.country}</span><strong>{market.share.toFixed(1)}%</strong></div>
              <div className="rr-market-track" role="meter" aria-label={`${market.country}: share of lifetime views`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={market.share} aria-valuetext={`${market.share.toFixed(1)}%`}>
                <span style={{ width: `${market.share}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <p className="rr-audience-source">YOUTUBE ANALYTICS · LIFETIME VIEWS · ALL CONTENT · TOP COUNTRIES SHOWN<br />INSTAGRAM · CREATOR-PROVIDED FOLLOWER SNAPSHOT</p>
    </section>
  );
}
