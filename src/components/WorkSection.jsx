import { BOOKWEDGO, GOLDIS } from '../data/siteContent';
import DrawingCompare from './DrawingCompare';
import { Mandapam, Ring } from './drawings';

function Product({ product, children }) {
  return (
    <article className="product">
      <div className="product-text">
        <h3>{product.name}</h3>
        <p className="muted">{product.period}</p>
        <p className="lead-text">{product.intro}</p>
        <dl className="parts">
          {product.parts.map(([name, text]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
        <p className="muted">{product.stack}</p>
      </div>
      {children}
    </article>
  );
}

export default function WorkSection() {
  return (
    <section id="work" className="section shell">
      <h2>
        Two products at <mark>Hyperready Technology</mark>
      </h2>
      <Product product={GOLDIS}>
        <DrawingCompare
          drawing={Ring}
          label="Compare the finished ring with its drawing"
          caption="Drag across the ring. I drew this one for the page; the real comparison view belongs to the client."
        />
      </Product>
      <Product product={BOOKWEDGO}>
        <DrawingCompare
          drawing={Mandapam}
          label="Compare the decorated wedding hall with its drawing"
          caption="Drag to get the mandapam ready for the wedding."
        />
      </Product>
    </section>
  );
}
