import { useEffect } from 'react';
import { useDispatch, useSelector, useStore } from 'react-redux';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { actionCreators } from '../../ducks/item';
import ItemListPresenter from './presenter';

export default function ItemList() {
  const dispatch = useDispatch();
  const store = useStore();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { list, totalPages, page, loadingList, listError } = useSelector(
    (state) => state.item,
  );
  const requestedPage = Number(searchParams.get('page')) || 1;

  useEffect(() => {
    // The page already in the store (for instance when coming back from the detail) is not fetched again.
    if (requestedPage !== store.getState().item.page) {
      dispatch(actionCreators.listItems(requestedPage));
    }
  }, [requestedPage, dispatch, store]);

  const handlePageChange = (event, { activePage }) => {
    navigate({ pathname: '/list', search: `?page=${activePage}` });
  };

  return (
    <ItemListPresenter
      list={list}
      page={page}
      totalPages={totalPages}
      loading={loadingList}
      error={listError}
      onPageChange={handlePageChange}
    />
  );
}
