import { useState, useEffect } from "react"
import logo from "../src/assets/images/logo.png"

export default function ContactSection() {

  const [form, setForm] = useState({ name: "", email: "", message: "" })
  const [time, setTime] = useState(new Date().toUTCString())

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toUTCString())
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()

    if (!form.name || !form.email || !form.message) {
      alert("Fields must be filled!")
      return
    }

    alert("Message sent successfully!")
  }

  return (
    <div className="container-fluid bg-dark p-5 mb-5" id="contact">

      <div className="row text-white">

        <div className="col">
          <h4 className="text-warning"><b>Contact Us</b></h4>
          <span>Send us a message</span>

          <form onSubmit={handleSubmit} className="mt-3">

            <input
              name="name"
              className="form-control mb-2"
              placeholder="Name"
              onChange={handleChange}
            />

            <input
              name="email"
              className="form-control mb-2"
              placeholder="Email"
              onChange={handleChange}
            />

            <textarea
              name="message"
              className="form-control mb-2"
              placeholder="Message"
              onChange={handleChange}
            />

            <button className="btn btn-outline-primary btn-sm">
              Submit
            </button>
          </form>

        </div>

        <div className="col ms-5 text-warning">
          <h4>Sitemap</h4>
          <ul>
            <li>Home</li>
            <li>About</li>
            <li>Feature</li>
            <li>Events</li>
            <li>Contact</li>
          </ul>
        </div>

        <div className="col ms-5">
          <img src={logo} width="120" alt="logo" />

          <div className="mt-3 text-white">
            <p>📞 +233 203025772</p>
            <p>📧 enochoppah2@gmail.com</p>
            <small>{time}</small>
          </div>
        </div>

      </div>
    </div>
  )
}