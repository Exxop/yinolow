import React, { useEffect, useState } from 'react'
import { DesktopLogo, MobileLogo } from '../../lib/helpers/projectLogo'



const ResponsiveLogo = () => {
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 600);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 600)
        };

        window.addEventListener('resize' , handleResize);
        return () => window.removeEventListener('resize', handleResize);

    }, [window.innerWidth <= 600]);
  return (
        <>{isMobile ? <MobileLogo /> : <DesktopLogo />}</>
  )
}

export default ResponsiveLogo