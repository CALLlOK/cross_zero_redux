import { RESTART_GAME } from './actions';
import { GameLayout } from './game-layout';
import { useDispatch } from './redux-manager';

export const GameContainer = () => {
	const dispatch = useDispatch();
	const handleRestart = () => {
		dispatch(RESTART_GAME);
	};
	return <GameLayout handleRestart={handleRestart} />;
};
