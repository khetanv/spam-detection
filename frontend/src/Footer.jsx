

function Footer() {

  return (
    <div className="footer-container">
       <p className = "footer-text">Made for Microsoft by Group 11</p>
       <button 
            className="Insta-button" 
            type="button" 
            onClick={() => window.open("https://www.instagram.com/trinitycollegedublin/?hl=en)", "blank")}>
              Insta
        </button>
        <button 
            className="LinkdeIn-button" 
            type="button" 
            onClick={() => window.open("https://www.linkedin.com/company/tcd-scss-sweng/posts/?feedView=all)", "blank")}>
              LinkdeIn
        </button>
        <button 
            className="Email-button" 
            type="button" 
            onClick={() => window.open("mailto:sweng.group11@gmail.com")}>
              Email
        </button>
    </div>

  )
}

export default Footer;