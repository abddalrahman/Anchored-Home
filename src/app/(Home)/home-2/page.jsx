import SuperCard from '@/components/bigCom/globalD/SuperCard'
import TitleAnTx from '@/components/smallCom/TitleAnTx'
import React from 'react'
import { PiElevatorLight, PiPhoneLight } from "react-icons/pi";
import { IoBusinessOutline } from "react-icons/io5";
import IconTx from '@/components/smallCom/IconTx';
import { HiOutlineMail } from "react-icons/hi";
import { AiOutlineGlobal, AiOutlineCopyrightCircle } from "react-icons/ai";
import { IoLocationOutline } from "react-icons/io5";
import FormInputs from '@/components/smallCom/FormInputs';
import BtnCustom from '@/components/smallCom/BtnCustom';
import { TbSend2 } from "react-icons/tb";
import Link from 'next/link';
import { FiArrowRight } from "react-icons/fi";
import SpanBtn from '@/components/smallCom/SpanBtn';
import { FaXTwitter, FaFacebookF, FaLinkedinIn, FaArrowRight } from "react-icons/fa6";
import Hero from '@/components/bigCom/home1/Hero';
import "./home-2.css"

const Home2 = () => {
	return (
		<>
			<header>
				<Hero data={{h: 2}}/>
			</header>
			<main>
				<div className='m-d-bg py-5 position-relative service-sec2'>
					<section className='my-container'>
						<div className='sec-tit-con d-flex flex-column align-items-center gap-2'>
							<h2 className='fs-md fw-medium m-l-c mb-0 position-relative'>OUR BUSINESS DIVISIONS</h2>
							<span className='fw-semibold fs-l'>Diverse Expertise. Unified Vision</span>
						</div>
						<div className="mt-4 service-cards2 d-flex">
							<SuperCard data={{type: "b", icon: PiElevatorLight, available: true, title: "Elevators & Vertical Transportation", 
								tx: `We provide reliable elevator services including spare parts, routine and emergency maintenance, elevator upgrades, and 
								elevator recovery. We also offer SaaS services to service providers.`, link: "#", img: "/cat1.jpg"
							}}/>
							<SuperCard data={{type: "b", icon: IoBusinessOutline, available: false, title: "Construction & General Contracting", 
								tx: `Comprehensive EPC delivery, structural engineering frameworks, civil developments, and luxury corporate architectural 
								fit-outs executed under rigorous compliance tolerances.`, link: "#", img: "/cat2.jpg"
							}}/>
							<SuperCard data={{type: "b", icon: IoBusinessOutline, available: false, title: "Construction & General Contracting", 
								tx: `Comprehensive EPC delivery, structural engineering frameworks, civil developments, and luxury corporate architectural 
								fit-outs executed under rigorous compliance tolerances.`, link: "#", img: "/cat3.jpg"
							}}/>
							<SuperCard data={{type: "b", icon: IoBusinessOutline, available: false, title: "Construction & General Contracting", 
								tx: `Comprehensive EPC delivery, structural engineering frameworks, civil developments, and luxury corporate architectural 
								fit-outs executed under rigorous compliance tolerances.`, link: "#", img: "/cat4.jpg"
							}}/>
							<SuperCard data={{type: "b", icon: IoBusinessOutline, available: false, title: "Construction & General Contracting", 
								tx: `Comprehensive EPC delivery, structural engineering frameworks, civil developments, and luxury corporate architectural 
								fit-outs executed under rigorous compliance tolerances.`, link: "#", img: "/cat5.jpg"
							}}/>
						</div>
					</section>
				</div>
				<div className='m-d-bg py-4 contact-sec'>
					<section className='my-container'>
						<div className='sec-tit-con d-flex flex-column align-items-center gap-2 mb-4'>
							<h2 className='fs-md fw-medium m-l-c mb-0 position-relative'>GET IN TOUCH</h2>
							<span className='fw-semibold fs-l'>Let’s Build What’s Next Together</span>
						</div>
						<div className="row contact-con">
							<div className='col-5 d-flex flex-column gap-4 pe-5'>
								<IconTx data={{icon: PiPhoneLight, tit: "Direct Phone (KSA)", tx: "+966 59 888 5144", cssTx: "blur-bg"}}/>
								<IconTx data={{icon: HiOutlineMail, tit: "Official Correspondence", tx: "anchored@anchored-int.com", cssTx: "blur-bg"}}/>
								<IconTx data={{icon: AiOutlineGlobal, tit: "Web Portal", tx: "anchored-int.com", cssTx: "blur-bg"}}/>
								<IconTx data={{icon: IoLocationOutline, tit: "loaction", tx: " Kingdom of Saudi Arabia", cssTx: "blur-bg"}}/>
								<div className='follow-us d-flex align-items-center gap-4 mt-auto'>
									<div className='d-flex align-items-center gap-2'>
										<Link href={'#'} className='rounded-circle d-flex align-items-center justify-content-center'>
											<FaXTwitter size={16}/>
										</Link>
										<Link href={'#'} className='rounded-circle d-flex align-items-center justify-content-center'>
											<FaFacebookF size={16}/>
										</Link>
										<Link href={'#'} className='rounded-circle d-flex align-items-center justify-content-center'>
											<FaLinkedinIn size={16}/>
										</Link>
									</div>
									<span className='ps-4 position-relative flex-grow-1'>Follow Us</span>
								</div>
							</div>
							<div className='col-7'>
								<form className='p-4 s-d-bg l-b-bor rounded-4'>
									<TitleAnTx data={{tit: "Initiate Formal Correspondence", titL: 4,
										tx: `Whether orchestrating large-scale vertical transportation, embarking on heavy civil development, or entering our vendor 
										syndicate. `, pos: "s", dir: "c", cssTx: "gap-2"
									}}/>
									<div className="row">
										<FormInputs data={{lb: "Full Name", ph: "your full name", id: "full-name", type: "tx", cssTx: "col-6"}}/>
										<FormInputs data={{lb: "Corporate Entity", ph: "organization name", id: "org-name", type: "tx", cssTx: "col-6"}}/>
										<FormInputs data={{lb: "Email", ph: "ex: name@gmail.com", id: "email", type: "email", cssTx: "col-6"}}/>
										<FormInputs data={{lb: "Phone Number", ph: "+966 5X XXX XXXX", id: "phon-num", type: "tx", cssTx: "col-6"}}/>
										<FormInputs data={{lb: "Project Brief / Tender Scope", ph: "description here", id: "desc", type: "ta", cssTx: "col-12"}}/>
										<div className='col-12'>
											<BtnCustom data={{ tx: "Submit", icon1: TbSend2, icoIn: "r", iconSize: 20, gridiant: true, wf: true, cssTx: "light-btn" }}/>
										</div>
									</div>
								</form>
							</div>
						</div>
					</section>
				</div>
			</main>
			<footer className='py-5'>
				<div className="my-container">
					<div className="row">
						<div className="col-3 d-flex gap-2">
							<img src="/logo_1-1-re2.png" alt="logo" className='rounded-2'/>
							<div className='d-flex flex-column gap-2'>
								<h2 className='mb-0 fs-md-l fw-bold mt-2'>ANCHORED</h2>
								<p className='fs-vsm s-l-c fw-light opacity-75'>
									Lorem ipsum dolor sit amet. 
								</p>
							</div>
						</div>
						<div className="col-2">
							<h4 className='fs-main fw-semibold'>Navigation</h4>
							<ul className='ps-0 d-flex flex-column gap-2 mt-3 mb-0'>
								<li className='fs-vsm s-l-c opacity-75'><Link href={'#'}>Home Overview</Link></li>
								<li className='fs-vsm s-l-c opacity-75'><Link href={'#'}>About Us</Link></li>
								<li className='fs-vsm s-l-c opacity-75'><Link href={'#'}>Strategic Divisions</Link></li>
								<li className='fs-vsm s-l-c opacity-75'><Link href={'#'}>How We Work</Link></li>
							</ul>
						</div>
						<div className="col-2">
							<h4 className='fs-main fw-semibold'>Divisions</h4>
							<ul className='ps-0 d-flex flex-column gap-2 mt-3 mb-0'>
								<li className='fs-vsm s-l-c'><Link href={'#'} className=" d-flex align-items-center gap-2"> 
									<span className='opacity-75'>Elevators & Transit</span></Link></li>
								<li className='fs-vsm s-l-c'><Link href={'#'} className=" d-flex align-items-center gap-2"> 
									<span className='opacity-75'>Construction & Contracting</span></Link></li>
								<li className='fs-vsm s-l-c'><Link href={'#'} className=" d-flex align-items-center gap-2"> 
									<span className='opacity-75'>Software & Tech Solutions</span></Link></li>
								<li className='fs-vsm s-l-c'><Link href={'#'} className=" d-flex align-items-center gap-2"> 
									<span className='opacity-75'>Business Consultancy</span></Link></li>
							</ul>
						</div>
						<div className="col-2">
							<h4 className='fs-main fw-semibold mb-3'>Verified Coordinates</h4>
							<Link href={'tel:+966 59 888 5144'} dir="ltr" className='d-flex align-items-center gap-2 mb-2'>
								<PiPhoneLight size={18} className='l-b-c'/><span className='fs-sm s-l-c opacity-75'>+966 59 888 5144</span>
							</Link>
							<Link href={'mailto:anchored@anchored-int.com'} target="_blank" rel="noopener noreferrer" 
								className='d-flex align-items-center gap-2 mb-2'>
								<HiOutlineMail size={18} className='l-b-c'/><span className='fs-sm s-l-c opacity-75'>anchored@anchored-int.com</span>
							</Link>
							<div className='d-flex align-items-center gap-2 follow-us mt-3'>
								<Link href={'#'} className='rounded-circle d-flex align-items-center justify-content-center'>
									<FaXTwitter size={16}/>
								</Link>
								<Link href={'#'} className='rounded-circle d-flex align-items-center justify-content-center'>
									<FaFacebookF size={16}/>
								</Link>
								<Link href={'#'} className='rounded-circle d-flex align-items-center justify-content-center'>
									<FaLinkedinIn size={16}/>
								</Link>
							</div>
						</div>
						<div className='col-3'>
							<div className='d-flex flex-column gap-3 subscribe-con'>
								<h4 className='fs-main mb-0'>Stay Connected</h4>
								<span className='s-l-c opacity-75'>subscribe for the latest updtes</span>
								<div className='d-flex rounded-4 overflow-hidden'>
									<input type="text" placeholder='your email' className='m-l-c py-2 ps-3 flex-grow-1 border-0'/>
									<span className='py-2 px-3 c-p d-b-c'>
										<FaArrowRight size={16}/>
									</span>
								</div>
							</div>
						</div>
					</div>
				</div>
				<div className="mt-4 pt-4 copy-r-sec">
					<div className='d-flex align-items-center justify-content-between my-container'>
						<span className='m-l-c opacity-75 d-flex align-items-center gap-2'>
							<AiOutlineCopyrightCircle size={12}/>
							<span className='fs-vsm'>2025 Anchored. All rights reserved.</span>
						</span>
						<div className='d-flex align-items-center gap-3 fs-vsm'>
							<span className='m-l-c opacity-75 c-p'>Privacy Policy</span>
							<span className='m-l-c opacity-75'>|</span>
							<span className='m-l-c opacity-75 c-p'>Terms & Conditions</span>
						</div>
					</div>
				</div>
			</footer>
		</>
	)
}

export default Home2
