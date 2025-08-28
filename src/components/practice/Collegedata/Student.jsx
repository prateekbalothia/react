export default function Student({ students }) {
    return (
        <>
            <div className="col">
                <ul className="list-unstyled border-top my-2">
                    <li>Name: {students.Name}</li>
                    <li>Age: {students.Age}</li>
                    <li>Email: {students.Email}</li>
                </ul>
            </div>
        </>
    )
}