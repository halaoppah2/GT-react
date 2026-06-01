import pic from "../src/assets/images/pic.jpg"

export default function AboutSection() {
  return (
    <div className="container mt-5" id="about">
      <div className="row">

        <div className="col-sm-5">
          <img src={pic} className="img-fluid img1" alt="about" />
        </div>

        <div className="col-sm-6 mt-5 mx-auto">
          <div className="about">
            <div style={{ fontWeight: "bold", color: "orangered" }}>
              About GT Career Development
            </div>

            <div style={{ color: "orangered" }}>
              Making the best decision with GTCD
            </div>

            <div>
              Lorem ipsum dolor sit amet consectetur adipisicing elit...
            </div>
          </div>

          <button className="btn btn-outline-primary mt-3">
            Learn More
          </button>
        </div>

      </div>
    </div>
  )
}