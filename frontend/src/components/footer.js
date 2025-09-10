// src/components/footer.js
class AppFooter extends HTMLElement {
  constructor() {
    super();

    // Create a shadow root
    const wrapper = document.createElement('footer');
    wrapper.classList.add('footer-header');

    wrapper.innerHTML = `
      <div class="footer-header-right">
        <p>© 2025 TaskFlow. Todos los derechos reservados.</p>
      </div>
      <div class="footer-header-left">
        <p>Versión 1.0.0</p>
      </div>
    `;

    const style = document.createElement('style');
    style.textContent = `
      .footer-header {
        width: 100%;  
        padding: 1.5em 2em;
        position: absolute;
        clear: both;      
        bottom: 0;
        display: flex;
        flex-direction: row;
        background-color: #B5D4FB;
        justify-content: space-between;
      }

      .footer-header p {
        font-size: 0.9em;
        color: #666;
        margin: 0;
      }

      .footer-right {
        margin-left: auto;
        margin-right: 10px;
      }

        /* Responsive font size for small screens */
      @media (max-width: 600px) {
        .footer-header p {
          font-size: 0.75em; /* a little smaller */
        }
      }
    `;

    this.appendChild(style);
    this.appendChild(wrapper);
  }


}

// Define the new element, Footer, and register it, 
// so it can be used in HTML, e.g., <Footer></Footer>
customElements.define('app-footer', AppFooter);