import logo from "../src/assets/images/logo.png"

export default function Navbar() {  

  return (
    <nav className="navbar navbar-expand-sm bg-light mt-5 sticky-top">
      <div className="container-fluid">

        <a className="navbar-brand" href="#">
          <img src={logo} alt="logo" className="rounded-circle" />
        </a>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="nav">

          <ul className="navbar-nav">
            <li className="nav-item"><a className="nav-link active1" href="#">Home</a></li>
            <li className="nav-item"><a className="nav-link" href="#about">About</a></li>
            <li className="nav-item"><a className="nav-link" href="#feature">Feature</a></li>
            <li className="nav-item"><a className="nav-link" href="#">Events</a></li>
            <li className="nav-item"><a className="nav-link" href="#contact">Contact Us</a></li>
          </ul>

          <form className="d-flex ms-auto">
            <div className="input-group">
              <input type="text" className="form-control" placeholder="Search" />
              <button className="btn btn-primary" type="button">Go</button>
            </div>
          </form>
        </div>
      </div>
    </nav>
  )
}