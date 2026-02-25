import NavItemComponent from "../components/NavItemComponent";
import NavButtonComponent from "../components/NavButtonComponent";

function NavbarLayouts() {
  return (
    <>
      <div
        style={{
          margin: "30px 60px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <img style={{ width: "200px" }} src="./images/logo.png " alt="logo" />
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: "60px",
            alignItems: "center",
          }}
        >
          <NavItemComponent text="About us" />
          <NavItemComponent text="Services" />
          <NavItemComponent text="Use Cases" />
          <NavItemComponent text="Pricing" />
          <NavItemComponent text="Blog" />
          <NavButtonComponent text="Request a quote" />
        </div>
      </div>
    </>
  );
}

export default NavbarLayouts;
