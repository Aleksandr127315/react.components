import PropTypes from 'prop-types';
import { FieldLayout } from './FieldLayout';


export const Field = ({
		field,
		setField,
		currentPlayer,
		setCurrentPlayer,
		isGameEnded,
		setIsGameEnded,
		setIsDraw,
	})=>{

	const clickOnTheField = (index) => {
		if(isGameEnded || field[index]!=='')return;

		const newField = [...field];
		newField[index] = currentPlayer;
		setField(newField);


		const WIN_WINNERS = [
			[0,1,2],[3,4,5],[6,7,8],
			[0,3,6],[1,4,7],[2,5,8],
			[0,4,8],[2,4,6]
		];

		const win = WIN_WINNERS.some(
			([a,b,c]) =>
				newField[a] &&
				newField[a] === newField[b] &&
				newField[a] === newField[c],
		);
		if(win){
			setIsGameEnded(true)
		}else if(!newField.includes('')){
			setIsDraw(true)
			setIsGameEnded(true)
		}else{
			setCurrentPlayer(currentPlayer === '0'?'X':'0')
		}
	}


	return(
		<FieldLayout
			field={field}
			clickOnTheField={clickOnTheField}
		/>
	)
};

Field.propTypes = {
	field : PropTypes.array,
	setField : PropTypes.func,
	currentPlayer : PropTypes.string,
	setCurrentPlayer : PropTypes.func,
	isGameEnded : PropTypes.bool,
	setIsGameEnded : PropTypes.func,
	setIsDraw : PropTypes.func,
}
