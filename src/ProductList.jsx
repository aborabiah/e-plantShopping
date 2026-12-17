import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './ProductList.css';

const plantsArray = [
  {
    category: "Indoor Greens",
    plants: [
      {
        name: "Snake Plant", image: "./images/snake-plant.jpg", cost: "$15",
        description: "Tall striped leaves grow upright and fit narrow spaces."
      },
      {
        name: "Spider Plant", image: "./images/spider-plant.jpg", cost: "$12",
        description: "Pale striped leaves arch over the edge of a hanging pot."
      },
      {
        name: "Peace Lily", image: "./images/peace-lily.jpg", cost: "$18",
        description: "White blooms rise above deep green leaves."
      },
      {
        name: "Boston Fern", image: "./images/boston-fern.jpg", cost: "$20",
        description: "Soft, feathery fronds thrive in a humid corner."
      },
      {
        name: "Rubber Plant", image: "./images/rubber-plant.jpg", cost: "$17",
        description: "Broad, glossy leaves make a bold accent by a window."
      },
      {
        name: "Aloe Vera", image: "./images/aloe-vera.jpg", cost: "$14",
        description: "Thick, pointed leaves store water between drinks."
      },
    ]
  },
  {
    category: "Aromatic Plants",
    plants: [
      {
        name: "Lavender", image: "./images/lavender.jpg", cost: "$20",
        description: "A sunny spot brings out its fragrant purple flowers."
      },
      {
        name: "Jasmine", image: "./images/jasmine.jpg", cost: "$18",
        description: "Small white blossoms with a sweet evening scent."
      },
      {
        name: "Rosemary", image: "./images/rosemary.jpg", cost: "$15",
        description: "Needle-like leaves with a warm, woody scent."
      },
      {
        name: "Mint", image: "./images/mint.jpg", cost: "$12",
        description: "A fast-growing herb with bright, cooling leaves."
      },
      {
        name: "Lemon Balm", image: "./images/lemon-balm.jpg", cost: "$14",
        description: "Soft green leaves release a lemon scent when rubbed."
      },
      {
        name: "Hyacinth", image: "./images/hyacinth.jpg", cost: "$22",
        description: "Clusters of fragrant spring flowers brighten a sunny sill."
      },
    ]
  },
  {
    category: "Easy Care Plants",
    plants: [
      {
        name: "ZZ Plant", image: "./images/zz-plant.jpg", cost: "$25",
        description: "Glossy stems tolerate indirect light and infrequent watering."
      },
      {
        name: "Pothos", image: "./images/pothos.jpg", cost: "$10",
        description: "Trailing heart-shaped leaves look lovely on a shelf."
      },
      {
        name: "Cast Iron Plant", image: "./images/cast-iron-plant.jpg", cost: "$20",
        description: "Dark green leaves grow slowly in shaded rooms."
      },
      {
        name: "Succulents", image: "./images/succulents.jpg", cost: "$18",
        description: "Compact rosettes for a bright, dry windowsill."
      },
      {
        name: "Aglaonema", image: "./images/aglaonema.jpg", cost: "$22",
        description: "Patterned foliage adds color to a softly lit room."
      },
      {
        name: "Geraniums", image: "./images/geraniums.jpg", cost: "$20",
        description: "Bright flower clusters for a sunny balcony or window."
      },
    ]
  },
];

export default function ProductList({ showCart }) {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  const [addedToCart, setAddedToCart] = useState({});
  const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);

  // Keep the buttons in sync after a removal or a trip back to Home.
  useEffect(() => {
    const added = {};
    cartItems.forEach(item => { added[item.name] = true; });
    setAddedToCart(added);
  }, [cartItems]);

  function handleAddToCart(plant) {
    dispatch(addItem(plant));
    setAddedToCart(previous => ({ ...previous, [plant.name]: true }));
  }

  return (
    <>
      <header className="navbar">
        <a href="#home" className="brand"><img src="./images/leaf.svg" alt="" />Paradise Nursery</a>
        <nav>
          <a href="#home">Home</a>
          <a href="#plants" aria-current={!showCart ? 'page' : undefined}>Plants</a>
          <a href="#cart" className="cart" aria-current={showCart ? 'page' : undefined}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d="M1 3h3l3 12h12l3-9H5" />
              <circle cx="9" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" />
            </svg>
            Cart <span aria-live="polite">{totalQuantity}</span>
          </a>
        </nav>
      </header>
      {showCart ? (
        <CartItem onContinueShopping={() => window.location.hash = 'plants'} />
      ) : (
        <main className="catalog">
          <h1>Shop plants</h1>
          {plantsArray.map(group => (
            <section key={group.category}>
              <h2>{group.category}</h2>
              <div className="product-grid">
                {group.plants.map(plant => (
                  <article className="product-card" key={plant.name}>
                    <img src={plant.image} alt={plant.name} />
                    <h3>{plant.name} <span>{plant.cost}</span></h3>
                    <p>{plant.description}</p>
                    <button disabled={!!addedToCart[plant.name]} onClick={() => handleAddToCart(plant)}>
                      {addedToCart[plant.name] ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </main>
      )}
    </>
  );
}
