import {
  applyMiddleware,
  combineReducers,
  legacy_createStore as createStore,
} from 'redux';
import { createLogger } from 'redux-logger';
import { combineEpics, createEpicMiddleware } from 'redux-observable';
import item, { epics as itemEpics } from '../ducks/item';

const rootReducer = combineReducers({ item });
const rootEpic = combineEpics(...itemEpics);

export default function configureStore(initialState) {
  const epicMiddleware = createEpicMiddleware();
  // The action logger is only useful (and only enabled) while developing.
  const middleware = import.meta.env.DEV
    ? [epicMiddleware, createLogger()]
    : [epicMiddleware];
  const store = createStore(
    rootReducer,
    initialState,
    applyMiddleware(...middleware),
  );
  epicMiddleware.run(rootEpic);
  return store;
}
