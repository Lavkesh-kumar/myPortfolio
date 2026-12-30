import React from 'react';

function AnimatedOrb() {
    return (
        <div className="orb-container">
            <svg className="animated-orb" viewBox="-200 -200 400 400" fill="none">
                <defs>
                    <radialGradient id="orb-core" cx="35%" cy="30%" r="75%">
                        <stop offset="0" stopColor="#ffffff" stopOpacity="0.95"></stop>
                        <stop offset="0.55" stopColor="#e9edf0" stopOpacity="0.7"></stop>
                        <stop offset="1" stopColor="#b9c2c8" stopOpacity="0.55"></stop>
                    </radialGradient>
                    <radialGradient id="orb-glow">
                        <stop offset="0" stopColor="#ff8a2b" stopOpacity="0.55"></stop>
                        <stop offset="1" stopColor="#ff8a2b" stopOpacity="0"></stop>
                    </radialGradient>
                    <radialGradient id="orb-shadow">
                        <stop offset="0" stopColor="#1b2024" stopOpacity="0.22"></stop>
                        <stop offset="1" stopColor="#1b2024" stopOpacity="0"></stop>
                    </radialGradient>
                </defs>

                <path d="M-196 0H196M0-196V196" className="orb-faint" strokeDasharray="2 6"></path>
                <circle r="186" className="orb-line"></circle>

                <g className="orb-spin">
                    <circle r="150" className="orb-line" strokeDasharray="1 7"></circle>
                    <path d="M150 0A150 150 0 0 1 106 106" className="orb-accent" strokeWidth="2.5"></path>
                    <circle cx="106" cy="106" r="4" className="orb-dot"></circle>
                    <circle cx="-150" cy="0" r="2.5" className="orb-mute"></circle>
                </g>

                <g className="orb-spin-reverse">
                    <circle r="118" className="orb-line"></circle>
                    <line x1="118" x2="132" className="orb-line" transform="rotate(0)"></line>
                    <line x1="118" x2="124" className="orb-line" transform="rotate(10)"></line>
                    <line x1="118" x2="124" className="orb-line" transform="rotate(20)"></line>
                    <line x1="118" x2="124" className="orb-line" transform="rotate(30)"></line>
                    <line x1="118" x2="124" className="orb-line" transform="rotate(40)"></line>
                    <line x1="118" x2="124" className="orb-line" transform="rotate(50)"></line>
                    <line x1="118" x2="124" className="orb-line" transform="rotate(60)"></line>
                    <line x1="118" x2="124" className="orb-line" transform="rotate(70)"></line>
                    <line x1="118" x2="124" className="orb-line" transform="rotate(80)"></line>
                    <line x1="118" x2="132" className="orb-line" transform="rotate(90)"></line>
                    <line x1="118" x2="124" className="orb-line" transform="rotate(100)"></line>
                    <line x1="118" x2="124" className="orb-line" transform="rotate(110)"></line>
                    <line x1="118" x2="124" className="orb-line" transform="rotate(120)"></line>
                    <line x1="118" x2="124" className="orb-line" transform="rotate(130)"></line>
                    <line x1="118" x2="124" className="orb-line" transform="rotate(140)"></line>
                    <line x1="118" x2="124" className="orb-line" transform="rotate(150)"></line>
                    <line x1="118" x2="124" className="orb-line" transform="rotate(160)"></line>
                    <line x1="118" x2="124" className="orb-line" transform="rotate(170)"></line>
                    <line x1="118" x2="132" className="orb-line" transform="rotate(180)"></line>
                    <line x1="118" x2="124" className="orb-line" transform="rotate(190)"></line>
                    <line x1="118" x2="124" className="orb-line" transform="rotate(200)"></line>
                    <line x1="118" x2="124" className="orb-line" transform="rotate(210)"></line>
                    <line x1="118" x2="124" className="orb-line" transform="rotate(220)"></line>
                    <line x1="118" x2="124" className="orb-line" transform="rotate(230)"></line>
                    <line x1="118" x2="124" className="orb-line" transform="rotate(240)"></line>
                    <line x1="118" x2="124" className="orb-line" transform="rotate(250)"></line>
                    <line x1="118" x2="124" className="orb-line" transform="rotate(260)"></line>
                    <line x1="118" x2="132" className="orb-line" transform="rotate(270)"></line>
                    <line x1="118" x2="124" className="orb-line" transform="rotate(280)"></line>
                    <line x1="118" x2="124" className="orb-line" transform="rotate(290)"></line>
                    <line x1="118" x2="124" className="orb-line" transform="rotate(300)"></line>
                    <line x1="118" x2="124" className="orb-line" transform="rotate(310)"></line>
                    <line x1="118" x2="124" className="orb-line" transform="rotate(320)"></line>
                    <line x1="118" x2="124" className="orb-line" transform="rotate(330)"></line>
                    <line x1="118" x2="124" className="orb-line" transform="rotate(340)"></line>
                    <line x1="118" x2="124" className="orb-line" transform="rotate(350)"></line>
                </g>

                <ellipse cx="0" cy="168" rx="120" ry="16" fill="url(#orb-shadow)"></ellipse>
                <circle r="96" fill="url(#orb-glow)"></circle>
                <circle r="72" fill="url(#orb-core)" className="orb-core"></circle>
                <circle r="52" className="orb-line"></circle>
                <ellipse rx="150" ry="38" transform="rotate(-18)" className="orb-accent" strokeOpacity="0.7"></ellipse>
                <circle r="5" className="orb-dot"></circle>
                <ellipse cx="-24" cy="-34" rx="20" ry="11" transform="rotate(-30 -24 -34)" fill="#ffffff" fillOpacity="0.75"></ellipse>
            </svg>
        </div>
    );
}

export default AnimatedOrb;
