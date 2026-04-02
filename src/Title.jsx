import './Title.css'

const Title = ({subTitle, title}) => {
  return (
    <div className="title-section">
      <p>{subTitle}</p>
      <h2>{title}</h2>
    </div>
  )
}

export default Title
