import { PLAYER_ACTION, PLAYER_NAME, STATUS } from '../../const';
import { useReduxState } from '../../redux-manager';
import { InformationLayout } from './information-layout';

export const InformationContainer = () => {
	const { status, currentPlayer } = useReduxState();
	const playerAction = PLAYER_ACTION[status];
	const playerName = PLAYER_NAME[currentPlayer];

	const information =
		status === STATUS.DRAW ? 'Ничья' : `${playerAction}: ${playerName}`;

	return <InformationLayout information={information} />;
};

