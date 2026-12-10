import React from 'react'

const SpanBtn = ({data}) => {
	const {tx, icon, cssTx, size} = data
	return (
		<span className={`span-btn ${cssTx || ""}`}>
			{
				tx
				?
					<span>{tx}</span>
				:
					icon
					?
						<data.icon size={size || 16}/>
					:
						""
			}
		</span>
	)
}

export default SpanBtn
