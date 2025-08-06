import {createSlice} from "@reduxjs/toolkit";

const initialState = {
    pages: {
        main: "/",
        schedule: "/schedule",
        journal: "/journal",
        bactericidalLamp: "/bactericidal-lamp",
        students: "/students",
        teachers: "/teachers"
    },
    isOpen: false
};

const navSlice = createSlice({
    name: "navSlice",
    initialState,
    reducers: {
        setOpen: (state) => {
            state.isOpen = true
        },
        setClose: (state) => {
            state.isOpen = false
        },
    }
})

const {reducer, actions} = navSlice;

export const {setOpen, setClose} = actions;

export default reducer;