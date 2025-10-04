import { createStore, applyMiddleware } from 'redux';
import thunk from 'redux-thunk';

const initialState = {
  auth: { token: null, user: null },
  theme: 'light',
};

const rootReducer = (state = initialState, action: any) => {
  switch (action.type) {
    case 'LOGIN':
      return { ...state, auth: { token: action.token, user: action.user } };
    case 'LOGOUT':
      return { ...state, auth: { token: null, user: null } };
    case 'TOGGLE_THEME':
      return { ...state, theme: state.theme === 'light' ? 'dark' : 'light' };
    default:
      return state;
  }
};

const store = createStore(rootReducer, applyMiddleware(thunk));

export default store;