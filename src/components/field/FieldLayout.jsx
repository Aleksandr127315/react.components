import styles from './FieldLayout.module.css'
import PropTypes from 'prop-types'

export const FieldLayout = ({field,clickOnTheField})=>{

	return(
		<div className={styles.field}>
			{field.map((item,index)=>(
				<button className={styles.cell}
				 	key={index}
					onClick={()=>clickOnTheField(index)}>
					{item}
				</button>
			))}
    </div>
	)
}
FieldLayout.PropTypes = {
	field: PropTypes.array,
	clickOnTheField: PropTypes.func
}
