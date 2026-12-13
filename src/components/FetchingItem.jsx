
import { useSelector, useDispatch } from 'react-redux'
import { fetchingActions } from '../store/fetching'
import { itemsActions } from '../store/itemsSlice'
import { useEffect } from 'react'

function FetchingItem() {
  const fetchingDone = useSelector((store) => store.fetching.fetchingDone)
  const dispatch = useDispatch()

  useEffect(() => {
    if (fetchingDone) return

    const controller = new AbortController()

    dispatch(fetchingActions.fetchStarted())

    fetch(`${import.meta.env.VITE_API_URL}/items`, {
      signal: controller.signal
    })
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch products')
        return res.json()
      })
      .then(({ items }) => {
        dispatch(itemsActions.addInitialItem(items))
        dispatch(fetchingActions.fetchingDone())
        dispatch(fetchingActions.markfetchDone())
      })
      .catch((error) => {
        if (error.name !== 'AbortError') {
          console.error('Product fetching error:', error)
        }
      })

    return () => controller.abort()
  }, [fetchingDone, dispatch])

  return null
}

export default FetchingItem
