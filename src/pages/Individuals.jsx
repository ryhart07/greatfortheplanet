import { Link } from "react-router-dom";
import { useState } from "react";
import { usePageTitle } from "../hooks/pageTitle";
import CarbonFootprintGraph from "/images/your-footprint.png";

export default function IndividualsPage() {
  usePageTitle("Individuals");
  const [carbonOffset, setCarbonOffset] = useState(1);
  const [carbonOffsetInput, setCarbonOffsetInput] = useState("1");
  const maxCarbonOffset = 10000000;
  const carbonOffsetPrice = 6.99;
  const amountOfPounds = carbonOffset * 1000;
  const estimatedCost = (carbonOffset * carbonOffsetPrice).toFixed(2);

  const formatLbs = (value) => `${value.toLocaleString()} lbs`;
  const formatPounds = (value) => `£${value.toLocaleString(undefined, { 
    minimumFractionDigits: 2, maximumFractionDigits: 2 
  })}`;

  function carsOffsetValue() {
    const carsPerDay = Math.floor(amountOfPounds / 27);
    // EPA: 1 car emits ~10,000 lbs CO2/year, ~27 lbs/day
    return (
      <>
        Your offset is equal to removing{' '}
        <span className="impact-fact-highlight">{carsPerDay.toLocaleString()}</span>
        {` car${carsPerDay === 1 ? '' : 's'} from the road for a day.`}
        <br />
        <span className="impact-fact-note">
          (EPA: 1 car emits ~10,000 lbs CO₂/year, ~27 lbs/day)
        </span>
      </>
    );
  }

  function commitCarbonOffsetValue(rawValue) {
    if (rawValue === "") {
      setCarbonOffset(1);
      setCarbonOffsetInput("1");
      return;
    }
    const parsed = Number(rawValue);
    if (Number.isNaN(parsed) || parsed < 1) {
      setCarbonOffset(1);
      setCarbonOffsetInput("1");
      return;
    }
    const clamped = Math.min(maxCarbonOffset, Math.floor(parsed));
    setCarbonOffset(clamped);
    setCarbonOffsetInput(String(clamped));
  }

  function handleCarbonOffsetChange(event) {
    const raw = event.target.value;
    setCarbonOffsetInput(raw);
    if (raw === "") {
      return;
    }
    const parsed = Number(raw);
    if (Number.isNaN(parsed)) {
      return;
    }
    if (parsed < 1) {
      setCarbonOffset(1);
      setCarbonOffsetInput("1");
      return;
    }
    const clamped = Math.min(maxCarbonOffset, Math.floor(parsed));
    setCarbonOffset(clamped);
    setCarbonOffsetInput(String(clamped));
  }

  function handleCarbonOffsetKeyDown(event) {
    if (event.key === "-") {
      event.preventDefault();
    }
  }

  function handleCarbonOffsetPaste(event) {
    const text = event.clipboardData.getData("text");
    if (text.includes("-")) {
      event.preventDefault();
    }
  }
  
  function handleCarbonFocus(e) {
    e.target.select();
  }

  return (
    <main className="container">
      <section className="introduction-section">
        <div className="card">
          <div className="kicker">
            <span className="dot"></span>
            Individual Carbon Offsets
          </div>
          <h1 className="title-in-card">
            Your Carbon Footprint is bigger than you think.
          </h1>
          <hr className="card-seperator-line" />
          <p className="paragraph-in-card">
            The average carbon footprint for a person in the UK is around 10 tonnes of 
            CO2 per year. while the global average rests at around 4 tons**. Some of 
            the biggest contributors to your carbon footprint are:
          </p>
          <div className="image-container">
            <img 
              className="carbon-footprint-per-person-img" 
              src={CarbonFootprintGraph} 
              alt="Carbon Footprint Per Person Graph" 
            />
          </div>
        </div>
        <div className="card">
          <h2 className="title-in-second-card">
            How to Offset Your Carbon Footprint
          </h2>
          <hr className="card-seperator-line" />
          <p className="paragraph-in-card">
            Offsetting your carbon footprint is easy with Greatfortheplanet. Simply 
            calculate your annual carbon emissions using our carbon calculator.
          </p>
          <p className="paragraph-in-card">
            Once you know your carbon footprint, you can purchase the equivalent 
            amount of carbon offsets through our platform. These offsets fund projects
            that reduce or capture greenhouse gas emissions, such as reforestation, 
            renewable energy, and energy efficiency initiatives.
          </p>
          <p className="paragraph-in-card">
            Join thousands of individuals making a real difference in the fight against 
            climate change. Every offset counts towards a healthier planet.
          </p>
          <div className="button-group">
            <Link to="/purchase" className="events-button">Calculate Your Offset</Link>
            <Link to="/projects" className="projects-button">View Projects</Link>
          </div>
          <div className="features-showcase">
            <div className="feature-card">
              <div className="feature-check">&#10003;</div>
              <div className="feature-content">
                <h4 className="feature-name">Easy to Use</h4>
                <p className="feature-desc">Simple calculator to find your footprint</p>
              </div>
            </div>
            <div className="feature-card">
              <div className="feature-check">&#10003;</div>
              <div className="feature-content">
                <h4 className="feature-name">Transparent</h4>
                <p className="feature-desc">Track exactly where your money goes</p>
              </div>
            </div>
            <div className="feature-card">
              <div className="feature-check">&#10003;</div>
              <div className="feature-content">
                <h4 className="feature-name">Verified Impact</h4>
                <p className="feature-desc">All projects third-party certified</p>
              </div>
            </div>
            <div className="feature-card">
              <div className="feature-check">&#10003;</div>
              <div className="feature-content">
                <h4 className="feature-name">Global Reach</h4>
                <p className="feature-desc">Support projects worldwide</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="individual-calc">
        <div className="card">
          <h2 className="title-in-second-card">
            Calculate Your Carbon Footprint
          </h2>
          <hr className="card-seperator-line" />
          <div className="inside-of-card inside-card">
            <div className="right-of-card">
              <p className="paragraph-in-card">
                For Customers seeking a more customised approach, our Quick Calculator 
                gives easy access to Carbon Emissions Data.
              </p>
              <div className="calc-two-mini-cards">
                <div className="purchased-carbon calc-mini-card individuals-offset-card">
                  <h3 className="calc-mini-header individuals-offset-title">Your Offset</h3>
                  <span className="calc-mini-header-amount individuals-offset-amount">
                    {formatLbs(carbonOffset)} &times; 1000 lbs
                  </span>
                  <span className="calc-muted individuals-offset-co2">of CO₂</span>
                </div>
                <div className="calc-mini-card calc-mini-card--tall">
                  <div className="calc-mini-head">
                    <span className="calc-icon calc-icon--green">
                      <svg 
                        viewBox="0 0 24 24" 
                        width="22" 
                        height="22" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="2" 
                        strokeLinecap="round" 
                        strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 6v6l4 2" />
                      </svg>
                    </span>
                    <h3 className="calc-mini-title">Quantity (x1000 lbs)</h3>
                  </div>
                  {carbonOffset === maxCarbonOffset && (
                    <div className="over-people-limit">
                      <p className="over-limit-text">
                        Maximum offset reached.
                      </p>
                      <p className="over-limit-text">
                        Please 
                        <Link to="/aboutus"> Contact Support </Link> 
                        for larger purchases.
                      </p>
                    </div>
                  )}
                  <input 
                    id="carbon-calc-input"
                    type="number" 
                    className="calc-input calc-input--card"
                    value={carbonOffsetInput}
                    onFocus={handleCarbonFocus}
                    onChange={handleCarbonOffsetChange}
                    onBlur={() => commitCarbonOffsetValue(carbonOffsetInput)}
                    onKeyDown={handleCarbonOffsetKeyDown}
                    onPaste={handleCarbonOffsetPaste}
                    min="1"
                    max={maxCarbonOffset}
                    inputMode="numeric"
                  />
                  <p className="paragraph-in-card calc-small">
                    {formatPounds(carbonOffsetPrice)} per 1000lbs of CO2
                  </p>
                </div>
              </div>
              <div className="purchased-totals calc-mini-card">
                <div className="calc-row calc-row-big">
                  <span className="calc-muted-big">Amount of pounds:</span> 
                  <span className="calc-highlight">{formatLbs(amountOfPounds)}</span>
                </div>
                <div className="calc-row calc-row-big">
                  <span className="calc-muted-big">Estimated Cost:</span> 
                  <span className="calc-highlight">{formatPounds(estimatedCost)}</span>
                </div>
                <div className="calc-purchase-div">
                  <button className="calc-purchase-btn link-btn">ADD TO CART</button>
                </div>
              </div>
            </div>
            <div className="left-of-card">
              <div className="subheading-in-card">
                <p className="paragraph-in-card individual-calc-paragraph">
                  Enter your quantity in 1000 lbs increments. (For example, to offset 
                  20,000 lbs, enter a quantity of “20”)
                </p>
                <div className="explain-calculate">
                  <p className="paragraph-in-card individual-calc-paragraph">
                    The average citizen in Western Countries produces between 18-42,000 lbs. 
                    of Greenhouse Gas emissions each year, or about 1,500 to 3,500 lbs each 
                    month. This is equivalent to the emissions from driving a car for 20,000 
                    miles or more.
                  </p>
                </div>
              </div>
              <div className="impact-fact">
                <span className="impact-fact-emoji">🚗</span>
                <span className="impact-fact-text">
                  {carsOffsetValue()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}