import './LegalPage.css';

const contact = <a href="mailto:quickedsolutions@gmail.com">quickedsolutions@gmail.com</a>;

export default function LegalPage({ page }) {
  const privacy = page === 'privacy';
  return <section className="corporate-section legal-page">
    <div className="corp-container">
      <header className="corp-section-head">
        <h1>{privacy ? 'Privacy Policy' : 'Terms of Service'}</h1>
        <p>Quick Ed Solutions</p>
      </header>
      <div className="legal-page-copy">
        {privacy ? <>
          <h2>Information you provide</h2>
          <p>The admissions form prepares an email containing your name, email address, selected program and message. Your email app opens so you can review and send it. Brochure requests also open your email app.</p>
          <h2>Chat assistance</h2>
          <p>When you send a chat message, the website sends it and up to six recent conversation turns to the assistant service. The chat launcher stores its position in your browser so it can be restored on refresh.</p>
          <p>When the assistant uses the configured Groq language model, the message, recent conversation and relevant course material are sent to Groq to prepare a response. Avoid including sensitive personal information in chat.</p>
          <h2>Questions about your information</h2>
          <p>For questions about information you have shared, contact {contact} or call <a href="tel:+918374852001">+91 83748 52001</a>.</p>
        </> : <>
          <h2>Website information</h2>
          <p>This website provides information about Quick Ed Solutions programs, trainers and admissions. Contact the academic desk to confirm current fees, schedules and enrollment details.</p>
          <h2>Enquiries and support</h2>
          <p>Admissions and brochure forms prepare an email for you to send. Preparing an enquiry does not complete enrollment. The chatbot provides information from the available course and company materials.</p>
          <h2>Programs and career support</h2>
          <p>Career support and interview preparation are available as described by the academic team. Employment is not guaranteed. Refund, cancellation, attendance and certification details are not published here. Contact admissions for the applicable details.</p>
          <h2>Contact</h2>
          <p>For questions about these terms, contact {contact} or call <a href="tel:+918374852001">+91 83748 52001</a>.</p>
        </>}
      </div>
      <a className="corp-primary legal-home" href="/#home">Back to home</a>
    </div>
  </section>;
}
