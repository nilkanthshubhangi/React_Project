import { Link } from "react-router-dom";

function NavbarIPL(){
    const mystyle={backgroundColor:"lightgreen",color:"blue"}
    return (
        <div>
            <h2>IPL Dashboard</h2>
            <nav style={mystyle}>
                <Link to=' ' style={{margin:"20px"}}>History</Link>
                <Link to='/team' style={{margin:"20px"}}>Teams</Link>
                <Link to='/register' >RegisterNow</Link>
            </nav>
        </div>
    );
}
export default NavbarIPL;