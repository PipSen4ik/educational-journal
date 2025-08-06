import React from 'react';
import {connect} from "react-redux";

import {setSelectedFullDate, setSelectedFullDateSmall} from "../../../redux-toolkit/calendar/calendar-slice"

import CurrentWeekItem from "./current-week-item";

import currentWeekItemSCSS from "./current-week-itemSCSS.module.scss";

const CurrentWeekItemContainer = ({
                                      prevOrNextMonth,
                                      numberOfMonth,
                                      numberOfFullYear,
                                      numberOfDayOfWeek,
                                      today,
                                      selected,
                                      setSelectedFullDate,
                                      setSelectedFullDateSmall,
                                      more,
                                      moreJournal
                                  }) => {

    const handleSelect = (event) => {
        if (more) {
            setSelectedFullDate(new Date(event.currentTarget.childNodes[0].childNodes[2].textContent, event.currentTarget.childNodes[0].childNodes[1].textContent, event.currentTarget.childNodes[0].childNodes[0].textContent));
        } else {
            setSelectedFullDateSmall(new Date(event.currentTarget.childNodes[0].childNodes[2].textContent, event.currentTarget.childNodes[0].childNodes[1].textContent, event.currentTarget.childNodes[0].childNodes[0].textContent));
        }
        event.currentTarget.childNodes[0].classList.add(currentWeekItemSCSS.selected)
    }

    return <CurrentWeekItem prevOrNextMonth={prevOrNextMonth} numberOfFullYear={numberOfFullYear}
                            numberOfMonth={numberOfMonth}
                            numberOfDayOfWeek={numberOfDayOfWeek} today={today}
                            selected={selected}
                            moreJournal={moreJournal}
                            handleSelect={handleSelect}/>
}

const mapDispatchToProps = {
    setSelectedFullDate,
    setSelectedFullDateSmall
}

export default connect(null, mapDispatchToProps)(CurrentWeekItemContainer);
