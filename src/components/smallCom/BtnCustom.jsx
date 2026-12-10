import React from 'react'

const BtnCustom = ({data}) => {
	const { tx, icon, icon1, icoIn, iconSize, gridiant, wf, cssTx } = data;
	if (tx && icon1 === null) {
		return <botton className={`${gridiant ? "main-btn d-inline-flex grid-btn c-p" : ""} ${wf ? "w-100" : ""} ${cssTx ? cssTx : ""}`}>
			<span className='btn-con-span d-flex w-100 h-100'>
				<span className='d-flex align-items-center justify-content-center gap-3 w-100 h-100 m-trans'>
					<span>{tx}</span>
				</span>
			</span>
		</botton>
	} else if (tx && icon1 !== null) {
		return <botton className={`${gridiant ? "main-btn d-inline-flex grid-btn c-p" : ""} ${wf ? "w-100" : ""} ${cssTx ? cssTx : ""}`}>
			<span className='btn-con-span d-flex w-100 h-100'>
				<span className='d-flex align-items-center justify-content-center gap-3 w-100 h-100 m-trans'>
					{
						icoIn === "l" && <icon1 size={iconSize || 16}/>
					}
					<span>{tx}</span>
					{
						icoIn === "r" && <data.icon1 size={iconSize || 16}/>
					}
				</span>
			</span>
		</botton>
	} else if (icon) {
		return <botton className={`${gridiant ? "main-btn d-inline-flex grid-btn c-p" : ""} ${wf ? "w-100" : ""} ${cssTx ? cssTx : ""}`}>
			<span className='btn-con-span d-flex w-100 h-100'>
				<span className='d-flex align-items-center justify-content-center gap-3 w-100 h-100 m-trans'>
					<data.icon size={iconSize || 16}/>
				</span>
			</span>
		</botton>
	} else {{
		return <></>
	}}
}

export default BtnCustom
