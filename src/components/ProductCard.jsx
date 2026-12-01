const ProductCard = ({ image, title, price, description }) => {

  return (
    <div className="card shadow h-100">

      <img
        src={image}
        className="card-img-top"
        alt={title}
        style={{
          height: "220px",
          objectFit: "cover"
        }}
      />

      <div className="card-body text-center">

        <h5 className="card-title">{title}</h5>

        <p className="card-text">
          {description}
        </p>

        <h4 className="text-success">
          ₹{price}
        </h4>

        <button className="btn btn-primary">
          Buy Now
        </button>

      </div>

    </div>
  );
};

export default ProductCard;