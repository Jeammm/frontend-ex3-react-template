import { BsCoin } from "react-icons/bs"
import { GiChiliPepper } from "react-icons/gi"
import { FaSeedling } from "react-icons/fa"

const Card = ({ name, image, price, vegetarian, spicy, ingredient, changeclick }) => {
  return (
    <div
      className="card"
      onClick={changeclick}
    >
      <div className="card-header">
        <img src={image} alt="food" className="card-img" />
      </div>
      <div className="card-body">
        <div className="card-name">{name}</div>

        <div className="price">
          {price}&nbsp;
          <BsCoin />
        </div>
        <div className="card-icon">
          {vegetarian && <FaSeedling />}
          {spicy && <GiChiliPepper />}
        </div>
      </div>
    </div>
  )
}
export default Card
