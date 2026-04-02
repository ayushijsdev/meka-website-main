import './Menubar.scss';

function Menubar(props) {
  const { menuData, menuClick, actionData, actionClick } = props;

  return (
    <div className='menubar__container'>
      <div className='menubar'>
        <div className='menubar__menus'>
          {menuData.map((menu, index) => (
            <button
              className='menubar__menu'
              key={index}
              onClick={(e) => menuClick(e.target.textContent)}
            >
              {menu.name}
              {menu.imgSrc ? (
                <img
                  src={menu.imgSrc}
                  alt={menu.imgAlt}
                />
              ) : null}
            </button>
          ))}
        </div>

        <div className='menubar__actions'>
          {actionData.map((action, index) => (
            <button
              className='menubar__action'
              key={index}
              onClick={(e) => actionClick(e.target.textContent)}
            >
              <img
                src={action.imgSrc}
                alt={action.imgAlt}
              />
              {action.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Menubar;
