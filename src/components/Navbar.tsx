import Logo from "./Logo";
import NavLinks from "./NavLinks";

function Navbar() {
    return(
        <nav className="bg-jatm-primary flex items-center justify-between p-8  shadow-lg">
            {/* Logo already renders its own Link; avoid nesting Links */}
            <Logo />
            <NavLinks />
        </nav>
    );
}

export default Navbar;