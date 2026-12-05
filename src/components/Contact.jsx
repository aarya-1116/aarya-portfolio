function Contact() {
  return (
    <section className="contact-section section-light" id="contact">
      <p className="eyebrow">05 / HAVE SOMETHING IN MIND?</p>

      <h2>
        Let's create something
        <br />
        <span>meaningful.</span>
      </h2>

      <p className="contact-description">
        Interested in collaborating, discussing ideas, or simply connecting?
        My inbox is always open.
      </p>

      <a href="mailto:aaryamishra5100@gmail.com" className="button-primary">
        Say hello ↗
      </a>

      <div className="social-links">
        <a href="https://github.com/aarya-1116" target="_blank" rel="noreferrer">
          GitHub ↗
        </a>
        <a href="https://www.linkedin.com/in/aarya-m" target="_blank" rel="noreferrer">
          LinkedIn ↗
        </a>
      </div>

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} Aarya</span>
        <span>Made with curiosity & coffee.</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </section>
  );
}

export default Contact;