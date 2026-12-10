"use client"
import React, { useState } from 'react'
import { IoIosArrowDown } from "react-icons/io";

const FormInputs = ({data}) => {
	const {lb, ph, id, type, cssTx, listVals, boxedInp} = data;
	const [showUl, setShowUl] = useState(false);
	return (
		<div className={`${cssTx} d-flex flex-column mb-3`}>
			<label htmlFor={id} className='text-uppercase fw-semibold mb-2 fs-vsm'>{lb}</label>
			{
				(type === "tx" || type === "email") 
				?
					boxedInp
					?
						<div className='position-relative w-100 boxed-inp'>
							<input className='main-inp-d m-trans m-l-c w-100' type={type === "tx" ? "text" : "email"} id={id}/>
							<span className='m-l-c opacity-50  position-absolute'>{ph}</span>
						</div>
					:
						<input className='main-inp-d m-trans m-l-c' type={type === "tx" ? "text" : "email"} id={id} placeholder={ph}/>
				:''
			}
			{
				type === "ta"
				?
					boxedInp
					?
						<div className='position-relative w-100 boxed-inp'>
							<textarea id={id} className='m-trans main-inp-d m-l-c w-100'></textarea>
							<span className='m-l-c opacity-50  position-absolute'>{ph}</span>
						</div>
					:
						<textarea id={id} placeholder={ph} className='m-trans main-inp-d m-l-c'></textarea>
				:''
			}
			{
				(type === "list" && listVals && listVals.length > 0) && 
				<div className='main-list d-flex align-items-center justify-content-between position-relative m-trans' onClick={() => setShowUl(!showUl)}>
					<span>select Item</span>
					<IoIosArrowDown size={18} className='m-trans'/>
					<ul className={`position-absolute w-100 start-0 m-trans ${showUl ? "show" : ""}`}>  
						{
							listVals.map((item) => (
								<li key={item}>{item}</li>
							))
						}
					</ul>
				</div>
			}
		</div>
	)
}

export default FormInputs
