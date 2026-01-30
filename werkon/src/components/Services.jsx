import './Services.css'
import Responsive from '../assets/Responsive.png'
import Backend from '../assets/Backend.png'
import UI_Panels from '../assets/UI-Panels.png'
import Secure from '../assets/Secure.png'
import SEO from '../assets/Process-2.png'

function Services(){
    return (
        <section className='services'>
            <h2 className='service-title'>Services</h2>
        {/*1.Responsive*/}
            <div className='grid-wrapper'>
                <article>
                    <div className='text-wrapper'>
                        <h3>Full-Stack Web Development</h3>
                        <p>We build complete full-stack web applications using the MERN stack, covering frontend, backend, database, and deployment. Each project is structured for long-term stability, scalability, and real-world usage. This is not just development — it is end-to-end technical delivery.</p>
                        <h4>What’s included:</h4>
                        <ul>
                            <li>Frontend and backend development</li>
                            <li>REST APIs and application logic</li>
                            <li>Database integration</li>
                            <li>Production-ready architecture</li>
                        </ul>
                    </div>
                </article>
                    <figure>
                        <img src={Responsive} alt="" />
                    </figure>
            </div>

            {/*2.Backend*/}
            <div className='grid-wrapper'>
                
                    <figure>
                        <img src={Backend} alt="" />
                    </figure>

                    <article>
                    <div className='text-wrapper'>
                        <h3>Backend Systems & Application Logic</h3>
                        <p>We design secure and scalable backend systems that power real applications. The focus is on clean architecture, predictable behavior, and maintainability — not quick hacks. Backends are built to support growth and future changes.</p>
                        <h4>What’s included:</h4>
                        <ul>
                            <li>Secure APIs</li>
                            <li>Authentication & authorization</li>
                            <li>Data validation and handling</li>
                            <li>Scalable server structure</li>
                        </ul>
                    </div>
                </article>
            </div>

            {/*3.UI_Panels*/}
            <div className='grid-wrapper'>
                <article>
                    <div className='text-wrapper'>
                        <h3>Database Design & Data Management</h3>
                        <p>We design databases that are structured, efficient, and easy to maintain. Data models are created based on real business needs, ensuring reliability and performance as the application grows.</p>
                        <h4>What’s included:</h4>
                        <ul>
                            <li>Data modeling</li>
                            <li>Database integration</li>
                            <li>Query optimization</li>
                            <li>Data consistency and structure</li>
                        </ul>
                    </div>
                </article>
                    <figure>
                        <img src={UI_Panels} alt="" />
                    </figure>
            </div>

            {/*4.Secure*/}
            <div className='grid-wrapper'>
                
                    <figure>
                        <img src={Secure} alt="" />
                    </figure>

                    <article>
                    <div className='text-wrapper'>
                        <h3>Deployment & Production Setup</h3>
                        <p>We handle deployment and production setup so applications are live, secure, and ready for real users. This includes environment configuration, hosting setup, and production builds. Clients receive a working, deployed product — not source code only.</p>
                        <h4>What’s included:</h4>
                        <ul>
                            <li>Deployment setup</li>
                            <li>Domain and environment configuration</li>
                            <li>Production builds</li>
                            <li>Live application delivery</li>
                        </ul>
                    </div>
                </article>
            </div>

            {/*5.SEO*/}
            <div className='grid-wrapper'>
                <article>
                    <div className='text-wrapper'>
                        <h3>Performance & SEO Readiness</h3>
                        <p>Applications are built with performance and structure in mind from the start. This ensures fast load times, clean markup, and SEO-friendly foundations.</p>
                        <h4>What’s included:</h4>
                        <ul>
                            <li>Optimized loading performance</li>
                            <li>Clean structure for search engines</li>
                            <li>Mobile-first readiness</li>
                            <li>Technical SEO foundations</li>
                        </ul>
                    </div>
                </article>
                    <figure>
                        <img src={SEO} alt="" />
                    </figure>
            </div>

        </section>
    );
}

export default Services;