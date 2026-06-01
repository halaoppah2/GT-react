import pix from "../src/assets/images/pix.jpg"

export default function HeroCarousel() {
  return (
    <div id="demo" className="carousel slide" data-bs-ride="carousel">

      <div className="carousel-indicators">
        <button data-bs-target="#demo" data-bs-slide-to="0" className="active"></button>
        <button data-bs-target="#demo" data-bs-slide-to="1"></button>
        <button data-bs-target="#demo" data-bs-slide-to="2"></button>
      </div>

      <div className="carousel-inner">

        <div className="carousel-item active">
          <img src={pix} className="d-block w-100" alt="slide1" />
          <div className="carousel-caption text-dark">
            <h4 style={{ color: "orangered" }}>Build your Career with GT Bank</h4>
            <p>Life changing opportunity</p>
          </div>
        </div>

        <div className="carousel-item">
          <img src={pix} className="d-block w-100" alt="slide2" />
          <div className="carousel-caption text-dark">
            <h4 style={{ color: "orangered" }}>A Life Changing Opportunity</h4>
            <p>Grow your future today</p>
          </div>
        </div>

        <div className="carousel-item">
          <img src={pix} className="d-block w-100" alt="slide3" />
          <div className="carousel-caption text-dark">
            <h4 style={{ color: "orangered" }}>Get involved now</h4>
            <p>Start your journey</p>
          </div>
        </div>

      </div>

      <button className="carousel-control-prev" data-bs-target="#demo" data-bs-slide="prev">
        <span className="carousel-control-prev-icon bg-info"></span>
      </button>

      <button className="carousel-control-next" data-bs-target="#demo" data-bs-slide="next">
        <span className="carousel-control-next-icon bg-info"></span>
      </button>

    </div>
  )
}