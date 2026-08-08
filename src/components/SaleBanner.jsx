import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import './SaleBanner.css';

const getTimeLeft = () => {
  // Sale ends 3 days from now
  const now = new Date();
  const end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 3, 23, 59, 59);
  const diff = end - now;
  if (diff <= 0) return { h: 0, m: 0, s: 0, d: 0 };
  return {
    d: Math.floor(diff / (1000 * 60 * 60 * 24)),
    h: Math.floor((diff / (1000 * 60 * 60)) % 24),
    m: Math.floor((diff / 1000 / 60) % 60),
    s: Math.floor((diff / 1000) % 60),
  };
};

const Pad = (n) => String(n).padStart(2, '0');

export default function SaleBanner() {
  const [time, setTime] = useState(getTimeLeft());

  useEffect(() => {
    const t = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="sale-banner">
      <div className="sale-banner__bg">
        <div className="sale-bg-circle sale-bg-circle--1" />
        <div className="sale-bg-circle sale-bg-circle--2" />
      </div>

      <div className="container sale-banner__inner">
        {/* Left text */}
        <div className="sale-banner__content">
          <span className="sale-tag">🔥 Limited Time Offer</span>
          <h2 className="sale-banner__title">
            Summer Sale
            <br />
            <span className="sale-accent">Up to 50% Off</span>
          </h2>
          <p className="sale-banner__sub">
            Don't miss out on our biggest sale of the year. Grab your favourite fashion pieces before they're gone!
          </p>

          {/* Countdown */}
          <div className="sale-countdown">
            <Clock size={16} className="countdown-icon" />
            <span className="countdown-label">Ends in:</span>
            {[
              { val: time.d, label: 'Days' },
              { val: time.h, label: 'Hrs' },
              { val: time.m, label: 'Min' },
              { val: time.s, label: 'Sec' },
            ].map(({ val, label }, i) => (
              <React.Fragment key={label}>
                {i > 0 && <span className="countdown-sep">:</span>}
                <div className="countdown-block">
                  <span className="countdown-num">{Pad(val)}</span>
                  <span className="countdown-unit">{label}</span>
                </div>
              </React.Fragment>
            ))}
          </div>

          <Link to="/shop?filter=sale" className="btn btn-accent btn-lg">
            Shop Sale <ArrowRight size={18} />
          </Link>
        </div>

        {/* Right images */}
        <div className="sale-banner__images">
          <div className="sale-img-stack">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&h=500&fit=crop"
              alt="Sale fashion"
              className="sale-img sale-img--main"
            />
            <img
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=260&h=320&fit=crop"
              alt="Sale fashion 2"
              className="sale-img sale-img--secondary"
            />
            <div className="sale-badge-float">
              <span className="sale-badge-pct">-50%</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
