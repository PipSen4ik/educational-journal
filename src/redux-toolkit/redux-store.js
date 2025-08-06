import {configureStore, getDefaultMiddleware} from "@reduxjs/toolkit";

import calendarSlice from "./calendar/calendar-slice";
import navSlice from "./nav/nav-slice";

const middleware = getDefaultMiddleware({
    immutableCheck: false,
    serializableCheck: false,
    thunk: false,
});

const store = configureStore({
    reducer: {
        calendarSliceReducer: calendarSlice,
        navSliceReducer: navSlice
    },
    middleware
})

export default store;