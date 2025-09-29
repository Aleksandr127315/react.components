import { Information } from './components/information/Information';
import { Field } from './components/field/Field';
import styles from './GameLayout.module.css'

export const GameLayout = ({
	field,
	isDraw,
	isGameEnded,
	currentPlayer,
	setCurrentPlayer,
	setIsGameEnded,
	setIsDraw,
	setField,
	fieldGame
})=>{
	return(
		<div className={styles.gameWrapper}>
    <h1 className={styles.title}>Крестики-нолики</h1>
		<Information
			fieldGame={fieldGame}

			currentPlayer={currentPlayer}
			setCurrentPlayer={setCurrentPlayer}

			isGameEnded={isGameEnded}
			setIsGameEnded={setIsGameEnded}

			isDraw={isDraw}
			setIsDraw={setIsDraw}

			setField={setField}
		/>
		<Field
			field={field}
			setField={setField}

			currentPlayer={currentPlayer}
			setCurrentPlayer={setCurrentPlayer}

			isGameEnded={isGameEnded}
			setIsGameEnded={setIsGameEnded}

			isDraw={isDraw}
			setIsDraw={setIsDraw}
		/>
		</div>
	)

}
