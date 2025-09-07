import { InformationContainer, FieldContainer } from './components';
import styles from './game.module.css';
import PropTypes from 'prop-types';

export const GameLayout = ({ handleRestart }) => (
	<div className={styles.game}>
		<InformationContainer />
		<FieldContainer />
		<button className={styles.button} onClick={handleRestart}>
			Начать заново
		</button>
	</div>
);

GameLayout.propTypes = { handleRestart: PropTypes.func };
