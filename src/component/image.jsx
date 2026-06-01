import heroImage from "../assets/hero.png";
import "../csscomponent/image.css"
function Image() {
  return (
    <section className="Showimage">
      <div className="img-list">
        <img className="img" src={heroImage} alt="drink"  width={50} height={70} />
      </div>
    </section>
  );
}

export default Image;
