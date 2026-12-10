import React from 'react'
import SpanBtn from './SpanBtn';

const IconTx = ({data}) => {
	const {icon, tit, tx, cssTx} = data;
	return (
		<div className={`d-flex gap-3 p-3 rounded-4 s-d-bg l-b-bor align-items-center ${cssTx}`}>
			<SpanBtn data={{icon: icon, cssTx: "bordered-btn-span", size: 24}}/>
			<div className='d-flex flex-column gap-1'>
				<span  className='sec-l-c text-uppercase fs-xsm fw-semibold opacity-75'>{tit}</span>
				<span className='fs-main m-l-c fw-semibold'>{tx}</span>
			</div>
		</div>
	)
}

export default IconTx
