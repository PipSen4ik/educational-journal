import React from 'react';

import currentWeekSCSS from "./current-weekSCSS.module.scss";

import DateControl from "../../date control/date-control-container";

const CurrentWeek = ({
                         handleTouchMove,
                         handleTouchStart,
                         more,
                         moreJournal,
                         parity,
                         create_calendar
                     }) => {
    return <>
        <div className={currentWeekSCSS.week_wrap}>
            <DateControl more={more} moreJournal={moreJournal}/>
            {!moreJournal && <div className={currentWeekSCSS.parity}>
                <p>неделя: <span
                    className={parity === "чётная" ? currentWeekSCSS.parity_color : currentWeekSCSS.noparity_color}>{parity}</span>
                </p>
            </div>}
        </div>
        <div>
            <table onTouchMove={(more && handleTouchMove)} onTouchStart={(more && handleTouchStart)}
                   className={currentWeekSCSS.calendar}>
                <tbody>
                <tr>
                    <th>
                        <p>пн</p>
                    </th>
                    <th>
                        <p>вт</p>
                    </th>
                    <th>
                        <p>ср</p>
                    </th>
                    <th>
                        <p>чт</p>
                    </th>
                    <th>
                        <p>пт</p>
                    </th>
                    <th>
                        <p>сб</p>
                    </th>
                    <th>
                        <p>вс</p>
                    </th>
                </tr>
                {create_calendar()}
                </tbody>
            </table>
        </div>
    </>
}

export default CurrentWeek;
