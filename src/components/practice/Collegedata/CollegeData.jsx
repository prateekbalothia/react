import College from "./College"

function CollegeData(){
    const data = [
        {
            Name : "Maharaja",
            City : "Jaipur",
            website : "univ.maharaja.com",
            EnrollSt : [
                {
                    Name : "Nitesh",
                    Age : 52,
                    Email : "nitesh@test.com"
                },
                {
                    Name : "Pankaj",
                    Age : 52,
                    Email : "pankaj@test.com"
                },
                {
                    Name : "Prateek",
                    Age : 52,
                    Email : "Prateek@test.com"
                },
            ]
        },
        {
            Name : "Maharani",
            City : "Jaipur",
            website : "univ.maharani.com",
            EnrollSt : [
                {
                    Name : "Nivea",
                    Age : 62,
                    Email : "nivea@test.com"
                },
                {
                    Name : "Pooja",
                    Age : 62,
                    Email : "pankaj@test.com"
                },
                {
                    Name : "Drishti",
                    Age : 62,
                    Email : "drishti@test.com"
                },
            ]
        },
    ]

    return (
        <>
            <hr />
            <div className="container-fluid text-center">
            <h1>Nested Looping: </h1>
                {data.map((clgs,index)=>(
                    <div className="row d-flex justify-content-center " key={index}>
                        <College clgs={clgs}/>
                    </div>
                ))}
            </div>
        </>
    )
}

export default CollegeData