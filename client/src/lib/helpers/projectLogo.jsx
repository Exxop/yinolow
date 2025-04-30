import React from 'react';

export const DesktopLogo = () => (
  <svg viewBox="0 0 600 74"  xmlns="http://www.w3.org/2000/svg">
    <text
      x="0"
      y="65"
      style={{
        fontFamily: "'Syncopate',Oswald, Syncopate, sans-serif",
        fontSize: '81px',
        fontWeight: 700,
        letterSpacing: '1.5px',
        fill: 'black'
      }}
    >
      YI  NO  LOW
    </text>
  </svg>
);

export const MobileLogo = () => (
  
  <svg viewBox="8 0 164 130" xmlns="http://www.w3.org/2000/svg">
    <text
      x="7"
      y="5"
      style={{
        fontFamily: "'Syncopate',Oswald,sans-serif",
        fontSize: '55px',
        fontWeight: 700,
        letterSpacing: '-2px',
        fill: 'black',
        // dominantBaseline: 'hanging'
      }}
    >
      YI
    </text>

    <text
      x="0"
      y="50"
      style={{
        fontFamily: "'Syncopate',Oswald,sans-serif",
        fontSize: '55px',
        fontWeight: 700,
        letterSpacing: '-3.5px',
        fill: 'black',
        // dominantBaseline: 'hanging'
      }}
    >
      NO 
    </text>

    <text
      x="0"
      y="125"
      style={{
        fontFamily: "'Syncopate',Oswald, sans-serif",
        fontSize: '55px',
        fontWeight: 700,
        letterSpacing: '-2px',
        fill: 'black',
        // dominantBaseline: 'hanging'
      }}
    >
      LOW
    </text>
  </svg>
);