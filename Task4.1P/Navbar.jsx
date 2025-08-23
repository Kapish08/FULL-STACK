import './Navbar.css';


function Navbar() {

    return(
            <div class="navbar">
                <div class=" logo">
                    <b>Dev@Deakin</b>
                </div>

                <div class= "navbar-search">
                    <input type="text" placeholder="Search..." />
                </div>

                <div class="navbar-btns">
                    <button class="post-btn">Post</button>
                    <button class="login-btn">Login</button>
                </div>
            </div>
    )
}

export default Navbar;