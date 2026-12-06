import "./SocialMedia.css"

const social = ['youtube', 'twitter', 'facebook']

function SocialMedia() {
  return (
    <div className="social-content">
        <p className="social-headline">OUR SOCIAL MEDIA</p>
        <div className="social-list">
          {social.map((soc)=>(
            <div key={soc} className="social-btn"></div>
          ))}
        </div>
    </div>
  )
}

export default SocialMedia