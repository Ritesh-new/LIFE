import './App.css';
import event1 from './assets/event1.jpg';
import event2 from './assets/event2.jpg';
import event3 from './assets/event3.jpg';
import event4 from './assets/event4.jpg';
import event5 from './assets/event5.jpg';
import event6 from './assets/event6.jpg';
import event7 from './assets/event7.jpg';
import event8 from './assets/event8.jpeg';
import event9 from './assets/event9.jpeg';
import event10 from './assets/event10.jpeg';
import event11 from './assets/event11.jpeg';
import event12 from './assets/event12.jpeg';
import event13 from './assets/event13.jpeg';
import { useState } from 'react';

function App() {
  const [showContact, setShowContact] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [showTestimonials, setShowTestimonials] = useState(false);
  const [showClients, setShowClients] = useState(false);
  const [showAboutUs, setShowAboutUs] = useState(false);

  if (showAboutUs) {
    return (
      <div>
        <nav className="navbar">
          <div className="navbar-left">
            <img className="logo" src={event7} alt="Logo" />
            <h1>Life Events And Entertainment</h1>
          </div>
          <ul>
            <li><button onClick={() => { setShowAboutUs(false); setShowClients(false); setShowGallery(false); setShowTestimonials(false); setShowContact(false); }}>Home</button></li>
            <li><button onClick={() => setShowAboutUs(true)}>About Us</button></li>
            <li><button onClick={() => { setShowAboutUs(false); setShowClients(true); setShowGallery(false); setShowTestimonials(false); setShowContact(false); }}>Our Clients</button></li>
            <li><button onClick={() => { setShowAboutUs(false); setShowClients(false); setShowGallery(true); setShowTestimonials(false); setShowContact(false); }}>Gallery</button></li>
            <li><button onClick={() => { setShowAboutUs(false); setShowClients(false); setShowGallery(false); setShowTestimonials(true); setShowContact(false); }}>Testimonials</button></li>
            <li><button onClick={() => { setShowAboutUs(false); setShowClients(false); setShowGallery(false); setShowTestimonials(false); setShowContact(true); }}>Contact</button></li>
          </ul>
        </nav>
        <section className="about-us">
          <h3>About Us</h3>
          <img src={event5} alt="About Us" />
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris. Integer in mauris eu nibh euismod gravida. Duis ac tellus et risus vulputate vehicula. Donec lobortis risus a elit. Etiam tempor. Ut ullamcorper, ligula eu tempor congue, eros est euismod turpis, id tincidunt sapien risus a quam. Maecenas fermentum consequat mi. Donec fermentum. Pellentesque malesuada nulla a mi. Duis sapien sem, aliquet nec, commodo eget, consequat quis, neque. Aliquam faucibus, elit ut dictum aliquet, felis nisl adipiscing sapien, sed malesuada diam lacus eget erat. Cras mollis scelerisque nunc. Nullam arcu. Aliquam consequat. Curabitur augue lorem, dapibus quis, laoreet et, pretium ac, nisi. Aenean magna nisl, mollis quis, molestie eu, feugiat in, orci. In hac habitasse platea dictumst. Fusce convallis, mauris imperdiet gravida bibendum, nisl turpis suscipit mauris, sed placerat ipsum urna sed risus. In convallis tellus a mauris. Curabitur non elit ut libero tristique sodales. Mauris a lacus. Nulla facilisi. Aenean nec eros. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Suspendisse sollicitudin velit sed leo. Ut pharetra augue nec augue. Nam elit magna, hendrerit sit amet, tincidunt ac, viverra sed, nulla. Donec porta diam eu massa. Quisque diam lorem, interdum vitae, dapibus ac, scelerisque vitae, pede. Donec eget tellus non erat lacinia fermentum. Donec in velit vel ipsum auctor pulvinar. Vestibulum iaculis lacinia est. Proin dictum elementum velit. Fusce euismod consequat ante. Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Pellentesque sed dolor. Aliquam congue fermentum nisl. Mauris accumsan nulla vel diam. Sed in lacus ut enim adipiscing aliquet. Nulla venenatis. In pede mi, aliquet sit amet, euismod in, auctor ut, ligula. Aliquam dapibus tincidunt metus. Praesent justo dolor, lobortis quis, lobortis dignissim, pulvinar ac, lorem. Vestibulum sed ante. Donec sagittis euismod purus. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.</p>
        </section>
      </div>
    );
  }

  if (showClients) {
    return (
      <div>
        <nav className="navbar">
          <div className="navbar-left">
            <img className="logo" src={event7} alt="Logo" />
            <h1>Life Events And Entertainment</h1>
          </div>
          <ul>
            <li><button onClick={() => setShowClients(false)}>Home</button></li>
            <li><button onClick={() => { setShowClients(false); setShowAboutUs(true); setShowGallery(false); setShowTestimonials(false); setShowContact(false); }}>About Us</button></li>
            <li><button onClick={() => setShowClients(true)}>Our Clients</button></li>
            <li><button onClick={() => { setShowClients(false); setShowGallery(true); }}>Gallery</button></li>
            <li><button onClick={() => { setShowClients(false); setShowTestimonials(true); }}>Testimonials</button></li>
            <li><button onClick={() => { setShowClients(false); setShowContact(true); }}>Contact</button></li>
          </ul>
        </nav>
        <section className="clients">
          <h3>OUR VALUABLE CLIENTS</h3>
          <p>Showcase of respected clients and event gallery.</p>
        </section>
      </div>
    );
  }

  if (showTestimonials) {
    return (
      <div>
        <nav className="navbar">
          <div className="navbar-left">
            <img className="logo" src={event7} alt="Logo" />
            <h1>Life Events And Entertainment</h1>
          </div>
          <ul>
            <li><button onClick={() => setShowTestimonials(false)}>Home</button></li>
            <li><button onClick={() => { setShowTestimonials(false); setShowAboutUs(true); setShowClients(false); setShowGallery(false); setShowContact(false); }}>About Us</button></li>
            <li><button onClick={() => { setShowTestimonials(false); setShowClients(true); }}>Our Clients</button></li>
            <li><button onClick={() => { setShowTestimonials(false); setShowGallery(true); }}>Gallery</button></li>
            <li><button onClick={() => setShowTestimonials(true)}>Testimonials</button></li>
            <li><button onClick={() => { setShowTestimonials(false); setShowContact(true); }}>Contact</button></li>
          </ul>
        </nav>
        <section className="testimonials">
          <h3>Testimonials</h3>
          <p>"Great service for event manager in Delhi!"</p>
          <p>"Truly the best in New Delhi."</p>
          {/* Add more testimonials */}
        </section>
      </div>
    );
  }

  if (showGallery) {
    return (
      <div>
        <nav className="navbar">
          <div className="navbar-left">
            <img className="logo" src={event7} alt="Logo" />
            <h1>Life Events And Entertainment</h1>
          </div>
          <ul>
            <li><button onClick={() => setShowGallery(false)}>Home</button></li>
            <li><button onClick={() => { setShowGallery(false); setShowAboutUs(true); setShowClients(false); setShowTestimonials(false); setShowContact(false); }}>About Us</button></li>
            <li>Our Clients</li>
            <li><button onClick={() => setShowGallery(true)}>Gallery</button></li>
            <li><button onClick={() => { setShowGallery(false); setShowTestimonials(true); }}>Testimonials</button></li>
            <li><button onClick={() => { setShowGallery(false); setShowContact(true); }}>Contact</button></li>
          </ul>
        </nav>
        <section className="services">
          <h3>EVENT PLANNING SERVICES WE OFFER</h3>
          <ul className="services-list">
            <li className="card">
              <img src={event2} alt="Corporate Events" />
              Corporate Events
            </li>
            <li className="card">
              <img src={event3} alt="Conferences" />
              Conferences
            </li>
            <li className="card">
              <img src={event4} alt="Mall Activations" />
              Mall Activations
            </li>
            <li className="card">
              <img src={event5} alt="Brand Activations & Experiential Marketing" />
              Brand Activations & Experiential Marketing
            </li>
            <li className="card">
              <img src={event6} alt="Product Launches" />
              Product Launches
            </li>
            <li className="card">
              <img src={event8} alt="Exhibitions" />
              Exhibitions
            </li>
          </ul>
        </section>
      </div>
    );
  }

  if (showContact) {
    return (
      <div>
        <nav className="navbar">
          <div className="navbar-left">
            <img className="logo" src={event7} alt="Logo" />
            <h1>Life Events And Entertainment</h1>
          </div>
          <ul>
            <li><button onClick={() => setShowContact(false)}>Home</button></li>
            <li><button onClick={() => { setShowContact(false); setShowAboutUs(true); setShowClients(false); setShowGallery(false); setShowTestimonials(false); }}>About Us</button></li>
            <li><button onClick={() => { setShowContact(false); setShowClients(true); }}>Our Clients</button></li>
            <li><button onClick={() => { setShowContact(false); setShowGallery(true); }}>Gallery</button></li>
            <li>Testimonials</li>
            <li><button onClick={() => setShowContact(true)}>Contact</button></li>
          </ul>
        </nav>
        <section className="contact-page">
          <h2>Contact Us</h2>
          <p>Address: Akola Maharashtra</p>
          <p>Email: lifeeventsentertainment@gmail.com</p>
          <p>Phone: 9890965865</p>
        </section>
      </div>
    );
  }

  return (
    <div>
      <nav className="navbar">
        <div className="navbar-left">
          <img className="logo" src={event7} alt="Logo" />
          <h1>Life Events And Entertainment</h1>
        </div>
          <ul>
            <li><button>Home</button></li>
            <li><button onClick={() => { setShowAboutUs(true); setShowClients(false); setShowGallery(false); setShowTestimonials(false); setShowContact(false); }}>About Us</button></li>
            <li><button onClick={() => setShowClients(true)}>Our Clients</button></li>
            <li><button onClick={() => setShowGallery(true)}>Gallery</button></li>
            <li><button onClick={() => setShowTestimonials(true)}>Testimonials</button></li>
            <li><button onClick={() => setShowContact(true)}>Contact</button></li>
          </ul>
      </nav>
      <header className="hero">
        <h2>Life Events And Entertainment</h2>
        <p>Happiness is only real when shared</p>
      </header>
      
      <section className="services">
        <h3>EVENT PLANNING SERVICES WE OFFER</h3>
        <ul className="services-list">
          <li className="card">
            <img src={event2} alt="Corporate Events" />
            Corporate Events
          </li>
          <li className="card">
            <img src={event3} alt="Conferences" />
            Conferences
          </li>
          <li className="card">
            <img src={event4} alt="Mall Activations" />
            Mall Activations
          </li>
          <li className="card">
            <img src={event5} alt="Brand Activations & Experiential Marketing" />
            Brand Activations & Experiential Marketing
          </li>
          <li className="card">
            <img src={event6} alt="Product Launches" />
            Product Launches
          </li>
          <li className="card">
            <img src={event8} alt="Exhibitions" />
            Exhibitions
          </li>
        </ul>
      </section>
      <section className="why-choose">
        <h3>WHY CHOOSE US</h3>
        <ul className="why-choose-list">
          <li className="card">
            <img src={event9} alt="Expert Event Planners" />
            Expert Event Planners
          </li>
          <li className="card">
            <img src={event10} alt="Seamless Execution" />
            Seamless Execution
          </li>
          <li className="card">
            <img src={event11} alt="Creative & Innovative Approach" />
            Creative & Innovative Approach
          </li>
          <li className="card">
            <img src={event12} alt="Bespoke Event Solutions" />
            Bespoke Event Solutions
          </li>
          <li className="card">
            <img src={event13} alt="Network of Trusted Vendors" />
            Network of Trusted Vendors
          </li>
        </ul>
      </section>
      <section className="clients">
        <h3>OUR VALUABLE CLIENTS</h3>
        <p>Showcase of respected clients and event gallery.</p>
      </section>
      <section className="testimonials">
        <h3>Testimonials</h3>
        <p>"Great service for event manager in Delhi!"</p>
        <p>"Truly the best in New Delhi."</p>
        {/* Add more testimonials */}
      </section>
      <footer className="footer">
        <p>Address:Akola Maharashtra</p>
        <p>Email:lifeeventsentertainment@gmail.com</p>
        <p>Phone:9890965865</p>
      </footer>
    </div>
  );
}

export default App;
