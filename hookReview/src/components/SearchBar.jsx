import { useRef, useEffect } from "react";
import "./SearchBar.css";

function SearchBar({ searchText, setSearchText }) {
    // useRef: tham chiếu trực tiếp tới input search
    const inputRef = useRef(null);

    // auto focus khi load trang
    useEffect(() => {
        inputRef.current.focus();
    }, []);

    return (
        <div className="search-bar">
            <input
                ref={inputRef}
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Search toy..."
            />
        </div>
    );
}

export default SearchBar;
