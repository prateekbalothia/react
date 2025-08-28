import Student from "./Student";

export default function College({ clgs }) {
    return (
        <>
            <div className="col-5 text-center border rounded my-2 py-4 text-warning">
                <h3>College Name: {clgs.Name}</h3>
                <ul className="list-unstyled">
                    <li>City: {clgs.City}</li>
                    <li>Website: {clgs.website}</li>
                    <li>
                        <hr /><h4>Enrolled Students:</h4>
                        {clgs.EnrollSt.map((st, index) => (
                            <div className="row text-primary" key={index}>
                                <Student students={st}/>
                            </div>
                        ))}
                    </li>
                </ul>
            </div>
        </>
    )
}