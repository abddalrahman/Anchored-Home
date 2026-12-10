"use client"
import React, { useEffect, useState } from 'react'
import HeroSwiper from '@/components/bigCom/globalD/HeroSwiper';
import BtnCustom from '@/components/smallCom/BtnCustom'
import { BsArrowRight } from "react-icons/bs";
import Nav1 from './Nav1';
import Nav2 from '../home2/Nav2';

const Hero = ({data}) => {
	const values = ["Creating Solutions.", "Creating Impact.", "Creating Value."]
	const [indexIs, setIndexIs] = useState(0);
  const [hide, setHide] = useState(false);
	useEffect(() => {
    const interval = setInterval(() => {
      setHide(true);

      setTimeout(() => {
        setIndexIs((prev) => (prev + 1) % values.length);
        setHide(false);
      }, 2000);

    }, 6000);

    return () => clearInterval(interval); // تنظيف المؤقت
  }, []);

	const {h} = data;
	if (h == 1) {
		return (
			<>
				<Nav1/>
				<div className='hero-sec d-flex align-items-center'>
					<div className='my-container d-flex'>
						<div className="hero-tx">
							<div className='d-flex flex-column gap-1 hero-show-tx'>
								<span>Connecting Industries.</span>
								<span className='grid-tx'>Creating Solutions.</span>
								<span>Building the Future.</span>
							</div>
							<p className='my-4'>
								Anchored is a diversified solutions company established to connect industries, create opportunities, and deliver innovative solutions 
								across multiple business sectors. Through specialized divisions, we provide professional services and practical solutions while 
								building lasting partnerships with our clients and partners. 
							</p>
							<div className="hero-btns d-flex align-items-center gap-4">
								<BtnCustom data={{tx: "Join the service providers", icon1: BsArrowRight, icoIn: "r", iconSize: 18, gridiant: true}}/>
								<BtnCustom data={{tx: "Site Map", icon1: BsArrowRight, icoIn: "r", iconSize: 18, gridiant: true}}/>
							</div>
						</div>
						<div className="hero-images py-4 ps-5">
							<HeroSwiper/>
						</div>
					</div>
				</div>
			</>
		)
	} else if (h == 2) {
		return (
			<>
				<Nav2/>
				<div className='hero-sec2 d-flex align-items-center'>
					<div className='my-container'>
						<div className="hero-tx">
							<div className='d-flex flex-column gap-1 hero-show-tx'>
								<span>Connecting Industries.</span>
								<span  className={`grid-tx hero-anim-span text-nowrap d-inline-block ${hide ? "hide" : ""}`}>{values[indexIs]}</span>
								<span>Building the Future.</span>
							</div>
							<p className='my-4'>
								Anchored is a diversified solutions company established to connect industries, create opportunities, and deliver innovative solutions 
								across multiple business sectors. Through specialized divisions, we provide professional services and practical solutions while 
								building lasting partnerships with our clients and partners. 
							</p>
							<div className="hero-btns d-flex align-items-center gap-4">
								<BtnCustom data={{tx: "Join the service providers", icon1: BsArrowRight, icoIn: "r", iconSize: 18, gridiant: true, cssTx: "light-btn"}}/>
								<BtnCustom data={{tx: "Site Map", icon1: BsArrowRight, icoIn: "r", iconSize: 18, gridiant: true, cssTx: "light-btn"}}/>
							</div>
						</div>
					</div>
				</div>
			</>
		)
	} else if (h == 3) {
		return (
			<>
				<Nav2/>
				<div className='hero-sec d-flex align-items-center'>
					<div className='my-container d-flex'>
						<div className="hero-tx">
							<div className='d-flex flex-column gap-1 hero-show-tx'>
								<span>Connecting Industries</span>
								<span className='position-relative w-f-c'>Creating  
                  <span className='grid-tx hero-span-animation'> 
                    <span>S</span><span>o</span><span>l</span><span>u</span><span>t</span><span>i</span><span>o</span><span>n</span><span>s</span>
                  </span>
                  <span className='grid-tx hero-span-animation'> 
                    <span>I</span><span>m</span><span>p</span><span>a</span><span>c</span><span>t</span>
                  </span>
                  <span className='grid-tx hero-span-animation'>
                    <span>V</span><span>a</span><span>l</span><span>u</span><span>e</span>
                  </span>
                </span>
								<span>Building the Future</span>
							</div>
							<p className='my-4'>
								Anchored is a diversified solutions company established to connect industries, create opportunities, and deliver innovative solutions 
								across multiple business sectors. Through specialized divisions, we provide professional services and practical solutions while 
								building lasting partnerships with our clients and partners. 
							</p>
							<div className="hero-btns d-flex align-items-center gap-4">
								<BtnCustom data={{tx: "Join the service providers", icon1: BsArrowRight, icoIn: "r", iconSize: 18, gridiant: true, cssTx: "light-btn"}}/>
								<BtnCustom data={{tx: "Site Map", icon1: BsArrowRight, icoIn: "r", iconSize: 18, gridiant: true, cssTx: "light-btn"}}/>
							</div>
						</div>
						<div className="hero-images d-flex align-items-center justify-content-center position-relative">
							<div className='position-absolute'></div>
							<svg className='svg-my'
                id="Layer_1"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 146.7 165.5"
                style={{ height: "auto", display: "block" }}
              >
                <defs>
                  <filter id="radiant-glow" x="-5%" y="-5%" width="110%" height="110%">
                    <feDropShadow dx="0" dy="1" stdDeviation="1" floodColor="#0ea5e9" floodOpacity="0.18" />
                  </filter>
                  <linearGradient id="top-bright" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#e0f2fe" />
                    <stop offset="45%" stopColor="#38bdf8" />
                    <stop offset="100%" stopColor="#0284c7" />
                  </linearGradient>
                  <linearGradient id="top-royal" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#38bdf8" />
                    <stop offset="50%" stopColor="#0369a1" />
                    <stop offset="100%" stopColor="#1e3a8a" />
                  </linearGradient>
                  <linearGradient id="side-right" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1d4ed8" />
                    <stop offset="50%" stopColor="#0f294a" />
                    <stop offset="100%" stopColor="#091526" />
                  </linearGradient>
                  <linearGradient id="side-left" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0c223d" />
                    <stop offset="60%" stopColor="#050d1a" />
                    <stop offset="100%" stopColor="#02060d" />
                  </linearGradient>
                  <linearGradient id="window-radiant" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="50%" stopColor="#bae6fd" />
                    <stop offset="100%" stopColor="#38bdf8" />
                  </linearGradient>
                </defs>

                <g transform="translate(-21.88 -12.5)" filter="url(#radiant-glow)" strokeLinejoin="round" strokeLinecap="round" className='ggg'>
                  <g id="cube-top">
                    <polygon fill="url(#top-royal)" stroke="#7dd3fc" strokeWidth="0.65" points="95.7 12.5 77.5 22.21 95.7 33.3 113.73 22.26 95.7 12.5" />
                    <polygon fill="url(#side-right)" stroke="#38bdf8" strokeWidth="0.35" points="95.61 54.35 113.73 44.02 113.73 22.26 95.7 33.3 95.61 54.35" />
                    <path fill="url(#side-left)" stroke="#1e3a8a" strokeWidth="0.35" d="M96.44,55.52,78.2,45.16V23.35L96.4,34.47Q96.43,45,96.44,55.52Z" transform="translate(-0.7 -1.16)" />
                  </g>
                  <g id="cube-upper-right">
                    <polygon fill="url(#top-royal)" stroke="#7dd3fc" strokeWidth="0.65" points="122.87 45.48 104.67 55.18 122.87 66.28 140.9 55.24 122.87 45.48" />
                    <polygon fill="url(#side-right)" stroke="#38bdf8" strokeWidth="0.35" points="122.78 87.34 140.9 77 140.9 55.24 122.87 66.28 122.78 87.34" />
                    <path fill="url(#side-left)" stroke="#1e3a8a" strokeWidth="0.35" d="M123.54,88.51,105.3,78.15V56.34l18.26,11.11C123.56,74.46,123.54,81.48,123.54,88.51Z" transform="translate(-0.7 -1.16)" />
                  </g>
                  <g id="cube-lower-right">
                    <polygon fill="url(#top-royal)" stroke="#7dd3fc" strokeWidth="0.65" points="150.53 95.95 132.34 105.65 150.53 116.76 168.56 105.7 150.53 95.95" />
                    <path fill="url(#side-right)" stroke="#38bdf8" strokeWidth="0.35" d="M151.15,147.75q9.06-5.55,18.11-11.1V106.87l-18,11q0,14.91-.08,29.84Z" transform="translate(-0.7 -1.16)" />
                    <path fill="url(#side-left)" stroke="#1e3a8a" strokeWidth="0.35" d="M151.15,147.75Q142.06,142.37,133,137V106.81l18.27,11.1Q151.2,132.84,151.15,147.75Z" transform="translate(-0.7 -1.16)" />
                  </g>
                  <g id="cube-lower-left">
                    <polygon fill="url(#top-royal)" stroke="#7dd3fc" strokeWidth="0.65" points="40.14 95.95 21.95 105.65 40.14 116.76 58.17 105.7 40.14 95.95" />
                    <path fill="url(#side-right)" stroke="#38bdf8" strokeWidth="0.35" d="M40.76,147.75q9.06-5.55,18.11-11.1V106.87l-18,11q0,14.91-.08,29.84Z" transform="translate(-0.7 -1.16)" />
                    <path fill="url(#side-left)" stroke="#1e3a8a" strokeWidth="0.35" d="M40.76,147.75Q31.67,142.37,22.58,137V106.81l18.26,11.11q0,14.91-.08,29.83Z" transform="translate(-0.7 -1.16)" />
                  </g>
                  <g id="cube-upper-left">
                    <polygon fill="url(#top-royal)" stroke="#7dd3fc" strokeWidth="0.65" points="68.59 45.36 50.41 55.06 68.59 66.16 86.62 55.11 68.59 45.36" />
                    <polygon fill="url(#side-right)" stroke="#38bdf8" strokeWidth="0.35" points="68.51 87.21 86.62 76.88 86.62 55.11 68.59 66.16 68.51 87.21" />
                    <path fill="url(#side-left)" stroke="#1e3a8a" strokeWidth="0.35" d="M69.35,88.38,51.11,78V56.21L69.3,67.32q0,10.53,0,21.05Z" transform="translate(-0.7 -1.16)" />
                  </g>
                  <g id="center-pillar">
                    <polygon fill="url(#top-bright)" points="78.09 69.92 95.7 60.52 113.14 69.97 95.7 80.66 78.09 69.92" />
                    <path fill="#ffffff" d="M96.4,62l16.86,9.13L96.4,81.48l-17-10.38L96.4,62m0-.66L78.2,71.07l18.2,11.1,18-11-18-9.76h0Z" transform="translate(-0.7 -1.16)" />
                    <path fill="url(#side-right)" stroke="#38bdf8" strokeWidth="0.4" d="M96.31,149.94l18.13-2.24q0-38.29,0-76.59l-18,11-.09,67.78Z" transform="translate(-0.7 -1.16)" />
                    <path fill="url(#side-left)" stroke="#1e3a8a" strokeWidth="0.4" d="M96.49,149.92l-18.29-.24V71.05L96.4,82.16Z" transform="translate(-0.7 -1.16)" />
                  </g>
                  <g id="window-right">
                    <polygon fill="url(#window-radiant)" points="132.56 135.53 132.56 112.15 146.49 120.66 146.47 143.78 132.56 135.53" />
                    <path fill="#7dd3fc" d="M133.55,113.83l7.74,4.74,5.6,3.42v22.44l-8.37-5-5-2.94V113.84m-.58-1v24.07l14.5,8.59q0-11.9,0-23.8L133,112.8Z" transform="translate(-0.7 -1.16)" />
                  </g>
                  <g id="window-left">
                    <polygon fill="url(#window-radiant)" points="43.95 120.64 57.88 112.13 57.88 135.51 43.95 143.86 43.95 120.64" />
                    <path fill="#7dd3fc" d="M58.28,113.82v22.69l-13.34,8V122l13.34-8.15m.59-1-14.51,8.87v23.9l14.51-8.71V112.76h0Z" transform="translate(-0.7 -1.16)" />
                  </g>
                  <g id="cube-bottom-inner-right">
                    <polygon fill="url(#top-bright)" points="105.63 130.39 123.24 121 140.68 130.44 123.24 141.13 105.63 130.39" />
                    <path fill="#ffffff" d="M123.94,122.49l16.86,9.13L123.94,142l-17-10.38,17-9.08m0-.66-18.2,9.71,18.2,11.1,18-11-18-9.76h0Z" transform="translate(-0.7 -1.16)" />
                    <polygon fill="url(#side-right)" stroke="#38bdf8" strokeWidth="0.4" points="123.15 162.53 141.27 152.2 141.27 130.42 123.24 141.48 123.15 162.53" />
                    <path fill="url(#side-left)" stroke="#1e3a8a" strokeWidth="0.4" d="M123.91,163.7l-18.24-10.36V131.53l18.26,11.1c0,7,0,14,0,21.07Z" transform="translate(-0.7 -1.16)" />
                  </g>
                  <g id="cube-bottom-inner-left">
                    <polygon fill="url(#top-bright)" points="51.02 130.39 68.63 121 86.08 130.44 68.63 141.13 51.02 130.39" />
                    <path fill="#ffffff" d="M69.33,122.49l16.86,9.13L69.33,142l-17-10.38,17-9.08m0-.66-18.2,9.71,18.2,11.1,18-11-18-9.76h0Z" transform="translate(-0.7 -1.16)" />
                    <polygon fill="url(#side-right)" stroke="#38bdf8" strokeWidth="0.4" points="68.55 162.53 86.66 152.2 86.66 130.42 68.63 141.48 68.55 162.53" />
                    <path fill="url(#side-left)" stroke="#1e3a8a" strokeWidth="0.4" d="M69.31,163.7,51.07,153.34V131.53l18.26,11.1c0,7,0,14,0,21.07Z" transform="translate(-0.7 -1.16)" />
                  </g>
                  <g id="cube-bottom-front">
                    <polygon fill="url(#top-bright)" points="78.39 145.78 96 136.39 113.45 145.83 96 156.52 78.39 145.78" />
                    <path fill="#ffffff" d="M96.7,137.88,113.56,147,96.7,157.34,79.69,147l17-9.08m0-.66-18.2,9.7L96.7,158l18-11-18-9.76h0Z" transform="translate(-0.7 -1.16)" />
                    <polygon fill="url(#side-right)" stroke="#38bdf8" strokeWidth="0.4" points="95.91 177.91 114.03 167.59 114.03 145.82 96 156.87 95.91 177.91" />
                    <path fill="url(#side-left)" stroke="#1e3a8a" strokeWidth="0.4" d="M96.67,179.1,78.43,168.74V146.92q9.12,5.55,18.26,11.11c0,7,0,14,0,21.07Z" transform="translate(-0.7 -1.16)" />
                  </g>
                </g>
              </svg>
						</div>
					</div>
				</div>
			</>
		)
	}
}

export default Hero
