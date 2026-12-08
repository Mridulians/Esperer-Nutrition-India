import { footer, childrenOf, textOf } from "../../content/site";
import SourceLink from "../ui/SourceLink";
import { images } from "../../content/images";
export default function Footer() {
  const [columns, bottom] = childrenOf(footer);
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <a href="/" aria-label="Esperer Nutrition home">
          <img src={images.logo} alt="Esperer Nutrition" />
        </a>
        <div className="footer-columns">
          {childrenOf(columns).map((column, index) => (
            <div key={index}>
              {childrenOf(column).map((child, i) =>
                child.tag === "h5" ? (
                  <h3 key={i}>{textOf(child)}</h3>
                ) : index === 0 ? (
                  <p key={i}>{textOf(child)}</p>
                ) : (
                  <SourceLink key={i} label={textOf(child)} icon={false}>
                    {textOf(child)}
                  </SourceLink>
                ),
              )}
            </div>
          ))}
        </div>
      </div>
      {/* <div className="footer-wordmark" aria-hidden="true">
        Esperer Nutrition
      </div> */}
      <div className="footer-bottom">
        {childrenOf(bottom).map((child, i) => (
          <p key={i}>{textOf(child)}</p>
        ))}
      </div>
    </footer>
  );
}
