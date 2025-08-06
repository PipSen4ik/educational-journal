import React from 'react';
import {connect} from "react-redux";

import {
    next,
    prev,
    setNextDay,
    setPrevDay,
    setShowMonth,
    setShowTwoWeek,
    setShowWeek
} from "../../redux-toolkit/calendar/calendar-slice";

import DateControl from "./date-control";

const DateControlContainer = ({
                                  more,
                                  moreJournal,
                                  show,
                                  showCountCurrent,
                                  selectedFullDate,
                                  selectedFullDateSmall,
                                  setShowTwoWeek,
                                  setShowMonth,
                                  setShowWeek,
                                  next,
                                  prev,
                                  setNextDay,
                                  setPrevDay
                              }) => {
    const buttonDateControl = (event) => {
        if (event.currentTarget.childNodes[0].textContent === show.week.text) {
            event.currentTarget.childNodes[0].textContent = show.two_week.text;
            setShowTwoWeek();
            setNextDay()
            setTimeout(() => setPrevDay(), 0)
        } else if (event.currentTarget.childNodes[0].textContent === show.two_week.text) {
            event.currentTarget.childNodes[0].textContent = show.month.text;
            setShowMonth();
            setNextDay()
            setTimeout(() => setPrevDay(), 0)
        } else if (event.currentTarget.childNodes[0].textContent === show.month.text) {
            event.currentTarget.childNodes[0].textContent = show.week.text;
            setShowWeek();
            setNextDay()
            setTimeout(() => setPrevDay(), 0)
        }
    }

    return <DateControl more={more} moreJournal={moreJournal} showCountCurrent={showCountCurrent}
                        buttonDateControl={buttonDateControl}
                        selectedFullDate={selectedFullDate} selectedFullDateSmall={selectedFullDateSmall}
                        next={next}
                        prev={prev}/>
}

const mapStateToProps = (state) => {
    return {
        selectedFullDate: state.calendarSliceReducer.typeCalendar.full.selectedFullDate,
        selectedFullDateSmall: state.calendarSliceReducer.typeCalendar.small.selectedFullDate,
        showCountCurrent: state.calendarSliceReducer.typeCalendar.full.showCount,
        show: state.calendarSliceReducer.showCount
    }
}

const mapDispatchToProps = {
    setShowMonth,
    setShowTwoWeek,
    setShowWeek,
    next,
    prev,
    setNextDay,
    setPrevDay
}

export default connect(mapStateToProps, mapDispatchToProps)(DateControlContainer);
