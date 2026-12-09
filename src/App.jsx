import { Provider } from 'react-redux';
import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom';
import { Container, Header, Icon } from 'semantic-ui-react';
import './App.css';
import ItemDetail from './components/item-detail';
import ItemList from './components/item-list';
import configureStore from './conf/redux-store';

const store = configureStore();

export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <div className="App">
          <Container>
            <Header>
              <Link to="/">
                <Icon name="home" /> OLX practical test
              </Link>
            </Header>
            <Routes>
              <Route path="/" element={<Navigate to="/list" replace />} />
              <Route path="/list" element={<ItemList />} />
              <Route path="/list/:itemId" element={<ItemDetail />} />
            </Routes>
          </Container>
        </div>
      </BrowserRouter>
    </Provider>
  );
}
