import { configureStore } from '@reduxjs/toolkit'
import counterReducer from './slices/CounterSlice'
// import { CounterSlice } from './slices/CounterSlice'


export const store = configureStore({
  reducer: {
    counter: counterReducer
    // counter: CounterSlice.reducer
  },
})