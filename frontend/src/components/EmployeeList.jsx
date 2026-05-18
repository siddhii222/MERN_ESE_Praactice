function EmployeeList({ employees, deleteEmployee }) {

    return (

        <div>

            <h2>Employee List</h2>

            {
                employees.map((emp) => (

                    <div key={emp._id} className="card">

                        <h3>{emp.name}</h3>

                        <p><b>Email:</b> {emp.email}</p>

                        <p><b>Department:</b> {emp.department}</p>

                        <p>
                            <b>Performance:</b> {emp.performanceScore}
                        </p>

                        <p>
                            <b>Experience:</b> {emp.experience} years
                        </p>

                        <p>
                            <b>Skills:</b> {emp.skills.join(", ")}
                        </p>

                        <p>
                            <b>Ranking:</b>
                            {
                                emp.performanceScore >= 85
                                ? " High Performer"
                                : " Average Performer"
                            }
                        </p>

                        <button onClick={() => deleteEmployee(emp._id)}>
                            Delete
                        </button>

                    </div>
                ))
            }

        </div>
    );
}

export default EmployeeList;