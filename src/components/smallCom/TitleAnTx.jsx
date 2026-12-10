import React from 'react'

const TitleAnTx = ({data}) => {
	const {tit, titL ,tx, pos, dir, cssTx} = data;

	return (
		<div className={`d-flex ${cssTx || ""} ${dir == "r" ? "align-items-end justify-content-between" : "flex-column"} 
			${pos == "s" ? 'justify-content-start' : 'justify-content-center'}`}
		>
			{
				titL == 2 &&
				<h2 className={`m-l-c ${pos == "c" ? "text-center" : ""}`}>{tit}</h2>
			}
			{
				titL == 3 &&
				<h3 className={`m-l-c ${pos == "c" ? "text-center" : ""}`}>{tit}</h3>
			}
			{
				titL == 4 &&
				<h4 className={`m-l-c ${pos == "c" ? "text-center" : ""}`}>{tit}</h4>
			}
			<p className={`s-l-c ${pos == "c" ? "text-center" : ""} ${titL == 3 ? "fs-sm" : titL == 4 ? "fs-vsm" : ""}`}>{tx}</p>
		</div>
	)
}

export default TitleAnTx
