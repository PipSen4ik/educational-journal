import React from 'react';
import {connect} from "react-redux";

import {next, prev} from "../../../redux-toolkit/calendar/calendar-slice";

import week_count_calendar from "../../../help functions/week-count-calendar";
import createNumberOfDay from "../../../help functions/create-number-of-day-calendar";
import number_of_the_week_by_date_calendar from "../../../help functions/number-of-the-week-by-date-calendar";

import CurrentWeekItem from "../item/current-week-item-container";
import CurrentWeek from "./current-week";
import clearSelected from "../../../help functions/clear-selected-calendar";

const CurrentWeekContainer = ({
                                  more,
                                  moreJournal,
                                  showCountCurrent,
                                  selectedFullDate,
                                  selectedFullDateSmall,
                                  selectedFullDateJournal,
                                  currentFullDate,
                                  selectedParity,
                                  selectedParitySmall,
                                  next,
                                  prev
                              }) => {
    const dates = createNumberOfDay((moreJournal && (selectedFullDateJournal)) || (more && (selectedFullDate)) || selectedFullDateSmall);

    const create_calendar = () => {
        let rows = []
        clearSelected()
        for (let i = 1; i <= ((moreJournal && (week_count_calendar(selectedFullDateJournal))) || (more && (week_count_calendar(selectedFullDate))) || ((!more && !moreJournal) && (week_count_calendar(selectedFullDateSmall)))); i++) {
            let row = []
            for (let j = i * 7 - 7; j < i * 7; j++) {
                let today = false;
                let selected = false;
                if (currentFullDate.toDateString() === dates[j].fullDate.toDateString()) {
                    today = true
                }
                if ((moreJournal && (selectedFullDateJournal.toDateString() === dates[j].fullDate.toDateString())) || (more && (selectedFullDate.toDateString() === dates[j].fullDate.toDateString())) || ((!more && !moreJournal) && (selectedFullDateSmall.toDateString() === dates[j].fullDate.toDateString()))) {
                    selected = true
                }

                if ((moreJournal && (dates[j].fullDate.getMonth() === selectedFullDateJournal.getMonth() && dates[j].fullDate.getFullYear() === selectedFullDateJournal.getFullYear())) || (more && (dates[j].fullDate.getMonth() === selectedFullDate.getMonth() && dates[j].fullDate.getFullYear() === selectedFullDate.getFullYear())) || ((!more && !moreJournal) && (dates[j].fullDate.getMonth() === selectedFullDateSmall.getMonth() && dates[j].fullDate.getFullYear() === selectedFullDateSmall.getFullYear()))) {
                    if ((moreJournal && (number_of_the_week_by_date_calendar(selectedFullDateJournal, selectedFullDateJournal.getDate()) === i)) || (more && ((showCountCurrent.current.number === 7 ? showCountCurrent.current.numberWeek === i : showCountCurrent.current.number === 14 ? ((showCountCurrent.current.numberWeek) === i || (showCountCurrent.current.numberWeek + 1) === i) : week_count_calendar(selectedFullDate)))) || ((!more && !moreJournal) && (number_of_the_week_by_date_calendar(selectedFullDateSmall, selectedFullDateSmall.getDate()) === i))) {
                        row.push(<CurrentWeekItem key={j} more={more} moreJournal={moreJournal}
                                                  numberOfDayOfWeek={dates[j].fullDate.getDate()}
                                                  numberOfMonth={dates[j].fullDate.getMonth()}
                                                  numberOfFullYear={dates[j].fullDate.getFullYear()} today={today}
                                                  selected={selected}/>)
                    }
                } else {
                    if ((moreJournal && (number_of_the_week_by_date_calendar(selectedFullDateJournal, selectedFullDateJournal.getDate()) === i)) || (more && moreJournal && (number_of_the_week_by_date_calendar(selectedFullDateSmall, selectedFullDateSmall.getDate()) === i)) || (more && (showCountCurrent.current.number === 7 ? showCountCurrent.current.numberWeek === i : showCountCurrent.current.number === 14 ? ((showCountCurrent.current.numberWeek) === i || (showCountCurrent.current.numberWeek + 1) === i) : week_count_calendar(selectedFullDate))) || ((!more && !moreJournal) && (number_of_the_week_by_date_calendar(selectedFullDateSmall, selectedFullDateSmall.getDate()) === i))) {
                        row.push(<CurrentWeekItem prevOrNextMonth key={j} more={more} moreJournal={moreJournal}
                                                  numberOfMonth={dates[j].fullDate.getMonth()}
                                                  numberOfFullYear={dates[j].fullDate.getFullYear()}
                                                  numberOfDayOfWeek={dates[j].fullDate.getDate()} today={today}
                                                  selected={selected}/>)
                    }
                }
            }
            rows.push(<tr key={i}>{row}</tr>)
        }
        return rows
    }

    let xDown = null;
    let yDown = null;

    const handleTouchStart = (event) => {
        const firstTouch = event.touches[0];
        xDown = firstTouch.clientX;
        yDown = firstTouch.clientY;
    }

    const handleTouchMove = (event) => {
        if (!xDown || !yDown) {
            return;
        }

        let xUp = event.touches[0].clientX;
        let yUp = event.touches[0].clientY;

        let xDiff = xDown - xUp;
        let yDiff = yDown - yUp;

        if (Math.abs(xDiff) > Math.abs(yDiff)) {/*most significant*/
            if (xDiff > 0) {
                /* right swipe */
                next()
            } else {
                /* left swipe */
                prev()
            }
        } else {
            if (yDiff > 0) {
                /* down swipe */
            } else {
                /* up swipe */
            }
        }

        xDown = null;
        yDown = null;
    }

    return <CurrentWeek handleTouchMove={handleTouchMove} handleTouchStart={handleTouchStart}
                        create_calendar={create_calendar}
                        more={more}
                        moreJournal={moreJournal}
                        parity={(more && selectedParity) || (selectedParitySmall)}/>
}

const mapStateToProps = (state) => {
    return {
        selectedFullDate: state.calendarSliceReducer.typeCalendar.full.selectedFullDate,
        selectedFullDateSmall: state.calendarSliceReducer.typeCalendar.small.selectedFullDate,
        selectedFullDateJournal: state.calendarSliceReducer.typeCalendar.journal.selectedFullDate,
        currentFullDate: state.calendarSliceReducer.currentFullDate,
        selectedParitySmall: state.calendarSliceReducer.typeCalendar.small.selectedParity,
        selectedParity: state.calendarSliceReducer.typeCalendar.full.selectedParity,
        showCountCurrent: state.calendarSliceReducer.typeCalendar.full.showCount
    }
}

const mapDispatchToProps = {
    next,
    prev
}

export default connect(mapStateToProps, mapDispatchToProps)(CurrentWeekContainer);
