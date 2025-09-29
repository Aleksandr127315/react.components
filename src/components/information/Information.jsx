import PropTypes from 'prop-types';
import { InformationLayout } from './InformationLayout';

export const Information = ({
		fieldGame,
		setField,
		currentPlayer,
		setCurrentPlayer,
		isGameEnded,
		setIsGameEnded,
		isDraw,
		setIsDraw,
	})=>{
	const restart = ()=>{
		setCurrentPlayer('X');
		setIsGameEnded(false);
		setIsDraw(false);
		setField(fieldGame);
	}
	let massage = `Ходит: ${currentPlayer}`
		if(isDraw){
			massage = 'Ничья!'
		}else if(isGameEnded){
			massage = `Победа ${currentPlayer}`
		}
	return(
		<InformationLayout
			massage={massage}
			restart={restart}
		/>
	)
}
Information.propTypes = {
	fieldGame : PropTypes.array,
	setField : PropTypes.func,
	currentPlayer : PropTypes.string,
	setCurrentPlayer : PropTypes.func,
	isGameEnded : PropTypes.bool,
	setIsGameEnded : PropTypes.func,
	isDraw : PropTypes.bool,
	setIsDraw: PropTypes.func,
}
