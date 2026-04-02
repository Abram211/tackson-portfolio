
const Footer = () => {
  return (
    <div>
        <footer className="footer flex items-center justify-center flex-col">
            <ul className="inline-flex gap-4 mb-1">
                <li><a href="#">About</a></li>
                <li><a href="#">Experience</a></li>
                <li><a href="#">Projects</a></li>
                <li><a href="#">Contact</a></li>
            </ul>
            <p>Copyright &copy; {new Date().getFullYear()}. All rights reserved.</p>
        </footer>

    </div>
  )
}

export default Footer
