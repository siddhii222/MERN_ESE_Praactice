import { useState } from "react";

function SearchFilter({ searchEmployee }) {

    const [department, setDepartment] = useState("");

    return (

        <div className="searchBox">

            <input
                type="text"
                placeholder="Search Department"
                onChange={(e) => setDepartment(e.target.value)}
            />

            <button onClick={() => searchEmployee(department)}>
                Search
            </button>

        </div>
    );
}

export default SearchFilter;