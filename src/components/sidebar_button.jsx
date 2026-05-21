import React from "react";
import search from "../assets/search2.png";
import { useSearchContext } from "../context/SearchContext";


const ActionButton = ({ onSearchClick, onWriteClick }) => {

  const {setIsOpen}=useSearchContext();
  return (
    <>
      <div className="action-button-container">
        
        {/* Search Button */}
        <button
          className="action-btn search-btn"
          onClick={() => setIsOpen(true)}
        >
          <img src={search} alt="Search" />
          <span>Search</span>
        </button>

        {/* Write Button */}
        <button
          className="action-btn write-btn"
          onClick={onWriteClick}
        >
          <span>Write New</span>
        </button>
      </div>

      <style>{`
        /* Desktop Style */
        .action-button-container {
          display: flex;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 10px;
          margin-top:20px;
        }

        .action-btn {
          flex: 1;
          padding: 12px;
          background-color: #003366;
          color: #fff;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 500;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1px;
        }

        .action-btn img {
          width: 23px;
          height: 23px;
          margin-top: 1px;
          display: none; !important
        }

        /* Mobile Style */
        @media (max-width: 768px) {

          .action-button-container {
            justify-content: center;
            gap: 30px;
            margin-top:0px
        
          }

          .action-btn {
            width: 70px;
            height: 70px;
            background: none;
            border:1px #000;
            padding: 0;
            flex-direction: column;
            color: #000;
          }

          .action-btn span {
            font-size: 12px;
            margin-top: 1px;
            font-weight: bold;
            display:none
            
          }

          .action-btn img {
            width: 45px;
            height: 45px;
            display:block;
          
          }

          .write-btn {
            display: none;
          }
        }
      `}</style>
    </>
  );
};

export default ActionButton;