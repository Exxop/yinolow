import React, { useRef, useEffect, useState }from 'react'


// React.forwardRef(({ isVisible }, ref)
const FooterLogo = () => {
    //chatpt
  const [isVisible, setIsVisible] = useState(false);
  const [scrollDir, setScrollDir] = useState('down');
  const [footerVisible, setFooterVisible] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Scroll direction detector
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY - 300;
      setScrollDir(currentScrollY > lastScrollY ? 'down' : 'up');
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // Footer visibility observer
  useEffect(() => {
    const footer = document.getElementById('footer');
    if (!footer) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setFooterVisible(entry.isIntersecting);
      },
      {
        root: null,
        threshold: 0.1,
      }
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  // Determine logo visibility
  useEffect(() => {
    if (footerVisible && scrollDir === 'down') {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  }, [footerVisible, scrollDir]);


  return (
    <div
    // style={{ opacity: isVisible ? 1 : 0, transition: 'opacity 0.3s ease-in-out' }}
    className={`bg-white py-1 w-full text-black px-5 sticky bottom-0 left-0 z-1
    ${isVisible ? 'opacity-100' : 'opacity-0'}
    `}>
        <svg
          viewBox="0 0 600 74"
          xmlns="http://www.w3.org/2000/svg"
          > 
          <text
            x="0"
            y="65"
            style={{
              fontFamily: "'Syncopate',Oswald, Syncopate, sans-serif",
              fontSize: '81px',
              // fontSize: '85px',
              fontWeight: 700,
              letterSpacing: '1.5px',
              fill: 'black'
            }}
          >
            YI   NO   LOW
          </text>
        </svg>
    </div>
  
  )
};

export default FooterLogo;