import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Subject, firstValueFrom } from 'rxjs';
import { take } from 'rxjs/operators';

vi.mock('../api', () => ({ listItems: vi.fn(), getItem: vi.fn() }));

import * as api from '../api';
import reducer, {
  LATENCY_MS,
  actionCreators,
  actionTypes,
  epics,
} from './item';

const [listEpic, detailEpic] = epics;

async function run(epic, action) {
  const input = new Subject();
  const result = firstValueFrom(epic(input).pipe(take(1)));
  input.next(action);
  await vi.advanceTimersByTimeAsync(LATENCY_MS + 10);
  return [await result];
}

describe('item reducer', () => {
  it('tracks the list lifecycle', () => {
    let state = reducer(undefined, { type: '@@init' });
    expect(state).toEqual({ list: [], page: 0, totalPages: 0 });

    state = reducer(state, actionCreators.listItems(2));
    expect(state.loadingList).toBe(true);

    state = reducer(state, {
      type: actionTypes.ITEM_LIST_SUCCESS,
      items: { ads: [{ id: '1' }], page: 2, total_pages: 5 },
    });
    expect(state).toMatchObject({
      loadingList: false,
      list: [{ id: '1' }],
      page: 2,
      totalPages: 5,
    });

    state = reducer(state, {
      type: actionTypes.ITEM_LIST_ERROR,
      error: new Error('x'),
    });
    expect(state.list).toEqual([]);
    expect(state.listError.message).toBe('x');
  });

  it('tracks the detail lifecycle and clears the selection on error', () => {
    let state = reducer(undefined, actionCreators.detailItem('1'));
    expect(state.loadingItem).toBe(true);
    state = reducer(state, {
      type: actionTypes.ITEM_DETAIL_SUCCESS,
      item: { id: '1' },
    });
    expect(state).toMatchObject({ loadingItem: false, selected: { id: '1' } });
    state = reducer(state, {
      type: actionTypes.ITEM_DETAIL_ERROR,
      error: new Error('nope'),
    });
    expect(state.selected).toBeUndefined();
    expect(state.itemError.message).toBe('nope');
  });
});

describe('item epics', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('maps a list request to a success action after the simulated latency', async () => {
    api.listItems.mockResolvedValue({ page: 1, total_pages: 1, ads: [] });
    const out = await run(listEpic, actionCreators.listItems(1));
    expect(api.listItems).toHaveBeenCalledWith(1);
    expect(out).toEqual([
      {
        type: actionTypes.ITEM_LIST_SUCCESS,
        items: { page: 1, total_pages: 1, ads: [] },
      },
    ]);
  });

  it('maps a failing detail request to an error action instead of dying', async () => {
    const error = new Error('Item not found');
    api.getItem.mockRejectedValue(error);
    const out = await run(detailEpic, actionCreators.detailItem('9'));
    expect(out).toEqual([{ type: actionTypes.ITEM_DETAIL_ERROR, error }]);
  });
});
