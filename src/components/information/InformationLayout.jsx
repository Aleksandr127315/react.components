import PropTypes from 'prop-types'
import styles from './InformationLayout.module.css'

export const InformationLayout = ({massage,restart})=>{
	return(
		<div className={styles.infoWrapper}>
			<div>{massage}</div>

      <div className={styles.buttons}>
        <button className={styles.reset}
					onClick={restart}>
					Начать Заново
					</button>
      </div>
    </div>


	)
}
InformationLayout.propTypes = {
	massage : PropTypes.string,
	restart : PropTypes.func,
}
