import { useEffect } from 'react';
import { useDispatch, useSelector, useStore } from 'react-redux';
import { useParams } from 'react-router-dom';
import { actionCreators } from '../../ducks/item';
import ItemDetailPresenter from './presenter';

export default function ItemDetail() {
  const { itemId } = useParams();
  const dispatch = useDispatch();
  const store = useStore();
  const { selected, itemError, loadingItem, page } = useSelector(
    (state) => state.item,
  );

  useEffect(() => {
    // The item already in the store (coming from the list) is not fetched again.
    const cached = store.getState().item.selected;
    if (!cached || cached.id !== itemId)
      dispatch(actionCreators.detailItem(itemId));
  }, [itemId, dispatch, store]);

  return (
    <ItemDetailPresenter
      item={selected}
      loading={loadingItem}
      error={itemError}
      page={page}
    />
  );
}
