import React from 'react';
import ReactDOM from 'react-dom/client';
import { GameContainer } from './game';
import { ReduxRenderer } from './redux-manager';
import { store } from './store';
import './index.css';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
	<ReduxRenderer store={store}>
		<GameContainer />
	</ReduxRenderer>,
);
