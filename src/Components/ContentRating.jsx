
import React, { Component } from 'react';
import './ContentRating.css';

class ContentRating extends Component {
  constructor() {
    super();
    this.state = {
        likes:0,
        dislikes:0,
        handleLike: () => {
            this.setState((prevState) => ({
                like: prevState.likes +1
            }));
        },
        handleDislike: () => {
            this.setState((prevState) => ({
                dislikes: prevState.dislikes +1
            }));
        }
        //setState method update the components state by accessing the previous 
        //state (prevState)
        //dislike or like count is incremented by one 
    };
  }

  render() {
    return (
     <>
    <div className='content-rating'>
        <p>
            //add text here
        </p>
    </div>
    <div className='rating-buttons'>
        <button className='like-button'>
            Like ({this.state.likes})
        </button>

        <button className='dislike-button'>
            Button ({this.state.dislikes})
        </button>
    </div>
     </>
    );
  }
}

export default ContentRating;
