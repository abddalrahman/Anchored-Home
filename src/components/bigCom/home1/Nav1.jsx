import BtnCustom from '@/components/smallCom/BtnCustom'
import Link from 'next/link'
import React from 'react'
import { CiLogin } from "react-icons/ci";

const Nav1 = () => {
	return (
		<nav className='my-nav d-flex align-items-center justify-content-between gap-2 rounded-4'>
			<div className='nav-logo d-flex align-items-center gap-3'>
				<div className='logo-con d-flex align-items-center justify-content-center'>
					<img src="/logo_1-1.png" alt="logo" className='rounded-1'/>
				</div>
				<div className="logo-tx d-flex flex-column gap-2">
					<h1 className='text-uppercase m-l-c mb-0 fs-md fw-bold'>Anchored</h1>
					<span className='text-uppercase l-b-c fs-xsm fw-semibold opacity-75'>Multi Service Platform</span>
				</div>
			</div>
			{/* nav links */}
			<div className='nav-links d-flex align-items-center justify-content-center'>
				<ul className='mb-0 d-flex align-items-center gap-2 ps-0 fs-vsm fw-semibold'>
					<li className=''>
						<Link href={'#'} className=' d-flex m-l-c'>About</Link>
					</li>
					<li className=''>
						<Link href={'#'} className=' d-flex m-l-c'>Divisions</Link>
					</li>
					<li className=''>
						<Link href={'#'} className=' d-flex m-l-c'>Execution</Link>
					</li>
					<li className=''>
						<Link href={'#'} className=' d-flex m-l-c'>Why Anchored</Link>
					</li>
					<li className=''>
						<Link href={'#'} className=' d-flex m-l-c'>Network</Link>
					</li>
				</ul>
			</div>
			<BtnCustom data={{tx: "Login", icon1: CiLogin, icoIn: "r", iconSize: 20, gridiant: true, cssTx: "thin"}}/>
		</nav>
	)
}

export default Nav1
