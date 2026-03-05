function Teams(){
    const teamnames=[
        {teamname:"MI",fullform:"Mumbai Indians",owner:"Reliance Industries (Mukesh Ambani)"},
        {teamname:"CSK",fullform:"Chennai Super Kings",owner:"Chennai Super Kings Cricket Ltd. (N. Srinivasan/India Cements)"},
        {teamname:"RCB",fullform:"Royal Challengers Bengaluru",owner:"United Spirits Limited (Diageo)"},
        {teamname:"KKR",fullform:"Kolkata Knight Riders",owner:"Red Chillies Entertainment (Shah Rukh Khan)"},
        {teamname:"DC",fullform:"Delhi Capitals",owner:"GMR Group & JSW Group"},
        {teamname:"SRH",fullform:"Sunrisers Hyderabad",owner:"Sun TV Network (Kalanithi Maran)"},
        {teamname:"RR",fullform:"Rajasthan Royals",owner:"Emerging Media (Manoj Badale) & RedBird Capital"},
        {teamname:"PBKS",fullform:"Punjab Kings",owner:"Preity Zinta, Ness Wadia, Mohit Burman & Karan Paul"},
        {teamname:"GT",fullform:"Gujarat Titans",owner:"Torrent Group (67%) & CVC Capital Partners (33%)"},
        {teamname:"LSG",fullform:"Lucknow Super Giants",owner:"RPSG Group (Sanjiv Goenka)"},
    ]
    return (
        <div>
            <table  className="table table-bordered table-striped" cellPadding="10" style={{margin:"20px auto", borderCollapse:"collapse"}}>
                <thead>
                <tr>
                        <th>TeamName</th>
                        <th>Full Form</th>
                        <th>Owner</th>
                    </tr>
                </thead>
                    <tbody>
            {teamnames.map((team)=> (
                    <tr>
                        <td>{team.teamname}</td>
                        <td>{team.fullform}</td>
                        <td>{team.owner}</td>
                    </tr>
                    ))}
                    </tbody>
                </table>
            
        </div>
    );
}
export default Teams;