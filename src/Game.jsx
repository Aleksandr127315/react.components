import { useState } from 'react';
import { GameLayout } from './GameLayout'

export const Game = ()=>{
	const fieldGame = [
		'','','',
		'','','',
		'','','',
	]
	const[currentPlayer,setCurrentPlayer]=useState('X')
	const[isGameEnded,setIsGameEnded]=useState(false)
	const[isDraw,setIsDraw]=useState(false)
	const[field, setField] = useState(fieldGame);

	return(
		<GameLayout
			fieldGame={fieldGame}

			currentPlayer={currentPlayer}
			setCurrentPlayer={setCurrentPlayer}

			isGameEnded={isGameEnded}
			setIsGameEnded={setIsGameEnded}

			isDraw={isDraw}
			setIsDraw={setIsDraw}

			field={field}
			setField={setField}
		/>
	)
}
