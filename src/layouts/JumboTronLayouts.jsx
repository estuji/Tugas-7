function JumboTronLayout() {
  return (
    <>
      <div
        style={{
          margin: "30px 60px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "40px",
        }}
      >
        <div
          style={{
            flex: "1",
          }}
        >
          <h1 style={{ fontSize: "60px", marginTop: "0px" }}>
            Navigating the digital landscape for success
          </h1>
          <p
            style={{
              fontSize: "18px",
              marginBottom: "30px",
              lineHeight: "1.5",
            }}
          >
            We are a digital agency that specializes in helping businesses
            navigate the ever-changing digital landscape. We offer a wide range
            of services to help businesses succeed online, including web design,
            development, and digital marketing.
          </p>
          <button
            style={{
              padding: "15px 30px",
              backgroundColor: "#191A23",
              color: "white",
              border: "none",
              borderRadius: "10px",
              fontSize: "18px",
              cursor: "pointer",
            }}
          >
            Book a consultation{" "}
          </button>
        </div>
        <div
          style={{
            flex: "1",
            display: "flex",
            justifyContent: "flex-end",
          }}
        >
          <img
            style={{ width: "100%", maxWidth: "600px" }}
            src="./images/jumbo.png "
            alt="Illustration Image"
          />
        </div>
      </div>
    </>
  );
}
export default JumboTronLayout;
