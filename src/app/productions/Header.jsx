'use client'
import { useEffect, useState } from 'react'
import DesktopHeader from './DesktopHeader'
import { Limelight } from 'next/font/google'
import MobileHeader from './MobileHeader'

const limelight = Limelight({subsets: ['latin'], weight: '400'})

function Header() {
  const [showScroll, setShowScroll] = useState('')

  useEffect(() => {
    let lastY = window.scrollY;
    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastY;
      if (delta > 8) {
        setShowScroll('-translate-y-full');
        lastY = currentY;
      } else if (delta < -8) {
        setShowScroll('');
        lastY = currentY;
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  

  return (
    <div className={`fixed top-0 left-0 w-full h-fit text-white z-50 ${showScroll} transition-all duration-500`}>
        <DesktopHeader font={limelight} />
        <MobileHeader font={limelight} />
    </div>
  )
}

export default Header