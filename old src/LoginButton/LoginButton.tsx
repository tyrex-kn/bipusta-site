import { Link } from "react-router-dom"
// import "./LoginButton.css"
import Button from "../../src/components/ui/Button/Button"

function LoginButton() {
  return (
    <Button variant="secondary" className="login-button">
      <Link to="/login">L</Link>
    </Button>
  )
}

export default LoginButton
