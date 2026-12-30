import house from '../config/house.js'

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container about__inner">
        <div className="about__text">
          <h2 className="section__title">About the house</h2>
          {house.description.map((para, i) => (
            <p key={i} className="about__para">
              {para}
            </p>
          ))}
          <a href="#booking" className="btn btn--primary">
            Check availability
          </a>
        </div>

        <aside className="about__card">
          <h3>Good to know</h3>
          <ul>
            <li>
              <span aria-hidden="true">🏠</span> {house.details.type}
            </li>
            <li>
              <span aria-hidden="true">👥</span> Sleeps up to {house.details.guests}
            </li>
            <li>
              <span aria-hidden="true">🔑</span> The whole house is yours — no shared spaces
            </li>
            <li>
              <span aria-hidden="true">💳</span> Pay by cash, MTN MoMo or Orange Money
            </li>
            <li>
              <span aria-hidden="true">📍</span> {house.location.area}
            </li>
          </ul>
        </aside>
      </div>
    </section>
  )
}
