import React, {useState} from 'react';

import Search from "./search";

const SearchContainer = () => {
    const [isInput, setInput] = useState("");

    const handleChangeValue = (event) => {
        setInput(event.currentTarget.value);
    }

    const handleClickCross = () => {
        setInput("");
    }

    const handleKeyPress = (event) => {
        if (event.key === "Enter")
            handleSubmit();
    }

    const handleSubmit = (event) => {
        event?.preventDefault();
        if (isInput) {
            //если в поиске что-то есть, то искать
        }
    }

    return <Search isInput={isInput} handleSubmit={handleSubmit} handleKeyPress={handleKeyPress}
                   handleClickCross={handleClickCross} handleChangeValue={handleChangeValue}/>
}

export default SearchContainer;
