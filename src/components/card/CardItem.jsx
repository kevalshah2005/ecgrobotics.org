import React from 'react';
import { Link } from 'react-router-dom';
import './CardItem.css';

function CardItem(props) {
  const imgStyle = {
    width: props.imageWidth || '100%',
    "maxWidth": props.imageWidth || '100%',
  }

  const content = (
    <>
      <figure className="cards-item-pic-wrap">
        {/* empty alt: the title is printed right below */}
        <img src={props.src} alt="" className="cards-item-img" style={imgStyle}/>
      </figure>
      <div className="cards-item-info">
        {props.number && <h1 className="cards-item-number">{props.number}</h1>}
        {props.title && <h1 className="cards-item-title">{props.title}</h1>}
        {props.description && <p className="cards-item-description">{props.description}</p>}
      </div>
    </>
  );

  const linkStyle = {
    backgroundColor: props.backgroundColor,
    '--card-text-color': props.textColor,
    boxShadow: `0 0 15px 5px ${props.glowColor || 'var(--orange)'}`,
  };

  const cardItemStyle = {
    width: props.width || 'auto',
    "minWidth": props.width || '200px',
    "maxWidth": props.width || '300px',
  };

  return (
    <div className="cards-item" style={cardItemStyle}>
      {/^https?:/.test(props.path) ? (
        <a className="cards-item-link" href={props.path} target="_blank" rel="noopener noreferrer" style={linkStyle}>
          {content}
        </a>
      ) : props.path ? (
        <Link className="cards-item-link" to={props.path} style={linkStyle}>
          {content}
        </Link>
      ) : (
        <div className="cards-item-no-link" style={linkStyle}>
          {content}
        </div>
      )}
    </div>
  );
}

export default CardItem;
