import React from 'react';
import { Link } from 'react-router-dom';
import { FaHome } from 'react-icons/fa';

const NotFoundPage = () => {
  return (
    <div className="notfound-container animate-fade-in">
      {/* Visual illustration emoji */}
      <div className="notfound-emoji" aria-hidden="true">🧭</div>
      
      {/* Giant Error Code */}
      <h1 className="notfound-code">404</h1>
      
      {/* Informative text */}
      <h2 className="notfound-title">Lost On Your Pathway?</h2>
      <p className="notfound-message">
        We can't seem to find the page you're searching for. The link might have moved, or you may have strayed from the designated track.
      </p>
      
      {/* Redirection link */}
      <Link to="/" className="btn btn-primary">
        <FaHome /> Go Back Home
      </Link>
    </div>
  );
};

export default NotFoundPage;
