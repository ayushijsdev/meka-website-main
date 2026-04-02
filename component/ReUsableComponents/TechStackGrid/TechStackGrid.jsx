import './TechStackGrid.scss';

const TechStackGrid = ({ data }) => {
  return (
    <div className="tech-stack-grid">
      <div className="tech-grid">
        {data.map((block) => (
          <div className="tech-grid__category" key={block.category}>
            <h3 className="tech-grid__title">{block.category}</h3>
            <div className="tech-grid__items">
              {block.items.map((item) => (
                <div className="tech-grid__entry" key={item.title}>
                  <div className="tech-grid__item">
                    <img
                      src={`/images/icons/${item.image}`}
                      alt={item.title}
                      className="tech-grid__icon"
                    />
                  </div>
                  <span className="tech-grid__label">{item.title}</span>
                </div>
            ))}
            </div>
          </div>
      ))}
      </div>
    </div>
  );
};

export default TechStackGrid;
