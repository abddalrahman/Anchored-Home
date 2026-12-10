import SpanBtn from '@/components/smallCom/SpanBtn'
import TitleAnTx from '@/components/smallCom/TitleAnTx';
import Link from 'next/link';
import React from 'react'
import { GoArrowRight } from "react-icons/go";

const SuperCard = ({data}) => {
	const {type, icon, available, title, tx, subTx, link, providerL, cssTx, tags, img} = data;
	if (type && type == "b") {
		return <div className='home2-m-card overflow-hidden position-relative'>
			<span className="d-flex align-items-center gap-2 position-absolute">
				<span className={`${available ? "" : "coming"}`}></span>
				<span>{available ? "Available" : "Coming Soon"}</span>
			</span>
			<img src={img} alt={title} />
			<div className='position-absolute w-100 p-3 d-flex flex-column'>
				<data.icon size={20}/>
				<h4 className='m-l-c fw-semibold fs-main mt-2'>{title}</h4>
				<div className='d-flex justify-content-between align-items-end mt-auto gap-1 overflow-hidden'>
					<p className='s-l-c fs-sm mb-0'>{tx.length > 40 ? tx.slice(0, 40) + "..." : tx}</p>
					<Link href={link} className=''>
						<GoArrowRight/>
					</Link>
				</div>
			</div>
		</div>
	} else {
		return (
			<div className={`${cssTx}`}>
				<div className="d-flex gap-4 flex-column p-4 rounded-4 super-card s-d-bg h-100">
					<div className='d-flex align-items-baseline justify-content-between'>
						<SpanBtn data={{icon: icon, cssTx: "bordered-btn-span", size: 30}}/>
						<span className={`av-span ${available ? 'show-av' : ''}`}>{available ? "Available" : "Coming Soon"}</span>
					</div>
					<div>
						<TitleAnTx data={{tit: title, titL: 3, tx, pos: "s", dir: "c", cssTx: "gap-2"}}
						/>
						<div className='card-tags d-flex align-items-center gap-3 flex-wrap mt-2'>
							{
								tags && tags.length > 0 &&
								tags.map((tag) => (
									<SpanBtn key={tag} data={{tx: tag, cssTx: "bordered-tag-span", size: 30}}/>
								))
							}
						</div>
					</div>
					<div className='pt-4 d-flex align-items-center justify-content-between mt-auto'>
						{
							available
							?
								<Link href={providerL} className='m-l-c position-relative'>{subTx}</Link>
							:
								<span>Not Available yet</span>
						}
						<Link href={link} className='d-flex align-items-center gap-2 vl-b-c'>
							<span >Explore</span>
							<GoArrowRight size={18} className='m-trans'/>
						</Link>
					</div>
				</div>
			</div>
		)
	}
}


export default SuperCard
