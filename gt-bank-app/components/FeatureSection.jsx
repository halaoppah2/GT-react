import pic1 from "../src/assets/images/pic1.jfif"
import pic2 from "../src/assets/images/pic2.jpg"
import pic3 from "../src/assets/images/pic3.jpg"
import pic4 from "../src/assets/images/pic4.jfif"

const features = [
  { img: pic1 },
  { img: pic2 },
  { img: pic3 },
  { img: pic4 },
]

export default function FeatureSection() {
  return (
    <div className="container-fluid bg-warning mt-5 p-3" id="feature">

      <div className="text-center text-white">
        <h3>Begin your career with GTCD</h3>
        <p>A Life Changing Opportunity</p>
      </div>

      <div className="row">

        {features.map((f, i) => (
          <div className="col" key={i}>
            <div className="card border-0">
              <img src={f.img} className="img-fluid" alt="feature" />
              <a className="btn btn-info mt-2 mb-2 btn-sm">Learn More</a>
            </div>
          </div>
        ))}

      </div>
    </div>
  )
}