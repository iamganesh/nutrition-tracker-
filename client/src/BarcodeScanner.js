function BarcodeScanner() {
  return (
    <div style={{ marginTop: "20px" }}>

      <h2>Barcode Scanner</h2>

      <div
        style={{
          width: "500px",
          height: "250px",
          border: "3px solid white",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#222",
          color: "white",
          fontSize: "50px",
          letterSpacing: "3px",
          fontWeight: "bold",
          userSelect: "none",
          borderRadius: "10px"
        }}
      >
        || ||||| ||| || ||||| || |||| |||
      </div>

      <h3 style={{ marginTop: "20px" }}>
        Scan Barcode Here
      </h3>

    </div>
  );
}

export default BarcodeScanner;