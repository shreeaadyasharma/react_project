import { useState } from 'react'

export function Details() {
    const [question, setQuestion] = useState(1)

    function changeQuestion(n) {
        if (question === n) {
            setQuestion(0)
        } else {
            setQuestion(n)
        }
    }

    return <section className="section"><div className="container">
        <div className="two-columns"><img className="wide-image" src="./assets/featured-1.png" alt="Featured work"/><div><h3>Our approach</h3><p>We work together to create useful and attractive designs.</p><h3>Creative ideas</h3><p>Simple solutions for everyday needs.</p><h3>Quality work</h3><p>We pay attention to the details.</p></div></div>
        <div className="two-columns detail-row"><div><h3>Frequently asked questions</h3><div className="faq"><button type="button" onClick={() => changeQuestion(1)}>01 How do we work?</button>{question === 1 && <p>We discuss your needs before starting the design.</p>}</div><div className="faq"><button type="button" onClick={() => changeQuestion(2)}>02 What services do we offer?</button>{question === 2 && <p>We design websites and digital experiences.</p>}</div><div className="faq"><button type="button" onClick={() => changeQuestion(3)}>03 How can you contact us?</button>{question === 3 && <p>Use the contact form below.</p>}</div></div><img className="wide-image" src="./assets/why-us.jpg" alt="Our workspace"/></div>
    </div></section>
}
export function Portfolio() {
    const [filter, setFilter] = useState('all')
    const items = ['app','web','app','card','web','app','card','card','web']
    return <section id="portfolio" className="section"><div className="container"><div className="section-heading"><h2>Portfolio</h2><p>Explore our recent work</p></div><div className="filters"><button onClick={() => setFilter('all')}>All</button><button onClick={() => setFilter('app')}>App</button><button onClick={() => setFilter('card')}>Cards</button><button onClick={() => setFilter('web')}>Web</button></div><div className="portfolio-grid">{items.map(function(item,i){if(filter === 'all' || filter === item){return <img key={i} src={'./assets/portfolio-'+(i+1)+'.jpg'} alt={item}/>}})}</div></div></section>
}
export function Clients() {
    return <><section className="testimonial"><p>Great work and a  experience with the team.</p><h3>Saul Goodman</h3><p>CEO & Founder</p></section><section className="clients"><div className="container client-row">{[1,2,3,4,5,6].map(function(n){return <img key={n} src={'./assets/client-'+n+'.png'} alt={'Client '+n}/>})}</div></section></>
}
