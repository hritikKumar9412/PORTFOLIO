export default function Services() {

  const services = [
    "Portfolio Websites",
    "Business Websites",
    "MERN Applications",
    "REST APIs",
    "Landing Pages",
    "Bug Fixing"
  ];

  return (
    <section style={{
      padding:"100px 8%",
      background:"#0f172a",
      color:"white"
    }}>

      <h2 style={{
        textAlign:"center",
        color:"#38bdf8",
        fontSize:"42px",
        marginBottom:"50px"
      }}>
        Services
      </h2>

      <div style={{
        display:"grid",
        gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",
        gap:"20px"
      }}>
        {services.map(service=>(
          <div
            key={service}
            style={{
              background:"#1e293b",
              padding:"30px",
              borderRadius:"15px",
              textAlign:"center"
            }}
          >
            {service}
          </div>
        ))}
      </div>

    </section>
  );
}