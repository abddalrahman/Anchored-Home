import BtnCustom from '@/components/smallCom/BtnCustom'
import Link from 'next/link'
import React from 'react'
import { CiLogin } from "react-icons/ci";

const Nav2 = () => {
	return (
		<nav className='my-nav2 d-flex align-items-center justify-content-between gap-2 py-3'>
			<div className="my-container d-flex align-items-center justify-content-between gap-2 rounded-4">
				<div className='d-flex align-items-center gap-3'>
					<img src="/logo_1-1-re2.png" alt="logo" className='rounded-1'/>
					<h1 className='text-uppercase m-l-c mb-0 fs-md-l fw-bold'>Anchored</h1>
				</div>
				{/* nav links */} 
				<ul className='mb-0 d-flex align-items-center gap-4 ps-0 fs-sm fw-semibold'>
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
				<BtnCustom data={{tx: "Login", icon1: CiLogin, icoIn: "r", iconSize: 20, gridiant: true, cssTx: "light-btn"}}/>
			</div>
		</nav>
	)
}

export default Nav2
